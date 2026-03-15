# AGENTS.md - simple-video CLI

## Project Overview

- **Type**: Node.js + TypeScript CLI 工具
- **Core Feature**: 使用 Playwright 打开网页，定位指定文字后截图
- **Extensible**: 预留后续命令扩展

---

## Commands

### 1. screenshot

```bash
screenshot <url> <text> [options]
```

**功能**: 打开指定 URL，定位包含指定文字的元素，截图保存

**参数**:
- `url` - 目标网页地址 (必需)
- `text` - 要定位的文字内容 (必需)

**选项**:
- `-o, --output <path>` - 输出文件路径 (默认: `./screenshot.png`)
- `-s, --selector <selector>` - CSS 选择器限定范围
- `-t, --timeout <ms>` - 等待超时 (默认: 30000)
- `-h, --help` - 显示帮助

**示例**:
```bash
simple-video screenshot https://example.com "立即登录"
simple-video screenshot https://example.com "提交按钮" -o ./result.png
```

---

## Agent 配置

### Task Categories

| Category | Model | Use Case |
|----------|-------|----------|
| `quick` | Haiku | 简单修改、配置更新 |
| `visual-engineering` | Sonnet | UI/前端相关 |
| `ultrabrain` | Opus | 复杂逻辑、架构决策 |
| `deep` | Sonnet | 深度研究、复杂实现 |
| `artistry` | Opus | 创造性解决方案 |

### Skills

```json
{
  "load_skills": [
    "playwright-cli",
    "frontend-ui-ux",
    "backend-patterns"
  ]
}
```

---

## Development Guidelines

### 项目结构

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

### 技术栈

- **Runtime**: Node.js 18+
- **Language**: TypeScript 5.x
- **CLI**: commander.js
- **Browser**: Playwright

### 依赖规范

```json
{
  "dependencies": {
    "commander": "^11.x",
    "playwright": "^1.40.x"
  },
  "devDependencies": {
    "typescript": "^5.3.x",
    "@types/node": "^20.x"
  }
}
```

---

## Verification

### 测试命令

```bash
# 单元测试
npm test

# 构建验证
npm run build

# 类型检查
npx tsc --noEmit
```

### 验收标准

1. CLI 命令可正常执行
2. screenshot 命令能正确打开页面并截图
3. 输出文件包含指定文字内容
4. 错误处理完善 (网络超时、元素未找到等)

<!-- BEGIN BEADS INTEGRATION -->
## Issue Tracking with bd (beads)

**IMPORTANT**: This project uses **bd (beads)** for ALL issue tracking. Do NOT use markdown TODOs, task lists, or other tracking methods.

### Why bd?

- Dependency-aware: Track blockers and relationships between issues
- Git-friendly: Dolt-powered version control with native sync
- Agent-optimized: JSON output, ready work detection, discovered-from links
- Prevents duplicate tracking systems and confusion

### Quick Start

**Check for ready work:**

```bash
bd ready --json
```

**Create new issues:**

```bash
bd create "Issue title" --description="Detailed context" -t bug|feature|task -p 0-4 --json
bd create "Issue title" --description="What this issue is about" -p 1 --deps discovered-from:bd-123 --json
```

**Claim and update:**

```bash
bd update <id> --claim --json
bd update bd-42 --priority 1 --json
```

**Complete work:**

```bash
bd close bd-42 --reason "Completed" --json
```

### Issue Types

- `bug` - Something broken
- `feature` - New functionality
- `task` - Work item (tests, docs, refactoring)
- `epic` - Large feature with subtasks
- `chore` - Maintenance (dependencies, tooling)

### Priorities

- `0` - Critical (security, data loss, broken builds)
- `1` - High (major features, important bugs)
- `2` - Medium (default, nice-to-have)
- `3` - Low (polish, optimization)
- `4` - Backlog (future ideas)

### Workflow for AI Agents

1. **Check ready work**: `bd ready` shows unblocked issues
2. **Claim your task atomically**: `bd update <id> --claim`
3. **Work on it**: Implement, test, document
4. **Discover new work?** Create linked issue:
   - `bd create "Found bug" --description="Details about what was found" -p 1 --deps discovered-from:<parent-id>`
5. **Complete**: `bd close <id> --reason "Done"`

### Auto-Sync

bd automatically syncs via Dolt:

- Each write auto-commits to Dolt history
- Use `bd dolt push`/`bd dolt pull` for remote sync
- No manual export/import needed!

### Important Rules

- ✅ Use bd for ALL task tracking
- ✅ Always use `--json` flag for programmatic use
- ✅ Link discovered work with `discovered-from` dependencies
- ✅ Check `bd ready` before asking "what should I work on?"
- ❌ Do NOT create markdown TODO lists
- ❌ Do NOT use external issue trackers
- ❌ Do NOT duplicate tracking systems

For more details, see README.md and docs/QUICKSTART.md.

## Landing the Plane (Session Completion)

**When ending a work session**, you MUST complete ALL steps below. Work is NOT complete until `git push` succeeds.

**MANDATORY WORKFLOW:**

1. **File issues for remaining work** - Create issues for anything that needs follow-up
2. **Run quality gates** (if code changed) - Tests, linters, builds
3. **Update issue status** - Close finished work, update in-progress items
4. **PUSH TO REMOTE** - This is MANDATORY:
   ```bash
   git pull --rebase
   bd sync
   git push
   git status  # MUST show "up to date with origin"
   ```
5. **Clean up** - Clear stashes, prune remote branches
6. **Verify** - All changes committed AND pushed
7. **Hand off** - Provide context for next session

**CRITICAL RULES:**
- Work is NOT complete until `git push` succeeds
- NEVER stop before pushing - that leaves work stranded locally
- NEVER say "ready to push when you are" - YOU must push
- If push fails, resolve and retry until it succeeds

<!-- END BEADS INTEGRATION -->
