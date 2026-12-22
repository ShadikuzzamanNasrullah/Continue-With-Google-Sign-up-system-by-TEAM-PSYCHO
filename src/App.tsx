import { Check, Copy, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  CODE_TABS,
  generateCode,
  type ButtonConfig,
  type ButtonLabel,
  type ButtonShape,
  type ButtonSize,
  type ButtonTheme,
  type StackKey,
} from './codeTemplates';
import { CodeViewer } from './components/CodeViewer';
import { GoogleButtonPreview } from './components/GoogleButtonPreview';

const DEFAULT_CONFIG: ButtonConfig = {
  label: 'Continue with Google',
  theme: 'light',
  shape: 'rounded',
  size: 'standard',
  fullWidth: true,
  clientId: '',
  backendUrl: '',
  redirectUrl: '',
};

const LABEL_OPTIONS: ButtonLabel[] = [
  'Continue with Google',
  'Sign in with Google',
  'Sign up with Google',
  'Sign in',
];

const THEME_OPTIONS: { value: ButtonTheme; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'neutral', label: 'Neutral' },
];

const SHAPE_OPTIONS: { value: ButtonShape; label: string }[] = [
  { value: 'rounded', label: 'Rounded' },
  { value: 'pill', label: 'Pill' },
  { value: 'square', label: 'Square' },
];

const SIZE_OPTIONS: { value: ButtonSize; label: string }[] = [
  { value: 'compact', label: 'Compact' },
  { value: 'standard', label: 'Standard' },
  { value: 'large', label: 'Large' },
];

const SETUP_STEPS = {
  en: [
    {
      index: '01',
      title: 'Create OAuth Client ID (Web & Mobile)',
      body: 'In Google Cloud Console > APIs & Services > Credentials, create a Web application Client ID for websites (and Android / iOS Client IDs if publishing a native mobile app).',
    },
    {
      index: '02',
      title: 'Register Domains or Package IDs',
      body: 'For websites, add http://localhost:3000 and your live HTTPS domain under Authorized JavaScript origins. For Android add your SHA-1 fingerprint; for iOS add your Bundle ID.',
    },
    {
      index: '03',
      title: 'Drop the Code & Verify Server-Side',
      body: 'Paste the Universal Embed into any site (WordPress, PHP, Blogger, Webflow, HTML) or use the React, Flutter, or React Native tab. Always verify the ID token on your backend.',
    },
  ],
  bn: [
    {
      index: '01',
      title: 'OAuth Client ID তৈরি করুন (Web ও Mobile)',
      body: 'Google Cloud Console > APIs & Services > Credentials এ গিয়ে ওয়েবসাইটের জন্য Web application Client ID তৈরি করুন। মোবাইল অ্যাপের জন্য Android (SHA-1) বা iOS Client ID যোগ করুন।',
    },
    {
      index: '02',
      title: 'ডোমেইন বা অ্যাপ আইডি যুক্ত করুন',
      body: 'ওয়েবসাইটের জন্য Authorized JavaScript origins এ http://localhost:3000 এবং আপনার লাইভ HTTPS ডোমেইন দিন। Android এ package name ও SHA-1 এবং iOS এ Bundle ID দিন।',
    },
    {
      index: '03',
      title: 'যে কোনো সাইট বা অ্যাপে কোডটি বসান',
      body: 'WordPress, PHP, Blogger, Webflow বা HTML সাইটে Universal Embed পেস্ট করুন, অথবা React, Flutter বা React Native ট্যাব ব্যবহার করুন। নিরাপত্তার জন্য সার্ভারে ID token যাচাই করুন।',
    },
  ],
};

export default function App() {
  const [config, setConfig] = useState<ButtonConfig>(DEFAULT_CONFIG);
  const [activeStack, setActiveStack] = useState<StackKey>('embed');
  const [stageBg, setStageBg] = useState<'light' | 'dark'>('light');
  const [guideLang, setGuideLang] = useState<'en' | 'bn'>('en');
  const [previewLoading, setPreviewLoading] = useState(false);
  const [previewNote, setPreviewNote] = useState<string | null>(null);
  const [headerCopied, setHeaderCopied] = useState(false);

  const activeTab = useMemo(
    () => CODE_TABS.find((t) => t.key === activeStack) ?? CODE_TABS[0],
    [activeStack]
  );

  const generatedCode = useMemo(
    () => generateCode(activeStack, config),
    [activeStack, config]
  );

  const handleCopyActive = async () => {
    try {
      await navigator.clipboard.writeText(generatedCode);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = generatedCode;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setHeaderCopied(true);
    window.setTimeout(() => setHeaderCopied(false), 1800);
  };

  const handlePreviewClick = () => {
    setPreviewLoading(true);
    setPreviewNote(null);
    window.setTimeout(() => {
      setPreviewLoading(false);
      const clientReady = config.clientId.trim().length > 0;
      setPreviewNote(
        clientReady
          ? 'Preview only: in your live site, this opens the Google account chooser for your Client ID and returns an ID token to your callback.'
          : 'Preview only: paste your Google Client ID, copy the generated code below, and run it on an authorized domain to open the real Google popup.'
      );
    }, 650);
  };

  const handleReset = () => {
    setConfig(DEFAULT_CONFIG);
    setStageBg('light');
    setPreviewNote(null);
  };

  const updateConfig = <K extends keyof ButtonConfig>(key: K, value: ButtonConfig[K]) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
    if (key === 'theme') {
      setStageBg(value === 'dark' ? 'dark' : 'light');
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb] text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-3.5">
          <a
            href="#builder"
            className="text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Google Auth Code
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a
              href="#builder"
              className="transition-colors hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              Builder
            </a>
            <a
              href="#code"
              className="transition-colors hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              Source Code
            </a>
            <a
              href="#setup"
              className="transition-colors hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              Setup Guide
            </a>
          </nav>

          <button
            type="button"
            onClick={handleCopyActive}
            className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-4 text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8] ${
              headerCopied ? 'bg-emerald-600' : 'bg-[#1a73e8] hover:bg-[#1557b0]'
            }`}
          >
            {headerCopied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy Code
              </>
            )}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-6 py-10 md:py-12">
        <section id="builder" className="scroll-mt-20">
          <div className="mb-8 max-w-2xl">
            <h1 className="text-[clamp(1.85rem,3.4vw,2.6rem)] font-bold leading-tight tracking-tight text-slate-900 [text-wrap:balance]">
              Continue with Google code builder
            </h1>
            <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
              Drop-in Continue with Google code for any website or mobile app — WordPress, HTML, React, Firebase, Node.js, Flutter, and React Native.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
            <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-slate-900">Button configuration</h2>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 transition-colors hover:text-slate-900 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Reset
                </button>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="button-label" className="block text-xs font-medium text-slate-600">
                  Label text
                </label>
                <select
                  id="button-label"
                  value={config.label}
                  onChange={(e) => updateConfig('label', e.target.value as ButtonLabel)}
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 transition-colors focus:border-[#1a73e8] focus:outline-none"
                >
                  {LABEL_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-slate-600">Theme</span>
                <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1">
                  {THEME_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => updateConfig('theme', opt.value)}
                      className={`h-8 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        config.theme === opt.value
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-slate-600">Shape</span>
                <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1">
                  {SHAPE_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => updateConfig('shape', opt.value)}
                      className={`h-8 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        config.shape === opt.value
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-slate-600">Size</span>
                <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1">
                  {SIZE_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => updateConfig('size', opt.value)}
                      className={`h-8 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        config.size === opt.value
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex cursor-pointer items-center justify-between pt-1">
                <span className="text-xs font-medium text-slate-700">Full width button</span>
                <input
                  type="checkbox"
                  checked={config.fullWidth}
                  onChange={(e) => updateConfig('fullWidth', e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-[#1a73e8] accent-[#1a73e8]"
                />
              </label>

              <div className="border-t border-slate-100 pt-4 space-y-3">
                <div className="space-y-1.5">
                  <label htmlFor="client-id" className="block text-xs font-medium text-slate-600">
                    Google OAuth Client ID
                  </label>
                  <input
                    id="client-id"
                    type="text"
                    value={config.clientId}
                    onChange={(e) => updateConfig('clientId', e.target.value)}
                    placeholder="123456-abc.apps.googleusercontent.com"
                    className="h-9 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#1a73e8] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  <div className="space-y-1">
                    <label htmlFor="backend-url" className="block text-xs font-medium text-slate-600">
                      Backend verify URL (optional)
                    </label>
                    <input
                      id="backend-url"
                      type="text"
                      value={config.backendUrl}
                      onChange={(e) => updateConfig('backendUrl', e.target.value)}
                      placeholder="/api/auth/google"
                      className="h-9 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#1a73e8] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="redirect-url" className="block text-xs font-medium text-slate-600">
                      Redirect after login (optional)
                    </label>
                    <input
                      id="redirect-url"
                      type="text"
                      value={config.redirectUrl}
                      onChange={(e) => updateConfig('redirectUrl', e.target.value)}
                      placeholder="/dashboard"
                      className="h-9 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#1a73e8] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`flex flex-col justify-between rounded-xl border p-6 transition-colors duration-200 ${
                stageBg === 'dark'
                  ? 'border-slate-800 bg-[#0f172a] text-slate-100'
                  : 'border-slate-200 bg-white text-slate-900'
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <span
                  className={`text-xs font-medium ${
                    stageBg === 'dark' ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  Live preview · {config.theme} theme · {config.shape}
                </span>

                <div
                  className={`inline-flex items-center gap-1 rounded-lg p-1 ${
                    stageBg === 'dark' ? 'bg-slate-800' : 'bg-slate-100'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setStageBg('light')}
                    className={`h-7 rounded-md px-2.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      stageBg === 'light'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Light canvas
                  </button>
                  <button
                    type="button"
                    onClick={() => setStageBg('dark')}
                    className={`h-7 rounded-md px-2.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      stageBg === 'dark'
                        ? 'bg-slate-900 text-white shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Dark canvas
                  </button>
                </div>
              </div>

              <div className="flex flex-1 flex-col items-center justify-center py-14">
                <div className="w-full max-w-[340px] text-center">
                  <p
                    className={`text-lg font-semibold tracking-tight ${
                      stageBg === 'dark' ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    Sign in to your account
                  </p>
                  <p
                    className={`mt-1.5 text-sm ${
                      stageBg === 'dark' ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    Use your Google account to continue
                  </p>

                  <div className="mt-6 flex justify-center">
                    <GoogleButtonPreview
                      config={config}
                      isLoading={previewLoading}
                      onClick={handlePreviewClick}
                    />
                  </div>

                  {previewNote && (
                    <p
                      className={`mt-4 text-xs leading-relaxed ${
                        stageBg === 'dark' ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {previewNote}
                    </p>
                  )}
                </div>
              </div>

              <div
                className={`flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-xs ${
                  stageBg === 'dark'
                    ? 'border-slate-800 text-slate-400'
                    : 'border-slate-100 text-slate-500'
                }`}
              >
                <span>Click the button above to preview its loading state.</span>
                <span className="font-mono tabular-nums">
                  {config.size === 'compact' ? '36px' : config.size === 'large' ? '48px' : '42px'} height
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="code" className="mt-14 scroll-mt-20">
          <div className="mb-4 flex flex-col gap-3">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                Source code
              </h2>
              <p className="mt-1 text-sm text-slate-600">{activeTab.summary}</p>
            </div>

            <div className="flex flex-wrap items-center gap-1 self-start rounded-lg bg-slate-200/70 p-1">
              {CODE_TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveStack(tab.key)}
                  className={`h-8 rounded-md px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeStack === tab.key
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <p className="mb-3 text-xs text-slate-500">{activeTab.meta}</p>

          <CodeViewer tab={activeTab} code={generatedCode} />
        </section>

        <section id="setup" className="mt-14 scroll-mt-20 border-t border-slate-200 pt-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                {guideLang === 'bn' ? 'সেটআপ গাইড' : 'Quick setup guide'}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {guideLang === 'bn'
                  ? 'Google Sign-In চালু করতে এই তিনটি ধাপ অনুসরণ করুন।'
                  : 'Follow these three steps in Google Cloud Console to activate sign-in.'}
              </p>
            </div>

            <div className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
              <button
                type="button"
                onClick={() => setGuideLang('en')}
                className={`h-8 rounded-md px-3 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  guideLang === 'en'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setGuideLang('bn')}
                className={`h-8 rounded-md px-3 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  guideLang === 'bn'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {SETUP_STEPS[guideLang].map((step) => (
              <div key={step.index} className="border-t border-slate-200 pt-4">
                <p className="font-mono text-xs font-medium text-[#1a73e8] tabular-nums">
                  {step.index}.
                </p>
                <h3 className="mt-1.5 text-[15px] font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-5 text-xs text-slate-500">
          <span>Google Auth Code · Ready-to-copy OAuth &amp; Identity Services templates</span>
          <span>Always verify ID tokens server-side before creating user sessions.</span>
        </div>
      </footer>
    </div>
  );
}
