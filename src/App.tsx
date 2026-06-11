import { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { JsonInput } from './components/JsonInput';
import { TsOutput } from './components/TsOutput';
import { OptionsPanel } from './components/OptionsPanel';
import type { ConvertOptions } from './components/OptionsPanel';
import { jsonToTs } from './lib/converter';

function App() {
  const [json, setJson] = useState('');
  const [options, setOptions] = useState<ConvertOptions>({
    rootName: 'RootObject',
    exportType: 'interface',
    optionalProperties: false,
    useSemicolons: true,
  });

  const tsCode = useMemo(() => {
    if (!json.trim()) return '';
    return jsonToTs(json, options);
  }, [json, options]);

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Hero section */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent mb-3">
            JSON 转 TypeScript
          </h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto">
            粘贴 JSON 数据，实时生成 TypeScript 接口定义
          </p>
        </div>

        {/* Options */}
        <div className="mb-6">
          <OptionsPanel options={options} onChange={setOptions} />
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <JsonInput value={json} onChange={setJson} />
          <TsOutput code={tsCode} />
        </div>

        {/* Features */}
        <div className="glass-card p-4 sm:p-6 mb-8 animate-fade-in">
          <h2 className="text-sm font-medium text-dark-600 dark:text-dark-300 mb-4">
            功能特点
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                <span className="text-primary-600 dark:text-primary-400">⚡</span>
              </div>
              <p className="text-xs font-medium text-dark-700 dark:text-dark-300">实时转换</p>
              <p className="text-[10px] text-dark-500 dark:text-dark-400">输入即生成</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-accent-100 dark:bg-accent-900/30 flex items-center justify-center">
                <span className="text-accent-600 dark:text-accent-400">🔄</span>
              </div>
              <p className="text-xs font-medium text-dark-700 dark:text-dark-300">嵌套支持</p>
              <p className="text-[10px] text-dark-500 dark:text-dark-400">深层对象</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <span className="text-green-600 dark:text-green-400">📋</span>
              </div>
              <p className="text-xs font-medium text-dark-700 dark:text-dark-300">一键复制</p>
              <p className="text-[10px] text-dark-500 dark:text-dark-400">快速使用</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                <span className="text-orange-600 dark:text-orange-400">🎨</span>
              </div>
              <p className="text-xs font-medium text-dark-700 dark:text-dark-300">自定义选项</p>
              <p className="text-[10px] text-dark-500 dark:text-dark-400">灵活配置</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center py-8 border-t border-dark-200 dark:border-dark-800">
          <p className="text-xs text-dark-400 dark:text-dark-500">
            JsonToTS — JSON 转 TypeScript 工具 · 数据在浏览器本地处理 ·{' '}
            <a href="https://github.com/watermelontip/json-to-ts" target="_blank" rel="noopener noreferrer"
              className="text-primary-500 hover:text-primary-400 transition-colors">
              GitHub
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;