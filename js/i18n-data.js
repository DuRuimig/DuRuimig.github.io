// Both locales share the same verification commands.
const museDemo = "git clone https://github.com/DuRuimig/muse-memory-hub.git && cd muse-memory-hub && npm run demo";
const olympusPreview = `git clone https://github.com/DuRuimig/olympus-pantheon.git &&
cd olympus-pantheon &&
OLYMPUS_DATA_DIR="$(mktemp -d)" OLYMPUS_PORT=18990 ZEUS_HERALD_DRY_RUN=1 npm run preview`;

export const I18N = {
  zh: {
    pageTitle: "杜瑞铭 · AI 产品工程与 Agent 基础设施",
    nav: {
      work: "代表作品",
      index: "科研与工程",
      about: "关于我",
      contact: "简历与联系",
      lang: "EN",
      themeToDark: "深色",
      themeToLight: "浅色"
    },
    hero: {
      status: "2027 年 1 月考后到岗 · 寒假全职，开学后远程，合计至少 3 个月",
      heading: "你好，我是杜瑞铭。",
      subtitle: "南京理工大学应用统计学本科生，正在寻找 AI 应用与智能体研发实习。",
      bio1: "两个项目都有 <code>auth</code> 目录，编程助手该用哪套测试规则？<strong>MUSE</strong> 用项目路径区分规则，<strong>Olympus</strong> 把任务和记忆放到同一个桌面工作台。",
      bio2: "我用 AI 辅助编码，关注需求定义、边界条件和结果验证。",
      btnResume: "简历 PDF",
      btnGithub: "GitHub ↗",
      btnEmailCopied: "已复制邮箱：46845369@qq.com",
      btnCmdk: "导航",
      museLink: "MUSE 演示 →",
      olympusLink: "Olympus 源码 ↗",
      resumeMenu: [
        { key: "product", title: "A · AI 产品工程与应用开发", sub: "桌面工作台与工具交互" },
        { key: "infra", title: "B · Agent 平台与软件工程", sub: "项目记忆与会话接力" },
        { key: "research", title: "C · 科研评测与三维计算", sub: "服装 CAD 与模型评测" },
      ]
    },
    showcase: {
      kicker: "Open source",
      heading: "开源项目",
      zoomHint: "点击查看大图",
      olympus: {
        title: "OLYMPUS",
        stack: "Swift · Node.js · C11 · WebGL2",
        desc: "<strong>macOS 上的 AI 工作台。</strong>关掉窗口后，菜单栏仍可用。界面按需启动，后台任务与界面分开运行。公开预览用虚构数据展示任务、记忆和路由状态，无需 API 密钥。",
        githubBtn: "GitHub 源码 ↗",
        detailBtn: "设计取舍与预览命令 →",
        views: [
          {
            id: "rotunda",
            label: "工作台",
            src: "./assets/screenshots/olympus-rotunda-day.png",
            alt: "Olympus 圆厅与三个功能入口",
            caption: "从圆厅进入任务、记忆和路由视图"
          },
          {
            id: "muse",
            label: "记忆",
            src: "./assets/screenshots/olympus-muse-urn.png",
            alt: "MUSE 记忆目录与示例笔记",
            caption: "在 Olympus 中查看示例记忆"
          },
          {
            id: "zeus",
            label: "任务",
            src: "./assets/screenshots/olympus-zeus-sanctum.png",
            alt: "ZEUS 任务面板与启动说明",
            caption: "查看任务面板与操作说明"
          },
          {
            id: "hermes",
            label: "路由",
            src: "./assets/screenshots/olympus-hermes-sandbox.png",
            alt: "Hermes 沙盘中的示例节点",
            caption: "预览仅展示模拟路由状态"
          }
        ]
      },
      muse: {
        title: "MUSE",
        stack: "Node.js · SQLite · MCP",
        desc: "<strong>给编程助手用的本地记忆工具。</strong>在同一个 SQLite 数据库中，按类别、项目路径和访问规则筛选记录。配图为 Olympus 中的记忆界面，独立演示在终端运行。",
        githubBtn: "GitHub 源码 ↗",
        detailBtn: "查看示例与运行命令 →",
        termHead: "npm run demo · 合成示例",
        termPass: "4 个场景",
        termRows: [
          { k: "01 · 访问范围", v: "编程会话未检索到受限的示例记录。" },
          { k: "02 · 同名目录", v: "alpha/auth 与 beta/auth 各自取回所属项目的规则。" },
          { k: "03 · 会话接力", v: "275.0 KiB → 3.4 KiB，校验脱敏后的用户消息。", accent: true },
          { k: "04 · 日志读取", v: "示例中允许读取 30 行，拒绝读取 120 行。" },
        ],
        termFoot: museDemo
      }
    },
    index: {
      kicker: "Research & engineering",
      heading: "研究与其他项目",
      rows: [
        {
          name: "三维重建与服装 CAD",
          tag: "两篇在研",
          desc: "如何判断二维版片的改动能否在三维服装上得到预期效果？研究中，我关注输入处理、测量方式和对照实验。",
          metric: "一篇合作稿二修中",
          actionType: "drawer",
          drawerId: "research",
          actionText: "研究问题与验证方法 →"
        },
        {
          name: "AEGIS v0.3.1",
          tag: "macOS · Python",
          desc: "管理多个 AI 客户端的本地工作区，支持创建快照和恢复。",
          metric: "个人工具",
          actionType: "none",
          actionText: ""
        },
        {
          name: "Name That LLM",
          tag: "两人合作",
          desc: "我与一位队友合作研究如何从文本判断生成它的语言模型，关注评测结果能否推广到新问题。",
          metric: "文本溯源",
          actionType: "none",
          actionText: ""
        },
        {
          name: "南理数统课程资料库",
          tag: "微信小程序 · Express",
          desc: "支持查找课程与开课安排，通过邀请和权限分级管理资料访问。",
          metric: "开源",
          actionType: "link",
          href: "https://github.com/DuRuimig/njust-math-stat",
          actionText: "GitHub ↗"
        }
      ]
    },
    about: {
      kicker: "How I Work",
      heading: "我怎样做项目",
      items: [
        {
          label: "从问题出发",
          html: "日常在 Claude Code、Codex 和 Gemini 之间切换时，项目约束很容易丢失。我关注下一个会话需要什么信息，以及哪些内容应该留在原来的项目里。"
        },
        {
          label: "与 AI 协作",
          html: "我用编程助手参与实现与代码检查，再用具体例子核对行为。比如把两个项目的同名目录交给 MUSE，检查返回结果里有没有另一个项目的规则。"
        },
        {
          label: "验证范围",
          html: "我把公开演示、默认测试和可选集成测试分开记录。我的项目用到了 Python、Node.js 和 SQLite，我也在继续学习软件工程与深度学习。"
        }
      ]
    },
    contact: {
      kicker: "Internship & Resume",
      heading: "实习安排与简历",
      facts: [
        { label: "教育背景", val: "南京理工大学 · 应用统计学（2024.09 – 2028.06，大三本科在读）" },
        { label: "实习时间", val: "2027 年 1 月期末考试后可到岗。寒假全职，开学后远程继续，合计至少 3 个月。学期时段按课表确认。" },
        { label: "工作方式偏好", val: "优先全程远程。仅在明确提供住房补贴并支持开学后转远程时，寒假可在南京、苏州、深圳或杭州线下实习。" },
        { label: "目标方向", val: "AI 应用与产品工程、智能体平台、模型评测、智能 CAD" }
      ],
      resumes: [
        {
          key: "product",
          kicker: "A · PDF",
          title: "AI 产品工程与应用开发",
          desc: "桌面工作台与工具交互",
          cta: "打开中文 PDF ↗"
        },
        {
          key: "infra",
          kicker: "B · PDF",
          title: "Agent 平台与软件工程",
          desc: "项目记忆与会话接力",
          cta: "打开中文 PDF ↗"
        },
        {
          key: "research",
          kicker: "C · PDF",
          title: "科研评测与三维计算",
          desc: "服装 CAD 与模型评测",
          cta: "打开中文 PDF ↗"
        }
      ],
      emailCopyLabel: "邮箱：46845369@qq.com（点击复制）",
      githubLabel: "GitHub：github.com/DuRuimig ↗",
      olympusLabel: "Olympus 仓库 ↗",
      museLabel: "MUSE 仓库 ↗"
    },
    footer: {
      left: "© 2026 杜瑞铭 (Ruiming Du) · 南京理工大学应用统计学",
      right: "AI 应用与智能体研发"
    },
    drawers: {
      close: "关闭 [ESC]",
      copyCmd: "复制复现命令",
      copiedCmd: "已复制",
      olympus: {
        kicker: "Olympus · macOS",
        title: "关掉窗口，为什么还能查看任务？",
        lead: "Olympus 把菜单栏、图形界面和后台任务分开。需要查看任务或记忆时才启动界面，关闭窗口时不必退出菜单栏应用。",
        sections: [
          { heading: "怎样检查进程分工", items: [
            "在 macOS 构建中，<code>otool -L</code> 列出的菜单栏程序直接依赖里没有 WebKit。WebGL 界面由另一个进程显示。",
            "这样可以独立检查界面开关对后台任务的影响。仅看菜单栏进程的内存，无法判断整个工作台的占用。"
          ] },
          { heading: "试一试公开预览", items: [
            "在空目录执行下方命令，打开终端显示的本地地址。进入 MUSE，对照示例数据查看默认可见的 26 条记录。另有两条处于锁定状态。",
            "浏览器预览用虚构数据展示界面，无需 API 密钥。原生菜单栏应用需在 macOS 上另行构建。按 Ctrl+C 停止预览。"
          ] }
        ],
        callout: "在 macOS 和 Node.js 26.4.0 下验证过预览启动。另行运行 <code>npm test</code> 时，默认两套测试共 26 项通过。此结果不含扩展集成测试。",
        code: olympusPreview
      },
      muse: {
        kicker: "MUSE · SQLite",
        title: "两个 auth 目录，两套测试规则",
        lead: "在下方的合成示例里，项目 alpha 用 Node.js 运行测试，项目 beta 用 Vitest。两个目录都叫 auth，靠关键词很难判断应该执行哪条命令。",
        sections: [
          { heading: "从当前目录判断项目", items: [
            "把同名规则分别保存到两个项目范围。在 <code>proj-alpha/auth</code> 检索时，结果应包含 <code>ALPHA_ONLY</code>，且不含 <code>BETA_ONLY</code>。切换到 beta 后，条件相反。",
            "再检查目录边界。<code>train</code> 与 <code>training-notes</code> 的开头相同，后者不应继承前者的规则。"
          ] },
          { heading: "怎样检查一次会话接力", items: [
            "示例把 275.0 KiB 合成日志整理成 3.4 KiB 的接力文件，按字节约减 98.8%。该比例只描述这份样例，不能据此估算实际模型费用。",
            "程序先脱敏，再用 SHA-256 核对导出的用户消息。演示检查两段消息的摘要和特殊字符。"
          ] }
        ],
        callout: "在 macOS 和 Node.js 26.4.0 上，<code>npm run demo</code> 展示四个场景。在同一目录另行运行 <code>npm test</code>，独立模式下五套测试通过，执行 304 次断言，包含循环检查，不含 Olympus 界面联测。",
        code: museDemo
      },
      research: {
        kicker: "Research · 3D",
        title: "怎样判断衣服改到了预期尺寸？",
        lead: "二维纸样上的线段长度、三维仿真中的围度和实物测量各有自己的测量条件。比较结果前，先要说明测量对象和方法。",
        sections: [
          { heading: "公开基线的检查", items: [
            "核对输入图像与掩码是否遵循相同预处理规则，再看几何输出是否可用于测量。",
            "分开记录推理能否完成、测量是否一致，以及结果能否与论文指标比较。"
          ] }
        ],
        callout: "两篇稿件在研，其中一篇合作稿正在进行第二轮修订。这里仅介绍研究问题和公开基线的检查思路。"
      }
    },
    cmdk: {
      placeholder: "搜索项目、简历或邮箱",
      empty: "没有匹配的指令",
      items: [
        { id: "resume-a", label: "简历 A · AI 产品工程", hint: "PDF" },
        { id: "resume-b", label: "简历 B · Agent 平台", hint: "PDF" },
        { id: "resume-c", label: "简历 C · 科研评测", hint: "PDF" },
        { id: "drawer-olympus", label: "Olympus 设计与预览", hint: "Case Study" },
        { id: "drawer-muse", label: "MUSE 示例与命令", hint: "Case Study" },
        { id: "drawer-research", label: "三维服装研究问题", hint: "Research" },
        { id: "gh-olympus", label: "打开 GitHub · DuRuimig/olympus-pantheon", hint: "GitHub ↗" },
        { id: "gh-muse", label: "打开 GitHub · DuRuimig/muse-memory-hub", hint: "GitHub ↗" },
        { id: "copy-email", label: "复制求职邮箱 46845369@qq.com", hint: "Copy" },
        { id: "toggle-lang", label: "切换语言：中文 / English", hint: "i18n" },
        { id: "toggle-theme", label: "切换主题：浅色 / 深色", hint: "Theme" }
      ]
    }
  },
  en: {
    pageTitle: "Ruiming Du · AI Product Engineering & Agent Infrastructure",
    nav: {
      work: "Selected Work",
      index: "Research",
      about: "About",
      contact: "Resume & Contact",
      lang: "中文",
      themeToDark: "Dark",
      themeToLight: "Light"
    },
    hero: {
      status: "After exams in January 2027 · Full-time over winter break, then remote · 3+ months total",
      heading: "Hi, I'm Ruiming Du.",
      subtitle: "I study applied statistics at Nanjing University of Science and Technology. I’m looking for an internship building AI applications and coding agents.",
      bio1: "Two projects have an <code>auth</code> folder. Which test command should a coding assistant use? <strong>MUSE</strong> looks up rules by project path. <strong>Olympus</strong> brings tasks and saved context together on macOS.",
      bio2: "I use AI tools to help write code and focus on defining requirements, checking edge cases and testing results.",
      btnResume: "Résumés (Chinese)",
      btnGithub: "GitHub ↗",
      btnEmailCopied: "Copied email: 46845369@qq.com",
      btnCmdk: "Menu",
      museLink: "MUSE demo →",
      olympusLink: "Olympus code ↗",
      resumeMenu: [
        { key: "product", title: "A · AI applications", sub: "Desktop tools and interaction design" },
        { key: "infra", title: "B · Agent infrastructure", sub: "Project context and session handoffs" },
        { key: "research", title: "C · Research and evaluation", sub: "Garment CAD and model evaluation" },
      ]
    },
    showcase: {
      kicker: "Open source",
      heading: "Selected projects",
      zoomHint: "Click to inspect full size",
      olympus: {
        title: "OLYMPUS",
        stack: "Swift · Node.js · C11 · WebGL2",
        desc: "<strong>A macOS workspace for AI tools.</strong> Close the window and the menu bar app stays available. The interface runs separately from background tasks. The preview uses sample data and requires no API keys.",
        githubBtn: "GitHub Repo ↗",
        detailBtn: "Design notes and preview →",
        views: [
          {
            id: "rotunda",
            label: "Workspace",
            src: "./assets/screenshots/olympus-rotunda-day.png",
            alt: "Olympus rotunda with three navigation options",
            caption: "Open the task, memory or routing view"
          },
          {
            id: "muse",
            label: "Memory",
            src: "./assets/screenshots/olympus-muse-urn.png",
            alt: "MUSE memory browser with sample notes",
            caption: "Sample memories in Olympus"
          },
          {
            id: "zeus",
            label: "Tasks",
            src: "./assets/screenshots/olympus-zeus-sanctum.png",
            alt: "ZEUS task panel with startup instructions",
            caption: "Task controls and instructions"
          },
          {
            id: "hermes",
            label: "Routing",
            src: "./assets/screenshots/olympus-hermes-sandbox.png",
            alt: "Sample nodes in the Hermes preview",
            caption: "Simulated routing status"
          }
        ]
      },
      muse: {
        title: "MUSE",
        stack: "Node.js · SQLite · MCP",
        desc: "<strong>Local memory for coding assistants.</strong> MUSE filters records in a single SQLite database by category, project path and access rules. The screenshot shows the Olympus interface. The standalone demo runs in a terminal.",
        githubBtn: "GitHub Repo ↗",
        detailBtn: "Examples and commands →",
        termHead: "npm run demo · Synthetic data",
        termPass: "4 scenarios",
        termRows: [
          { k: "01 · Access rules", v: "A coding session cannot retrieve the restricted sample note." },
          { k: "02 · Same folder name", v: "Each auth folder returns only its own project’s rules." },
          { k: "03 · Session handoff", v: "275.0 KiB → 3.4 KiB. Checksums cover redacted user messages.", accent: true },
          { k: "04 · Log reads", v: "The example allows a 30-line read and rejects 120 lines." },
        ],
        termFoot: museDemo
      }
    },
    index: {
      kicker: "More work",
      heading: "Research and other projects",
      rows: [
        {
          name: "3D reconstruction and garment CAD",
          tag: "Two manuscripts in progress",
          desc: "How do changes to a flat pattern affect the reconstructed garment? I study how input processing and measurement choices affect the answer.",
          metric: "One co-authored paper in revision",
          actionType: "drawer",
          drawerId: "research",
          actionText: "Research questions →"
        },
        {
          name: "AEGIS v0.3.1",
          tag: "macOS · Python",
          desc: "A command-line tool for managing local AI workspaces and restoring snapshots.",
          metric: "Personal tool",
          actionType: "none",
          actionText: ""
        },
        {
          name: "Name That LLM",
          tag: "Two-person team",
          desc: "A teammate and I study how to identify which language model generated a text and how well predictions hold up on new prompts.",
          metric: "Text attribution",
          actionType: "none",
          actionText: ""
        },
        {
          name: "NJUST course directory",
          tag: "WeChat Mini Program · Express",
          desc: "Browse courses and schedules in a WeChat Mini Program. Invitations and roles determine who can access the materials.",
          metric: "Open source",
          actionType: "link",
          href: "https://github.com/DuRuimig/njust-math-stat",
          actionText: "GitHub ↗"
        }
      ]
    },
    about: {
      kicker: "How I Work",
      heading: "How I approach a project",
      items: [
        {
          label: "Where I start",
          html: "I switch between Claude Code, Codex and Gemini. When a task moves to a new session, I ask which instructions need to follow it and which details belong only to the original project."
        },
        {
          label: "Working with AI",
          html: "I use coding assistants for implementation and review. I check their work against concrete examples, such as whether MUSE returns a rule from the wrong project when folder names match."
        },
        {
          label: "What the tests cover",
          html: "I report demos, default tests and optional integrations separately. My projects use Python, Node.js and SQLite. I’m continuing to study software engineering and deep learning."
        }
      ]
    },
    contact: {
      kicker: "Internship & Resume",
      heading: "Availability and résumés",
      facts: [
        { label: "Education", val: "Nanjing University of Science & Technology · Applied Statistics (2024.09 – 2028.06)" },
        { label: "Availability", val: "I can start after exams in January 2027 and commit to at least three months in total. I’m available full-time during winter break and remotely afterward, with hours subject to my class schedule." },
        { label: "Location Policy", val: "I prefer remote work. During the break I can work on site only in Nanjing, Suzhou, Shenzhen or Hangzhou, with a housing stipend and a switch to remote work when classes resume." },
        { label: "Target Roles", val: "AI applications, agent infrastructure, model evaluation and garment CAD" }
      ],
      resumes: [
        {
          key: "product",
          kicker: "A · PDF",
          title: "AI applications",
          desc: "Desktop tools and interaction design",
          cta: "Open PDF in Chinese ↗"
        },
        {
          key: "infra",
          kicker: "B · PDF",
          title: "Agent infrastructure",
          desc: "Project context and session handoffs",
          cta: "Open PDF in Chinese ↗"
        },
        {
          key: "research",
          kicker: "C · PDF",
          title: "Research and evaluation",
          desc: "Garment CAD and model evaluation",
          cta: "Open PDF in Chinese ↗"
        }
      ],
      emailCopyLabel: "Email: 46845369@qq.com (Click to copy)",
      githubLabel: "GitHub: github.com/DuRuimig ↗",
      olympusLabel: "Olympus Repo ↗",
      museLabel: "MUSE Repo ↗"
    },
    footer: {
      left: "© 2026 Ruiming Du (杜瑞铭) · Applied Statistics, NJUST",
      right: "AI applications and agent infrastructure"
    },
    drawers: {
      close: "Close [ESC]",
      copyCmd: "Copy Command",
      copiedCmd: "Copied",
      olympus: {
        kicker: "Olympus · macOS",
        title: "What keeps running when the window closes?",
        lead: "Olympus separates the menu bar app, the graphical interface and background tasks. You can open the interface on demand and close it without quitting the menu bar app.",
        sections: [
          { heading: "Checking process boundaries", items: [
            "On macOS, <code>otool -L</code> showed no direct WebKit dependency in the menu bar executable. A separate process displays the WebGL interface.",
            "This separation lets us check how closing the window affects ongoing tasks. Measuring the menu bar app alone would understate total memory use."
          ] },
          { heading: "Try the preview", items: [
            "Run the command below in an empty directory. Open the local address printed in your terminal, then select MUSE. Of 28 sample notes, 26 are visible by default and two are locked.",
            "The browser preview uses synthetic data and requires no API keys. The native menu bar app needs a separate macOS build. Press Ctrl+C to stop the preview."
          ] }
        ],
        callout: "Preview startup was verified on macOS with Node.js 26.4.0. Separately, <code>npm test</code> passed 26 checks across two default suites. This count excludes extended integration tests.",
        code: olympusPreview
      },
      muse: {
        kicker: "MUSE · SQLite",
        title: "Two auth folders, two sets of test rules",
        lead: "In this synthetic example, project alpha uses the Node.js test runner and beta uses Vitest. Both folders are called auth. A keyword search alone could suggest the wrong command.",
        sections: [
          { heading: "Scope each rule to its project", items: [
            "Store two rules with the same title under different project paths. In <code>proj-alpha/auth</code>, the result should include <code>ALPHA_ONLY</code> and exclude <code>BETA_ONLY</code>. In beta, the reverse should hold.",
            "Check the directory boundary too. A folder named <code>training-notes</code> should never inherit the rules for <code>train</code> just because the names share a prefix."
          ] },
          { heading: "Verify a session handoff", items: [
            "A 275.0 KiB synthetic log produced a 3.4 KiB handoff file, about 98.8% smaller by byte count. This example does not measure model costs.",
            "MUSE redacts user messages before computing SHA-256 checksums. The demo verifies the checksums and special characters in two exported messages."
          ] }
        ],
        callout: "On macOS with Node.js 26.4.0, <code>npm run demo</code> demonstrates four scenarios. Separately, <code>npm test</code> passed five standalone suites with 304 assertions, including checks in loops. This run excluded the optional Olympus UI tests.",
        code: museDemo
      },
      research: {
        kicker: "Research · 3D",
        title: "How do you verify a garment’s dimensions?",
        lead: "A length on a flat pattern, a circumference in a 3D simulation and a measurement on a finished garment have different meanings. I start by specifying what is being measured and how.",
        sections: [
          { heading: "Checking a public baseline", items: [
            "Check how input images and masks are preprocessed before measuring the resulting geometry.",
            "Report inference completion, measurement consistency and comparability with published metrics separately."
          ] }
        ],
        callout: "Two manuscripts are in progress, including one co-authored paper in its second round of revisions. This note covers the research question and ways to check a public baseline."
      }
    },
    cmdk: {
      placeholder: "Search projects, résumés or email",
      empty: "No matching commands",
      items: [
        { id: "resume-a", label: "Resume A · AI applications (Chinese)", hint: "PDF" },
        { id: "resume-b", label: "Resume B · Agent infrastructure (Chinese)", hint: "PDF" },
        { id: "resume-c", label: "Resume C · Research (Chinese)", hint: "PDF" },
        { id: "drawer-olympus", label: "Olympus design and preview", hint: "Case Study" },
        { id: "drawer-muse", label: "MUSE examples and commands", hint: "Case Study" },
        { id: "drawer-research", label: "3D garment research", hint: "Research" },
        { id: "gh-olympus", label: "Open GitHub · DuRuimig/olympus-pantheon", hint: "GitHub ↗" },
        { id: "gh-muse", label: "Open GitHub · DuRuimig/muse-memory-hub", hint: "GitHub ↗" },
        { id: "copy-email", label: "Copy Email 46845369@qq.com", hint: "Copy" },
        { id: "toggle-lang", label: "Switch Language: English / 中文", hint: "i18n" },
        { id: "toggle-theme", label: "Toggle Theme: Light / Dark", hint: "Theme" }
      ]
    }
  }
};
