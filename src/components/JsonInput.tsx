import { useState, useCallback } from 'react';
import { formatJson, isValidJson } from '../lib/formatter';

interface JsonInputProps {
  value: string;
  onChange: (value: string) => void;
}

const SAMPLE_JSON = `{
  "name": "张三",
  "age": 25,
  "email": "zhangsan@example.com",
  "isActive": true,
  "address": {
    "street": "人民路123号",
    "city": "上海",
    "zipCode": "200000"
  },
  "hobbies": ["编程", "阅读", "游泳"],
  "projects": [
    {
      "name": "Project A",
      "status": "active",
      "technologies": ["React", "TypeScript"]
    }
  ]
}`;

export function JsonInput({ value, onChange }: JsonInputProps) {
  const [isValid, setIsValid] = useState(true);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    onChange(newValue);
    if (newValue.trim()) {
      setIsValid(isValidJson(newValue));
    } else {
      setIsValid(true);
    }
  }, [onChange]);

  const handleFormat = useCallback(() => {
    if (isValidJson(value)) {
      onChange(formatJson(value));
    }
  }, [value, onChange]);

  const handleLoadSample = useCallback(() => {
    onChange(SAMPLE_JSON);
    setIsValid(true);
  }, [onChange]);

  const handleClear = useCallback(() => {
    onChange('');
    setIsValid(true);
  }, [onChange]);

  const handlePaste = useCallback(async () => {
    try {
      const text = await navigator.clipboard.readText();
      onChange(text);
      if (text.trim()) {
        setIsValid(isValidJson(text));
      }
    } catch {
      // Clipboard API not available
    }
  }, [onChange]);

  return (
    <div className="glass-card p-4 sm:p-6 animate-fade-in h-full flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-medium text-dark-600 dark:text-dark-300">
          JSON 输入
        </h2>
        <div className="flex items-center gap-2">
          {!isValid && (
            <span className="text-xs text-red-500">无效的 JSON</span>
          )}
          <button onClick={handleLoadSample}
            className="px-2 py-1 text-xs rounded bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors">
            示例
          </button>
          <button onClick={handlePaste}
            className="px-2 py-1 text-xs rounded bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors">
            粘贴
          </button>
          <button onClick={handleFormat}
            disabled={!isValid || !value.trim()}
            className="px-2 py-1 text-xs rounded bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors disabled:opacity-50">
            格式化
          </button>
          {value && (
            <button onClick={handleClear}
              className="px-2 py-1 text-xs rounded bg-dark-100 dark:bg-dark-800 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">
              清空
            </button>
          )}
        </div>
      </div>

      <textarea
        value={value}
        onChange={handleChange}
        placeholder="在此粘贴或输入 JSON..."
        className={`flex-1 min-h-[300px] w-full p-4 rounded-lg bg-dark-50 dark:bg-dark-900 border ${
          isValid
            ? 'border-dark-200 dark:border-dark-700 focus:border-primary-500 dark:focus:border-primary-400'
            : 'border-red-300 dark:border-red-700 focus:border-red-500 dark:focus:border-red-400'
        } focus:ring-2 focus:ring-primary-500/20 outline-none resize-y font-mono text-sm leading-relaxed text-dark-800 dark:text-dark-200 placeholder-dark-400 dark:placeholder-dark-600 transition-all`}
        spellCheck={false}
      />
    </div>
  );
}