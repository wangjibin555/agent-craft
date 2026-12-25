# Agent Craft

[中文站](https://wangjibin555.github.io/agent-craft/) · [English site](https://wangjibin555.github.io/agent-craft/index-en.html) · [MIT](LICENSE)

十个可独立安装的 AI Agent 技能、三十个虚构实操案例和四篇组合使用指南。中英文版本包含相同的任务、示例与验收条件。案例中的结果用于解释如何判断成功，不能作为性能测试数据。

Ten standalone AI agent skills, thirty fictional examples and four guides to combining them. Both languages cover the same tasks, examples and acceptance conditions. Example outcomes illustrate what to check and do not represent measured performance.

| 技能 | Field notes |
| --- | --- |
| [分层会话调度与监督](content/zh/layered-agent-supervision/article.md) | [Supervise parallel agents](content/en/layered-agent-supervision/article.md) |
| [根因分析与闭环恢复](content/zh/root-cause-recovery/article.md) | [Recover from a blocked task](content/en/root-cause-recovery/article.md) |
| [自主任务全链路排障](content/zh/trace-autonomous-workflow/article.md) | [Trace an autonomous workflow](content/en/trace-autonomous-workflow/article.md) |
| [测试失败四类归因](content/zh/triage-test-failures/article.md) | [Triage failing tests](content/en/triage-test-failures/article.md) |
| [正常上游模拟与真实下游验证](content/zh/verify-with-valid-upstream/article.md) | [Verify with valid upstream input](content/en/verify-with-valid-upstream/article.md) |
| [Agent 自主能力架构](content/zh/agent-autonomy-design/article.md) | [Design for agent autonomy](content/en/agent-autonomy-design/article.md) |
| [派工核实与补位](content/zh/verify-dispatch/article.md) | [Verify task pickup](content/en/verify-dispatch/article.md) |
| [自主任务的效果验收](content/zh/autonomous-loop-verification/article.md) | [Verify autonomous outcomes](content/en/autonomous-loop-verification/article.md) |
| [结构化思考](content/zh/struct-thinking/article.md) | [Structure a decision](content/en/struct-thinking/article.md) |
| [长程任务接续](content/zh/long-task-continuity/article.md) | [Keep long tasks moving](content/en/long-task-continuity/article.md) |
| [实践指南](content/zh/guides.md) | [Guides](content/en/guides.md) |

## 安装 · Install

从站点的技能详情页下载单个 ZIP，或从本仓库的 `content/zh` 和 `content/en` 中选择一种语言。将对应的技能目录（含 SKILL.md）复制到 Codex 的 `~/.agents/skills/` 或 Claude Code 的 `~/.claude/skills/`。已有同名目录时，先核对改动。打开新会话，用技能名和一条案例提示词试用。技能本身不会创建后台任务，也不会授予工具权限。

Download one ZIP from a skill page or pick one language under `content/zh` or `content/en`. Copy the skill folder containing SKILL.md into `~/.agents/skills/` for Codex or `~/.claude/skills/` for Claude Code. Review differences before replacing an existing folder. Start a new session and try a skill with a sample prompt. Skills cannot create background jobs or grant tool permissions on their own.

## 本地预览 · Local preview

需要 Node.js 22、zip、unzip 和 Python 3。构建时校验双语标题结构、案例数量、技能标识和压缩包内容。主分支通过检查后由 GitHub Actions 部署至 Pages。

Use Node.js 22, zip, unzip and Python 3. The build checks bilingual heading structure, example counts, skill IDs and archive contents. GitHub Actions deploys successful builds from main to Pages.

```sh
npm ci --ignore-scripts
npm test
python3 -m http.server --bind 127.0.0.1 -d dist 8000
```
