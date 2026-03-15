# Learnings & Conventions

## 2026-03-15 Initial Context

### Project
- Node.js + TypeScript CLI: `simple-video`
- Command: `screenshot <url> <text> [-o output] [-s selector] [-t timeout]`
- Tech: commander.js, Playwright 1.40.x, Node.js 18+, TypeScript 5.x

### Key Design Decisions
- Use `page.getByText()` for element location
- CSS selector can narrow scope with `-s` option
- Default output: `./screenshot.png`
- Default timeout: 30000ms
- Module type: ESM (`"type": "module"`)
- Compiled output: `dist/` directory
- Element screenshot, not full page screenshot

### Error Messages (Chinese)
- 无效的 URL 格式
- 页面加载超时
- 未找到包含指定文字的元素
- 无法保存截图到指定路径

### File Structure
```
src/cli.ts
src/commands/screenshot.ts
src/services/playwright.ts
src/types/index.ts
src/utils/logger.ts
```
