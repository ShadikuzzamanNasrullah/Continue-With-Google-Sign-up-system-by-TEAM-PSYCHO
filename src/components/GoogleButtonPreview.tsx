import type { ButtonConfig } from '../codeTemplates';

interface GoogleButtonPreviewProps {
  config: ButtonConfig;
  isLoading: boolean;
  onClick: () => void;
}

export function GoogleButtonPreview({
  config,
  isLoading,
  onClick,
}: GoogleButtonPreviewProps) {
  const themeClasses =
    config.theme === 'dark'
      ? 'bg-[#131314] text-[#e3e3e3] border-[#8e918f] hover:bg-[#1f1f21]'
      : config.theme === 'neutral'
      ? 'bg-[#f2f2f2] text-[#1f1f1f] border-[#dadce0] hover:bg-[#e8eaed]'
      : 'bg-white text-[#1f1f1f] border-[#747775] hover:bg-[#f8f9fa]';

  const shapeClasses =
    config.shape === 'pill'
      ? 'rounded-full'
      : config.shape === 'square'
      ? 'rounded'
      : 'rounded-lg';

  const sizeClasses =
    config.size === 'compact'
      ? 'h-9 px-3.5 text-[13px]'
      : config.size === 'large'
      ? 'h-12 px-5 text-[15px]'
      : 'h-[42px] px-4 text-sm';

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isLoading}
      className={`${
        config.fullWidth ? 'w-full' : 'w-auto'
      } ${sizeClasses} ${shapeClasses} ${themeClasses} inline-flex items-center justify-center gap-3 border font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-[background-color,box-shadow,transform] duration-150 cursor-pointer active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8] disabled:opacity-70`}
    >
      {isLoading ? (
        <span
          className={`h-4 w-4 animate-spin rounded-full border-2 border-t-transparent ${
            config.theme === 'dark' ? 'border-[#e3e3e3]' : 'border-[#1a73e8]'
          }`}
          aria-hidden="true"
        />
      ) : (
        <svg className="h-[18px] w-[18px] shrink-0" viewBox="0 0 48 48" aria-hidden="true">
          <path
            fill="#EA4335"
            d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
          />
          <path
            fill="#4285F4"
            d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
          />
          <path
            fill="#FBBC05"
            d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
          />
          <path
            fill="#34A853"
            d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
          />
        </svg>
      )}
      <span>{isLoading ? 'Opening Google...' : config.label}</span>
    </button>
  );
}
