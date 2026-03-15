## Context

本项目是一款基于 Node.js + TypeScript 的 CLI 工具，使用 Playwright 实现网页截图功能。用户通过命令行指定 URL 和目标文字，工具自动打开页面、定位元素并截图保存。

## Goals / Non-Goals

**Goals:**
- 实现 `screenshot` 命令，支持 URL + 文字定位 + 截图
- 提供灵活的选项配置（输出路径、CSS 选择器、超时时间）
- 完善的错误处理（网络超时、元素未找到等）

**Non-Goals:**
- 不支持视频录制
- 不支持复杂的交互操作
- 不支持无头模式外的其他浏览器模式

## Decisions

### 1. CLI 框架选择 commander.js

**选择理由:**
- TypeScript 友好，类型定义完善
- 命令定义简洁直观
- 社区成熟，文档丰富

### 2. Playwright 版本锁定 1.40.x

**选择理由:**
- 稳定版本，API 成熟
- 社区支持广泛
- 与 Node.js 18+ 兼容良好

### 3. 元素定位策略

**方案:** 使用 `page.getByText()` 定位包含指定文字的元素

**理由:**
- Playwright 原生 API，对文字匹配支持好
- 可结合 CSS 选择器限定范围
- 失败时提供清晰的错误信息

### 4. 项目结构

```
src/
├── cli.ts           # 入口文件
├── commands/
│   └── screenshot.ts
├── services/
│   └── playwright.ts
├── types/
│   └── index.ts
└── utils/
    └── logger.ts
```

**理由:**
- 命令与业务逻辑分离，便于后续扩展
- 服务层封装 Playwright 操作
- 类型集中管理

## Risks / Trade-offs

- [风险] Playwright 浏览器下载失败 →  Mitigation: 在文档中说明需要提前安装浏览器，或在首次运行时提示用户
- [风险] 目标文字在页面上不存在 →  Mitigation: 返回清晰错误信息 "未找到包含指定文字的元素"
- [风险] 页面加载超时 →  Mitigation: 支持自定义超时时间，默认 30 秒
