# 需求与设计技能

> 说明 grilling、pm、prototype、architecture-design、architecture-scout、research、test-design 的交付物、输入与边界；不涉及实施、评审与质量审计。

## 概述

按用户想获得的结果选择技能。追问共识、定义需求、绘制原型、设计系统、寻找架构机会、调查取证与测试设计各自独立交付。按已定需求实施、普通任务澄清或补测试时，不自动补跑这些流程。

| 技能 | 输入 | 交付物 | 明确不做 |
|---|---|---|---|
| `grilling` | 用户指定的计划、决策、设计或想法 | 对话中的决策摘要、理由与待定项，由用户确认共识 | 共识前实施计划、自动启动其他流程 |
| `pm` | 想法、需求变更、已有材料 | 固定 `prd.html`，含业务规则、范围、用户故事、验收标准、假设与开放问题；不产出 Markdown 正本 | 技术选型、架构、实施 |
| `prototype` | PRD、对话需求、截图、现有页面 | 可离线查看的 HTML 或快速效果图与按需清单；按 L1～L3 交付深度，按需含多方案探索和可重置引导场景 | 生产组件、连接真实服务、实施 |
| `architecture-design` | 需求、PRD、原型、已有方案或工程事实 | 固定 `spec.html`，含现状基线、架构与接入关系、边界、流程、数据归属、契约与风险验证 | 生产代码、数据库变更、发布 |
| `architecture-scout` | 用户明确要求的架构机会调查 | 固定 HTML 架构机会报告，允许零候选 | 指定方案设计、改动评审、复杂度审计或修改代码 |
| `research` | 需要多步取证、交叉验证或比较的问题 | 有证据的结论与不确定性说明 | 简单查询、普通报错问答、诊断修复或用例设计 |
| `test-design` | 业务规则、已有材料 | 固定 `test-design.html`，含用例与断言缺口 | 编写或执行测试、运行覆盖率/突变工具 |

`pm`、`architecture-design`、`architecture-scout`、`test-design` 的正式产物固定为 HTML。项目只有 Markdown 也不改变格式，更新旧 Markdown 时用完整 HTML 作为唯一正本。只有用户在本次对话明确要求 Markdown 或仅需对话草稿、即时答复时才按要求调整。正式 HTML 交付前须通过 `render-blueprint.mjs --check`，字段写法参照共享的 [blueprint.example.json](../../../skills/_shared/assets/document-themes/blueprint.example.json)。

`pm`、`architecture-design`、`architecture-scout` 与 `test-design` 默认沿用 `skills/_shared/assets/document-themes/blueprint.html` 的蓝图内联样式与文档骨架，生成时直接写入实际内容，不各自重新设计主题。共享蓝图提供渲染/检查器：生成时优先调用，交付前检查残留占位符和正文标题，不一致视为未通过（[共享渲染器](../../../skills/_shared/scripts/render-blueprint.mjs)）。`prototype` 直接绘制产品页面，不读取或套用这份文档母版，也不以文档主题预览为前置，仍遵循用户需求与目标项目的样式基线。

文档母版的常规文字字号在原有层级上增加 2px，正文和表格为 13px，导航为 14px。桌面端左侧导航吸附在视口内，目录超过可视高度时独立滚动，通过标准属性与 WebKit 伪元素隐藏滚动条，仍可用滚轮、触控板和键盘访问；外层使用裁剪而非滚动容器，避免导航随正文滚出屏幕。小屏仍采用顶部换行导航，打印时隐藏侧栏（[共享母版](../../../skills/_shared/assets/document-themes/blueprint.html#L78)）；主题预览中的文档样式同步维护。

## 核心流程

### grilling：逐题追问，由用户决定

先阅读已有材料、核实可查事实，沿决策依赖优先解决上游选择；一次只问一个问题，每题给出推荐及理由并等待用户回答，不把默认选项或沉默当作决定。相关分支解决后汇总决策、理由和待定项，请用户确认共识；暂停或仍有分歧时保留开放状态（[grilling/SKILL.md](../../../skills/grilling/SKILL.md)）。

追问期间允许只读取证，共识前不修改项目文件、配置或外部状态；确认后只交付决策摘要，不自动进入 PRD、架构或实施。`pm` 仍按需集中澄清并直接交付 PRD，普通任务中的澄清不启动 grilling。

### pm：按需澄清，直接产出

只追问会改变业务规则、范围边界或验收结果的缺口，问题一次集中提出；需求明确时直接产出，不设访谈仪式或审批门。材料冲突时指出冲突及影响，不静默选择一方；无法确认但不阻塞的内容标为“假设”或“开放问题”，不编造业务规则（[pm/SKILL.md](../../../skills/pm/SKILL.md)）。

普通澄清或按已有需求实施不触发 PRD 访谈，[已有决定直接复用](../../../skills/pm/SKILL.md#按需澄清)。保存优先用户指定位置或项目需求目录，否则写入 `docs/requirements/YYYY-MM-DD-主题/prd.html`，不另出 Markdown 副本。

### prototype：围绕问题探索或细化页面

直接调整生产页面的文案、单字段或样式不启动原型设计。[修改已有离线原型](../../../skills/prototype/SKILL.md#目标与边界)仍用 `prototype`，保留原有交互与用户指定产物，沿用现有结构和样式基线，改真实源、按需重建并同步清单，只检查受影响范围。T3 可以[省略新绘](../../../skills/prototype/SKILL.md#确定投入与页面结构)，不能跳过用户明确要求的原型修改。

页面范围与交付深度独立：T1～T3 表示整页、局部与可省略新绘，L1～L3 表示快速效果图、交互原型与高保真，可组合为 T2 + L3。用户指定范围、深度或产物时直接沿用，无需先学习档位；单独出现 T1 或复杂 PRD 不自动升级深度。只说“出原型图”“看看布局”或需求讨论未要求交互时默认 L1，先给可直接看的核心画面（静态图或离线 HTML），简记依据与待定项；L2 先给核心画面，再交可离线点击并实际走通的主路径，不因 PRD 枚举更多异常场景而自动扩展；L3 再按约定补齐状态、恢复路径、状态目录／重置与可重置场景（[确定投入与页面结构](../../../skills/prototype/SKILL.md#确定投入与页面结构)）。

核心首稿在画面可读且能判断方向时立即发出；委派时把首稿作为独立回报节点，确保用户看到附件或链接，不等待批准才继续约定范围。默认一轮自查，打不开、遮挡、主路径中断或结果误导等阻塞项修复并针对性复核，可选优化随稿记录；记录首次可见产物、实际检查范围与返工轮次，不以固定耗时作为通过条件（[绘制、首稿与验证](../../../skills/prototype/SKILL.md#绘制首稿与验证)）。

原型仍是离线设计产物；待验证问题用于决定本轮比较和走查重点，不将页面模拟扩展为后端模型验证、生产实施或真实业务验收。清单按深度裁剪：L1 仅简记依据与待定项，L2 覆盖主路径与必要分支，L3 按约定补齐；作者自查和用户反馈分别记录，未走查或未选方案保持待定（[待验证问题](../../../skills/prototype/SKILL.md#明确待验证问题)）。

探索与引导场景按需：T2 可在局部区域比较方案，布局已明确则直接做单方案；探索不改变页面范围与交付深度，先整理共同约束、必要字段／状态与方案差异，选定后才补全细节。引导场景 L1/L2 不强制、L3 按约定保留，重置和切换须恢复已知初始状态；方案与场景的演示控件均放在独立区域，离线交付和设计与实施分离的边界不变（[多方案探索](../../../skills/prototype/references/prototype-spec.md#多方案探索按需)、[引导场景](../../../skills/prototype/references/prototype-spec.md#可重置的引导场景按需)）。

已有项目按深度使用项目级原型样式基础（kit）：L1 可复用样板或已有 kit，简记依据与未对照项，不强制建立完整 kit 或执行全量颜色尺寸审计；L2/L3 按约定范围执行 kit 与变量规则，完整 kit 不阻塞核心首稿，缺口记录后补或标为未对照；修改已有原型沿用现有 kit 快照，只检查受影响区域。来源冲突时按真实渲染 > 应用源码 > 相邻页面推导 > 用户参考稿取值，用户指定风格或产物优先；缺少实机参照时可依据样板先出稿并标注未对照项（[原型样式基础](../../../skills/prototype/references/style-kit.md)）。

仅当所选深度与约定范围确实需要多页或多状态交互时，才按统一结构组织页面文件、共享模拟数据与状态模块：清单按需定义状态维度（角色、数据状况、故障注入、页面局部状态），约定状态有编号和直达 URL，入口页提供状态目录和全局重置，跨页流程写成带链接的步骤表。L1、T1 新页面或两张静态视图不触发状态目录、全局重置与共享脚本；L2 不因 PRD 枚举异常铺全矩阵；L3 保留约定状态目录、重置和跨页流程（[多页面结构与状态](../../../skills/prototype/references/structure-and-states.md)）。验证按深度区分静态检查与浏览器实操：L1 核对核心画面可读与依据，L2 走通主路径，L3 走通约定异常、恢复、重置与状态目录；缺少实机参照时如实标记未对照，不把静态检查称为交互走查，也不将本地模拟写成真实业务验收（[原型清单与走查](../../../skills/prototype/references/prototype-spec.md)）。

### architecture-design：用户决定关键取舍

按已定方案编码、普通局部实现或具体故障排查不启动系统设计。独立使用时负责整体设计，[已派单的专项](../../../skills/architecture-design/SKILL.md#4-深化与委派)复用已定方向、决策与同基线有效证据，只在受托范围内设计、验证并回报。变化后重验受影响部分，不二次拆单、递归派发或越级重问。重大取舍由主 Agent 与用户确认。

先建立依据与约束，再按决策点比较：改起来代价大且有两个以上可行选项的，由用户决定后才定稿，问题集中一次提出；其余由架构师直接选定并记录理由（标为“AI 选定，可推翻”）。不列不满足约束或已被否决的陪衬选项，spec 正文只留结论，完整比较移入附录（[方案比较与决策](../../../skills/architecture-design/references/decisions.md)）。单端任务不凭空增加另一端。交付可含契约、Schema、迁移草案与关键伪代码，不写生产实现。数据库设计要比较迁移脚本与实际 Schema，没有连接时标明环境未核实（[architecture-design/SKILL.md](../../../skills/architecture-design/SKILL.md)）。

新系统或新增模块／服务时，先盘点目标工程的现状基线（模块地图、基础设施、分层约定、技术栈、可复用组件），再确定架构风格、分层与依赖规则、技术栈和横切关注点，并集中说明新模块与现有系统的接入关系：所在层、依赖与被依赖、复用的基础设施、数据归属。现状不是需求，但是约束和复用来源，复用项须在代码中核实；只在既有模块内部改动时引用已有基线，只说明受影响边界。架构图按 Context／Container／Component 分级（[系统架构与现状基线](../../../skills/architecture-design/references/system-architecture.md)）。

表结构变更须在正文解释表用途与字段含义：新表覆盖全部字段，已有表覆盖变更及受影响字段，并与物理定义一致；关键语义未定不能标为可实施（[专项设计要点](../../../skills/architecture-design/references/specialist-design.md#表用途与字段字典)）。

方案读者定为项目开发者：熟悉项目，但不一定熟悉每个技术领域，也没参与生成对话。新概念和跨领域术语在首次出现处定义，关键约束写明原因；文档分为跨端可读的概览、设计主体和默认折叠的附录，决策来源与授权集中记录，正文保留公开契约和定位改动所需的已有入口，写清职责与业务规则，不预设私有方法或逐行规定实现；必要的复杂逻辑用伪代码放入折叠附录。章节标题统一用名词短语，同类内容固定叫法，不写“数据怎么存”“验收看什么”这类口语化提问（[读者与写法](../../../skills/architecture-design/references/readability.md)）。

### research：证据先于结论

具体故障的诊断和修复由 `bug-debugging` 负责，[research](../../../skills/research/SKILL.md#目标与适用范围) 可单独回答其中的多步调查问题。简单事实、定位符号或配置、单次文档查阅和普通报错问答直接处理。设计用例或按已定方案实施不启动调查。

[受托调查](../../../skills/research/SKILL.md#调查任务委派)只回答分配的问题并回传证据和限制。复用同基线、版本和条件下有效的证据，只补查缺口、冲突和失效部分。

### test-design：从规则推导，不反推实现

按已定需求实施或实现阶段补测试时直接完成必要验证。只有要求设计业务用例、评估场景或断言缺口时才交付[测试设计](../../../skills/test-design/SKILL.md#测试用例设计与覆盖评估)，无需把它设为实施前置。

按规则来源读取已确认需求与契约，为关键规则保留编号（如 R1），记录适用角色/状态、触发条件、期望结果与禁止的副作用。测试形式跟随项目已有设施，不新增框架、不生成空骨架；没有自动化承接入口时明确保留验证缺口（[test-design/SKILL.md](../../../skills/test-design/SKILL.md)）。

### architecture-scout：只报告

仅在用户明确要求架构机会调查时启动，先定范围、再取证、按证据筛选候选，允许零候选。只报告，不改代码。受派单的[调查者](../../../skills/architecture-scout/SKILL.md#委派)复用同基线有效证据，仅核实分内问题并回报证据与反证，不扩大到全仓、二次派发或越级重问。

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

- 各项正式交付物独立触发，按需协作不增加强制前置技能。
- 正式 HTML 交付是契约的一部分，改回 Markdown 正本属于行为变化，按版本规则处理。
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
