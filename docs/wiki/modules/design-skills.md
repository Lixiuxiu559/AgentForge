# 需求与设计技能

> 说明 grilling、pm、prototype、architecture-design、architecture-scout、research、test-design 的交付物、输入与边界；不涉及实施、评审与质量审计。

## 概述

这七个技能覆盖“计划经得起追问吗、做什么、长什么样、技术上怎么成立、值不值得改、证据是什么、怎么验证”。它们各自独立交付，不指定也不调用下一个技能；用户可以只带其中任意材料进入实施。

| 技能 | 输入 | 交付物 | 明确不做 |
|---|---|---|---|
| `grilling` | 用户指定的计划、决策、设计或想法 | 对话中的决策摘要、理由与待定项，由用户确认共识 | 共识前实施计划、自动启动其他流程 |
| `pm` | 想法、需求变更、已有材料 | 固定 `prd.html`，含业务规则、范围、用户故事、验收标准、假设与开放问题；不产出 Markdown 正本 | 技术选型、架构、实施 |
| `prototype` | PRD、对话需求、截图、现有页面 | 可离线走查的 HTML 与清单，按需含多方案探索和可重置引导场景 | 生产组件、连接真实服务、实施 |
| `architecture-design` | 需求、PRD、原型、已有方案或工程事实 | 固定 `spec.html`，含现状基线、架构与接入关系、边界、流程、数据归属、契约与风险验证 | 生产代码、数据库变更、发布 |
| `architecture-scout` | 指定范围 | 固定 HTML 架构机会报告，允许零候选 | 修改代码 |
| `research` | 需要多步取证的问题 | 有证据的结论与不确定性说明 | 简单事实查询 |
| `test-design` | 业务规则、已有材料 | 固定 HTML 测试设计，含用例与断言缺口 | 编写或执行测试、运行覆盖率/突变工具 |

`pm`、`architecture-design`、`architecture-scout`、`test-design` 的产物格式是硬约束而非默认值：项目既有文档是 Markdown 时新产物仍写 HTML，编辑旧 Markdown 文档时把完整内容迁入同目录 HTML 作为唯一正本；只有用户在本次对话明确要求 Markdown 才例外，各技能交付前自检都要求 `render-blueprint.mjs --check` 通过。字段写法参照共享的 [blueprint.example.json](../../../skills/_shared/assets/document-themes/blueprint.example.json)。

`pm`、`architecture-design`、`architecture-scout` 与 `test-design` 默认沿用 `skills/_shared/assets/document-themes/blueprint.html` 的蓝图内联样式与文档骨架，生成时直接写入实际内容，不各自重新设计主题。共享蓝图提供渲染/检查器：生成时优先调用，交付前检查残留占位符和正文标题，不一致视为未通过（[共享渲染器](../../../skills/_shared/scripts/render-blueprint.mjs)）。`prototype` 直接绘制产品页面，不读取或套用这份文档母版，也不以文档主题预览为前置，仍遵循用户需求与目标项目的样式基线。

文档母版的常规文字字号在原有层级上增加 2px，正文和表格为 13px，导航为 14px。桌面端左侧导航吸附在视口内，目录超过可视高度时独立滚动，通过标准属性与 WebKit 伪元素隐藏滚动条，仍可用滚轮、触控板和键盘访问；外层使用裁剪而非滚动容器，避免导航随正文滚出屏幕。小屏仍采用顶部换行导航，打印时隐藏侧栏（[共享母版](../../../skills/_shared/assets/document-themes/blueprint.html#L78)）；主题预览中的文档样式同步维护。

## 核心流程

### grilling：逐题追问，由用户决定

先阅读已有材料、核实可查事实，沿决策依赖优先解决上游选择；一次只问一个问题，每题给出推荐及理由并等待用户回答，不把默认选项或沉默当作决定。相关分支解决后汇总决策、理由和待定项，请用户确认共识；暂停或仍有分歧时保留开放状态（[grilling/SKILL.md](../../../skills/grilling/SKILL.md)）。

追问期间允许只读取证，共识前不修改项目文件、配置或外部状态；确认后只交付决策摘要，不自动进入 PRD、架构或实施。`pm` 仍按需集中澄清并直接交付 PRD，普通任务中的澄清不启动 grilling。

### pm：按需澄清，直接产出

只追问会改变业务规则、范围边界或验收结果的缺口，问题一次集中提出；需求明确时直接产出，不设访谈仪式或审批门。材料冲突时指出冲突及影响，不静默选择一方；无法确认但不阻塞的内容标为“假设”或“开放问题”，不编造业务规则（[pm/SKILL.md](../../../skills/pm/SKILL.md)）。

默认保存到目标项目 `docs/requirements/YYYY-MM-DD-主题/prd.html`；用户指定位置或项目已有需求目录时优先，HTML 为正本，不强制另出 Markdown 副本。

### prototype：围绕问题探索或细化页面

原型仍是离线设计产物；待验证问题用于决定本轮比较和走查重点，不将页面模拟扩展为后端模型验证或生产实施。清单关联问题、可观察入口与实际结论，作者自查和用户反馈分别记录，未走查或未选方案保持待定（[待验证问题](../../../skills/prototype/SKILL.md#明确待验证问题)）。

投入档位与探索方式相互独立：T2 可在局部区域比较方案，布局已明确则直接做单方案；探索阶段只整理共同约束、必要字段／状态与方案差异，选定后才补全细节，避免为未选方案重复维护整套清单。引导场景按需增加可重复的本地交互路径，重置和切换须恢复已知初始状态；方案与场景的演示控件均放在独立区域，离线交付和设计与实施分离的边界不变（[多方案探索](../../../skills/prototype/references/prototype-spec.md#多方案探索按需)、[引导场景](../../../skills/prototype/references/prototype-spec.md#可重置的引导场景按需)）。

已有项目先查找项目级原型样式基础（kit：带来源注释的 `tokens.css`、应用外壳、常用控件样式和 `kit.md`），有则复制快照使用，没有则选取目标模块的同类页面取证后建立。页面样式只引用 kit 变量，交付前搜索写死的颜色和尺寸；来源冲突时按真实渲染 > 应用源码 > 相邻页面推导 > 用户参考稿取值。绘制时沿用页面骨架和信息密度，局部原型只改变需求涉及的区域；离线替代与新设计建议单独说明（[原型样式基础](../../../skills/prototype/references/style-kit.md)）。

多页或多状态原型按统一结构组织：页面文件共享模拟数据与状态模块；清单先定义状态维度（角色、数据状况、故障注入、页面局部状态），每个状态有编号和直达 URL；入口页提供状态目录和全局重置，跨页流程写成带链接的步骤表（[多页面结构与状态](../../../skills/prototype/references/structure-and-states.md)）。验证除交互走查外，还需在相同视口与主题下对照参照页／截图；只有源码时如实标记视觉对照未完成，不用组件库默认外观代替项目实际风格（[原型清单与走查](../../../skills/prototype/references/prototype-spec.md)）。

### architecture-design：用户决定关键取舍

先建立依据与约束，再按决策点比较：改起来代价大且有两个以上可行选项的，由用户决定后才定稿，问题集中一次提出；其余由架构师直接选定并记录理由（标为“AI 选定，可推翻”）。不列不满足约束或已被否决的陪衬选项，spec 正文只留结论，完整比较移入附录（[方案比较与决策](../../../skills/architecture-design/references/decisions.md)）。单端任务不凭空增加另一端。交付可含契约、Schema、迁移草案与关键伪代码，不写生产实现。数据库设计要比较迁移脚本与实际 Schema，没有连接时标明环境未核实（[architecture-design/SKILL.md](../../../skills/architecture-design/SKILL.md)）。

新系统或新增模块／服务时，先盘点目标工程的现状基线（模块地图、基础设施、分层约定、技术栈、可复用组件），再确定架构风格、分层与依赖规则、技术栈和横切关注点，并集中说明新模块与现有系统的接入关系：所在层、依赖与被依赖、复用的基础设施、数据归属。现状不是需求，但是约束和复用来源，复用项须在代码中核实；只在既有模块内部改动时引用已有基线，只说明受影响边界。架构图按 Context／Container／Component 分级（[系统架构与现状基线](../../../skills/architecture-design/references/system-architecture.md)）。

表结构变更须在正文解释表用途与字段含义：新表覆盖全部字段，已有表覆盖变更及受影响字段，并与物理定义一致；关键语义未定不能标为可实施（[专项设计要点](../../../skills/architecture-design/references/specialist-design.md#表用途与字段字典)）。

方案读者定为项目开发者：熟悉项目，但不一定熟悉每个技术领域，也没参与生成对话。新概念和跨领域术语在首次出现处定义，关键约束写明原因；文档分为跨端可读的概览、设计主体和默认折叠的附录，决策来源与授权集中记录，正文保留公开契约和定位改动所需的已有入口，写清职责与业务规则，不预设私有方法或逐行规定实现；必要的复杂逻辑用伪代码放入折叠附录。章节标题统一用名词短语，同类内容固定叫法，不写“数据怎么存”“验收看什么”这类口语化提问（[读者与写法](../../../skills/architecture-design/references/readability.md)）。

### research：证据先于结论

调查问题先限定范围，证据不足的结论标注为推断；子任务可委派给宿主子 agent，但结论由主 Agent 汇总。简单事实查询、定位符号不属于本技能（[research/SKILL.md](../../../skills/research/SKILL.md)）。

### test-design：从规则推导，不反推实现

按规则来源读取已确认需求与契约，为关键规则保留编号（如 R1），记录适用角色/状态、触发条件、期望结果与禁止的副作用。测试形式跟随项目已有设施，不新增框架、不生成空骨架；没有自动化承接入口时明确保留验证缺口（[test-design/SKILL.md](../../../skills/test-design/SKILL.md)）。

### architecture-scout：只报告

仅在用户明确要求架构机会调查时启动，先定范围、再取证、按硬门槛筛选候选，允许零候选；不修改代码，报告后停下等用户决定（[architecture-scout/SKILL.md](../../../skills/architecture-scout/SKILL.md)）。

报告固定为自包含 HTML，不另出 Markdown 正本或副本；优先用户路径、项目约定和已有报告目录，无约定时保存到 `docs/architecture-scout/YYYY-MM-DD-主题.html`，共享目录下的文件名带 `architecture-scout` 前缀。页面包含范围与结论、候选证据和反证、三方案对照及迁移风险；零候选仍说明证据与限制。只有用户本次明确要求 Markdown 才例外（[HTML 报告交付](../../../skills/architecture-scout/references/html-delivery.md)）。

## 关键实现

| 职责 | 位置 |
|---|---|
| 共享蓝图母版 | [_shared/assets/document-themes](../../../skills/_shared/assets/document-themes) |
| PRD 模板与 HTML 交付 | [pm/references](../../../skills/pm/references) |
| 原型清单与 HTML 交付 | [prototype/references](../../../skills/prototype/references) |
| 现状盘点、系统架构、方案比较、质量验证、HTML 交付 | [architecture-design/references](../../../skills/architecture-design/references) |
| 侦察判据、候选模板与 HTML 交付 | [architecture-scout/references](../../../skills/architecture-scout/references) |
| 测试设计模板 | [test-design/references](../../../skills/test-design/references) |

## 修改须知

- 技能之间没有调用关系：任何“必须先跑 pm/architecture-design”的说法都是实现偏差，应删除。
- 默认 HTML 交付是契约的一部分；改回 Markdown 正本属于行为变化，按版本规则处理。
- 各技能 references 中的模板与交付说明是执行依据，改模板时同步自检清单。

<details><summary>来源</summary>

- [skills/grilling/SKILL.md](../../../skills/grilling/SKILL.md)
- [skills/pm/SKILL.md](../../../skills/pm/SKILL.md)
- [skills/prototype/SKILL.md](../../../skills/prototype/SKILL.md)
- [skills/prototype/references/style-kit.md](../../../skills/prototype/references/style-kit.md)
- [skills/prototype/references/structure-and-states.md](../../../skills/prototype/references/structure-and-states.md)
- [skills/architecture-design/SKILL.md](../../../skills/architecture-design/SKILL.md)
- [skills/architecture-design/references/system-architecture.md](../../../skills/architecture-design/references/system-architecture.md)
- [skills/architecture-design/references/readability.md](../../../skills/architecture-design/references/readability.md)
- [skills/architecture-scout/SKILL.md](../../../skills/architecture-scout/SKILL.md)
- [skills/architecture-scout/references/html-delivery.md](../../../skills/architecture-scout/references/html-delivery.md)
- [skills/research/SKILL.md](../../../skills/research/SKILL.md)
- [skills/test-design/SKILL.md](../../../skills/test-design/SKILL.md)
- [skills/_shared/assets/document-themes/blueprint.html](../../../skills/_shared/assets/document-themes/blueprint.html)

</details>
