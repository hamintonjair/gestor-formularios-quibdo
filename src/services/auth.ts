import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  GoogleAuthProvider,
  onAuthStateChanged,
  signOut,
  type User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

// Reuse existing app if already initialized
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const auth = getAuth(app);

export const SCOPES = [
  'https://www.googleapis.com/auth/forms.body',
  'https://www.googleapis.com/auth/forms.responses.readonly',
  'https://www.googleapis.com/auth/drive',
  'https://www.googleapis.com/auth/calendar',
  'https://www.googleapis.com/auth/contacts.readonly',
  'https://www.googleapis.com/auth/contacts.other.readonly',
  'https://www.googleapis.com/auth/directory.readonly',
];

const createProvider = () => {
  const p = new GoogleAuthProvider();
  for (const scope of SCOPES) {
    p.addScope(scope);
  }
  p.setCustomParameters({
    prompt: 'consent select_account',
    access_type: 'offline',
  });
  return p;
};

// Cache the access token in memory and sessionStorage (with expiration) so page refreshes preserve the active session.
const TOKEN_STORAGE_KEY = 'gestor_google_oauth_token';
const TOKEN_EXPIRY_KEY = 'gestor_google_oauth_expiry';
const TOKEN_TTL_MS = 50 * 60 * 1000; // 50 minutes (Google OAuth access tokens expire at 60 min)

let isSigningIn = false;
let cachedAccessToken: string | null = null;

const saveAccessToken = (token: string | null) => {
  cachedAccessToken = token;
  try {
    if (token) {
      sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
      sessionStorage.setItem(TOKEN_EXPIRY_KEY, String(Date.now() + TOKEN_TTL_MS));
    } else {
      sessionStorage.removeItem(TOKEN_STORAGE_KEY);
      sessionStorage.removeItem(TOKEN_EXPIRY_KEY);
    }
  } catch {
    // Ignore storage access errors in restricted browser contexts
  }
};

const loadStoredAccessToken = (): string | null => {
  if (cachedAccessToken) return cachedAccessToken;
  try {
    const token = sessionStorage.getItem(TOKEN_STORAGE_KEY);
    const expiryStr = sessionStorage.getItem(TOKEN_EXPIRY_KEY);
    if (!token || !expiryStr) return null;

    const expiry = Number(expiryStr);
    if (Number.isNaN(expiry) || Date.now() >= expiry) {
      sessionStorage.removeItem(TOKEN_STORAGE_KEY);
      sessionStorage.removeItem(TOKEN_EXPIRY_KEY);
      return null;
    }

    cachedAccessToken = token;
    return token;
  } catch {
    return null;
  }
};

// Check redirect result on load
export const checkRedirectResult = async (): Promise<{ user: User; accessToken: string } | null> => {
  try {
    const result = await getRedirectResult(auth);
    if (result) {
      const credential = GoogleAuthProvider.credentialFromResult(result);
      const token =
        credential?.accessToken ||
        (result as unknown as { _tokenResponse?: { oauthAccessToken?: string } })
          ?._tokenResponse?.oauthAccessToken;

      if (token) {
        saveAccessToken(token);
        return { user: result.user, accessToken: token };
      }
    }
  } catch (error) {
    console.error('Redirect result error:', error);
  }
  return null;
};

// Initialize auth state listener. Call this on app load.
export const initAuth = (
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) => {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      const existingToken = loadStoredAccessToken();
      if (existingToken) {
        if (onAuthSuccess) onAuthSuccess(user, existingToken);
      } else {
        try {
          const redirectRes = await checkRedirectResult();
          if (redirectRes) {
            saveAccessToken(redirectRes.accessToken);
            if (onAuthSuccess) onAuthSuccess(redirectRes.user, redirectRes.accessToken);
            return;
          }
        } catch (e) {
          console.error(e);
        }

        if (!isSigningIn) {
          saveAccessToken(null);
          if (onAuthFailure) onAuthFailure();
        }
      }
    } else {
      saveAccessToken(null);
      if (onAuthFailure) onAuthFailure();
    }
  });
};

// Must be called from a button click or user interaction
export const googleSignIn = async (): Promise<{ user: User; accessToken: string } | null> => {
  try {
    isSigningIn = true;
    const provider = createProvider();
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);

    const token =
      credential?.accessToken ||
      (result as unknown as { _tokenResponse?: { oauthAccessToken?: string } })
        ?._tokenResponse?.oauthAccessToken;

    if (!token) {
      throw new Error(
        'No se pudo obtener el token de acceso de Google. Asegúrate de marcar los permisos de Google Forms en la ventana de autorización.'
      );
    }

    saveAccessToken(token);
    return { user: result.user, accessToken: token };
  } catch (error: unknown) {
    console.error('Sign in error:', error);
    const errObj = error as { code?: string };
    if (errObj?.code === 'auth/popup-closed-by-user' || errObj?.code === 'auth/popup-blocked') {
      throw new Error('La ventana emergente fue cerrada o bloqueada por el navegador. Usa el botón de inicio de sesión alternativo (Redirección).');
    }
    throw error;
  } finally {
    isSigningIn = false;
  }
};

export const googleSignInRedirect = async () => {
  try {
    isSigningIn = true;
    const provider = createProvider();
    await signInWithRedirect(auth, provider);
  } catch (error) {
    console.error('Redirect sign in error:', error);
    isSigningIn = false;
    throw error;
  }
};

export const getAccessToken = async (): Promise<string | null> => {
  return loadStoredAccessToken();
};

export const setCachedAccessToken = (token: string | null) => {
  saveAccessToken(token);
};

export const logout = async () => {
  await signOut(auth);
  saveAccessToken(null);
};
