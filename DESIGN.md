# JsonToTS - 产品设计文档

## 产品定位

**一句话**: 粘贴 JSON → 实时生成 TypeScript 接口

JsonToTS 是一个在线 JSON 转 TypeScript 工具，帮助开发者：
- 从 JSON 数据自动生成 TypeScript 接口
- 支持嵌套对象和数组
- 自定义接口名和导出方式
- 实时预览生成结果

## 目标用户

1. 前端开发者（API 类型定义）
2. 全栈开发者（快速创建类型）
3. TypeScript 初学者（学习接口语法）

## 核心功能（≤5）

| # | 功能 | 描述 | 参考来源 |
|---|------|------|----------|
| 1 | JSON 解析 | 解析 JSON 并推断类型 | json-to-ts |
| 2 | 实时转换 | 输入 JSON 立即生成 TypeScript | 自研 |
| 3 | 嵌套支持 | 支持深层嵌套对象和数组 | json-to-ts |
| 4 | 自定义选项 | 接口名、导出方式、可选属性 | quicktype |
| 5 | 一键复制 | 复制生成的代码到剪贴板 | 自研 |

## 页面结构

1. **输入区** — JSON 输入框 + 格式化按钮
2. **输出区** — 生成的 TypeScript 代码 + 复制按钮
3. **选项面板** — 自定义设置

## UI 设计方向

- **主题**: 深色为主，支持浅色切换
- **配色**: 蓝色系 (#3B82F6) + 紫色点缀 (#8B5CF6)
- **布局**: 左右分栏（输入 | 输出）
- **参考**: VS Code 的代码编辑器风格
- **动效**: 实时更新时平滑过渡

## 技术架构

```
JsonToTS/
├── src/
│   ├── components/
│   │   ├── JsonInput.tsx        # JSON 输入区
│   │   ├── TsOutput.tsx         # TypeScript 输出区
│   │   ├── OptionsPanel.tsx     # 选项面板
│   │   ├── Header.tsx           # 页头
│   │   └── ThemeToggle.tsx      # 主题切换
│   ├── lib/
│   │   ├── converter.ts         # JSON 转 TS 逻辑
│   │   └── formatter.ts         # JSON 格式化
│   ├── hooks/
│   │   └── useTheme.ts          # 主题 hook
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── vite.config.ts
└── tailwind.config.js
```

## 竞品对比表

| 特性 | JsonToTS (我们) | json-to-ts.com | quicktype |
|------|-----------------|----------------|-----------|
| 实时预览 | ✅ | ✅ | ❌ |
| 美观 UI | ✅ 深色主题 | ❌ 白底黑字 | 部分 |
| 嵌套支持 | ✅ | ✅ | ✅ |
| 自定义选项 | ✅ | 部分 | ✅ |
| 复制功能 | ✅ | ✅ | ✅ |
| 深浅色 | ✅ | ❌ | ❌ |
| 纯前端 | ✅ | ✅ | 部分 |
