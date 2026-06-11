export interface ConvertOptions {
  rootName: string;
  exportType: 'interface' | 'type';
  optionalProperties: boolean;
  useSemicolons: boolean;
}

interface OptionsPanelProps {
  options: ConvertOptions;
  onChange: (options: ConvertOptions) => void;
}

export function OptionsPanel({ options, onChange }: OptionsPanelProps) {
  const updateOption = <K extends keyof ConvertOptions>(key: K, value: ConvertOptions[K]) => {
    onChange({ ...options, [key]: value });
  };

  return (
    <div className="glass-card p-4 sm:p-6 animate-fade-in">
      <h2 className="text-sm font-medium text-dark-600 dark:text-dark-300 mb-4">
        转换选项
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Root name */}
        <div>
          <label className="block text-xs text-dark-500 dark:text-dark-400 mb-1">
            根接口名
          </label>
          <input
            type="text"
            value={options.rootName}
            onChange={(e) => updateOption('rootName', e.target.value)}
            className="w-full px-3 py-1.5 rounded-lg bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 focus:border-primary-500 dark:focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 outline-none text-sm text-dark-800 dark:text-dark-200 transition-all"
          />
        </div>

        {/* Export type */}
        <div>
          <label className="block text-xs text-dark-500 dark:text-dark-400 mb-1">
            导出类型
          </label>
          <select
            value={options.exportType}
            onChange={(e) => updateOption('exportType', e.target.value as 'interface' | 'type')}
            className="w-full px-3 py-1.5 rounded-lg bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 focus:border-primary-500 dark:focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 outline-none text-sm text-dark-800 dark:text-dark-200 transition-all"
          >
            <option value="interface">interface</option>
            <option value="type">type</option>
          </select>
        </div>

        {/* Optional properties */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="optional"
            checked={options.optionalProperties}
            onChange={(e) => updateOption('optionalProperties', e.target.checked)}
            className="w-4 h-4 rounded border-dark-300 dark:border-dark-600 text-primary-500 focus:ring-primary-500/20"
          />
          <label htmlFor="optional" className="text-xs text-dark-500 dark:text-dark-400">
            可选属性 (?)
          </label>
        </div>

        {/* Semicolons */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="semicolons"
            checked={options.useSemicolons}
            onChange={(e) => updateOption('useSemicolons', e.target.checked)}
            className="w-4 h-4 rounded border-dark-300 dark:border-dark-600 text-primary-500 focus:ring-primary-500/20"
          />
          <label htmlFor="semicolons" className="text-xs text-dark-500 dark:text-dark-400">
            使用分号 (;)
          </label>
        </div>
      </div>
    </div>
  );
}