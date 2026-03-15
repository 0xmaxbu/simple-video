## ADDED Requirements

### Requirement: screenshot 命令基本功能
用户能够通过命令行指定 URL 和目标文字，使用 Playwright 打开页面并对定位到的元素进行截图。

#### Scenario: 基本截图成功
- **WHEN** 用户执行 `screenshot https://example.com "Example Domain"`
- **THEN** 程序打开页面，找到包含 "Example Domain" 的元素，并对该元素进行截图，保存至 `./screenshot.png`

#### Scenario: 指定输出路径
- **WHEN** 用户执行 `screenshot https://example.com "Example Domain" -o ./custom.png`
- **THEN** 截图保存至 `./custom.png`

#### Scenario: 指定 CSS 选择器范围
- **WHEN** 用户执行 `screenshot https://example.com "Example Domain" -s "main"`
- **THEN** 程序只在 `main` 元素范围内搜索包含指定文字的元素

#### Scenario: 自定义超时时间
- **WHEN** 用户执行 `screenshot https://example.com "Example Domain" -t 60000`
- **THEN** 程序等待元素出现的超时时间设置为 60000 毫秒

### Requirement: 命令行参数验证
CLI 必须对用户输入进行验证，提供清晰的错误提示。

#### Scenario: 缺少必需参数
- **WHEN** 用户执行 `screenshot` 不带任何参数
- **THEN** 程序显示帮助信息，说明必需参数

#### Scenario: 无效的 URL 格式
- **WHEN** 用户执行 `screenshot not-a-url "text"`
- **THEN** 程序显示错误 "无效的 URL 格式"

### Requirement: 错误处理
程序能够妥善处理各种异常情况。

#### Scenario: 页面加载超时
- **WHEN** 用户指定的 URL 无法访问或加载超时
- **THEN** 程序显示错误 "页面加载超时" 并退出

#### Scenario: 目标元素未找到
- **WHEN** 页面上不存在包含指定文字的元素
- **THEN** 程序显示错误 "未找到包含指定文字的元素" 并退出

#### Scenario: 截图保存失败
- **WHEN** 指定输出路径的目录不存在或无写权限
- **THEN** 程序显示错误 "无法保存截图到指定路径" 并退出

### Requirement: 帮助信息
用户能够查看命令的帮助文档。

#### Scenario: 查看帮助信息
- **WHEN** 用户执行 `screenshot -h` 或 `screenshot --help`
- **THEN** 程序显示命令用法、参数说明、选项说明
