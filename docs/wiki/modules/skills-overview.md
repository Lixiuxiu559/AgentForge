# 技能套件与分工

> 说明十四个技能的适用场景、调用策略与按需协作方式，不展开单个技能的执行步骤。

## 概述

十四个技能按需求与设计、实施与质量、协作与知识分组。先判断用户要解决的问题和交付物，再看范围和风险。每个技能都可独立使用，已有材料直接复用，没有固定前置或必跑顺序。

| 分组 | 技能 | 一句话 | 调用策略 |
|---|---|---|---|
| 需求与设计 | `grilling` | 逐题压力测试计划与决策，每题给出推荐并由用户确认共识 | 用户可调用 |
| 需求与设计 | `pm` | 梳理正式需求，交付 `prd.html` | 用户可调用 |
| 需求与设计 | `prototype` | 把页面需求按交付深度转为离线原型，可先出快速效果图，按需比较方案或引导走查 | 用户可调用 |
| 需求与设计 | `architecture-design` | 完成系统设计并交付含图示的 HTML | 用户可调用 |
| 需求与设计 | `architecture-scout` | 调查架构机会，交付 HTML 报告，允许零候选 | 仅用户主动调用 |
| 需求与设计 | `research` | 多步取证、交叉验证或比较分析，回答限定问题 | 用户可调用 |
| 需求与设计 | `test-design` | 设计业务用例与断言，交付 `test-design.html` | 用户可调用 |
| 实施与质量 | `implementation-workflow` | 跨模块、需协调、明确要求编排或高风险时组织实施，按风险验证 | 用户可调用 |
| 实施与质量 | `bug-debugging` | 定位具体故障，默认确认方案后修复，可复用限定的事先授权 | 用户可调用 |
| 实施与质量 | `diff-review` | 普通改动按三轴独立评审，明确指定单轴时只审该轴 | 用户可调用 |
| 实施与质量 | `complexity-audit` | 按明确要求或实施风险审计复杂度与覆盖率，数据充分时计算 CRAP | 用户可调用 |
| 实施与质量 | `mutation-testing` | 按明确要求或实施风险用已有突变工具审计测试有效性 | 用户可调用 |
| 协作与知识 | `wiki` | 生成并维护项目 Wiki | 用户可调用 |
| 协作与知识 | `worktree` | 创建与删除 Git worktree | 用户可调用 |

## 核心流程

```mermaid
flowchart LR
  pm["pm"] -.可选输入.-> proto["prototype"]
  pm -.可选输入.-> arch["architecture-design"]
  proto -.可选输入.-> arch
  arch -.可选输入.-> impl["implementation-workflow"]
  pm -.可选输入.-> impl
  bug["bug-debugging"] -->|多步取证| research["research"]
  bug -->|获准且需协调| impl
  impl -->|按需评审| review["diff-review"]
  impl -->|复杂度风险| cplx["complexity-audit"]
  impl -->|测试有效性| mut["mutation-testing"]
  wiki["wiki"] -.背景知识.-> impl
```

虚线表示可用材料，实线表示满足条件时的协作。生产页面文案等明确低风险单点直接做必要检查，已有离线原型的局部修改仍用 `prototype`。单文件权限变更按高风险验证。实施缺用例时在任务内补足必要验证。

### 调用策略

- 默认技能允许用户与模型调用；`architecture-scout` 只接受用户主动调用，避免模型自行发起全仓调查（[SKILL.md](../../../skills/architecture-scout/SKILL.md)）。
- DSH 侧的 `dsh-model-invocable`、`disable-model-invocation`、`user-invocable` 由桥接解释（[src/index.js](../../../src/index.js#L145)）；Codex 侧 `architecture-scout` 用 `agents/openai.yaml` 固定同样的策略；Claude Code 与 Antigravity 侧由技能说明限定只主动调用。

### 独立使用与按需协作

[调试](../../../skills/bug-debugging/SKILL.md#复现与取证)先建立证据，必要时用 `research` 调查具体问题。获准后可交给 `implementation-workflow` 组织实施，已有编排则回原流程。[实施方](../../../skills/implementation-workflow/SKILL.md#实施与验证)按风险选用改动评审、复杂度或突变审计，不默认全跑。没有伴随技能时，按相同的授权与验证要求独立完成，缺少工具如实说明限制。

正式 PRD、架构设计、原型、测试设计和架构机会报告按请求分别触发，沿用各自 HTML 交付契约。仓库只有 Markdown 不改变格式，实施也不自动补跑这些流程。`wiki` 可独立调用，其他技能不自动调度它，也不在收尾时附带 Wiki 检查。

## 关键实现

| 职责 | 位置 |
|---|---|
| 技能清单与描述 | [skills/](../../../skills) |
| 调用策略字段 | [skills/architecture-scout/SKILL.md](../../../skills/architecture-scout/SKILL.md) |
| DSH 调用策略解释 | [src/index.js](../../../src/index.js#L143) |

## 修改须知

- 改触发条件、修复授权或委派范围时，同步相关技能的 `references/evaluation-cases.md` 正反例及受影响的 Wiki 页面。
- 新增技能要同时更新四处清单的描述、`doctor` 的命名检查与版本号，见[构建与发布](../guides/release.md)。
- 改变技能的默认可调用性属于行为契约变化，按 MINOR 处理。
- 技能改名会使 `/agentforge:<旧名>` 立即失效，属于破坏性变更。

<details><summary>来源</summary>

- [skills/grilling/SKILL.md](../../../skills/grilling/SKILL.md)
- [skills/pm/SKILL.md](../../../skills/pm/SKILL.md)
- [skills/prototype/SKILL.md](../../../skills/prototype/SKILL.md)
- [skills/architecture-design/SKILL.md](../../../skills/architecture-design/SKILL.md)
- [skills/architecture-scout/SKILL.md](../../../skills/architecture-scout/SKILL.md)
- [skills/research/SKILL.md](../../../skills/research/SKILL.md)
- [skills/test-design/SKILL.md](../../../skills/test-design/SKILL.md)
- [skills/implementation-workflow/SKILL.md](../../../skills/implementation-workflow/SKILL.md)
- [skills/bug-debugging/SKILL.md](../../../skills/bug-debugging/SKILL.md)
- [skills/diff-review/SKILL.md](../../../skills/diff-review/SKILL.md)
- [skills/complexity-audit/SKILL.md](../../../skills/complexity-audit/SKILL.md)
- [skills/mutation-testing/SKILL.md](../../../skills/mutation-testing/SKILL.md)
- [skills/wiki/SKILL.md](../../../skills/wiki/SKILL.md)
- [skills/worktree/SKILL.md](../../../skills/worktree/SKILL.md)

</details>
