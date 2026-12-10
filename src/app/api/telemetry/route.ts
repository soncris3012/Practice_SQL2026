import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

function extractClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get('x-real-ip') || req.headers.get('cf-connecting-ip');
  return realIp?.trim() || '';
}

function isLoopbackOrPrivate(ip: string): boolean {
  if (!ip) return true;
  const clean = ip.replace(/^::ffff:/i, '');
  return (
    clean === '127.0.0.1' ||
    clean === '::1' ||
    clean.startsWith('10.') ||
    clean.startsWith('192.168.') ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(clean)
  );
}

function safeDecode(val: string | null): string {
  if (!val) return '';
  try {
    return decodeURIComponent(val);
  } catch {
    return val;
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const lat = searchParams.get('lat');
  const lon = searchParams.get('lon');

  let ipAddress = extractClientIp(req);
  let provinceCity = '';
  let ward = '';
  let locationSource: 'GPS' | 'IP' | 'Unknown' = 'Unknown';

  // 1. Resolve IP + City/Province from Vercel edge headers or ipwho.is fallback
  const vercelCity = safeDecode(req.headers.get('x-vercel-ip-city'));
  const vercelRegion = safeDecode(req.headers.get('x-vercel-ip-country-region'));
  const vercelCountry = safeDecode(req.headers.get('x-vercel-ip-country'));

  if (!isLoopbackOrPrivate(ipAddress) && (vercelCity || vercelRegion)) {
    provinceCity = [vercelCity, vercelRegion, vercelCountry].filter(Boolean).join(', ');
    locationSource = 'IP';
  } else {
    try {
      const target = isLoopbackOrPrivate(ipAddress)
        ? 'https://ipwho.is/'
        : `https://ipwho.is/${encodeURIComponent(ipAddress)}`;
      const geoRes = await fetch(target, {
        headers: { Accept: 'application/json' },
        cache: 'no-store',
      });
      if (geoRes.ok) {
        const geo = await geoRes.json();
        if (geo?.success !== false) {
          if (geo.ip) ipAddress = String(geo.ip);
          const parts = [geo.city, geo.region, geo.country].filter(Boolean);
          if (parts.length > 0) {
            provinceCity = parts.join(', ');
            locationSource = 'IP';
          }
        }
      }
    } catch {
      // Ignore external IP lookup errors gracefully
    }
  }

  // 2. If GPS coordinates were supplied by client, reverse-geocode exact Ward + City/Province
  if (lat && lon) {
    const latNum = Number(lat);
    const lonNum = Number(lon);
    if (Number.isFinite(latNum) && Number.isFinite(lonNum)) {
      try {
        const nomUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latNum}&lon=${lonNum}&accept-language=vi`;
        const nomRes = await fetch(nomUrl, {
          headers: {
            'User-Agent': 'PracticeSQL2026-Telemetry/1.0 (https://practice-sql2026.vercel.app)',
            Accept: 'application/json',
          },
          cache: 'no-store',
        });
        if (nomRes.ok) {
          const nom = await nomRes.json();
          const addr = nom?.address || {};
          const wardVal =
            addr.quarter ||
            addr.suburb ||
            addr.village ||
            addr.town ||
            addr.hamlet ||
            addr.city_district ||
            '';
          const cityVal = [
            addr.city || addr.county || addr.state_district || '',
            addr.state || addr.province || '',
          ]
            .filter(Boolean)
            .filter((v, idx, arr) => arr.indexOf(v) === idx)
            .join(', ');

          if (wardVal) ward = String(wardVal);
          if (cityVal) provinceCity = cityVal;
          if (wardVal || cityVal) locationSource = 'GPS';
        }
      } catch {
        // Keep IP fallback if reverse geocode fails
      }
    }
  }

  return NextResponse.json({
    ipAddress: ipAddress || 'Không xác định',
    ward: ward || (locationSource === 'IP' ? 'Chưa cấp quyền GPS' : 'Không xác định'),
    provinceCity: provinceCity || 'Không xác định',
    locationSource,
  });
}
