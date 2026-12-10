import { FirebaseApp, getApp, getApps, initializeApp } from 'firebase/app';
import {
  Auth,
  GoogleAuthProvider,
  User,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '',
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    firebaseConfig.appId &&
    !firebaseConfig.apiKey.startsWith('your_') &&
    !firebaseConfig.projectId.startsWith('your_')
);

let appInstance: FirebaseApp | null = null;
let authInstance: Auth | null = null;
let firestoreInstance: Firestore | null = null;
let googleProviderInstance: GoogleAuthProvider | null = null;

function ensureInitialized() {
  if (!isFirebaseConfigured || typeof window === 'undefined') return;
  if (!appInstance) {
    appInstance = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    authInstance = getAuth(appInstance);
    firestoreInstance = getFirestore(appInstance);
    googleProviderInstance = new GoogleAuthProvider();
    googleProviderInstance.setCustomParameters({ prompt: 'select_account' });
  }
}

export function getFirebaseAuth(): Auth | null {
  ensureInitialized();
  return authInstance;
}

export function getFirebaseFirestore(): Firestore | null {
  ensureInitialized();
  return firestoreInstance;
}

export async function signInWithGooglePopup(): Promise<{
  user: User | null;
  error?: string;
}> {
  ensureInitialized();
  if (!isFirebaseConfigured || !authInstance || !googleProviderInstance) {
    return {
      user: null,
      error:
        'Firebase chưa được cấu hình. Hãy điền thông số NEXT_PUBLIC_FIREBASE_* vào file .env.local (xem .env.example).',
    };
  }

  try {
    const credential = await signInWithPopup(authInstance, googleProviderInstance);
    return { user: credential.user };
  } catch (err: any) {
    const code = err?.code || '';
    if (code === 'auth/popup-closed-by-user') {
      return { user: null, error: 'Đã đóng cửa sổ đăng nhập Google.' };
    }
    if (code === 'auth/popup-blocked') {
      return { user: null, error: 'Trình duyệt đã chặn cửa sổ đăng nhập Google.' };
    }
    return { user: null, error: err?.message || 'Đăng nhập Google thất bại.' };
  }
}

export async function signInWithEmailPassword(
  email: string,
  password: string
): Promise<{ user: User | null; error?: string }> {
  ensureInitialized();
  if (!isFirebaseConfigured || !authInstance) {
    return {
      user: null,
      error: 'Firebase chưa được cấu hình.',
    };
  }

  try {
    const credential = await signInWithEmailAndPassword(
      authInstance,
      email.trim(),
      password
    );
    return { user: credential.user };
  } catch (err: any) {
    const code = err?.code || '';
    if (
      code === 'auth/invalid-credential' ||
      code === 'auth/wrong-password' ||
      code === 'auth/user-not-found'
    ) {
      return { user: null, error: 'Sai email hoặc mật khẩu.' };
    }
    if (code === 'auth/invalid-email') {
      return { user: null, error: 'Địa chỉ email không hợp lệ.' };
    }
    return { user: null, error: err?.message || 'Đăng nhập thất bại.' };
  }
}

export async function signUpWithEmailPassword(
  email: string,
  password: string,
  displayName?: string
): Promise<{ user: User | null; error?: string }> {
  ensureInitialized();
  if (!isFirebaseConfigured || !authInstance) {
    return {
      user: null,
      error: 'Firebase chưa được cấu hình.',
    };
  }

  try {
    const credential = await createUserWithEmailAndPassword(
      authInstance,
      email.trim(),
      password
    );
    const trimmedName = displayName?.trim();
    if (trimmedName) {
      await updateProfile(credential.user, { displayName: trimmedName });
    }
    return { user: credential.user };
  } catch (err: any) {
    const code = err?.code || '';
    if (code === 'auth/email-already-in-use') {
      return { user: null, error: 'Email này đã được đăng ký.' };
    }
    if (code === 'auth/invalid-email') {
      return { user: null, error: 'Địa chỉ email không hợp lệ.' };
    }
    if (code === 'auth/weak-password') {
      return { user: null, error: 'Mật khẩu phải có ít nhất 6 ký tự.' };
    }
    return { user: null, error: err?.message || 'Đăng ký thất bại.' };
  }
}

export async function signOutFirebase(): Promise<void> {
  ensureInitialized();
  if (!authInstance) return;
  await signOut(authInstance);
}

export function subscribeToAuthChanges(
  callback: (user: User | null) => void
): () => void {
  ensureInitialized();
  if (!authInstance) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(authInstance, callback);
}
