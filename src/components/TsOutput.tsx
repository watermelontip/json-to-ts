import { useState, useCallback } from 'react';

interface TsOutputProps {
  code: string;
}

export function TsOutput({ code }: TsOutputProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback copy
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [code]);

  // Simple syntax highlighting
  const highlightCode = (code: string) => {
    if (!code) return '';

    return code
      .replace(/(interface|type|export|const|let|var|function|return|import|from)/g,
        '<span class="text-purple-400 dark:text-purple-300">$1</span>')
      .replace(/(string|number|boolean|any|void|null|undefined|never)/g,
        '<span class="text-blue-400 dark:text-blue-300">$1</span>')
      .replace(/(\/\/.*)/g,
        '<span class="text-gray-500 dark:text-gray-400">$1</span>')
      .replace(/('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")/g,
        '<span class="text-green-400 dark:text-green-300">$1</span>')
      .replace(/(\w+)(?=\s*[\?:])/g,
        '<span class="text-yellow-300 dark:text-yellow-200">$1</span>');
  };

  return (
    <div className="glass-card p-4 sm:p-6 animate-fade-in h-full flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-medium text-dark-600 dark:text-dark-300">
          TypeScript 输出
        </h2>
        <div className="flex items-center gap-2">
          {code && (
            <span className="text-xs text-dark-400 dark:text-dark-500">
              {code.split('\n').length} 行
            </span>
          )}
          <button
            onClick={handleCopy}
            disabled={!code}
            className={`px-3 py-1.5 text-xs rounded-lg transition-all ${
              copied
                ? 'bg-green-500 text-white'
                : 'bg-primary-500 hover:bg-primary-600 text-white disabled:opacity-50'
            }`}
          >
            {copied ? '✓ 已复制' : '复制代码'}
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-[300px] rounded-lg bg-dark-900 dark:bg-dark-950 border border-dark-700 dark:border-dark-800 overflow-auto">
        {code ? (
          <pre className="p-4 text-sm leading-relaxed">
            <code dangerouslySetInnerHTML={{ __html: highlightCode(code) }} />
          </pre>
        ) : (
          <div className="flex items-center justify-center h-full text-dark-500 dark:text-dark-600">
            <p className="text-sm">在左侧输入 JSON 后查看 TypeScript 输出</p>
          </div>
        )}
      </div>
    </div>
  );
}