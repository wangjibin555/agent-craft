import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {marked} from 'marked'

const read = path => fs.readFileSync(path,'utf8')
const repo = 'https://github.com/wangjibin555/agent-craft'
const base = 'https://wangjibin555.github.io/agent-craft/'
const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
fs.rmSync('dist',{recursive:true,force:true})
fs.cpSync('assets','dist',{recursive:true})
const shapes = new Map()
for (const lang of ['zh','en']) {
  const zh = lang === 'zh'
  const t = (cn,en) => zh ? cn : en
  const url = (slug,l=lang) => (slug || 'index') + (l==='en'?'-en':'') + '.html'
  const list = [
    ['layered-agent-supervision',t('分层会话调度与监督','Supervise parallel agents'),t('协作','Coordination'),t('多个 Agent 同时改一个系统，谁负责集成，谁来独立验收？','Assign ownership, isolate changes and check the integrated result.'),t('拆分任务|指定负责人|隔离执行|独立验收','Split work|Assign owners|Isolate changes|Verify independently')],
    ['root-cause-recovery',t('根因分析与闭环恢复','Recover from a blocked task'),t('排障','Debugging'),t('同一个错误反复出现，怎样验证原因并让原任务继续？','Test a causal hypothesis and get the original task moving again.'),t('复现故障|提出假设|单变量对照|原路复验','Reproduce|Hypothesize|Change one variable|Replay')],
    ['trace-autonomous-workflow',t('自主任务全链路排障','Trace an autonomous workflow'),t('追踪','Tracing'),t('每一步都显示成功，为什么用户还没拿到结果？','Follow a single request across handoffs to find a missing outcome.'),t('选定请求|追踪交接|倒查结果|验证接续','Pick a request|Trace handoffs|Check the outcome|Verify recovery')],
    ['triage-test-failures',t('测试失败四类归因','Triage failing tests'),t('测试','Testing'),t('测试失败时，先分清产品缺陷、夹具错误、过时标准和环境差异。','Distinguish defects from bad fixtures, obsolete expectations and environment drift.'),t('保留现场|对照基线|分类归因|检验反例','Capture|Compare|Classify|Check counterexamples')],
    ['verify-with-valid-upstream',t('正常上游模拟与真实下游验证','Verify with valid upstream input'),t('验证','Verification'),t('上游还在开发，怎样提前验证下游能自动完成任务？','Exercise a real consumer before its producer is ready.'),t('构造输入|触发真实下游|独立取证|合版贯通','Prepare input|Trigger consumer|Inspect evidence|Test end to end')],
    ['agent-autonomy-design',t('Agent 自主能力架构','Design for agent autonomy'),t('架构','Architecture'),t('人决定哪些边界，程序核验哪些事实，哪些方法可以让 Agent 自己选？','Separate human decisions, runtime checks and the choices an agent can make.'),t('明确目标|划分权责|检查能力|验证边界','Define the goal|Assign decisions|Check capabilities|Test boundaries')],
    ['verify-dispatch',t('派工核实与补位','Verify task pickup'),t('派工','Dispatch'),t('子任务已发出，怎样确认有人真正接手，并在交接中保住原目标？','Check who accepted a task, what changed and when a replacement is needed.'),t('核对任务|确认接手|检查首件|验证交付','Check scope|Confirm ownership|Inspect first work|Verify delivery')],
    ['autonomous-loop-verification',t('自主任务的效果验收','Verify autonomous outcomes'),t('验收','Acceptance'),t('一次跑通能证明什么？用反例、样本和真实结果判断任务是否达标。','Distinguish a successful first run from reliable results across the full workload.'),t('定义效果|构造反例|核实首例|评估整体','Define outcomes|Test counterexamples|Verify one run|Assess the cohort')],
    ['struct-thinking',t('结构化思考','Structure a decision'),t('决策','Decisions'),t('拆开复杂问题，找出关键依赖，再用明确的标准比较选项。','Break a decision into parts, map dependencies and weigh options against explicit criteria.'),t('拆解问题|连接条件|明确标准|做出判断','Decompose|Connect|Set criteria|Decide')],
    ['long-task-continuity',t('长程任务接续','Keep long tasks moving'),t('续接','Continuity'),t('用验收项推进，保留可复用证据，让下一轮从断点继续。','Advance by acceptance checks, preserve reusable evidence and resume from the last verified state.'),t('约定验收|完成一项|记录证据|从断点继续','Define checks|Advance one item|Record evidence|Resume from the checkpoint')]
  ]
  const library=t('技能库','Skills'), guides=t('实践指南','Guides'), install=t('安装与使用','Installation')
  function page(slug,title,body) {
    const html = `<!doctype html><html lang="${t('zh-CN','en')}"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · Agent Craft</title>
<script>document.documentElement.dataset.theme=localStorage.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light')</script>
<link rel="stylesheet" href="style.css"><body>
<header><a class="logo" href="${url('')}"><i></i>Agent Craft</a>
<nav><a href="${url('')}#skills">${library}</a><a href="${url('guides')}">${guides}</a><a href="${repo}">GitHub ↗</a></nav>
<a id="lang" href="${url(slug,t('en','zh'))}">${t('English','中文')}</a>
<button id="theme" aria-label="${t('切换深浅色','Toggle theme')}">◐</button></header>
<main>${body}</main><footer><a href="${repo}">© wangjibin555</a><a href="${repo}/blob/main/LICENSE">MIT · v1.0</a></footer><script src="ui.js"></script></body></html>`
    fs.writeFileSync('dist/'+url(slug),html)
  }
  const art = `<svg viewBox="0 0 460 330" aria-hidden="true" fill="none" stroke="currentColor">
  <defs><pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r=".8" fill="currentColor" stroke="none"/></pattern></defs>
  <rect width="460" height="330" fill="url(#grid)" opacity=".36"/>
  ${Array.from({length:5},(_,i)=>`<g transform="translate(230 ${236-i*36}) scale(1 .48) rotate(45)">
  <rect x="-122" y="-122" width="244" height="244" rx="15" fill="var(--paper)" stroke-width="2"/>
  ${Array.from({length:17},(_,k)=>`<rect x="${-110+k*5}" y="${-110+k*5}" width="${220-k*10}" height="${220-k*10}" rx="${10+k}" transform="rotate(${k*(i+1)*.8})"/>`).join('')}
  <circle r="18" fill="currentColor"/></g>`).join('')}</svg>`
  page('',library,`<section class="hero"><div><small>FIELD NOTES &nbsp; / &nbsp; VOL. 02</small>
  <h1>Agent Craft</h1><p>${t(`给 AI Agent 的工程实践手册。用 ${list.length} 个可安装的技能和 ${list.length * 3} 个案例，练习决策、分工、排障和验收。`,`A field manual for AI agents. ${list.length} installable skills and ${list.length * 3} worked examples for making decisions, coordinating work and verifying outcomes.`)}</p>
  <a class="btn" href="#skills">${t('浏览技能','Browse skills')} ↓</a>　<a href="${url('guides')}">${guides} ↗</a></div>${art}</section>
  <div class="tools" id="skills"><h2>${library} <small>/ ${String(list.length).padStart(2,'0')}</small></h2>
  <input type="search" aria-label="${t('搜索技能','Search skills')}" placeholder="${t('搜索技能或场景','Search skills')}">
  <select aria-label="${t('分类','Category')}"><option value="">${t('全部分类','All categories')}</option>${list.map(r=>`<option>${r[2]}</option>`).join('')}</select></div>
  ${list.map(([id,name,type,desc],i)=>`<a class="row" data-type="${type}" href="${url(id)}"><small>${String(i+1).padStart(2,'0')}</small><div><strong>${name}</strong><small>${id}</small></div><p>${desc}</p><span>↗</span></a>`).join('')}
  <p id="empty" hidden>${t('没有匹配结果，请更换关键词或分类。','No matches. Try another search or category.')}</p>
  <div class="tools"><h2>${t('快速开始','Quick start')}</h2></div>
  ${t('打开一篇技能介绍，下载对应语言的 ZIP，解压后将整个技能目录放入工具的技能目录。首次使用可直接复制案例提示词，在隔离环境中试跑。','Open a skill, download its ZIP and extract the folder into your skill directory. Try a sample prompt in an isolated workspace.')}
  <p><a href="${url('guides')}">${t('从长任务到多 Agent 协作，阅读四篇组合指南','Explore four guides to using skills together')} →</a></p>`)

  for (const [slug,name,type,desc,flow] of [...list,['guides',guides,'04',t('从任务中遇到的问题出发，选择合适的技能组合。以下案例均为虚构演示。','Choose a combination based on the problem at hand. All scenarios are fictional.')]]) {
    const guide = slug==='guides'
    const dir = 'content/'+lang+'/'+slug
    const md = read(guide?'content/'+lang+'/guides.md':dir+'/article.md')
    const shape = md.match(/^#{2,3} /gm)
    if (zh) shapes.set(slug, shape)
    else assert.deepEqual(shape,shapes.get(slug),slug)
    let extra=''
    if (!guide) {
      const prompts=[]
      let inCase=false
      for (const token of marked.lexer(md)) {
        if (token.type==='heading' && token.depth<=3) {
          inCase=token.depth===3
          if (inCase) prompts.push(false)
        }
        if (inCase && token.type==='code' && token.text.trim()) prompts[prompts.length-1]=true
      }
      assert.deepEqual(prompts,[true,true,true], 'Expected three cases with prompts in '+dir)
      const source=read(dir+'/SKILL.md')
      assert(source.startsWith('---\nname: '+slug+'\ndescription: '))
      const file=slug+'-'+lang+'.zip'
      const target=process.cwd()+'/dist/'+file
      execFileSync('zip',['-Xq',target,slug+'/SKILL.md'],{cwd:'content/'+lang})
      execFileSync('zip',['-Xq',target,'LICENSE'])
      assert.equal(execFileSync('unzip',['-p',target,slug+'/SKILL.md'],{encoding:'utf8'}),source)
      const command = path => `<pre><code>mkdir -p "${path}" &amp;&amp; (
  cd "${path}" &amp;&amp;
  curl -fsSL "${base}${file}" -o "${file}" &amp;&amp;
  unzip -n "${file}" "${slug}/*"
)</code></pre>`
      extra=`<h2 id="install">${install}</h2><a class="btn" download href="${file}">${t('下载中文包','Download English ZIP')} ↓</a>
      <p>${t('在 macOS 或 Linux 上，按工具选择一条命令。解压时保留已有文件。两种语言使用相同目录名，只需选择一种。换语言前请先备份并移走旧目录。也可以手动解压，把技能文件夹放到下面对应的目录。','On macOS or Linux, choose one command. Extraction preserves existing files. Both languages use the same folder name, so choose one. Back up and move the existing folder before switching. You can also extract the skill folder manually to the corresponding directory below.')}</p>
      <strong>Codex</strong>${command('$HOME/.agents/skills')}
      <strong>Claude Code</strong>${command('$HOME/.claude/skills')}
      <p>${t('开启新会话，在 Codex 中输入','Open a new session. In Codex type')} <code>$${slug}</code>${t('，在 Claude Code 中输入',' or in Claude Code type ')} <code>/${slug}</code>${t('，再补充任务、授权范围和预期结果。若未识别，检查该技能目录下是否直接包含 SKILL.md。',' followed by the task, permissions and expected outcome. If missing, check that the skill folder directly contains SKILL.md.')}</p>
      <details id="source"><summary>${t('查看技能源码','View skill source')} · SKILL.md</summary><pre><code>${escape(source)}</code></pre></details>`
    }
    const toc=[]
    let n=0
    const body=marked.parse(md).replace(/<h([23])>(.*?)<\/h\1>/g,(_,level,label)=>{
      const id='section-'+(++n)
      if (level==='2') toc.push(`<a href="#${id}">${label}</a>`)
      return `<h${level} id="${id}">${label}</h${level}>`
    })
    page(slug,name,`<div class="intro"><small><a href="${url('')}#skills">${library}</a> / ${type}</small>
    <h1>${name}</h1><p class="lead">${desc}</p>
    ${guide?'':`<a class="btn" href="#install">${install} ↓</a>　<small>${slug}</small>`}</div>
    ${guide?'':`<div class="flow">${flow.split('|').map(s=>'<span>'+s+'</span>').join('<b>→</b>')}</div>`}
    <div class="layout"><aside><b>${t('本页目录','CONTENTS')}</b>${toc.join('')}${guide?'':`<a href="#install">${install} ↓</a>`}</aside>
    <article>${body}${extra}<h2>${t('继续阅读','Further reading')}</h2>
    ${list.filter(r=>r[0]!==slug).map(([id,title])=>`<a href="${url(id)}">${title} ↗</a>`).join('<br>')}</article></div>`)
  }
}
