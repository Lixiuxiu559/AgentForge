# 技能阅读量复核 · 2026-12-15

同口径对比旧基线 `233cccb`、首版 `485ed7d` 和首次加入本文的提交（终版）。14 项正文合计较旧基线减少 10.3%，较首版减少 15.7%。调试连同交接材料、实施连同质量门较旧基线分别减少 29.7% 和 44.4%。正文和引用文件长度为实测，路径合计是按指定读法加总的估算。

## 14 项入口与正文

用 [仓库解析器](../../src/index.js) 读取各版 `skills/*/SKILL.md`，只统计解析后的 `description` 和 `body`，逐个 Unicode 码点计数。保留 Markdown 标记、空格和换行，包括末尾换行。正文不含 frontmatter 和开头空行。目录描述只算一次，不重复加到每条路径。未计其他宿主提示、路径展开、项目材料、工具输出、重复上下文和缓存。字符数不能推算实际 token、延迟或自动触发率。

| 技能 | 描述·旧 | 描述·首 | 描述·终 | 正文·旧 | 正文·首 | 正文·终 |
|---|---:|---:|---:|---:|---:|---:|
| `architecture-design` | 169 | 156 | 156 | 2866 | 2977 | 2959 |
| `architecture-scout` | 93 | 102 | 102 | 2822 | 2953 | 2648 |
| `bug-debugging` | 109 | 130 | 105 | 2915 | 3256 | 1873 |
| `complexity-audit` | 120 | 141 | 141 | 1788 | 1868 | 1785 |
| `diff-review` | 149 | 133 | 111 | 2139 | 2479 | 1404 |
| `grilling` | 131 | 131 | 131 | 652 | 652 | 652 |
| `implementation-workflow` | 144 | 142 | 109 | 2713 | 3312 | 1678 |
| `mutation-testing` | 144 | 139 | 139 | 1236 | 1316 | 1149 |
| `pm` | 163 | 129 | 129 | 1772 | 1776 | 1746 |
| `prototype` | 122 | 115 | 127 | 4204 | 4204 | 4100 |
| `research` | 115 | 117 | 117 | 970 | 1126 | 1024 |
| `test-design` | 144 | 119 | 119 | 3168 | 3205 | 3068 |
| `wiki` | 204 | 204 | 204 | 660 | 738 | 698 |
| `worktree` | 122 | 122 | 122 | 2537 | 2537 | 2537 |
| **合计** | 1929 | 1880 | 1812 | 30442 | 32399 | 27321 |

## 常用路径

每行包括所列技能正文及本次选用的引用，各计一次。引用名省略所属技能目录和 `references/`、`.md`。同一行用相同材料计算三个版本，行之间不相加。未触发任何技能的生产页面文案改动，额外正文为 0。若宿主仍加载实施技能，成本见“实施正文”。该分流是指令预期，首版曾有跳过已有原型修改的样例，不能把漏触发计作节省。

| 假定读取的材料 | 旧 | 首 | 终 |
|---|---:|---:|---:|
| 简单复现、只诊断或原地修复，读 `bug-debugging` | 2915 | 3256 | 1873 |
| 调试 + `proposal-and-handoff`（复杂说明或交接） | 4010 | 4689 | 2819 |
| 实施正文 `implementation-workflow`（包括普通受派执行） | 2713 | 3312 | 1678 |
| 实施 + `quality-gates`（风险选择或专项） | 4656 | 5529 | 2591 |
| 实施 + 质量门 + `task-card-template`（实际派发） | 5676 | 6671 | 3773 |
| 调试 + 交接 + 实施 + 质量门 | 8666 | 10218 | 5410 |
| 独立三轴，含下列四份评审引用 | 11084 | 11860 | 9497 |
| 独立三轴 + 整份 `fixed-point-and-scope` | 12561 | 13337 | 10101 |
| 实施 + 质量门 + 独立三轴（未另查基线说明） | 15740 | 17389 | 12088 |
| 单审 Correctness，基线清楚，按节读报告要求 | 5770 | 6279 | 5170 |
| 单审 Correctness，另查工作区与未跟踪文件小节 | 6354 | 6863 | 5378 |
| 单审 Correctness，基线清楚，整份读报告模板 | 6444 | 6986 | 5877 |
| 单审 Correctness，基线说明、报告模板均整份读 | 7921 | 8463 | 6481 |
| 单审 Standards，规范基线和报告模板按整份计 | 6402 | 6944 | 5851 |
| 单审 Spec，报告模板按整份计 | 4215 | 4757 | 3682 |
| 修改已有离线原型的文案或样式，读 `prototype` | 4204 | 4204 | 4100 |
| 新绘单页原型 + `prototype-spec` + `style-kit` | 8848 | 8848 | 8744 |
| 上述原型 + `structure-and-states`（多页或多状态） | 10334 | 10334 | 10230 |

- 独立三轴含 `diff-review`、`correctness-checks`、`standards-baseline`、`verification`、`report-format`。三轴使用同一份 diff。只缺需求时 Spec 报材料缺口，仍做其余两轴。实际派发后子上下文重读的开销未计。
- 单审 Correctness 含 `diff-review`、`correctness-checks` 和报告通用要求及本轴部分。已给定基线仍须核对。范围有疑问时加读 `fixed-point-and-scope` 对应部分。单轴不读 `verification`，不额外找仓库规范或需求。旧版没有独立单轴交付约定，旧列单轴数值仅作相同文本组合的对照，旧版普通交付看三轴行。
- 单审 Standards 要用仓库规范、工具配置与 smell 基线。单审 Spec 要用原始需求和引用。两者同样只需报告的通用和本轴部分，表中给出整份报告模板的保守预算。空改动按空报告要求结束，无需运行各轴检查。
- 首版的调试加交接为 4689 / 4010，实施加质量门为 5529 / 4656，可复核约 +17% 和 +19%。终版两项仍计入相同引用，节省来自去重和改写。未额外加载模板的简单路径单列。

## 引用明细与触发条件

| 所属技能及引用 | 旧 | 首 | 终 |
|---|---:|---:|---:|
| 调试 · `proposal-and-handoff`，复杂方案示例或交接 | 1095 | 1433 | 946 |
| 调试 · `reproduction-strategies`，复杂、偶发、性能或人工复现 | 1326 | 1326 | 1326 |
| 调试 · `evidence-and-tracing`，复杂调用链、插桩或调查委派 | 1485 | 1582 | 1582 |
| 实施 · `quality-gates`，高风险、选择检查或专项要求 | 1943 | 2217 | 913 |
| 实施 · `task-card-template`，派发时 | 1020 | 1142 | 1182 |
| 实施 · `task-decomposition`，拆分困难时 | 1435 | 1435 | 1435 |
| 实施 · `parallel-execution`，共享环境或产物有冲突风险时 | 1405 | 1405 | 1405 |
| 评审 · `correctness-checks`，选中 Correctness | 2229 | 2229 | 2195 |
| 评审 · `standards-baseline`，选中 Standards | 2187 | 2187 | 2169 |
| 评审 · `verification`，主持三轴判断派发 | 2453 | 2687 | 1451 |
| 评审 · `report-format`，完整三轴模板与通用规则 | 2076 | 2278 | 2278 |
| 其中单审 Correctness 的通用与本轴段落（Rc） | 1402 | 1571 | 1571 |
| 评审 · `fixed-point-and-scope`，有基线或范围疑问时 | 1477 | 1477 | 604 |
| 其中工作区与未跟踪文件段落（Fw） | 584 | 584 | 208 |
| 评审 · `why-separate-axes`，解释分轴理由时 | 782 | 782 | 782 |
| 原型 · `prototype-spec`，建立清单或核对相关约定 | 3262 | 3262 | 3262 |
| 原型 · `style-kit`，建立或修订样式基线 | 1382 | 1382 | 1382 |
| 原型 · `structure-and-states`，多页或多状态 | 1486 | 1486 | 1486 |

Rc、Fw 是为复算选定的连续段落组合，已包含共用小节里少量其他轴字段，不和整份文件重复计。Rc 取开头至 Standards 前、小结至空报告规则前和篇幅。Fw 取工作区至范围裁剪前。选段按标题定位，实际读取工具可能整份返回。

代码、项目指令、测试、故障输入与日志、实际 Git 差异及未跟踪文件、原型真实源与清单、规范与需求按任务取用，大小因项目而异。若另启 `research`、`complexity-audit`、`mutation-testing`，另计其正文和实际选中的语言适配文档。例子中的实施加质量门只算选择检查，未假定执行了任何审计。`evaluation-cases.md` 用于维护验收。

## 改动与核对

- [实施](../../skills/implementation-workflow/SKILL.md)合并拆分、并行和集成检查，删除重复的步骤摘要与引用目录。[质量门](../../skills/implementation-workflow/references/quality-gates.md)合并三组重复的调用和跳过清单，去掉流程图复述。普通执行者只完成派单，明确受托协调者才可在指定范围和宿主权限内组织后续任务。任务卡与 Wiki 入口同步，派单不扩大操作授权。
- [调试](../../skills/bug-debugging/SKILL.md)删除流程箭头、重复的确认说明和固定汇报清单。交接参考用示例替代复述。仅诊断保持只读。“帮我修好”默认等批准。证据充分时可复用具体批准或限定行为与范围的可逆低风险事先授权，越界或风险升级重新核对。保留证据分级、原场景回归和单文件权限的允许、拒绝、边界验证。
- [评审](../../skills/diff-review/SKILL.md)合并轴表、判据和逐轴操作，只在包含 Spec 且无明确需求时用 `git log <固定点>..HEAD --oneline`。通用命令与基线说明都不查需求。`verification.md` 的 `git log -20` 只用于满足其他派发条件时的单文件规模判断。`report-format.md` 与首版逐字一致。
- [原型](../../skills/prototype/SKILL.md)在描述和正文区分生产页面与已有离线原型。后者改文案或样式仍用原型技能，改真实源并按需重建、同步清单、检查受影响部分。其他技能只合并重复目标、流程概述、引用目录或交付措辞，保留正式 HTML 产物及校验要求。
- 本地通过仓库的技能提供者核对入口、授权和分轴条件文本，并检查 14 项技能全部 52 份引用可读。行为正反例见[实施](../../skills/implementation-workflow/references/evaluation-cases.md)、[调试](../../skills/bug-debugging/references/evaluation-cases.md)、[评审](../../skills/diff-review/references/evaluation-cases.md)。静态核对不证明宿主的实际选择，未运行真实宿主自动触发、隔离对话审批或多代理派发。

## 本地检查

在 macOS、Node.js 24.15.0、npm 11.12.1 上执行，以下命令退出码均为 0。

| 命令 | 结果 |
|---|---|
| `node tools/doctor.mjs` | 清单、技能及资产校验通过 |
| `npm test` | 32 项通过，无失败或跳过。资源测试覆盖反引号和 Markdown 链接两种引用 |
| `node skills/wiki/scripts/wiki.mjs check` | 10 个文件、249 条链接，零问题。`local-development` 有 16 个来源文件，仅提示宽度，脚本不判断语义 |
| `git diff --check`、`git diff --cached --check` | 无空白错误 |
| `npm pack --dry-run --json` | `dsh-agentforge@0.19.4`，87 个文件，含 14 份技能与 52 份引用。报告未进入发布包 |

## 复算

在本提交的仓库根执行。命令只读 Git 对象，自动取首次加入本文的提交。每行 JSON 给出技能的描述与正文长度、合计及引用长度，按表列加总即可。

```bash
node --input-type=module -e '
import { execFileSync } from "node:child_process"
import { parseFrontmatterFile } from "./src/index.js"
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trimEnd()
const last = git("log", "-1", "--format=%H", "--diff-filter=A", "--", "docs/research/2026-12-15-skill-reading.md")
const size = s => [...s].length
for (const rev of ["233cccb", "485ed7d", last]) {
  const read = f => execFileSync("git", ["show", rev + ":" + f], { encoding: "utf8" })
  const files = git("ls-tree", "-r", "--name-only", rev, "skills").split("\n")
  const skills = {}, refs = {}
  let descriptions = 0, bodies = 0
  for (const f of files) {
    if (/^skills\/[^/]+\/SKILL\.md$/.test(f)) {
      const { data, body } = parseFrontmatterFile(read(f))
      skills[data.name] = [size(data.description), size(body)]
      descriptions += size(data.description)
      bodies += size(body)
    }
    const m = /^skills\/(bug-debugging|implementation-workflow|diff-review|prototype)\/references\/(.+)\.md$/.exec(f)
    if (m && m[2] !== "evaluation-cases") refs[m[2]] = read(f)
  }
  const F = refs["fixed-point-and-scope"], R = refs["report-format"]
  refs.Fw = F.slice(F.search(/^## (必须覆盖工作区改动|工作区与未跟踪文件)$/m), F.indexOf("## 范围裁剪"))
  refs.Rc = R.slice(0, R.indexOf("## Standards\n")) +
    R.slice(R.indexOf("## 小结\n"), R.indexOf("### 无内容可评审")) + R.slice(R.indexOf("## 篇幅\n"))
  console.log(JSON.stringify({ rev, skills, descriptions, bodies,
    references: Object.fromEntries(Object.entries(refs).map(([k,v]) => [k, size(v)])) }))
}
'
```
