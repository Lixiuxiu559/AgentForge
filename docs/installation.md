# 安装与更新

AgentForge 支持 Codex、Claude Code、Google Antigravity 与 DeepSeek Harness。三个原生插件平台都以仓库根目录的 `skills/` 为唯一技能来源，平台的插件清单只声明元数据与入口，不复制或重写技能。安装后可直接用自然语言指定技能，也可用各平台的斜杠命令或技能选择器明确调用；日常用法见[产品介绍](../README.md)。

## Codex

### 安装

在仓库本地验证：

```bash
codex plugin marketplace add /path/to/AgentForge
codex plugin add agentforge@agentforge
```

仓库发布到默认分支后，也可从 GitHub 安装：

```bash
codex plugin marketplace add Lixiuxiu559/AgentForge
codex plugin add agentforge@agentforge
```

Codex 桌面端可在 Plugins Directory 选择 AgentForge 安装；安装后开启新任务验证技能。仓库的 `.agents/plugins/marketplace.json` 指向根目录插件，`.codex-plugin/plugin.json` 通过 `skills: "./skills/"` 指向包含十四个技能的目录。

### 调用

- 直接用自然语言描述任务，Codex 按技能 `description` 选择并读取完整 `SKILL.md`。
- 在输入框中用 `/skills` 或 `$` 提及技能，或直接写出技能名；例如要求 `implementation-workflow` 拆分并实施任务。
- `architecture-scout` 只接受主动调用：其技能目录内的 `agents/openai.yaml` 设置了 `allow_implicit_invocation: false`，这是调用策略元数据，不是自定义子 agent。

### 升级与卸载

```bash
codex plugin list --json                              # 已装插件
codex plugin marketplace upgrade agentforge          # 刷新 marketplace（Git 来源）
codex plugin add agentforge@agentforge                # 重新安装当前版本
codex plugin remove agentforge@agentforge             # 卸载插件
codex plugin marketplace remove agentforge            # 移除 marketplace
```

Codex 把本地插件复制到 `~/.codex/plugins/cache/agentforge/agentforge/<version>/` 后加载，修改仓库文件不会自动更新已安装副本；本地改动后重新安装或重建 marketplace 来源，再开启新任务。Git 来源先执行 `codex plugin marketplace upgrade agentforge`，必要时重新 `codex plugin add`。

## Claude Code

```bash
claude plugin marketplace add Lixiuxiu559/AgentForge
claude plugin install agentforge@agentforge
```

在 Claude Code 交互界面里对应：

```text
/plugin marketplace add Lixiuxiu559/AgentForge
/plugin install agentforge@agentforge
```

安装后**重启 Claude Code** 使其生效。

本地开发时可以装本地目录（原位加载，改动立即生效，不受版本号约束）：

```bash
claude plugin marketplace add /path/to/AgentForge
claude plugin install agentforge@agentforge
```

仓库的 `.claude-plugin/plugin.json` 与 `.claude-plugin/marketplace.json` 提供元数据和本地入口，插件根 `skills/` 自动被发现。

### 调用

- 直接用自然语言描述任务，Claude Code 按技能 `description` 选择。
- 用 `/agentforge:<skill-name>` 明确调用命名空间内的技能，例如 `/agentforge:implementation-workflow`、`/agentforge:complexity-audit`。
- `architecture-scout` 仍然只由用户主动要求架构机会调查时使用，描述中已限定触发范围。

### 升级与卸载

```bash
claude plugin list --json                       # 已装插件
claude plugin details agentforge                # 组件清单与技能列表
claude plugin update agentforge@agentforge      # 更新到新版本（需重启）
claude plugin disable agentforge                # 临时停用
claude plugin enable agentforge                 # 重新启用
claude plugin uninstall agentforge              # 卸载
claude plugin marketplace remove agentforge     # 移除 marketplace
```

Claude Code 以 `.claude-plugin/plugin.json` 的 `version` 判断更新；本地目录来源直接读仓库，改动无需重新安装。也可以先运行 `claude plugin marketplace update agentforge` 刷新市场信息再更新插件。

Claude Code 2.1.304 卸载后可能保留带 `.orphaned_at` 标记的旧缓存目录；这是缓存清理行为，不代表卸载失败。卸载是否完成以 `claude plugin list --json` 中不再出现 `agentforge@agentforge`，以及新会话中相关技能已注销为准，不要求手动清除缓存。

## Google Antigravity

Antigravity 的原生插件清单位于 `.antigravity-plugin/plugin.json`（多平台仓库约定：与 `.claude-plugin/`、`.codex-plugin/` 并存时放在 `.antigravity-plugin/`，组件目录仍位于插件根）。清单使用 [Antigravity plugin.json schema](https://antigravity.google/schemas/v1/plugin.json)，默认加载插件根 `skills/`，不另列或复制技能目录。

### 校验与安装

```bash
# 校验清单与组件；多平台仓库根目录的 AGENTS.md 会产生一条已知 warning，非 strict 模式退出码为 0
agy plugin validate /path/to/AgentForge

# 本地安装（安装后复制到 ~/.gemini/config/plugins/agentforge/）
agy plugin install /path/to/AgentForge

# 从 GitHub 仓库安装
agy plugin install https://github.com/Lixiuxiu559/AgentForge

# 列出已装插件及技能
agy plugin list
agy plugin list --json
```

本地安装不需要登录或访问市场；普通 `agy plugin install <本地路径>` 可用，它会读取 `.antigravity-plugin/plugin.json` 并安装其中声明的十四个技能。仓库根 `AGENTS.md` 位于多平台插件的 `rules/` 之外，会触发 `agy plugin validate --strict` 退出 1；这是已知 warning，不是安装失败，**勿移除仓库根 `AGENTS.md` 规范**。按官方多平台仓库建议使用非 strict 校验，或在 CI 中过滤该已知文件的 warning。

### 调用

- 直接用自然语言描述任务，Antigravity 按插件技能的 `name` 与 `description` 自动加载。
- 在对话中使用 `/<skill-name>` 显式调用，例如 `/implementation-workflow`、`/wiki`；插件技能会出现在技能列表与命令中。
- `architecture-scout` 只在用户明确要求架构机会调查时主动调用。

### 升级与卸载

```bash
agy plugin list --json                 # 查看已装版本、来源与技能
agy plugin disable agentforge          # 临时停用
agy plugin enable agentforge           # 重新启用
agy plugin install /path/to/AgentForge # 重新安装并替换现有本地安装
agy plugin uninstall agentforge        # 卸载
```

当前 Antigravity CLI 没有独立的 `plugin update` 子命令：升级时从相同本地路径或 GitHub 来源重新执行 `agy plugin install`，它会替换已有安装；也可以先 `agy plugin uninstall agentforge` 再安装。Antigravity 安装的是插件目录副本，修改仓库后需要重新安装才会生效。

## 避免重复加载

同一宿主内请只保留一种安装通道；不同宿主各自安装同一插件互不影响。

- **不要在插件之外再复制技能**：插件已从仓库根 `skills/` 加载整套技能，不要再把 `skills/*` 复制到 `~/.claude/skills`、`~/.gemini/config/skills`、`~/.agents/skills` 或项目内的 `.agents/skills` 等技能目录；同名技能会叠加或产生歧义。
- **Claude Code**：同时存在插件安装和独立技能目录时，用 `claude plugin list` / `claude plugin details agentforge` 核对，只保留一种来源；若曾额外把技能复制到独立技能目录，才需清理那些目录（不是插件缓存）。
- **Codex**：不要同时添加仓库 marketplace 和个人 marketplace 中指向同一仓库的重复条目，也不要把同一套技能另放到技能目录；用 `codex plugin list --json` 和 `codex plugin marketplace list --json` 检查重复副本，卸载时同时移除旧插件或 marketplace。
- **Antigravity**：仓库已经提供原生 `.antigravity-plugin/plugin.json`，直接 `agy plugin install` 即可；不要再用 `agy plugin import claude` 导入同一套 AgentForge，也不要把插件目录同时复制到工作区 `.agents/plugins/` 和全局 `~/.gemini/config/plugins/`。插件 `name` 全局唯一，同名插件会发生冲突并静默丢弃其中一个；用 `agy plugin list --json` 检查已装来源和技能列表。
- **升级前后**：卸载或重装后以各平台 list 输出（如 `claude plugin list --json`、`codex plugin list --json`、`agy plugin list --json`）确认没有重复条目；缓存目录中的旧版本或带 `.orphaned_at` 的残留不等于仍在加载，不要求手动清除。

## DeepSeek Harness

DSH 有两种形态，安装入口不同：

| 形态 | 安装入口 | profile |
|---|---|---|
| **桌面版 App** | 侧栏 **插件** → **添加插件** | 固定的 `desktop` |
| Web / CLI（`dsh web`） | `dsh plugin --profile <name> add …` | 自选，下文以 `web` 为例 |

### 桌面版

侧栏打开**插件**，点**添加插件**（右侧箭头是「选择添加插件方式」），在输入框里填下面任一 spec：

| 装法 | 填入 | 升级语义 |
|---|---|---|
| GitHub 简写 | `github:Lixiuxiu559/AgentForge` | 钉 commit；升级要卸载后按同一 spec 重装，跟到 main 最新提交 |
| 钉 tag | `github:Lixiuxiu559/AgentForge#v0.16.0` | 钉该 tag 的 commit，不受分支变动影响 |
| 本地目录（开发用） | `/path/to/AgentForge` | 直接读磁盘，改动立即生效 |

点**安装**之后：

- Host 先检查 spec（是否已装、各安装源能否查到、有没有 bundle patch、`engines.dsh` 是否兼容）。不通过会直接在输入框下说明原因，spec 保留可继续修改。
- 通过后执行安装，完成页点**立即启用**；直接关闭则装好但保持关闭。
- 桌面端启用了 HMR，多数情况刷新页面即生效；页面提示需要重启时再重启 App。
- 升级 / 卸载都在插件页的组合包详情里；本插件未发布到 npm，所以没有显式「更新」按钮，升级 = 卸载后按上面的 spec 重装。
- 安装日志在 `~/.dsh/profiles/desktop/.plugin-manager/logs`。

> 桌面版由 App 自己管理 `desktop` profile，App 运行期间 `dsh plugin` CLI 不会改它；App 自带 Node 与 pnpm，不需要另装。若已从 CLI 装过 `web` profile，那份与桌面版互不影响。

### Web / CLI

```bash
dsh plugin --profile web add github:Lixiuxiu559/AgentForge
```

`dsh plugin` 是 **pnpm 的转发器**：它在 profile 目录（`$DSH_HOME/profiles/<name>`）里执行
`pnpm <你的参数>`，然后读回 profile 的 `package.json` —— 凡是解析到声明了 `dsh.bundle`
的依赖，就自动追加进 `dsh.profile.bundles` 层栈（本仓库已声明，见 `package.json`）。
所以参数可以是 pnpm 接受的任何 spec：

| 装法 | 命令 | 升级语义 |
|---|---|---|
| GitHub 简写 | `dsh plugin --profile web add github:Lixiuxiu559/AgentForge` | 钉 commit，`update` 会跟到 main 最新提交 |
| 钉 tag | `dsh plugin --profile web add github:Lixiuxiu559/AgentForge#v0.16.0` | 钉该 tag 的 commit，不受分支变动影响 |
| 本地目录（开发用） | `dsh plugin --profile web add /path/to/AgentForge` | 直接读磁盘，改动立即生效 |

> ⚠️ **git 安装没有版本门控**：lockfile 里钉的是具体 commit，`dsh plugin --profile web update`
> 会重解析到分支最新提交——等于「push 即发布」。也就是说 **main 分支就是发布通道**。
> 本插件未发布到 npm，所以 DSH 侧没有按版本号升级的途径。

装完后**重启该 profile**（`patchReload: live` 只监听用户 patch 文件，不会重新 `apply()`）。
本仓库没有 `prepare` 脚本，两种形态都**不需要** `allowBuilds` 构建授权。

升级 / 卸载：

```bash
dsh plugin --profile web update dsh-agentforge     # 拉到 main 最新提交（或所钉分支/tag）
dsh plugin --profile web remove dsh-agentforge     # 卸载
```

> `dsh-agentforge` 是**包名**（`package.json` 的 `name`），不管用哪种 spec 装，
> 依赖键都是它，所以升级/卸载都用这个名字。

**验证装配**（不启动模型，只看组合后的插件树）：

```bash
dsh --profile web --dump-config | grep -A2 agentforge
```

> 已经用 `link:` 或 npm 装过的，先 `dsh plugin --profile web remove dsh-agentforge`
> 再按上面的 GitHub 方式重装，否则 profile 里会同时留着旧记录。
