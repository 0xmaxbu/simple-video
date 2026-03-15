## 1. 项目初始化

- [ ] 1.1 初始化 Node.js 项目，配置 package.json
- [ ] 1.2 安装依赖：commander、playwright、typescript
- [ ] 1.3 配置 TypeScript 编译选项 (tsconfig.json)
- [ ] 1.4 创建项目目录结构

## 2. 核心代码实现

- [ ] 2.1 创建类型定义文件 `src/types/index.ts`
- [ ] 2.2 创建 Playwright 服务 `src/services/playwright.ts`
- [ ] 2.3 创建截图命令 `src/commands/screenshot.ts`
- [ ] 2.4 创建 CLI 入口文件 `src/cli.ts`
- [ ] 2.5 配置 package.json 的 bin 字段

## 3. 测试验证

- [ ] 3.1 运行 `npm run build` 验证编译通过
- [ ] 3.2 运行 `npx tsc --noEmit` 验证类型检查
- [ ] 3.3 测试 screenshot 命令基本功能
- [ ] 3.4 测试各选项参数 (-o, -s, -t)
- [ ] 3.5 测试错误处理 (缺少参数、无效 URL、元素未找到)

## 4. 文档与发布

- [ ] 4.1 完善 README.md 使用说明
- [ ] 4.2 本地测试 CLI 命令执行
