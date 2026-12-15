# 实施、评审与审计技能

> 说明 implementation-workflow、bug-debugging、diff-review、complexity-audit、mutation-testing、worktree 的角色、触发条件与边界；不包含需求定义与项目知识维护。

## 概述

| 技能 | 什么时候用 | 输出 | 不做什么 |
|---|---|---|---|
| `implementation-workflow` | 跨模块、跨端、复杂重构、并行或依赖协调、明确要求编排或高风险改动 | 实施、集成、按风险验证与简报 | 不替用户做重大取舍 |
| `bug-debugging` | 具体错误、失败测试、偶发异常或性能回归 | 根因证据、方案及授权范围内的修复与回归 | 不把诊断扩成修复 |
| `diff-review` | 评审具体改动、提交前审查 | 三轴独立结论或明确指定轴的结果 | 不跨轴合并排名、不改代码 |
| `complexity-audit` | 明确要求复杂度分析，或实施按风险选用 | 复杂度与覆盖率风险报告 | 不改代码或测试 |
| `mutation-testing` | 明确要求突变审计，或实施按风险选用 | 存活突变体与无覆盖报告 | 不改测试、不装工具 |
| `worktree` | 创建或删除 Git worktree | 工作树与分支操作结果 | 不推送、不删分支、不自动清理 |

## 核心流程

### implementation-workflow 按需编排与风险验证

生产页面改文案、调局部样式等明确低风险的单点工作直接做必要检查。修改已有离线原型仍用 [prototype](design-skills.md#prototype围绕问题探索或细化页面)。需要编排时，先确定依赖与风险，再决定是否拆分、派发或并行。无编排器也可独立实施，缺派发工具时自行完成并说明。只需简报实际改动、验证结果和剩余风险，见[执行边界](../../../skills/implementation-workflow/SKILL.md#独立使用与已派单执行)。

| 约束 | 行为 |
|---|---|
| 任务拆分 | 一个任务一个可验收结果；同一文件只由一个并行任务负责 |
| 共享契约 | 公共接口、数据模型、类型先确定，再并行实现使用方 |
| 风险验证 | 权限、金额、状态机、公共契约和迁移即使只改一个文件也按对应风险验证。仅按风险或专项要求选择评审与审计，简记相关跳过或降级原因，见[质量门](../../../skills/implementation-workflow/references/quality-gates.md#质量门决策) |
| 失败归属 | 子任务内部错误交原实施者，集成冲突由主 Agent 解决，分别说明代码失败与环境阻塞 |
| Bug 请求 | 先核实具体症状与修复授权。已有编排时获准后回原流程，不递归重启 |

按已定需求实施不补跑上游流程，缺用例时在任务内补足。普通执行者只完成派单、验证并回报，不拆单或重复全量评审。明确受托协调者可在指定范围和宿主权限内组织后续任务。两者都复用有效证据和批准，不扩大授权或越级询问。基线、代码或输入改变后重验受影响项，区分自测与独立验收。

### bug-debugging 的证据与修复授权

从具体症状建立复现或可核对的观测，通过实验区分根因是已验证、有证据支持还是未确定。纯诊断只读。默认展示原因、证据、方案、影响和验证办法，等用户确认。已获具体批准，或用户事先明确授权在限定范围内自动做可逆低风险修复时，证据充分且未越界就说明依据与范围，直接实施并回归原场景，见[修复授权](../../../skills/bug-debugging/SKILL.md#核对修复授权)。

“帮我修好”、委派、沉默、仅给文件路径但未限定行为或方案、仅同意加诊断日志，都不能代替修复批准。范围变化、风险升级或涉及公共契约、迁移、权限、外部写操作时单独核对授权。缺少调试或实施技能时仍保留相同的确认与验证边界，见[批准与交接](../../../skills/bug-debugging/references/proposal-and-handoff.md#什么算批准)。

简单复现不必加载复杂复现、插桩与交接示例。取证可用隔离副本，不把实验补丁应用到用户工作区。修复后仍要重跑原始场景，[执行者自测](../../../skills/bug-debugging/SKILL.md#修复与回归)不能替代独立验收。

### diff-review：三轴各自成立

先定评审轴，再固定基线、工作区与未跟踪文件，只取所选轴的材料。遇到范围疑问时查[对应小节](../../../skills/diff-review/references/fixed-point-and-scope.md)。普通评审中的 Correctness、Standards、Spec 各自取证，互不参考结论，按[报告模板](../../../skills/diff-review/references/report-format.md)分别汇总。材料冲突要回报，代码变化后重验受影响结论。

单审 Correctness 不额外查仓库规范和需求，也不读派发规则。只有评审包含 Spec 且没有明确需求时，才[从提交说明找需求线索](../../../skills/diff-review/SKILL.md#按选中的轴取证)。三轴派发的历史统计仅在其他条件已满足时用于判断单文件改动是否过小。

[分轴派发](../../../skills/diff-review/references/verification.md#派发)同时要求命中结构判据、规模未否决、至少两轴有实质材料且能派发。否则串行，无法隔离上下文时如实说明。缺少 spec 只降级 Spec，仍要完成 Correctness 和 Standards，缺规范文档时仍可检查 smell 基线。

### 两项专项审计的共同边界

普通实现、跑测试或补测试不默认启动审计。两项审计可独立使用，已派单时只做分配范围内的必要检查并回报，不再拆单或派发。复用同基线、同配置下有效的[复杂度报告](../../../skills/complexity-audit/SKILL.md#委派)和[突变报告](../../../skills/mutation-testing/SKILL.md#委派)，只补缺口或重验失效项。

### complexity-audit：CRAP 只在数据足够时计算

```text
CRAP(m) = complexity(m)² × (1 - coverage(m))³ + complexity(m)
```

默认阈值 30。数据不完整时降级并写明等级：`full-crap`、`complexity-only`、`file-level-risk`、`unavailable`（[指标说明](../../../skills/complexity-audit/SKILL.md)）。支持 Java、Python、Go、JavaScript、TypeScript，工具复用项目已有配置，不自动安装；范围默认按用户指定或最近改动，不默认全仓扫描。

### mutation-testing：只看测试能否发现错误

识别项目已有的突变工具（PIT、mutmut、go-mutesting、Stryker），限定目标源码，执行后分析 `survived` 与 `no-coverage`；工具失败标为结果不完整，不能当通过。不安装工具、不为杀死突变体加无意义断言（[边界](../../../skills/mutation-testing/SKILL.md)）。

### worktree：两个动作、固定目录

目录固定为 `<主工作树根>/worktree/<分支>/`，用 `git -C` 显式指定仓库。add 选择本地或远端基线、锁定 OID、检查本地与远端冲突、必要时追加忽略规则，再创建并验证；remove 精确核对登记路径、分支与提交，检查包括忽略文件在内的未提交内容后移除，保留分支。远端名视为不可信输入，必须出现在 `git worktree` / `remote` 的输出中且不能以 `-` 开头（[公共规则](../../../skills/worktree/SKILL.md)）。

## 关键实现

| 职责 | 位置 |
|---|---|
| 实施编排流程 | [implementation-workflow/SKILL.md](../../../skills/implementation-workflow/SKILL.md) |
| 任务卡与质量门参考 | [implementation-workflow/references](../../../skills/implementation-workflow/references) |
| 调试确认点 | [bug-debugging/SKILL.md](../../../skills/bug-debugging/SKILL.md) |
| 三轴判据 | [diff-review/references](../../../skills/diff-review/references) |
| CRAP 计算脚本 | [complexity-audit/scripts/crap.cjs](../../../skills/complexity-audit/scripts/crap.cjs) |
| 语言适配矩阵 | [complexity-audit/SKILL.md](../../../skills/complexity-audit/SKILL.md) |
| 突变工具适配 | [mutation-testing/references](../../../skills/mutation-testing/references) |
| 工作树命令细节 | [worktree/SKILL.md](../../../skills/worktree/SKILL.md) |

## 修改须知

- 改触发、授权、派单或证据复用规则时，同步实施、调试和评审的 `references/evaluation-cases.md` 正反例。保持按风险选择审计，避免让低风险单点工作承担全套流程。
- `bug-debugging` 的确认点不能通过委派绕过：交给子 agent 时也要传当前阶段与授权范围。
- 审计技能只报告；修复由实施任务执行，修完重跑相关验证。
- `worktree` 的强制删除必须先说明数据风险并获得用户同意，不能靠 `prune` 或覆盖来“修复”状态。

<details><summary>来源</summary>

- [skills/implementation-workflow/SKILL.md](../../../skills/implementation-workflow/SKILL.md)
- [skills/implementation-workflow/references/quality-gates.md](../../../skills/implementation-workflow/references/quality-gates.md)
- [skills/bug-debugging/SKILL.md](../../../skills/bug-debugging/SKILL.md)
- [skills/bug-debugging/references/proposal-and-handoff.md](../../../skills/bug-debugging/references/proposal-and-handoff.md)
- [skills/diff-review/SKILL.md](../../../skills/diff-review/SKILL.md)
- [skills/diff-review/references/fixed-point-and-scope.md](../../../skills/diff-review/references/fixed-point-and-scope.md)
- [skills/diff-review/references/report-format.md](../../../skills/diff-review/references/report-format.md)
- [skills/diff-review/references/verification.md](../../../skills/diff-review/references/verification.md)
- [skills/complexity-audit/SKILL.md](../../../skills/complexity-audit/SKILL.md)
- [skills/complexity-audit/scripts/crap.cjs](../../../skills/complexity-audit/scripts/crap.cjs)
- [skills/mutation-testing/SKILL.md](../../../skills/mutation-testing/SKILL.md)
- [skills/worktree/SKILL.md](../../../skills/worktree/SKILL.md)

</details>
