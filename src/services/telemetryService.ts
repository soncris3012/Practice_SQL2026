import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { getFirebaseFirestore, isFirebaseConfigured } from './firebase';

const CLIENT_SESSION_ID_KEY = 'csdl_client_session_id_v1';

export interface ClientSessionTelemetry {
  sessionId: string;
  uid: string;
  email: string;
  displayName: string;
  passedCount: number;
  passedExercises: string[];
  completedLessonsCount: number;
  ipAddress: string;
  ward: string;
  provinceCity: string;
  locationSource: 'GPS' | 'IP' | 'Unknown';
  deviceName: string;
  osName: string;
  browserName: string;
  ramApprox: string;
  cpuCores: number;
  gpuRenderer: string;
  screenResolution: string;
  lastActiveAtMs: number;
}

export interface DeviceHardwareInfo {
  deviceName: string;
  osName: string;
  browserName: string;
  ramApprox: string;
  cpuCores: number;
  gpuRenderer: string;
  screenResolution: string;
}

export function getOrCreateClientSessionId(): string {
  if (typeof window === 'undefined') return 'ssr_session';
  try {
    let existing = localStorage.getItem(CLIENT_SESSION_ID_KEY);
    if (!existing) {
      existing = `sess_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem(CLIENT_SESSION_ID_KEY, existing);
    }
    return existing;
  } catch {
    return `sess_${Date.now()}`;
  }
}

function detectWebGLRenderer(): string {
  if (typeof document === 'undefined') return 'Không xác định';
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl') ||
      (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);
    if (!gl) return 'Không hỗ trợ WebGL';
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (ext) {
      const renderer = gl.getParameter(ext.UNMASKED_RENDERER_WEBGL);
      if (renderer) return String(renderer).slice(0, 150);
    }
    return String(gl.getParameter(gl.RENDERER) || 'WebGL').slice(0, 150);
  } catch {
    return 'Không xác định';
  }
}

function parseBrowserName(ua: string): string {
  if (/Edg\/(\d+)/.test(ua)) return `Edge ${RegExp.$1}`;
  if (/OPR\/(\d+)/.test(ua)) return `Opera ${RegExp.$1}`;
  if (/Chrome\/(\d+)/.test(ua) && !/Chromium/.test(ua)) return `Chrome ${RegExp.$1}`;
  if (/Firefox\/(\d+)/.test(ua)) return `Firefox ${RegExp.$1}`;
  if (/Version\/([\d.]+).*Safari/.test(ua)) return `Safari ${RegExp.$1}`;
  return 'Trình duyệt khác';
}

function parseOsFromUa(ua: string): string {
  if (/Windows NT 10\.0/.test(ua)) return 'Windows 10/11';
  if (/Windows NT 6\.3/.test(ua)) return 'Windows 8.1';
  if (/Mac OS X ([\d_]+)/.test(ua)) return `macOS ${RegExp.$1.replace(/_/g, '.')}`;
  if (/Android ([\d.]+)/.test(ua)) return `Android ${RegExp.$1}`;
  if (/iPhone OS ([\d_]+)/.test(ua) || /CPU OS ([\d_]+)/.test(ua)) {
    return `iOS ${RegExp.$1.replace(/_/g, '.')}`;
  }
  if (/Linux/.test(ua)) return 'Linux';
  return 'Không xác định';
}

export async function collectDeviceTelemetry(): Promise<DeviceHardwareInfo> {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return {
      deviceName: 'Server',
      osName: 'Unknown',
      browserName: 'Unknown',
      ramApprox: 'Không xác định',
      cpuCores: 0,
      gpuRenderer: 'Không xác định',
      screenResolution: '0x0',
    };
  }

  const ua = navigator.userAgent || '';
  const browserName = parseBrowserName(ua);
  let osName = parseOsFromUa(ua);
  let deviceModel = '';
  let arch = '';

  const navAny = navigator as any;
  if (navAny.userAgentData?.getHighEntropyValues) {
    try {
      const high = await navAny.userAgentData.getHighEntropyValues([
        'model',
        'platform',
        'platformVersion',
        'architecture',
      ]);
      if (high.platform) {
        const ver = high.platformVersion ? ` ${high.platformVersion.split('.')[0]}` : '';
        osName = `${high.platform}${ver}`;
      }
      if (high.model) deviceModel = String(high.model);
      if (high.architecture) arch = String(high.architecture);
    } catch {
      // Fallback to UA parsing
    }
  }

  const isMobile = /Mobi|Android|iPhone|iPad/i.test(ua);
  let deviceName = '';
  if (deviceModel) {
    deviceName = deviceModel;
  } else if (/iPhone/.test(ua)) {
    deviceName = 'Apple iPhone';
  } else if (/iPad/.test(ua)) {
    deviceName = 'Apple iPad';
  } else if (/Macintosh/.test(ua)) {
    deviceName = `Mac Desktop${arch ? ` (${arch})` : ''}`;
  } else if (/Windows/.test(ua)) {
    deviceName = `Windows PC${arch ? ` (${arch})` : ''}`;
  } else {
    deviceName = isMobile ? 'Thiết bị di động' : `Máy tính (${osName})`;
  }

  const memGb = navAny.deviceMemory;
  const ramApprox =
    typeof memGb === 'number' && memGb > 0
      ? memGb >= 8
        ? '>= 8 GB (giới hạn trình duyệt)'
        : `~${memGb} GB`
      : 'Ẩn (Safari/Firefox)';

  const cpuCores =
    typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : 0;

  const gpuRenderer = detectWebGLRenderer();
  const screenResolution = `${window.screen?.width || 0}×${window.screen?.height || 0}`;

  return {
    deviceName: deviceName.slice(0, 150),
    osName: osName.slice(0, 75),
    browserName: browserName.slice(0, 75),
    ramApprox: ramApprox.slice(0, 38),
    cpuCores,
    gpuRenderer,
    screenResolution,
  };
}

export async function fetchNetworkAndLocation(requestGps = false): Promise<{
  ipAddress: string;
  ward: string;
  provinceCity: string;
  locationSource: 'GPS' | 'IP' | 'Unknown';
}> {
  let lat: number | null = null;
  let lon: number | null = null;

  if (typeof navigator !== 'undefined' && navigator.geolocation) {
    let shouldQueryGps = requestGps;
    if (!shouldQueryGps && navigator.permissions?.query) {
      try {
        const perm = await navigator.permissions.query({ name: 'geolocation' });
        if (perm.state === 'granted') shouldQueryGps = true;
      } catch {
        // Ignore permissions API absence
      }
    }

    if (shouldQueryGps) {
      try {
        const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: true,
            timeout: 6000,
            maximumAge: 120000,
          });
        });
        lat = pos.coords.latitude;
        lon = pos.coords.longitude;
      } catch {
        // User declined or timeout -> fallback to IP
      }
    }
  }

  try {
    const qs =
      lat !== null && lon !== null
        ? `?lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}`
        : '';
    const res = await fetch(`/api/telemetry${qs}`, { cache: 'no-store' });
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // Fallback below
  }

  return {
    ipAddress: 'Không xác định',
    ward: 'Chưa cấp quyền GPS',
    provinceCity: 'Không xác định',
    locationSource: 'Unknown',
  };
}

export async function checkIsAdmin(uid?: string | null): Promise<boolean> {
  if (!uid || !isFirebaseConfigured) return false;
  const firestore = getFirebaseFirestore();
  if (!firestore) return false;
  try {
    const snap = await getDoc(doc(firestore, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function upsertClientSession(
  payload: Omit<ClientSessionTelemetry, 'lastActiveAtMs'>
): Promise<void> {
  if (!isFirebaseConfigured) return;
  const firestore = getFirebaseFirestore();
  if (!firestore) return;

  try {
    await setDoc(doc(firestore, 'client_sessions', payload.sessionId), {
      sessionId: payload.sessionId.slice(0, 128),
      uid: (payload.uid || '').slice(0, 128),
      email: (payload.email || '').slice(0, 200),
      displayName: (payload.displayName || '').slice(0, 120),
      passedCount: Math.max(0, Math.min(200, Math.floor(payload.passedCount))),
      passedExercises: payload.passedExercises.slice(0, 200),
      completedLessonsCount: Math.max(
        0,
        Math.min(100, Math.floor(payload.completedLessonsCount))
      ),
      ipAddress: (payload.ipAddress || '').slice(0, 64),
      ward: (payload.ward || '').slice(0, 120),
      provinceCity: (payload.provinceCity || '').slice(0, 120),
      locationSource: payload.locationSource,
      deviceName: (payload.deviceName || '').slice(0, 160),
      osName: (payload.osName || '').slice(0, 80),
      browserName: (payload.browserName || '').slice(0, 80),
      ramApprox: (payload.ramApprox || '').slice(0, 40),
      cpuCores: Math.max(0, Math.min(256, Math.floor(payload.cpuCores || 0))),
      gpuRenderer: (payload.gpuRenderer || '').slice(0, 160),
      screenResolution: (payload.screenResolution || '').slice(0, 40),
      lastActiveAt: serverTimestamp(),
    });
  } catch {
    // Non-blocking telemetry
  }
}

export async function listClientSessions(): Promise<ClientSessionTelemetry[]> {
  if (!isFirebaseConfigured) return [];
  const firestore = getFirebaseFirestore();
  if (!firestore) return [];

  const q = query(
    collection(firestore, 'client_sessions'),
    orderBy('lastActiveAt', 'desc')
  );
  const snap = await getDocs(q);
  const items: ClientSessionTelemetry[] = [];

  snap.forEach((d) => {
    const data = d.data();
    const ts =
      data.lastActiveAt instanceof Timestamp
        ? data.lastActiveAt.toMillis()
        : Date.now();
    items.push({
      sessionId: String(data.sessionId || d.id),
      uid: String(data.uid || ''),
      email: String(data.email || ''),
      displayName: String(data.displayName || ''),
      passedCount: Number(data.passedCount || 0),
      passedExercises: Array.isArray(data.passedExercises)
        ? data.passedExercises.map(String)
        : [],
      completedLessonsCount: Number(data.completedLessonsCount || 0),
      ipAddress: String(data.ipAddress || 'Không xác định'),
      ward: String(data.ward || 'Chưa cấp quyền GPS'),
      provinceCity: String(data.provinceCity || 'Không xác định'),
      locationSource:
        data.locationSource === 'GPS' || data.locationSource === 'IP'
          ? data.locationSource
          : 'Unknown',
      deviceName: String(data.deviceName || 'Không xác định'),
      osName: String(data.osName || 'Không xác định'),
      browserName: String(data.browserName || 'Không xác định'),
      ramApprox: String(data.ramApprox || 'Không xác định'),
      cpuCores: Number(data.cpuCores || 0),
      gpuRenderer: String(data.gpuRenderer || ''),
      screenResolution: String(data.screenResolution || ''),
      lastActiveAtMs: ts,
    });
  });

  return items;
}

export async function deleteClientSession(sessionId: string): Promise<void> {
  if (!isFirebaseConfigured) return;
  const firestore = getFirebaseFirestore();
  if (!firestore) return;
  await deleteDoc(doc(firestore, 'client_sessions', sessionId));
}
