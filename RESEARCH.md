# JsonToTS - 开源调研报告

> 调研时间: 2026-06-11

## 核心需求

开发者经常需要从 JSON 数据创建 TypeScript 接口：
- API 返回的 JSON 需要定义类型
- 配置文件需要类型安全
- 第三方 API 需要类型定义

手动编写 TypeScript 接口既繁琐又容易出错。

## 需求证据

1. **npm trends** — `json-to-ts` 每周 50K+ 下载
2. **Stack Overflow** — "JSON to TypeScript" 相关问题 10,000+
3. **VSCode 扩展** — "Paste JSON as Code" 是最受欢迎的扩展之一

## 竞品分析

### 1. json-to-ts.com
- **优势**: 在线工具，支持嵌套对象
- **不足**: UI 非常基础（白底黑字），无深色模式，无实时预览

### 2. quicktype (GitHub 11K+ stars)
- **优势**: 支持多种语言，功能强大
- **不足**: CLI 为主，web UI 复杂，不适合快速转换

### 3. VSCode "Paste JSON as Code"
- **优势**: IDE 集成，方便
- **不足**: 需要安装 VSCode，不通用

## 开源项目调研

### 1. json-to-ts (GitHub 2K+ stars)
- 将 JSON 转换为 TypeScript 接口
- **借鉴**: 转换算法

### 2. quicktype (GitHub 11K+ stars)
- 从 JSON/Schema 生成类型安全的代码
- **借鉴**: 多语言支持思路

### 3. json2ts
- JSON 到 TypeScript 定义转换器
- **借鉴**: 嵌套对象处理

## 我们的差异化

1. **实时预览** — 输入 JSON 立即看到 TypeScript
2. **美观 UI** — 深色主题，代码高亮
3. **高级选项** — 可选的接口名、导出方式、可选属性
4. **复制到剪贴板** — 一键复制生成的代码
5. **深浅色主题** — 现代 UI 设计
6. **中文支持** — 中文界面

## 技术选型

- **框架**: React + TypeScript + Vite
- **UI**: Tailwind CSS
- **JSON 解析**: 原生 JSON.parse + 自定义类型推断
- **代码高亮**: 自定义简单高亮
- **部署**: GitHub Pages
