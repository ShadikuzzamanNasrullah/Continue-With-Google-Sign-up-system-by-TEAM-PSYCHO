export type ButtonTheme = 'light' | 'dark' | 'neutral';
export type ButtonShape = 'rounded' | 'pill' | 'square';
export type ButtonSize = 'compact' | 'standard' | 'large';
export type ButtonLabel =
  | 'Continue with Google'
  | 'Sign in with Google'
  | 'Sign up with Google'
  | 'Sign in';

export type StackKey =
  | 'embed'
  | 'html'
  | 'react-gis'
  | 'react-firebase'
  | 'node'
  | 'flutter'
  | 'react-native';

export interface ButtonConfig {
  label: ButtonLabel;
  theme: ButtonTheme;
  shape: ButtonShape;
  size: ButtonSize;
  fullWidth: boolean;
  clientId: string;
  backendUrl: string;
  redirectUrl: string;
}

export interface CodeTabMeta {
  key: StackKey;
  label: string;
  filename: string;
  mimeType: string;
  meta: string;
  summary: string;
}

export const CODE_TABS: CodeTabMeta[] = [
  {
    key: 'embed',
    label: 'Universal Embed',
    filename: 'google-auth-embed.html',
    mimeType: 'text/html;charset=utf-8',
    meta: 'Drop-in snippet · WordPress · PHP · Blogger · Webflow · Static HTML',
    summary: 'Paste this single block anywhere inside your website where you want the button to appear.',
  },
  {
    key: 'html',
    label: 'HTML',
    filename: 'google-login.html',
    mimeType: 'text/html;charset=utf-8',
    meta: 'Standalone page · Vanilla JS · Google Identity Services',
    summary: 'Complete ready-to-run HTML file with official Google button and custom-styled fallback.',
  },
  {
    key: 'react-gis',
    label: 'React',
    filename: 'GoogleSignIn.tsx',
    mimeType: 'text/plain;charset=utf-8',
    meta: 'React · Next.js · Vite · TypeScript',
    summary: 'Reusable component that loads Google Identity Services dynamically and returns the ID token.',
  },
  {
    key: 'react-firebase',
    label: 'Firebase',
    filename: 'firebaseGoogleAuth.tsx',
    mimeType: 'text/plain;charset=utf-8',
    meta: 'React · Firebase Auth · Popup flow',
    summary: 'Reference hook and button component for projects already using Firebase Authentication.',
  },
  {
    key: 'node',
    label: 'Node.js',
    filename: 'auth-server.ts',
    mimeType: 'text/plain;charset=utf-8',
    meta: 'Express · google-auth-library · Server verification',
    summary: 'Verify the Google ID token securely on your backend before creating a user session.',
  },
  {
    key: 'flutter',
    label: 'Flutter',
    filename: 'google_sign_in_button.dart',
    mimeType: 'text/plain;charset=utf-8',
    meta: 'Android · iOS · google_sign_in package',
    summary: 'Drop-in Flutter widget that signs in natively on Android and iOS and sends the ID token to your API.',
  },
  {
    key: 'react-native',
    label: 'React Native',
    filename: 'GoogleSignInNative.tsx',
    mimeType: 'text/plain;charset=utf-8',
    meta: 'Android · iOS · @react-native-google-signin/google-signin',
    summary: 'Native mobile button for React Native apps with clean sign-in and ID token verification.',
  },
];

function sanitizeClientId(raw: string): string {
  const cleaned = raw.trim().replace(/[^a-zA-Z0-9._-]/g, '');
  return cleaned || 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com';
}

function sanitizeUrl(raw: string, fallback: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  return trimmed.replace(/['"`<>\\]/g, '');
}

function getBorderRadiusPx(shape: ButtonShape): string {
  if (shape === 'pill') return '9999px';
  if (shape === 'square') return '4px';
  return '8px';
}

function getHeightPx(size: ButtonSize): string {
  if (size === 'compact') return '36px';
  if (size === 'large') return '48px';
  return '42px';
}

function getFontSizePx(size: ButtonSize): string {
  if (size === 'compact') return '13px';
  if (size === 'large') return '15px';
  return '14px';
}

function getPaddingX(size: ButtonSize): string {
  if (size === 'compact') return '14px';
  if (size === 'large') return '20px';
  return '16px';
}

function getThemeStyles(theme: ButtonTheme) {
  if (theme === 'dark') {
    return { bg: '#131314', color: '#E3E3E3', border: '#8E918F', hoverBg: '#1F1F21' };
  }
  if (theme === 'neutral') {
    return { bg: '#F2F2F2', color: '#1F1F1F', border: '#DADCE0', hoverBg: '#E8EAED' };
  }
  return { bg: '#FFFFFF', color: '#1F1F1F', border: '#747775', hoverBg: '#F8F9FA' };
}

function getGisText(label: ButtonLabel): string {
  if (label === 'Sign in with Google') return 'signin_with';
  if (label === 'Sign up with Google') return 'signup_with';
  if (label === 'Sign in') return 'signin';
  return 'continue_with';
}

function getGisTheme(theme: ButtonTheme): string {
  if (theme === 'dark') return 'filled_black';
  if (theme === 'neutral') return 'filled_blue';
  return 'outline';
}

function getGisShape(shape: ButtonShape): string {
  if (shape === 'pill') return 'pill';
  return 'rectangular';
}

function getGisSize(size: ButtonSize): string {
  if (size === 'compact') return 'small';
  if (size === 'large') return 'large';
  return 'medium';
}

export function generateCode(stack: StackKey, config: ButtonConfig): string {
  const clientId = sanitizeClientId(config.clientId);
  const backendUrl = sanitizeUrl(config.backendUrl, '/api/auth/google');
  const redirectUrl = sanitizeUrl(config.redirectUrl, '/dashboard');
  const radius = getBorderRadiusPx(config.shape);
  const height = getHeightPx(config.size);
  const fontSize = getFontSizePx(config.size);
  const padX = getPaddingX(config.size);
  const palette = getThemeStyles(config.theme);
  const widthCss = config.fullWidth ? '100%' : 'auto';
  const flutterRadius = config.shape === 'pill' ? '999' : config.shape === 'square' ? '4' : '8';
  const flutterHeight = config.size === 'compact' ? '36' : config.size === 'large' ? '48' : '42';

  if (stack === 'embed') {
    return `<!-- Paste this block anywhere in your website (WordPress, PHP, Blogger, Webflow, HTML) -->
<div id="gauth-container">
  <button type="button" id="gauth-btn" aria-label="${config.label}">
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
    <span id="gauth-label">${config.label}</span>
  </button>
  <p id="gauth-error" style="display:none;margin:8px 0 0;color:#dc2626;font-size:13px;"></p>
</div>

<style>
  #gauth-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    width: ${widthCss};
    height: ${height};
    padding: 0 ${padX};
    border-radius: ${radius};
    border: 1px solid ${palette.border};
    background: ${palette.bg};
    color: ${palette.color};
    font: 500 ${fontSize}/1 system-ui, -apple-system, sans-serif;
    cursor: pointer;
    transition: background-color 150ms ease, box-shadow 150ms ease;
  }
  #gauth-btn:hover { background: ${palette.hoverBg}; }
  #gauth-btn:disabled { opacity: 0.65; cursor: not-allowed; }
</style>

<script>
  (function () {
    const CLIENT_ID = '${clientId}';
    const BACKEND_URL = '${backendUrl}';
    const REDIRECT_URL = '${redirectUrl}';
    const btn = document.getElementById('gauth-btn');
    const label = document.getElementById('gauth-label');
    const errorEl = document.getElementById('gauth-error');

    function showError(msg) {
      errorEl.textContent = msg;
      errorEl.style.display = 'block';
    }

    function loadGoogleSdk() {
      return new Promise((resolve, reject) => {
        if (window.google && window.google.accounts) return resolve();
        const s = document.createElement('script');
        s.src = 'https://accounts.google.com/gsi/client';
        s.async = true;
        s.defer = true;
        s.onload = resolve;
        s.onerror = () => reject(new Error('Could not load Google Sign-In script.'));
        document.head.appendChild(s);
      });
    }

    async function handleSuccess(idToken) {
      // Optional hook: define window.onGoogleAuthSuccess = (data) => { ... } on your page
      const res = await fetch(BACKEND_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ idToken }),
      });
      if (!res.ok) throw new Error('Server could not verify Google login.');
      const data = await res.json();
      if (typeof window.onGoogleAuthSuccess === 'function') {
        window.onGoogleAuthSuccess(data);
      } else {
        window.location.href = REDIRECT_URL;
      }
    }

    btn.addEventListener('click', async () => {
      errorEl.style.display = 'none';
      btn.disabled = true;
      label.textContent = 'Connecting...';
      try {
        await loadGoogleSdk();
        window.google.accounts.id.initialize({
          client_id: CLIENT_ID,
          callback: async (response) => {
            try {
              await handleSuccess(response.credential);
            } catch (err) {
              showError(err.message);
            } finally {
              btn.disabled = false;
              label.textContent = '${config.label}';
            }
          },
        });
        window.google.accounts.id.prompt((notification) => {
          if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
            // Fallback to OAuth2 popup if One Tap prompt is suppressed by the browser
            const tokenClient = window.google.accounts.oauth2.initTokenClient({
              client_id: CLIENT_ID,
              scope: 'openid email profile',
              callback: async (tokenRes) => {
                try {
                  if (!tokenRes.access_token) throw new Error('Sign-in cancelled.');
                  const info = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                    headers: { Authorization: 'Bearer ' + tokenRes.access_token },
                  });
                  const user = await info.json();
                  if (typeof window.onGoogleAuthSuccess === 'function') {
                    window.onGoogleAuthSuccess({ user, accessToken: tokenRes.access_token });
                  } else {
                    window.location.href = REDIRECT_URL;
                  }
                } catch (err) {
                  showError(err.message);
                } finally {
                  btn.disabled = false;
                  label.textContent = '${config.label}';
                }
              },
            });
            tokenClient.requestAccessToken();
          }
        });
      } catch (err) {
        showError(err.message);
        btn.disabled = false;
        label.textContent = '${config.label}';
      }
    });
  })();
</script>`;
  }

  if (stack === 'html') {
    return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${config.label}</title>
  <script src="https://accounts.google.com/gsi/client" async defer></script>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      font-family: system-ui, -apple-system, sans-serif;
      background: #f8f9fb;
      padding: 24px;
    }
    .google-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      width: ${widthCss};
      height: ${height};
      padding: 0 ${padX};
      border-radius: ${radius};
      border: 1px solid ${palette.border};
      background-color: ${palette.bg};
      color: ${palette.color};
      font-size: ${fontSize};
      font-weight: 500;
      cursor: pointer;
    }
    .google-btn:hover { background-color: ${palette.hoverBg}; }
  </style>
</head>
<body>
  <!-- Official auto-rendered Google button -->
  <div id="g_id_onload"
       data-client_id="${clientId}"
       data-context="signin"
       data-ux_mode="popup"
       data-callback="handleCredentialResponse"
       data-auto_prompt="false">
  </div>
  <div class="g_id_signin"
       data-type="standard"
       data-shape="${getGisShape(config.shape)}"
       data-theme="${getGisTheme(config.theme)}"
       data-text="${getGisText(config.label)}"
       data-size="${getGisSize(config.size)}"
       data-logo_alignment="left">
  </div>

  <!-- Custom-styled button -->
  <button type="button" class="google-btn" onclick="startGoogleOAuth()">
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
    <span>${config.label}</span>
  </button>

  <script>
    async function handleCredentialResponse(response) {
      const res = await fetch('${backendUrl}', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ idToken: response.credential })
      });
      if (res.ok) window.location.href = '${redirectUrl}';
    }

    function startGoogleOAuth() {
      const client = google.accounts.oauth2.initTokenClient({
        client_id: '${clientId}',
        scope: 'openid email profile',
        callback: async (tokenResponse) => {
          const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
            headers: { Authorization: 'Bearer ' + tokenResponse.access_token }
          });
          const profile = await res.json();
          console.log('Google profile:', profile);
          window.location.href = '${redirectUrl}';
        }
      });
      client.requestAccessToken();
    }
  </script>
</body>
</html>`;
  }

  if (stack === 'react-gis') {
    const tailwindWidth = config.fullWidth ? 'w-full' : 'w-auto';
    const themeClass =
      config.theme === 'dark'
        ? 'bg-[#131314] text-[#e3e3e3] border-[#8e918f] hover:bg-[#1f1f21]'
        : config.theme === 'neutral'
        ? 'bg-[#f2f2f2] text-[#1f1f1f] border-[#dadce0] hover:bg-[#e8eaed]'
        : 'bg-white text-[#1f1f1f] border-[#747775] hover:bg-[#f8f9fa]';

    const shapeClass =
      config.shape === 'pill'
        ? 'rounded-full'
        : config.shape === 'square'
        ? 'rounded'
        : 'rounded-lg';

    const sizeClass =
      config.size === 'compact'
        ? 'h-9 px-3.5 text-[13px]'
        : config.size === 'large'
        ? 'h-12 px-5 text-[15px]'
        : 'h-[42px] px-4 text-sm';

    return `import { useEffect, useRef, useState } from 'react';

interface GoogleUser {
  sub: string;
  name: string;
  email: string;
  picture?: string;
}

const GOOGLE_CLIENT_ID = '${clientId}';
const BACKEND_URL = '${backendUrl}';

declare global {
  interface Window {
    google?: {
      accounts: {
        oauth2: {
          initTokenClient: (config: {
            client_id: string;
            scope: string;
            callback: (res: { access_token?: string; error?: string }) => void;
          }) => { requestAccessToken: () => void };
        };
      };
    };
  }
}

export function GoogleSignInButton({
  onSuccess,
  onError,
}: {
  onSuccess: (user: GoogleUser, accessToken: string) => void;
  onError?: (message: string) => void;
}) {
  const [loading, setLoading] = useState(false);
  const loadedRef = useRef(false);

  useEffect(() => {
    if (loadedRef.current || document.getElementById('google-gsi-sdk')) return;
    const script = document.createElement('script');
    script.id = 'google-gsi-sdk';
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      loadedRef.current = true;
    };
    document.head.appendChild(script);
  }, []);

  const handleClick = () => {
    const oauth2 = window.google?.accounts.oauth2;
    if (!oauth2) {
      onError?.('Google Sign-In is still loading. Try again.');
      return;
    }

    setLoading(true);
    const client = oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: 'openid email profile',
      callback: async (tokenRes) => {
        try {
          if (tokenRes.error || !tokenRes.access_token) {
            throw new Error(tokenRes.error ?? 'Sign-in cancelled');
          }
          const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
            headers: { Authorization: \`Bearer \${tokenRes.access_token}\` },
          });
          if (!res.ok) throw new Error('Failed to fetch Google profile');
          const user = (await res.json()) as GoogleUser;

          // Optionally exchange/verify token with your backend:
          await fetch(BACKEND_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ accessToken: tokenRes.access_token }),
          }).catch(() => undefined);

          onSuccess(user, tokenRes.access_token);
        } catch (err) {
          onError?.(err instanceof Error ? err.message : 'Google sign-in failed');
        } finally {
          setLoading(false);
        }
      },
    });

    client.requestAccessToken();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className="${tailwindWidth} inline-flex items-center justify-center gap-3 ${sizeClass} ${shapeClass} border ${themeClass} font-medium transition-colors cursor-pointer disabled:opacity-60"
    >
      <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
      </svg>
      <span>{loading ? 'Connecting...' : '${config.label}'}</span>
    </button>
  );
}`;
  }

  if (stack === 'react-firebase') {
    const tailwindWidth = config.fullWidth ? 'w-full' : 'w-auto';
    const shapeClass =
      config.shape === 'pill'
        ? 'rounded-full'
        : config.shape === 'square'
        ? 'rounded'
        : 'rounded-lg';
    const sizeClass =
      config.size === 'compact'
        ? 'h-9 px-3.5 text-[13px]'
        : config.size === 'large'
        ? 'h-12 px-5 text-[15px]'
        : 'h-[42px] px-4 text-sm';

    return `// npm install firebase
import { useEffect, useState } from 'react';
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export function useGoogleAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const signInWithGoogle = async () => {
    const result = await signInWithPopup(auth, googleProvider);
    const idToken = await result.user.getIdToken();
    return { user: result.user, idToken };
  };

  const logout = () => signOut(auth);

  return { user, loading, signInWithGoogle, logout };
}

export function AuthCard() {
  const { user, loading, signInWithGoogle, logout } = useGoogleAuth();
  const [error, setError] = useState<string | null>(null);

  if (loading) return <p>Checking session...</p>;

  if (user) {
    return (
      <div className="flex items-center gap-3">
        {user.photoURL && (
          <img
            src={user.photoURL}
            alt={user.displayName ?? 'Profile'}
            referrerPolicy="no-referrer"
            className="h-10 w-10 rounded-full"
          />
        )}
        <div>
          <p className="font-medium">{user.displayName}</p>
          <p className="text-sm text-slate-500">{user.email}</p>
        </div>
        <button type="button" onClick={logout} className="ml-auto text-sm underline">
          Sign out
        </button>
      </div>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={async () => {
          setError(null);
          try {
            await signInWithGoogle();
            window.location.href = '${redirectUrl}';
          } catch (err) {
            setError(err instanceof Error ? err.message : 'Sign-in failed');
          }
        }}
        className="${tailwindWidth} inline-flex items-center justify-center gap-3 ${sizeClass} ${shapeClass} border border-slate-300 bg-white text-slate-900 font-medium hover:bg-slate-50"
      >
        <span>${config.label}</span>
      </button>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}`;
  }

  if (stack === 'flutter') {
    return `// pubspec.yaml -> add: google_sign_in: ^6.2.1 and http: ^1.2.2
import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:google_sign_in/google_sign_in.dart';
import 'package:http/http.dart' as http;

class GoogleSignInButton extends StatefulWidget {
  const GoogleSignInButton({
    super.key,
    required this.onSignedIn,
    this.onError,
  });

  final void Function(Map<String, dynamic> user) onSignedIn;
  final void Function(String message)? onError;

  @override
  State<GoogleSignInButton> createState() => _GoogleSignInButtonState();
}

class _GoogleSignInButtonState extends State<GoogleSignInButton> {
  final GoogleSignIn _googleSignIn = GoogleSignIn(
    scopes: ['email', 'profile'],
    serverClientId: '${clientId}',
  );

  bool _loading = false;

  Future<void> _handleSignIn() async {
    setState(() => _loading = true);
    try {
      final account = await _googleSignIn.signIn();
      if (account == null) return; // User cancelled

      final auth = await account.authentication;
      final idToken = auth.idToken;
      if (idToken == null) throw Exception('Missing Google ID token.');

      // Verify ID token on your backend
      final response = await http.post(
        Uri.parse('${backendUrl.startsWith('http') ? backendUrl : `https://your-domain.com${backendUrl}`}'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({'idToken': idToken}),
      );

      if (response.statusCode != 200) {
        throw Exception('Server verification failed.');
      }

      final data = jsonDecode(response.body) as Map<String, dynamic>;
      widget.onSignedIn(data);
    } catch (e) {
      widget.onError?.(e.toString());
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: ${config.fullWidth ? 'double.infinity' : 'null'},
      height: ${flutterHeight},
      child: OutlinedButton(
        onPressed: _loading ? null : _handleSignIn,
        style: OutlinedButton.styleFrom(
          backgroundColor: const Color(${config.theme === 'dark' ? '0xFF131314' : config.theme === 'neutral' ? '0xFFF2F2F2' : '0xFFFFFFFF'}),
          foregroundColor: const Color(${config.theme === 'dark' ? '0xFFE3E3E3' : '0xFF1F1F1F'}),
          side: const BorderSide(color: Color(${config.theme === 'dark' ? '0xFF8E918F' : '0xFF747775'})),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(${flutterRadius}),
          ),
        ),
        child: Text(
          _loading ? 'Connecting...' : '${config.label}',
          style: const TextStyle(fontWeight: FontWeight.w500),
        ),
      ),
    );
  }
}`;
  }

  if (stack === 'react-native') {
    const rnHeight = config.size === 'compact' ? 36 : config.size === 'large' ? 48 : 42;
    const rnRadius = config.shape === 'pill' ? 999 : config.shape === 'square' ? 4 : 8;
    const rnBg = config.theme === 'dark' ? '#131314' : config.theme === 'neutral' ? '#F2F2F2' : '#FFFFFF';
    const rnText = config.theme === 'dark' ? '#E3E3E3' : '#1F1F1F';
    const rnBorder = config.theme === 'dark' ? '#8E918F' : '#747775';

    return `// npm install @react-native-google-signin/google-signin
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

const WEB_CLIENT_ID = '${clientId}';
const BACKEND_URL = '${backendUrl.startsWith('http') ? backendUrl : `https://your-domain.com${backendUrl}`}';

export function GoogleSignInNative({
  onSuccess,
  onError,
}: {
  onSuccess: (data: unknown) => void;
  onError?: (message: string) => void;
}) {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: WEB_CLIENT_ID,
      offlineAccess: false,
    });
  }, []);

  const handlePress = async () => {
    setLoading(true);
    try {
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();
      const idToken = response.data?.idToken;
      if (!idToken) throw new Error('Missing Google ID token');

      const res = await fetch(BACKEND_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      });
      if (!res.ok) throw new Error('Backend verification failed');
      onSuccess(await res.json());
    } catch (err) {
      onError?.(err instanceof Error ? err.message : 'Google sign-in failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={loading}
      style={styles.button}
      accessibilityRole="button"
    >
      {loading ? (
        <ActivityIndicator color="${config.theme === 'dark' ? '#E3E3E3' : '#1A73E8'}" />
      ) : (
        <Text style={styles.label}>${config.label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '${config.fullWidth ? '100%' : 'auto'}',
    height: ${rnHeight},
    paddingHorizontal: 18,
    borderRadius: ${rnRadius},
    borderWidth: 1,
    borderColor: '${rnBorder}',
    backgroundColor: '${rnBg}',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: '${rnText}',
    fontSize: 14,
    fontWeight: '500',
  },
});`;
  }

  return `// npm install express google-auth-library cors dotenv
import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { OAuth2Client } from 'google-auth-library';

const app = express();
app.use(express.json());
app.use(cors({ origin: process.env.APP_URL, credentials: true }));

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID ?? '${clientId}';
const oauthClient = new OAuth2Client(GOOGLE_CLIENT_ID);

app.post('${backendUrl.startsWith('/') ? backendUrl : '/api/auth/google'}', async (req, res) => {
  const { idToken } = req.body as { idToken?: string };

  if (!idToken || typeof idToken !== 'string') {
    return res.status(400).json({ error: 'Missing Google ID token' });
  }

  try {
    const ticket = await oauthClient.verifyIdToken({
      idToken,
      audience: GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    if (!payload || !payload.email_verified) {
      return res.status(401).json({ error: 'Unverified Google account' });
    }

    // Create or fetch the user record in your database using payload.sub
    const user = {
      googleId: payload.sub,
      email: payload.email,
      name: payload.name,
      picture: payload.picture,
    };

    // Set an HttpOnly, Secure session cookie or return your signed JWT here
    return res.status(200).json({ user, redirectTo: '${redirectUrl}' });
  } catch {
    return res.status(401).json({ error: 'Invalid or expired Google ID token' });
  }
});

app.listen(3000, () => {
  console.log('Auth server running on http://localhost:3000');
});`;
}
