# simple-video

simple-video 是一个基于 Node.js 和 Playwright 的 CLI 工具，用于打开指定网页，定位包含特定文字的元素并进行截图保存。

## Requirements

- Node.js 18+
- Playwright 及其浏览器依赖

## Installation

在项目根目录下运行以下命令进行本地安装或链接：

```bash
npm install
npm run build
npm link
```

## Usage

```bash
simple-video screenshot <url> <text> [options]
```

### Options

| Option | Description (Chinese) | Default |
|--------|-----------------------|---------|
| `-o, --output <path>` | 输出文件路径 | `./screenshot.png` |
| `-s, --selector <selector>` | CSS 选择器限定搜索范围 | - |
| `-t, --timeout <ms>` | 等待超时（毫秒） | `30000` |

### Examples

1. 基础截图：
   ```bash
   simple-video screenshot https://example.com "Example Domain"
   ```

2. 指定输出路径：
   ```bash
   simple-video screenshot https://example.com "Example Domain" -o ./result.png
   ```

3. 使用 CSS 选择器限定范围并设置超时：
   ```bash
   simple-video screenshot https://example.com "Example Domain" -s "h1" -t 5000
   ```

## Error Messages

工具在运行出错时会输出明确的中文错误提示：

- `无效的 URL 格式`: 提供的 URL 不合法或协议不支持（仅支持 http/https）。
- `页面加载超时`: 网页在指定时间内未能完成加载。
- `未找到包含指定文字的元素`: 在页面（或指定的选择器范围内）未找到包含目标文字的元素。
- `无法保存截图到指定路径`: 截图成功但保存到磁盘时失败（如路径不存在或无权限）。

## Development

```bash
# 构建项目
npm run build

# 运行测试
npm test

# 类型检查
npx tsc --noEmit
```
