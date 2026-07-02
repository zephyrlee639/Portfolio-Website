# AGENTS.md

Zephyr Lee portfolio AI handoff guide. Read this file first in any new Claude or
Codex conversation, then read the three source-of-truth documents listed below
before making design or code changes.

---

## 1. Project Background

This is Zephyr Lee's personal portfolio for senior/staff Product Designer and UX
Designer roles at top product companies.

The single goal is to get interviews. The portfolio itself is a design artifact:
its typography, restraint, density, reading rhythm, and information hierarchy
must prove product design judgment without relying on decorative spectacle.

The project philosophy is **Editorial Restraint**:

- Every section must earn its place.
- Design thinking matters more than deliverables.
- Show judgment, trade-offs, rejected paths, and reasoning.
- Avoid visual noise that does not carry information.

Current implementation status is documented in `PROJECT.md` and `HANDOFF.md`.

---

## 2. Source Of Truth Documents

Always read these three files before making changes:

1. `PROJECT.md` — project charter, goals, philosophy, tech stack, current phase.
2. `IA.md` — information architecture, routing, navigation, page structure.
3. `DESIGN_SYSTEM.md` — visual language, tokens, typography, layout, motion.

These documents are the highest constraints for the project.

Do not modify `PROJECT.md`, `IA.md`, or `DESIGN_SYSTEM.md` unless Zephyr
explicitly asks for that.

If implementation conflicts with the documents, the documents win.

---

## 3. Development Rules

- Follow `DESIGN_SYSTEM.md` for all visual implementation.
- Follow `IA.md` for page structure, routes, navigation, and case-study anatomy.
- Use `PROJECT.md` to judge whether a feature supports the interview goal.
- Keep visual work token-driven. Do not hard-code raw colors or ad hoc spacing in
  components when a token or established utility exists.
- Preserve the Chrome vs. Narrative split:
  - Chrome regions: interface, header, footer, work index, cards, metadata,
    TL;DR, metrics, controls.
  - Narrative regions: case-study prose, pull quotes, reflections.
- Plum is ink only: links, focus rings, small tags, hover underlines. Never use
  it as a background, gradient, glow, or atmosphere.
- Do not add decoration, gradients, parallax, scroll hijacking, or spectacle.
- Case studies must remain self-sufficient landing pages with evidence up front.
- Use composable case-study blocks as needed. Do not force every project into a
  checklist template.
- Respect the content/code boundary:
  - Code: components, tokens, layout, routing, motion.
  - Content: project metadata and MDX case-study bodies.

---

## 4. Collaboration Rules

This project may alternate between Claude and Codex.

- Claude is responsible for design decisions, narrative direction, content
  judgment, and major product/design framing.
- Codex is responsible for engineering implementation, code quality, component
  wiring, build fixes, and verification.
- Neither AI should redesign the system without explicit permission.
- Before making implementation changes, summarize the intended work and wait for
  Zephyr's confirmation when the request asks for review-gated work.
- After every completed task, update `HANDOFF.md`.

Each `HANDOFF.md` update should include:

- Files changed.
- Why they changed.
- Whether `DESIGN_SYSTEM.md` or `IA.md` were affected.
- Context the next AI needs.
- Recommended next step.

---

## 5. Current Project Notes

- The codebase is at the repository root.
- `HANDOFF.md` contains detailed recent context and known issues.
- The project is in Phase 3: MDX composable case studies are in progress.
- Current project order is Monsora, Aura, Vetis, Foto Cube, Humidity App.
- Monsora and Aura are both treated as flagship case studies.
- Monsora, Aura, and Vetis are now written from real source material with real
  images; Vetis is a focused (non-flagship) case with its own scoped theme.
- Foto Cube is now written from real source material (the design board PDF) with
  real images; it is a focused (non-flagship) case with its own light theme.
- Humidity App still uses an inferred sample narrative + placeholder media and
  needs real source material and polish.

---

## 沟通偏好（Zephyr 指定，常驻）

- 所有 cowork 对话用**简体中文**回答。
- 只输出**核心结果**,不要礼貌语、解释、过渡句。

---

## 最新交接

日期：2026-06-30
负责人：Claude（给 Codex 的进度参考）

本轮主题：**Foto Cube 按真实素材全案重写**。旧 `foto-cube.mdx` 是完全虚构的「六面立方体相机 app」故事，与真实产品无关。据用户上传的设计板 PDF（`Group 1171277033.pdf`，单页 1920×15408）彻底替换为真实产品——面向**北美市场的硬件智能桌面相框/显示器**，把传统数码相框变成情境感知的家庭助手（照片+日历+任务一屏），我的角色=**UI/UX 迭代 + AI 功能界面设计**。核心洞察：共享空间、多年龄成员、**被动一眼读取**而非聚焦操作，故设计=做减法、按 glance 排层级。用户三问定：**短篇 3-Beat**、**不放虚构数字（Reflection 收尾）**、**加浅色作用域主题**。改了 `foto-cube.mdx`（3 Beat：Context 用法场景+热力图 / Structure IA+wireframe+RejectedPath「当手机 app 做」/ Craft 设计系统+Final UI+Reflection）、`projects.ts`（Foto Cube 元数据全换，`metrics: []`，加 cover+coverBleed）、`globals.css`（新增 `[data-theme='foto-cube']` 浅蓝主题，accent 品牌蓝 `#2f6fd0`）、`page.tsx`（THEMED_SLUGS 加 foto-cube）、`ProjectCard.tsx`（空 metrics 时不渲染那条分隔线）。7 张图（cover/usage/heatmap/ia/wireframe/design-system/final-ui）已从 PDF 裁切落盘到 `public/work/foto-cube/`。`npx tsc --noEmit` 通过；未跑 build。细节见 HANDOFF.md 顶部本轮条目。

---

## 上一轮交接

日期：2026-06-30
负责人：Claude（给 Codex 的进度参考）

本轮主题：**Vetis 按真实素材全案重写**。旧 vetis.mdx 是完全虚构的「B2B 分析」故事，已据用户上传的 `Vetis.zip` 彻底替换为真实产品——面向生物制药实验室的 **AI 知识库**（答案优先、NLP 引用问答、自动归类、协作、洞察）。改了 `vetis.mdx`（6 Beat 聚焦中篇，非 flagship）、`projects.ts`（Vetis 元数据 + cover + coverBleed，metrics 为经授权可信虚构）、`globals.css`（新增 `[data-theme='vetis']` **浅薰衣草**主题，accent=品牌紫 `#6d4dfc`）、`page.tsx`（THEMED_SLUGS 加 vetis）。10 张图已从 zip 缩放落盘到 `public/work/vetis/`（真实文件，无需用户手动导出）。

**同会话追加**：用户要 Vetis 也有左侧目录。把 SectionNav 从「flagship 才显示」**解耦为「有 sections 就显示」**（`page.tsx` 条件改 `project.sections &&`；`SectionNav.tsx` 注释同步）；Vetis 加 6 项 sections + `vetis.mdx` 6 个 Beat 加对应 `id`。Vetis 因此有目录但**仍非 flagship**。规则变更：**今后任何案例只要在 `projects.ts` 配 `sections` 就会出目录，与 flagship 无关。**

`npx tsc --noEmit` 通过；未跑 build。细节见 HANDOFF.md 顶部本轮条目。

---

## 上一轮交接

日期：2026-06-30
负责人：Claude（给 Codex 的进度参考）

本轮主题：Work/Home 列表交互 + Aura 全案打磨 + 案例页作用域主题。`npx tsc --noEmit` 通过；**未跑** `npm install` / `npm run build`（留用户本机；新增 eslint 依赖仍需 `npm install` 落地）。

**已完成（按模块）**

1. **Work/Home 列表 = 默认收起、hover 展开**
   - `src/components/work/ProjectCard.tsx` 的 `ProjectRow`：收起态一行（标题+Flagship+标语+platform·year），hover 用纯 CSS `grid-rows 0fr→1fr` 展开出 cover+前两 metric+「Read case study →」；`motion-reduce` 降级即时、触屏保持收起。
   - 首页 `src/app/page.tsx` 移除 flagship 专属 `ProjectCard`，五个 featured 统一走 `ProjectRow`。Work 索引页自动继承。
   - `ProjectCard`（大卡）现无引用，保留导出未删。
   - 展开里左侧 cover 已按用户要求缩小（列 `0.65fr` + `max-w-[320px]`）。

2. **Aura 按用户 PDF 全文重写**（虚拟项目，当真实项目写）
   - `src/content/work/aura.mdx`：7 章 = AI 情绪感知 App / 竞品分析（Apple Health·Daily Mood·eMoods·Daylio）/ 4 画像 / 三组 UX 取舍→分层披露 / 三设计目标 / 被拒「社区优先首页」/ 从零建系统·Aura Pro。
   - `src/lib/projects.ts` Aura 元数据对齐 PDF：role=Project lead·research→UI/UX，year=2023，team，tldr，metrics 保留**可信虚构数字**（2.2× 30 日留存 / +26% 日打卡 / 4.7★，经用户授权）。
   - 设计探索用单张长图 `exploration.png` + 内部滚动：新增块 **`ScrollFigure`**（`blocks/index.tsx`，已在 `mdx-components.tsx` 注册），默认框高 70vh，未到底显示 `↓ scroll`。
   - 图片已落盘并接入：`public/work/aura/` 的 `hero.png`(cover)、`research-competitors.png`、`structure-wireframes.png`、`exploration.png`。**仍待用户导出**：`design-home-before/after.png`、`craft-system.png`（src 已接，落盘即显）。清单见 `public/work/aura/EXPORT-LIST.md`。

3. **案例页作用域主题（按产品背景取色）**
   - 机制：`globals.css` 加 `[data-theme='{slug}']` token 块（覆盖 `--bg/surface/border/text-*/accent` + 柔和场渐变）；组件零改动（Button `bg-ink text-bg` 自动反相）。
   - `src/components/layout/ThemeScope.tsx`（新增 client 组件）把主题镜像到 `<body>`，使全局 Header/Footer 同步；案例页 wrapper 也带 `data-theme`（SSR，正文不闪）。
   - `src/app/work/[slug]/page.tsx`：`THEMED_SLUGS={aura,monsora}`，wrapper `data-theme` + 渲染 `<ThemeScope>`。
   - **Aura**：靛蓝渐变 `#27306A→#141B53`（顶色已按用户调淡），accent 浅紫罗兰 `#A9B6FF`。
   - **Monsora**：产品黑底→warm charcoal 渐变 `#34343A→#232327`，accent 浅紫 `#C8A9CF`。
   - cover 去框：`projects.ts` 加 `coverBleed?`，Monsora 设 true → 顶部 cover 去掉 border/bg（自带深色场景）；Aura 浅底封面保留框。

**改过的文档（经用户授权）**
- `DESIGN_SYSTEM.md`：§intro 改「默认浅色、案例页可作用域主题」；§2 新增「Per-project case-page themes」规则（按产品背景取色、muted、不太鲜艳/亮/暗，是全局禁渐变的唯一豁免）。

**待同步文档（仍需用户许可）**
- `IA.md` §4 Home：原写「Selected Work=3 项目、cover 常显、flagship 卡突出」，现为五项默认收起+hover 展开（cover 默认隐藏）。
- `PROJECT.md` §8：仍称 Aura 为 sample，现已按 PDF 写实。
- （更早遗留）`PROJECT.md`/`IA.md` 的 click-to-zoom、660 阅读列、wide 1000 等与 Monsora 实现的出入。

**给 Codex 的接手提示**
- 加新主题项目只需两步：`globals.css` 加 `[data-theme='slug']` 块 + 把 slug 加进 `page.tsx` 的 `THEMED_SLUGS`。
- 直链首帧 Header/Footer 可能闪一下浅色（body 主题靠 client 设）；正文无闪。彻底消除需在 root layout 按路由 SSR 设 body 主题（成本高，暂未做）。
- 用户本机需 `npm install`（eslint 依赖）+ `npm run build` 复核；沙箱只跑了 `tsc`。

---

## 上一轮交接

日期：2026-06-30
负责人：Claude

完成内容：
- Monsora 案例页一轮视觉/排版打磨，全部基于用户逐条反馈。
- 媒体系统改造：图片改为**按原始比例渲染、不裁切**；新增 `media`(800) 宽度令内嵌图更小；阅读列 `read` 660→760。
- **全站图片不可点击**（移除 click-to-zoom，这是固定规则，勿加回）。
- 新增可组合块：`SplitFigure`(左文右图，支持 `scroll` 内部滚动)、`ImageRow`(横向滚动图带)、`ScatterField`(IP 形象散布)；`Beat` 加 `mark`(章节小形象)。
- 滚动引导：横滚默认停最右 + 左侧 `← scroll`；纵向内滚显示 `↓ scroll`(到底消失)。组件在 `ScrollAffordance.tsx`。
- `BeforeAfter`/`ProcessGallery` 改为等高 box：`ratio` 设成该组**最宽(最矮)**图，矮图填满、高图内滚；共同 caption 在底部整行。
- Monsora 真实图片全部接入：hero/cover、wireframe、exploration、feed-first-home、design-form-before/after、structure-*、design-visual-v1/v2、craft-*、design-system、1–6 形象、logo 字标(标题右侧)。
- 修正 TL;DR/cover 未居中(补 `mx-auto`)。
- Growth Guide 段从 06 Craft 移到 05 Design；文案重写(事实不变)。

修改文件：
- `src/components/work/blocks/index.tsx`、`Media.tsx`、`Figure.tsx`、`ScatterField`→`ScrollAffordance.tsx`(新增)
- `mdx-components.tsx`、`src/app/work/[slug]/page.tsx`
- `tailwind.config.ts`、`src/lib/projects.ts`、`src/content/work/monsora.mdx`
- `public/work/monsora/`(落盘多张图；`multi-field form.png`→`design-form-before.png`)
- 每步都已记入 `HANDOFF.md`

待完成：
- **文档与实现已出现出入，待 Zephyr 许可后由相应负责人同步**：`PROJECT.md`/`IA.md` 仍写 click-to-zoom(已移除)、阅读列 660(现 760)、wide media 1000(内嵌图现 800)；`IA.md` §5 块词汇表未含 `SplitFigure`/`ImageRow`/`ScatterField`。
- 用户本机 `npm install`(落地 eslint 依赖)+ `npm run build` 复核(本会话仅跑了 `tsc --noEmit`)。
- Vetis / Foto Cube / Humidity 仍是推断 sample 文案 + 占位图，需真实资料重写。

注意事项：
- **不要给图片加回点击/放大**；新图按比例接入，命名无空格、放 `public/work/monsora/`。
- 等高滚动 box 换图时，`ratio` 必须重设为该组最宽(最矮)那张。
- Monsora 已确认的真实事实/叙事不得改写或夸大。
- 沙箱封锁 figma.com(403)，图片须用户手动导出落盘；上传到对话里的图不会自动进磁盘。
