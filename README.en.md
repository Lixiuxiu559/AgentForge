<p align="center">
  <img src="docs/assets/hero.en.png" alt="AgentForge — Project Wiki, code investigation, implementation and review. Engineering skills for coding agents." width="100%">
</p>

<p align="center">
  <a href="https://github.com/Lixiuxiu559/AgentForge/actions/workflows/validate.yml"><img src="https://github.com/Lixiuxiu559/AgentForge/actions/workflows/validate.yml/badge.svg" alt="Validate"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-22c55e.svg" alt="MIT License"></a>
  <img src="https://img.shields.io/badge/Skills-14-8b5cf6.svg" alt="14 skills">
</p>

<p align="center"><a href="README.md">简体中文</a> · English</p>

# Engineering workflows for your coding agent

**AgentForge is an engineering skills plugin for coding agents.** Build a Project Wiki to preserve code knowledge, then use practical workflows to implement and validate changes. The skills cover understanding a repository, building features, debugging, reviewing changes and assessing tests.

Install it in **Codex, Claude Code, Google Antigravity or DeepSeek Harness** and work in your existing repository. You set the goal; the agent uses the skills to organize investigation, implementation and validation, then reports results and unresolved issues.

[Get started](#get-started) · [Project Wiki](#project-knowledge-that-developers-and-agents-can-navigate) · [All skills](#choose-from-fourteen-skills) · [Installation and updates](docs/installation.md)

## What you can do

### Project knowledge that developers and agents can navigate

When joining an unfamiliar repository, investigating complex modules or preparing for future development, use `wiki` to generate a Project Wiki from the actual code. It explains architecture, module responsibilities, key flows and development practices, with source references for key conclusions.

- **A code guide for developers:** navigate from the project overview to architecture, modules and flows, then follow source links to the implementation.
- **A knowledge entry point for agents:** use the catalog and page summaries to choose what to read, and check the code before making key decisions.
- **Knowledge maintained alongside code:** Markdown lives in the repository's `docs/wiki/`, ready to commit, review and update when the code changes.

```text
Use wiki to generate an English Project Wiki for this repository, covering
architecture, core modules, key flows and a development guide.
```

For an existing Wiki:

```text
Use wiki to update the pages affected by these code changes,
verify the source references, and run check when done.
```

`check` validates the catalog, pages, language and links. Content accuracy still requires checking the code. [Explore AgentForge's own Project Wiki](docs/wiki/README.md) (Chinese).

### Deliver features with clear validation

For low-risk changes such as editing copy or styling on a production page, the agent makes the change and checks the affected behavior. Use `prototype` for copy or style edits to an existing offline prototype. Only the affected parts need updating and checking. Use `implementation-workflow` for changes across modules or clients, dependencies that need coordination, explicit orchestration requests or high-risk work. It coordinates integration and selects checks and audits by risk. Even a permission change in one file needs checks for both allowed and denied actions. The summary covers changes, actual results and remaining risks.

```text
Use implementation-workflow to add CSV export to this project. Follow the existing
permission and filtering rules, add necessary tests, and report changes and validation results.
```

### Base fixes on causes and evidence

Diagnosis alone is read-only. For a specific failure, `bug-debugging` normally presents the cause, evidence, proposed fix, impact and verification plan, waits for approval, then implements the fix and retests the original scenario. With sufficient evidence, the agent can proceed within an approved plan or your explicit advance authorization for reversible, low-risk fixes within a defined scope.

The agent does not infer approval from “fix it,” an assignment, silence, a file path alone or permission to add diagnostic logs. The agent checks authorization separately for material changes to the plan or scope, increased risk, public contracts, migrations, permissions and writes to external systems.

```text
Use bug-debugging to investigate this intermittent request timeout.
First explain the cause, evidence and proposed fix.
```

### Review the important questions before committing

`diff-review` checks correctness, repository standards and requirements separately by default. A correctness-only review skips searching for standards and requirements. Missing requirements leave only the Spec assessment open. For more evidence, audit complexity and coverage risks, or use the project's existing mutation-testing tools to assess whether tests catch logic errors.

```text
Use diff-review to review the current changes. Report correctness,
standards and requirements findings separately.
```

## How the skills can work together

![Capability illustration: wiki builds maintainable project knowledge, research gathers code evidence, implementation-workflow implements and validates changes, and diff-review checks correctness, standards and requirements.](docs/assets/workflow.en.gif)

*This illustrates capabilities; it is not a host recording. Choose the skills your task needs. Running the entire sequence is optional. [View the still image](docs/assets/workflow.en.png).*

For a formal PRD, page prototype, technical design or test case design, use `pm`, `prototype`, `architecture-design` or `test-design` respectively. These skills deliver HTML; prototypes may start with a static quick mockup depending on delivery depth. Implementing agreed requirements or adding tests does not automatically start these workflows.

## Get started

### Codex

```bash
codex plugin marketplace add Lixiuxiu559/AgentForge
codex plugin add agentforge@agentforge
```

Start a new task after installation and try one of the examples above.

### Claude Code

```bash
claude plugin marketplace add Lixiuxiu559/AgentForge
claude plugin install agentforge@agentforge
```

Restart Claude Code after installation. You can also select a skill explicitly with commands such as `/agentforge:implementation-workflow`.

### Google Antigravity

Install from a local checkout or directly from the GitHub repository:

```bash
agy plugin install /path/to/AgentForge
agy plugin install https://github.com/Lixiuxiu559/AgentForge
agy plugin list --json
```

Describe the task in natural language or invoke a skill explicitly with `/<skill-name>`, such as `/implementation-workflow`. Re-run `agy plugin install` (or uninstall and reinstall) to upgrade. See [Installation and updates](docs/installation.md) (Chinese) for details and duplicate-loading notes.

### DeepSeek Harness

In the desktop app, open **Plugins → Add plugin** in the sidebar, enter `github:Lixiuxiu559/AgentForge`, then install and enable it.

Web / CLI:

```bash
dsh plugin --profile web add github:Lixiuxiu559/AgentForge
```

Restart the corresponding profile after installation. See [Installation and updates](docs/installation.md) (Chinese) for updates, local installation, pinned versions and troubleshooting.

## Choose from fourteen skills

| What you want to do | Skill | What you get |
|---|---|---|
| Build and maintain project knowledge | [`wiki`](skills/wiki/SKILL.md) | A Project Wiki for developers and agents: navigation, architecture and module guides, source references and updates based on code changes |
| Pressure-test a plan or decision | [`grilling`](skills/grilling/SKILL.md) | Check facts, ask one question at a time with a recommendation, and let you decide and confirm agreement |
| Coordinate work across modules or manage high-risk changes | [`implementation-workflow`](skills/implementation-workflow/SKILL.md) | Task breakdown and integration as needed, checks based on risk and a concise summary |
| Diagnose and fix a bug | [`bug-debugging`](skills/bug-debugging/SKILL.md) | Root-cause evidence, a proposed fix and regression checks. Approval comes first unless existing authorization covers the fix |
| Review changes before committing | [`diff-review`](skills/diff-review/SKILL.md) | Separate findings for correctness, standards and requirements, or just the requested area |
| Investigate code or technical questions | [`research`](skills/research/SKILL.md) | Evidence-based conclusions from multi-step investigation and cross-checking |
| Turn an idea into a reviewable design | [`pm`](skills/pm/SKILL.md) · [`prototype`](skills/prototype/SKILL.md) · [`architecture-design`](skills/architecture-design/SKILL.md) | HTML PRDs and technical designs, or page prototypes by delivery depth (static quick mockups allowed) |
| Assess test protection | [`test-design`](skills/test-design/SKILL.md) · [`mutation-testing`](skills/mutation-testing/SKILL.md) | Gaps in business scenarios and assertions, or an audit using existing mutation-testing tools |
| Assess change risk and refactoring opportunities | [`complexity-audit`](skills/complexity-audit/SKILL.md) · [`architecture-scout`](skills/architecture-scout/SKILL.md) | Complexity and coverage risks, or evidence-based architecture candidates; architecture investigation requires an explicit user request |
| Prepare a separate development directory | [`worktree`](skills/worktree/SKILL.md) | Create or safely remove a Git worktree while preserving the branch |

```text
Use grilling to pressure-test this plan. Ask one question at a time, give a
recommendation for each, and wait for my answer before continuing.
```

`grilling` delivers agreed decisions. Use `pm` for a PRD and request execution separately; it does not start another workflow automatically.

## Work in your existing development environment

Skills are maintained in Markdown and share one source of methods and references. The bundled JavaScript has zero dependencies, and no MCP service is required. Your host provides the model, tools and execution permissions. Scripts use Node.js; Git operations require Git.

Choose skills by goal, scope and risk. Each works independently without an external orchestrator. If the host cannot delegate, the agent works sequentially. An assigned agent reuses valid evidence from the same baseline, completes the requested work and checks, and reports back without delegating again or repeating a full review. An agent explicitly assigned to coordinate can organize further tasks within its scope and host permissions. Neither assignment grants additional authority.

Reviews and audits only report findings. Fixes require appropriate authorization. Audits reuse the project's existing tools and disclose limitations when tools or data are missing.

## Contribute

```bash
node tools/doctor.mjs
npm test
```

Structural checks validate plugin manifests, versions and skill resources. Tests cover skill loading, invocation policies, Wiki tools and release scripts. Model behavior in a real host still requires direct validation.

[Project Wiki](docs/wiki/README.md) · [Architecture](docs/architecture.md) · [Releasing](docs/releasing.md) · [Changelog](CHANGELOG.md) · [Artwork sources](docs/assets/README.md) — supporting documentation is primarily in Chinese.

## License

[MIT](LICENSE) · Copyright (c) 2026 lixiuxiu
