## Why

用户需要一款 CLI 工具，能够通过指定 URL 和目标文字，自动打开网页、定位元素并进行截图。这对于自动化测试、页面监控、视觉回归测试等场景非常有用。

## What Changes

- 新增 `screenshot` 命令，支持通过命令行指定 URL 和目标文字进行截图
- 支持自定义输出路径、CSS 选择器范围、等待超时等选项
- 集成 Playwright 作为浏览器自动化引擎

## Capabilities

### New Capabilities

- `screenshot-command`: 通过命令行实现网页截图功能，支持定位指定文字后截图

## Impact

- 新增 `src/commands/screenshot.ts` 命令文件
- 新增 `src/services/playwright.ts` Playwright 服务封装
- 新增 `src/types/index.ts` 类型定义
- 更新 `src/cli.ts` 入口文件注册命令
- 新增依赖：`commander`, `playwright`
