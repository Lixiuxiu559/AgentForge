# 核心概念

> 统一技能、方法真源、宿主适配、调用策略与版本开关的口径及跨宿主差异；不替代各技能的适用场景说明。

## 概述

| 概念 | 口径 | 不是什么 |
|---|---|---|
| 技能（skill） | `skills/<name>/SKILL.md`，含 frontmatter 的 `name`、`description` 与正文方法 | 不是带独立上下文的 agent 定义 |
| 方法真源 | 技能正文与 `references/`、`scripts/`，四个宿主共用同一份 | 不按宿主分叉出多套提示词 |
| 宿主适配 | 清单与桥接的差异 | 不改变技能方法本身 |
| 调用策略 | 模型可否主动调用、用户可否从命令面板调用 | 不是权限或授权机制 |
| 版本开关 | Claude Code 按 `version` 判断更新；DSH `github:` 安装按 commit | 不是所有宿主都按版本号更新 |
| 交付物 | 正式 PRD、系统设计、原型、测试设计与架构机会报告按各自契约交付；原型按深度可先给静态效果图或离线 HTML | 不因仓库只有 Markdown 而改变格式 |

## 核心流程

### 技能如何被调用

用户可以直接调用技能，如 Claude Code 的 `/agentforge:complexity-audit`、Antigravity 的 `/complexity-audit`，Codex 中用 `/skills` 或 `$` 选择，也可以直接写出技能名。模型按 `description` 区分意图和预期交付物，`architecture-scout` 只接受用户主动调用。生产页面文案等明确低风险单点工作直接做必要检查，跨模块、需协调、显式编排或高风险时才组织实施。单文件权限修改仍按高风险验证。

技能可独立使用，也能按需协作，没有强制前置。调试可借助调查取证，实施可按风险选用评审和审计。已有需求可直接实施，补测试不要求先写测试设计。明确需要正式文档时按各自 HTML 契约交付，见[技能分工](modules/skills-overview.md)。

主 Agent 需要独立上下文或并行时按条件使用宿主通用子 agent 能力。无编排器或派发能力时自行执行并说明。普通执行者复用同基线有效证据，只做分内工作、验证与回传，不拆单或越级重问。明确受托协调者可在指定范围和宿主权限内组织后续任务，派单不扩大操作授权。输入或代码变化后重验受影响项，自测与独立验收分别记录，见[委派协议](../architecture.md#委派协议)。

### 四个宿主的差异

| 宿主 | 发现方式 | 版本与更新 | 备注 |
|---|---|---|---|
| Claude Code | `.claude-plugin/` 清单，自动发现插件根的 `skills/` | `/plugin update`，按 `version` 判断 | 技能调用名带插件命名空间 |
| Codex | `.codex-plugin/plugin.json` 的 `skills: "./skills/"`，`.agents/plugins/marketplace.json` 指仓库根 | 刷新 marketplace 后更新 | `architecture-scout` 的 `agents/openai.yaml` 是策略元数据；安装后加载缓存副本 |
| Google Antigravity | `.antigravity-plugin/plugin.json` 原生清单，默认加载插件根 `skills/` | `agy plugin install` 重新安装替换副本 | `/<skill-name>` 调用；根 `AGENTS.md` 是被忽略的多平台 warning（勿移除，非安装失败） |
| DSH | npm 包装载 `src/index.js` 桥接，`dsh.bundle.patch` 挂载 | 装法决定：`link:` 直接读盘、`github:` 钉 commit、`github:…#tag` 钉标签 | 正文中的 `${CLAUDE_PLUGIN_ROOT}` 加载时展开 |

DSH 的 `github:` 安装没有版本门控：lockfile 钉具体 commit，`pnpm update` 会重解析到分支最新 commit；要稳定版本应钉 tag（[docs/releasing.md](../../docs/releasing.md)）。

### 版本与破坏性变更

- 只改正文、不改名字：PATCH。
- 新增技能或能力：MINOR。
- 重命名或删除技能：破坏性变更；`1.0.0` 之前用 MINOR 承载（[docs/releasing.md](../../docs/releasing.md)）。
- 插件名 `agentforge` 改名需要 marketplace 的 renames 字段，当前不计划改动。

## 关键实现

| 职责 | 位置 |
|---|---|
| 技能正文与方法 | [skills/](../../skills) |
| 调用策略的 DSH 实现 | [src/index.js](../../src/index.js#L145) |
| Claude Code 清单 | [.claude-plugin/plugin.json](../../.claude-plugin/plugin.json) |
| Codex 清单 | [.codex-plugin/plugin.json](../../.codex-plugin/plugin.json) |
| Antigravity 清单 | [.antigravity-plugin/plugin.json](../../.antigravity-plugin/plugin.json) |

## 修改须知

- 改技能 `description` 会改变模型触发时机；改 `name` 会破坏用户已有的调用习惯与脚本。
- 新增技能要同步四处清单的描述、命名检查与版本号，详见[构建与发布](guides/release.md)。
- 跨宿主行为不一致时，先确认是清单或桥接差异，而不是方法本身分叉；方法应始终回到 `skills/` 真源。

<details><summary>来源</summary>

- [README.md](../../README.md)
- [docs/architecture.md](../../docs/architecture.md)
- [src/index.js](../../src/index.js)
- [.claude-plugin/plugin.json](../../.claude-plugin/plugin.json)
- [.codex-plugin/plugin.json](../../.codex-plugin/plugin.json)
- [.antigravity-plugin/plugin.json](../../.antigravity-plugin/plugin.json)
- [docs/releasing.md](../../docs/releasing.md)

</details>
