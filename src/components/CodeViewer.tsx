import { Check, Copy, Download } from 'lucide-react';
import { Fragment, useMemo, useState } from 'react';
import type { CodeTabMeta } from '../codeTemplates';

interface CodeViewerProps {
  tab: CodeTabMeta;
  code: string;
}

const TOKEN_REGEX =
  /(\/\/[^\n]*|<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|`(?:\\.|[^`\\])*`|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|\b(?:import|export|from|const|let|var|function|return|async|await|try|catch|finally|if|else|new|throw|typeof|interface|type|extends|global|declare|true|false|null|undefined)\b)/g;

const KEYWORDS = new Set([
  'import',
  'export',
  'from',
  'const',
  'let',
  'var',
  'function',
  'return',
  'async',
  'await',
  'try',
  'catch',
  'finally',
  'if',
  'else',
  'new',
  'throw',
  'typeof',
  'interface',
  'type',
  'extends',
  'global',
  'declare',
  'true',
  'false',
  'null',
  'undefined',
]);

function renderHighlightedLine(line: string, lineIndex: number) {
  const parts = line.split(TOKEN_REGEX);
  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith('//') || part.startsWith('<!--') || part.startsWith('/*')) {
      return (
        <span key={`${lineIndex}-${idx}`} className="text-slate-400">
          {part}
        </span>
      );
    }
    if (
      (part.startsWith("'") && part.endsWith("'")) ||
      (part.startsWith('"') && part.endsWith('"')) ||
      (part.startsWith('`') && part.endsWith('`'))
    ) {
      return (
        <span key={`${lineIndex}-${idx}`} className="text-emerald-300">
          {part}
        </span>
      );
    }
    if (KEYWORDS.has(part)) {
      return (
        <span key={`${lineIndex}-${idx}`} className="text-sky-300">
          {part}
        </span>
      );
    }
    return <Fragment key={`${lineIndex}-${idx}`}>{part}</Fragment>;
  });
}

export function CodeViewer({ tab, code }: CodeViewerProps) {
  const [copied, setCopied] = useState(false);

  const lines = useMemo(() => code.split('\n'), [code]);
  const highlightedLines = useMemo(
    () => lines.map((line, idx) => renderHighlightedLine(line, idx)),
    [lines]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: tab.mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = tab.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0f172a]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/90 px-4 py-3">
        <div className="flex min-w-0 items-center gap-3 text-xs">
          <span className="font-mono font-medium text-slate-100 whitespace-nowrap">
            {tab.filename}
          </span>
          <span aria-hidden="true" className="text-slate-600">
            ·
          </span>
          <span className="truncate text-slate-400">
            {lines.length} lines
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800 px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8] ${
              copied
                ? 'bg-emerald-600 text-white'
                : 'bg-[#1a73e8] text-white hover:bg-[#1557b0]'
            }`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copy code
              </>
            )}
          </button>
        </div>
      </div>

      <div className="code-scroll max-h-[540px] overflow-auto px-4 py-4">
        <pre className="m-0 font-mono text-[13px] leading-6 text-slate-200">
          <code>
            {highlightedLines.map((content, idx) => (
              <div key={idx} className="flex gap-4">
                <span className="w-9 shrink-0 select-none text-right font-mono text-xs leading-6 text-slate-500 tabular-nums">
                  {idx + 1}
                </span>
                <span className="whitespace-pre">{content}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}
