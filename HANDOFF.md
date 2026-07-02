# HANDOFF.md

Zephyr Lee 作品集 — 阶段交接文档。最后更新于本次会话结束时。

配套阅读:`PROJECT.md`(宪章)、`IA.md`(结构)、`DESIGN_SYSTEM.md`(视觉)。

代码在当前仓库根目录。

---

## 本次会话(2026-07-02, Codex — 山脉动态增强 + 全模块鼠标交互)

**用户需求**
- 3D 粒子山脉需要明显动起来。
- 首页每个小模块都需要鼠标交互动效。

**完成内容**
- 山脉粒子动态增强：
  - 提高波动速度与幅度。
  - 增加按高度层变化的深度呼吸。
  - 增加横向错层运动和粒子明暗脉冲。
  - 鼠标进入山脉模块后，粒子高度投影根据指针位置改变 X/Y 透视。
  - 指针值使用缓动追踪，离开后平滑回中。
- 新增 `DashboardModuleInteractions` 事件代理组件：
  - 单个 RAF 处理整个首页网格的 pointermove。
  - 为当前模块写入小/中/大三档 X/Y 位移变量。
  - 离开模块自动复位，不改变点击行为。
- 全模块局部交互：
  - Hero：标题、discipline 列表、坐标做不同方向位移。
  - 沙丘：Canvas 反向视差。
  - Scroll：箭头跟随。
  - Systems：球体、文字、平面分层移动。
  - LEE：文字跟随。
  - UI/UX：策略文字与主字反向移动。
  - 山脉：Canvas 位移 + 内部粒子真实视差。
  - Motion：标题、说明、时间轴分层移动。
  - Network：图像放大并跟随。
  - Contact：按钮、文案、状态图标分层移动。
- 当前模块增加弱边框与亮度反馈，模块仍不可点击。
- `prefers-reduced-motion` 下禁用全部新增指针位移。

**修改文件**
- `src/components/home/DashboardModuleInteractions.tsx`（新增）
- `src/components/home/HomeLanding.tsx`
- `src/components/home/ParticleMountain.tsx`
- `src/app/globals.css`
- `HANDOFF.md`

**文档影响**
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。

**验证**
- `npx tsc --noEmit` 通过。
- 本地浏览器验证山脉模块 pointer active、位移变量与 Canvas translate 均正常写入；无页面运行错误。

---

## 本次会话(2026-07-02, Codex — 山脉改为 3D 粒子等高线)

**用户反馈**
- 左下山脉的切片色块太大，图案识别度不足。
- 希望改成更先锋艺术的 3D 粒子等高线。

**完成内容**
- 新增 `ParticleMountain` Canvas 组件，替换山脉的 DOM 切片动画。
- 粒子从原始 `landscape.png` 的真实明暗数据生成，不改变山脉图案：
  - 每 2px 采样原图。
  - 按亮度量化为 7 级高度层。
  - 相邻高度层变化处生成高亮等高线粒子。
  - 山体内部保留低透明度表面粒子，维持山形识别度。
- 粒子高度场使用独立相位产生细微机械波动，并根据深度做 X/Y 透视偏移，形成 3D 地形感。
- 使用 TypedArray、单 Canvas、DPR 1.35 上限控制性能；无大量 DOM 元素。
- `prefers-reduced-motion` 下渲染静态粒子等高线。
- 效果由 Canvas 自身裁切在左下模块内部。

**修改文件**
- `src/components/home/ParticleMountain.tsx`（新增）
- `src/components/home/HomeLanding.tsx`
- `src/app/globals.css`
- `HANDOFF.md`

**文档影响**
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。

**验证**
- `npx tsc --noEmit` 通过。
- 清理 `.next` 并重启开发服务后，本地浏览器 1280×720 验证通过。
- Canvas 实际尺寸 619×281，模块显示尺寸 458×208；旧 mountain tiles 已不再渲染；无页面运行错误。

---

## 本次会话(2026-07-02, Codex — 修复左下山脉黑屏)

**用户反馈**
- 首页左下角山脉地形图显示为纯黑色。

**根因**
- 旧选择器 `.dashboard-home__landscape span` 命中了 `AnimatedImageTiles` 内部全部 144 个 `<span>` 切片。
- 切片被意外设为 `position:absolute`，最终计算尺寸为 `0×0`，只剩黑色容器背景。

**完成内容**
- 将选择器收窄为 `.dashboard-home__landscape>span`，只影响模块直属标记，不再污染图像切片。
- 山脉切片恢复 Grid 布局尺寸，原图与机械多面体波动动效重新可见。

**修改文件**
- `src/app/globals.css`
- `HANDOFF.md`

**文档影响**
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。

**验证**
- 本地浏览器复现并确认根因；修复后复核切片尺寸与页面画面。
- `npx tsc --noEmit` 通过。

---

## 本次会话(2026-07-02, Codex — GSAP 先锋 LEE 滚动转场)

**用户需求**
- 让从 `LEE` 展开的实心白色转场更先锋、小众艺术。
- 允许安装 GSAP skill。

**完成内容**
- 从 GreenSock 官方 `greensock/gsap-skills` 安装：
  - `gsap-core`
  - `gsap-scrolltrigger`
  - `gsap-react`
  - `gsap-performance`
- 项目新增 `@gsap/react` 依赖。
- `HomeScrollTransition` 从 Framer Motion 滚动插值重构为 GSAP ScrollTrigger：
  - `scrub: 0.48` 跟随滚动，支持正向与反向播放。
  - LEE 三段字体切片向不同方向错切、压缩、解体。
  - 实心白色面先变为带建筑切口的非对称多边形，再扩张为全屏。
  - 增加 FIELD / 002、坐标和三条定位轨迹线的短暂显现。
  - Approach 正文从倾斜、压缩、下沉状态完成重组。
  - 动画完成后恢复完整、不透明白色全屏。
- 使用 `useGSAP` scope 和自动 cleanup；`prefers-reduced-motion` 回退为静态内容。

**修改文件**
- `src/components/home/HomeScrollTransition.tsx`
- `src/app/globals.css`
- `package.json`
- `package-lock.json`
- `HANDOFF.md`

**外部安装**
- `~/.codex/skills/gsap-core`
- `~/.codex/skills/gsap-scrolltrigger`
- `~/.codex/skills/gsap-react`
- `~/.codex/skills/gsap-performance`
- 重启 Codex 后自动识别新技能。

**文档影响**
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。

**验证**
- `npx tsc --noEmit` 通过。
- 本地浏览器验证 1280×720 的起点、中段、正文重组和结束状态；无页面运行错误。
- 白色转场层计算样式全程 `opacity: 1`。

---

## 本次会话(2026-07-02, Codex — LEE 转场改为实心白底)

**用户需求**
- 从 `LEE` 向外展开时不要半透明，必须是实心白色底。

**完成内容**
- 展开层改为全程不透明的 `#e8e8e8` 白色实体面。
- 增加与原模块同位置、同尺寸的 `LEE` 转场种子文字，首帧覆盖原模块时不出现空白或跳变。
- `LEE` 在白色实体面展开过程中退场，Approach 正文以黑色文字显现。
- 底部转场信号线同步改为黑色弱线。

**修改文件**
- `src/components/home/HomeScrollTransition.tsx`
- `src/app/globals.css`
- `HANDOFF.md`

**文档影响**
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。

**验证**
- `npx tsc --noEmit` 通过。

---

## 本次会话(2026-07-02, Codex — 一镜到底入口改为 LEE)

**用户需求**
- 首页下滑转场需要从中间白色 `LEE` 模块向外展开。

**完成内容**
- 转场初始裁切从底部 Motion 模块改为 `LEE` 模块的精确网格位置。
- 内容缩放原点同步移动到 `LEE` 模块中心。
- 非线性滚动、弹簧阻尼、反向倒放、下方内容结构均保持不变。

**修改文件**
- `src/components/home/HomeScrollTransition.tsx`
- `src/components/home/HomeLanding.tsx`
- `src/app/globals.css`
- `HANDOFF.md`

**文档影响**
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。

**验证**
- `npx tsc --noEmit` 通过。

---

## 本次会话(2026-07-02, Codex — 首页一镜到底滚动转场)

**用户需求**
- 首页首屏下滑连接下方内容时改为一镜到底的丝滑动效。
- 从首页某个格子缩放进入下方正文，使用非线性、跟随用户滚动的动画。

**完成内容**
- 新增 `HomeScrollTransition` client 组件，将首页首屏与 Approach 正文组成 230vh 滚动舞台。
- 以底部 `Motion / Interface / Experience` 模块为入口：
  - 起始裁切严格对应原网格的 35.9% / 23% / 29% 几何位置。
  - 滚动时格子以非线性路径扩展为全屏，正文从格子内部缩放、位移、溶解出现。
  - 首屏同步轻微缩放、虚化、淡出，形成连续镜头。
  - 支持反向滚动完整倒放，不拦截滚轮、不做 scroll hijacking。
- 使用 Framer Motion `useScroll + useSpring + useTransform`，滚动进度经过轻量弹簧阻尼，保证跟手与流畅度。
- 低高度桌面视口内按原比例压缩首屏三行 `min-height`，保证入口格完整处于视口内；列宽与模块关系未改。
- `prefers-reduced-motion` 下自动回退为原始首屏 + 静态正文顺序。

**修改文件**
- `src/components/home/HomeScrollTransition.tsx`（新增）
- `src/components/home/HomeLanding.tsx`
- `src/app/globals.css`
- `HANDOFF.md`

**文档影响**
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。

**验证**
- `npx tsc --noEmit` 通过。
- 本地浏览器验证 1280×720：首帧入口位置、展开中段、全屏 Approach、退出衔接 Selected Work 均正常。
- 页面无运行错误；正向与反向滚动均可连续播放。

**推荐下一步**
- 实机触控板感受 230vh 的镜头长度；如希望更慢，可只增加舞台高度，不需要改动画关键帧。

---

## 本次会话(2026-07-02, Codex — Hero 列表磁吸 Hover + 回退 UIUX 声波)

**用户反馈**
- Hero 右侧 discipline 列表区域需要和鼠标 hover 互动，最好有吸引效果。
- 刚才做的 UIUX 字体声波重组和下方声波动效不好看，需要去掉。

**完成内容**
- 新增 `MagneticDisciplineList` client 组件。
- Hero discipline 列表从静态 `<ol>` 替换为磁吸列表：
  - 鼠标进入列表后，每一行根据鼠标距离产生不同强度的位移。
  - 靠近鼠标的条目会被“吸引”过去，并轻微放大、高亮。
  - hover 当前项会增加文字偏移、字距、线段高亮和弱边框信号。
- 回退 UIUX 声波动效：
  - 禁用 `UI/UX` 字体声波重组动画。
  - 移除 `UI/UX` 伪元素切片。
  - 禁用下方声纹高频扎动动画，并恢复静态声纹形态。

**修改文件**
- `src/components/home/MagneticDisciplineList.tsx`（新增）
- `src/components/home/HomeLanding.tsx`
- `src/app/globals.css`
- `HANDOFF.md`

**文档影响**
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。

**验证**
- `npx tsc --noEmit` 通过。

**推荐下一步**
- 预览 Hero discipline 列表磁吸强度；如吸力还不够，可提高 `magneticX / magneticY` 系数。

---

## 本次会话(2026-07-02, Codex — 首页文字 Glitch 与 UIUX 声波重组)

**用户反馈**
- Zephyr、Lee 两块文本都要做前卫先锋的 Glitch 效果。
- 右侧 UI/UX 要做前卫先锋的字体声波重组效果。
- UI/UX 下方声音纹路要更扎动、更快。

**完成内容**
- 保持首页结构不变，只追加 CSS 动效。
- `Zephyr`：
  - 增加文字本体 steps glitch。
  - 增加 `::before / ::after` 两层文字切片。
  - 切片做横向错位、压缩、skew、亮度突变。
- `Lee`：
  - 增加文字本体 glitch。
  - 增加上下切片错位、反相、压缩与抖动。
- `UI/UX`：
  - 增加字体声波重组动画：letter-spacing、scaleX、skew、stroke color 高频变化。
  - 增加两层文字切片，模拟声波式横向重组。
- UI/UX 下方声纹：
  - 改为 `dash-spectrum-needle`。
  - 动画速度提升到 `.46s steps(2,end)`。
  - clip-path 波形更尖锐、更高频、更扎动。

**修改文件**
- `src/app/globals.css`
- `HANDOFF.md`

**文档影响**
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。

**验证**
- `npx tsc --noEmit` 通过。

**推荐下一步**
- 预览首屏：如 glitch 过强，可降低伪元素 opacity；如声纹还不够快，可继续缩短 `dash-spectrum-needle` 时长。

---

## 本次会话(2026-07-02, Codex — Systems 球体轴线与平面动效增强)

**用户反馈**
- Systems Thinking 模块左侧球体每个轴都要旋转起来，不同角度不同方向。
- 右侧三个平面需要更前卫、先锋的动效。

**完成内容**
- 保持首页框架、模块结构和图案不变，只追加 CSS 覆盖动效。
- 球体：
  - `::before`、`::after`、内部 `i` 三条轴线分别独立旋转。
  - 三条轴线使用不同速度、方向、缩放节奏和透明度变化。
  - 球体整体增加慢速 precession 旋转。
  - 节点增加 orbit glitch/亮度脉冲。
- 右侧平面：
  - 原有平面仍保留为层叠平面。
  - 每层加入不同的 3D 深度漂移、倾斜、折叠、错位、clip-path glitch。
  - 增加两条扫描线和节点跳变，让效果更偏先锋/实验界面。
- `prefers-reduced-motion` 仍由全局规则禁用动画。

**修改文件**
- `src/app/globals.css`
- `HANDOFF.md`

**文档影响**
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。

**验证**
- `npx tsc --noEmit` 通过。

**推荐下一步**
- 预览 Systems 模块；若右侧平面还不够激进，可继续加大 translateZ/skew/clip-path 变化。

---

## 本次会话(2026-07-02, Codex — 沙丘主体轮廓增强)

**用户反馈**
- 沙丘主体需要更明显。

**完成内容**
- 保留现有“密度守恒风场”和预渲染图层性能方案。
- 增强 `ParticleDune` 的稳定主体层：
  - 提高主体层粒子保留率。
  - 提高主体层粒子亮度。
  - 提高主体层绘制不透明度。
  - 略微增大粒子尺寸。
- 降低流动风层透明度，避免横向流动层冲散主体沙丘轮廓。
- 右上模块仍然是细粒子组成的沙丘，未恢复图片背景或 overlay。

**修改文件**
- `src/components/home/ParticleDune.tsx`
- `HANDOFF.md`

**文档影响**
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。

**验证**
- `npx tsc --noEmit` 通过。

**推荐下一步**
- 预览主体强度；若还不够明显，继续提高 baseLayer alpha，不增加逐帧粒子数量。

---

## 本次会话(2026-07-02, Codex — 沙丘粒子改为密度守恒流动)

**用户反馈**
- 上一版理解错了：不是吹空再回流。
- 需要粒子一直被吹散，但总量不减少，画面始终是粒子沙丘。
- 上一版逐帧粒子绘制太卡，需要丝滑流畅。

**完成内容**
- 重写 `ParticleDune` 渲染策略：
  - 仍从 `/home/dashboard/terrain.png` 逐像素采样生成细粒子。
  - 粒子不再每帧逐颗重画。
  - 初始化时预渲染 1 层稳定粒子沙丘 + 12 层可流动粒子层。
  - 每帧只用 `drawImage` 移动这些粒子层，并做横向循环补位。
- 视觉逻辑改为“密度守恒风场”：
  - 沙丘始终存在。
  - 粒子层持续被虚拟风吹散/横向搬运。
  - 从另一侧无缝循环补回，因此总量不减少、不会出现空场。
- 性能优化：
  - 移除每帧十几万粒子的 `fillRect` 循环。
  - 主 canvas DPR 上限降到 1.35，避免 Retina 下大面积重绘卡顿。
  - 每帧绘制量变为少量预渲染图层移动，提升流畅度。
- 动效仍限制在右上模块 canvas 内，首页框架未改。

**修改文件**
- `src/components/home/ParticleDune.tsx`
- `HANDOFF.md`

**文档影响**
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。

**验证**
- `npx tsc --noEmit` 通过。

**推荐下一步**
- 预览沙丘流速和层感；如果还要更强风感，优先调 `speed / wobble / alpha`，不要回到逐帧逐粒子绘制。

---

## 本次会话(2026-07-02, Codex — 沙丘粒子改为完整风循环)

**用户反馈**
- 沙丘粒子精细程度可以。
- 动效需要变成：粒子全部被虚拟风吹走，再从另一侧吹回原位形成沙丘。
- 效果只限于右上模块框内。

**完成内容**
- `ParticleDune` 动效从局部风化改成 9200ms 循环风场：
  1. 稳定组成沙丘。
  2. 右向强风把粒子整体吹离沙丘结构。
  3. 粒子在框内远端残留/散开。
  4. 粒子从左侧回流并重新吸附到原图采样坐标，恢复沙丘。
- 粒子仍来自 `/home/dashboard/terrain.png` 的逐像素采样，未回退到图片背景或 overlay。
- Canvas 仍绝对定位在 `.dashboard-home__terrain` 内，模块 `overflow:hidden`，动效不会溢出框外。
- `prefers-reduced-motion` 下保持静态成形状态。

**修改文件**
- `src/components/home/ParticleDune.tsx`
- `HANDOFF.md`

**文档影响**
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。

**验证**
- `npx tsc --noEmit` 通过。

**推荐下一步**
- 预览风循环节奏：若需要更狠，优先缩短 cycle 或增加吹离距离；若需要更像“回沙丘”，增加回流阶段时长。

---

## 本次会话(2026-07-02, Codex — 沙丘粒子密度增强)

**用户反馈**
- 右上沙丘粒子太少，画面黑，不足以组成沙丘效果。

**完成内容**
- `ParticleDune` 从每 2px 采样改为逐像素采样。
- 大幅提高暗部像素保留率，避免只剩零散高光点。
- 对源图像素做亮度提升，让粒子能形成可读沙丘轮廓。
- 增加多数粒子的锚定比例：大部分粒子保持在原图位置组成沙丘，只让少量粒子产生风化/飞扬位移。
- 减小整体漂移幅度，避免沙丘被吹散成黑底星点。

**修改文件**
- `src/components/home/ParticleDune.tsx`
- `HANDOFF.md`

**文档影响**
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。

**验证**
- `npx tsc --noEmit` 通过。

**推荐下一步**
- 预览右上沙丘；若还偏黑，继续降低亮度阈值并提高 `liftBrightness`，不要回退到方块 tile。

---

## 本次会话(2026-07-02, Codex — 右上沙丘改为细粒子组成)

**用户反馈**
- 右上沙丘不要大量方块上下浮动。
- 需要很细小、很细小的粒子效果，由粒子组成沙丘。

**完成内容**
- 新增 `ParticleDune` client canvas 组件。
- 组件读取 `/home/dashboard/terrain.png` 的像素，把源图采样成细颗粒，不再直接显示原图，也不是覆盖层。
- 每颗粒子保留源图对应像素颜色/亮度，并用轻微风化、流动、飞扬参数运动，形成粒子组成的沙丘。
- 首页右上沙丘模块从 `AnimatedImageTiles` 替换为 `ParticleDune`。
- 左下山脉机械多面体动效未改；首页框架、导航、下方滚动内容未改。

**修改文件**
- `src/components/home/ParticleDune.tsx`（新增）
- `src/components/home/HomeLanding.tsx`
- `src/app/globals.css`
- `HANDOFF.md`

**文档影响**
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。

**验证**
- `npx tsc --noEmit` 通过。

**推荐下一步**
- 预览右上沙丘粒子密度与流速；如要更“沙暴/风化”，优先调 `ParticleDune` 的采样密度、wind、lift，不再回到 tile 方块。

---

## 本次会话(2026-07-02, Codex — 首页沙丘/山脉改为源图本体动画)

**用户反馈**
- 右上沙丘、左下山脉不要做覆盖在图层上的 overlay 动效。
- 需要这两块图“本身”拥有动态效果；图案不能乱改，沙丘仍是沙丘，山脉仍是山脉。
- 后续作品集实现默认只考虑桌面端。

**完成内容**
- 新增 `AnimatedImageTiles`，把指定图片切成真实 DOM tile，每个 tile 都使用同一张源图的对应区域拼回完整画面。
- 右上沙丘从单张 `<Image>` 改为 26×12 源图碎片：碎片自身横向风化、漂移、剪切、明暗变化，形成沙子流动/飞扬感。
- 左下山脉从单张 `<Image>` 改为 18×8 源图碎片：碎片自身 3D 折面、亮度、位移变化，形成机械皮肤/多面体鳞片波动。
- 禁用这两块旧的 `::before / ::after` 覆盖层动画，避免视觉效果只是叠在图片上。
- 首页框架、模块比例、文字、导航、下方滚动内容均未改。

**修改文件**
- `src/components/home/AnimatedImageTiles.tsx`（新增）
- `src/components/home/HomeLanding.tsx`
- `src/app/globals.css`
- `HANDOFF.md`

**文档影响**
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。
- 本次首页视觉仍是用户明确要求的暗色 dashboard 方向，与原 Editorial Restraint 文档存在风格张力；若最终定稿应再授权同步设计系统/IA。

**验证**
- `npx tsc --noEmit` 通过。

**推荐下一步**
- 浏览器预览右上沙丘与左下山脉：若还想更激烈，只调 tile 位移/亮度/节奏，不再加 overlay 层。

---

## 本次会话(2026-07-01, Codex — 创建独立风格分支目录)

**完成内容**
- 将当前项目完整复制到 `/Users/zephyrlee/Documents/Portfolio-variant`，用于独立探索另一种视觉风格。
- 副本包含当前源码、素材、依赖、构建缓存与 Git 历史；原项目未做设计或代码改动。

**文档影响**
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。
- 仅在两个目录同步记录本次交接。

---

## 本次会话(2026-07-01, Codex — Hero 改为单一时空通道主体)

**用户反馈**:不希望四个作品直接出现在 Hero；需要像参考录屏一样有一个夸张视角、强运动性质的主体，并通过“时空穿梭”感连接下面内容。

**完成内容**
- 从 `SpatialHero` 完整移除 Monsora / Aura / Vetis / Foto Cube 四张项目封面；Hero DOM 中 `.spatial-panel` 数量为 0。
- 新主体由 14 层不同 Z 深度、旋转与缩放的异形透视门框组成，形成向消失点延伸的时空隧道。
- 中心增加 7 层黑白交错的立体 `Z` 核心，配合四条速度线、双轨道和线框 `ZEPHYR / PORTFOLIO`，建立夸张镜头主体。
- 文案下新增 `Enter selected work ↘` 锚点，直接连接 `#selected-work`。
- 保留原 RAF + lerp scroll/pointer camera：滚动时 tunnel 与 Z core 随 stage 产生 3D 穿越、旋转和推进，无额外性能成本。
- 移动端将 tunnel 下移至 74% 并缩到 66vw，入口链接上移，保证文案与主体分层。

**修改文件**
- `src/components/home/SpatialHero.tsx`
- `src/app/globals.css`
- `HANDOFF.md`

**验证**
- 浏览器桌面首屏：主体、文案、入口与 Dock 正常；中段滚动产生有效 matrix3d 穿越。
- 浏览器移动端 390×844：无横向溢出，`.spatial-panel = 0`、`.spatial-tunnel__ring = 14`。
- `npx tsc --noEmit` 通过。
- 停止 dev 后 `npm run build` 通过，15 个静态页面生成；首页 bundle 1.76kB，First Load JS 138kB。

---

## 本次会话(2026-07-01, Codex — 首页鼠标视差 + 滚动驱动 3D 舞台)

**用户参考**:`Screen Recording 2026-07-01 at 11.26.00.mov`。录屏核心不是 smooth-scroll，而是全屏 sticky 3D 场景：鼠标控制小幅 camera parallax，滚动控制世界旋转、推进和退出，之后进入正常正文。

**完成内容**
- 新增 `SpatialHero.tsx`，替换首页原静态 Hero；下面 Selected Work、About 与全站 Dock 保持不变。
- 使用 Monsora、Aura、Vetis、Foto Cube 四张真实 cover 作为 3D 悬浮平面；中心使用线框 `ZEPHYR / PORTFOLIO`、轨道线和透视网格构成空间骨架。
- 首页首屏为 cobalt blue 3D stage，高度 205svh；内部 100svh sticky。滚动在该区间内驱动 stage 从 `rotateY(-18°)` 推进到约 `86°`，同时 rotateX、translateZ、scale 联动。
- pointer 只提供 ±6° 水平、±4° 垂直的轻微镜头视差；scroll 与 pointer 均使用 RAF + lerp，插值收敛后 RAF 自动停止。
- 动画仅写 `transform` / `opacity`；无 Canvas、WebGL、SVG filter、backdrop blur 或 scroll hijacking。
- 移动端（390px）简化为一个 Aura 浮动面板 + 线框字形，避免卡片遮挡标题；Hero 高度缩为 165svh。
- `prefers-reduced-motion` 下 Hero 降为 100svh 静态构图，JS 不注册 pointer/scroll 动画。

**修改文件**
- `src/components/home/SpatialHero.tsx`（新增）
- `src/app/page.tsx`
- `src/app/globals.css`
- `HANDOFF.md`

**验证**
- `npx tsc --noEmit` 通过。
- 浏览器检查 1280×720：首屏和滚动中段镜头均正常，stage 产生有效 matrix3d；无横向溢出。
- 浏览器检查 390×844：无横向溢出、标题可读、Dock 正常；DOM 中 `filter/canvas = 0`。
- 停止 dev 后执行 `npm run build` 通过，15 个静态页面全部生成；首页自身 bundle 1.72kB，First Load JS 138kB。

**文档影响**
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。
- Cobalt 3D Hero 是用户明确要求的新首页视觉，但与 `DESIGN_SYSTEM.md` 的无氛围/无 parallax 规则存在出入；若最终确认此方向，应再授权同步设计系统。

---

## 本次会话(2026-07-01, Codex — 回退 Living Glass / 动态背景)

**用户决定**:动态颗粒背景与液态玻璃版本「背景和排版很丑」，要求回退到加入背景前的上上个版本。

**回退结果**
- 完整移除 `LivingBackground.tsx` 及 root layout 接入。
- 完整移除 `globals.css` 中的 living field、颗粒、pointer tracking、glass tokens、backdrop-filter、specular、tilt 与相关 reduced-motion 规则。
- HomeDock、Button、Tag、Footer、ProjectSpread、案例开场、Beat、Prose、Callout、Reflection、NextProject、Media、ScrollViewport 等全部恢复为背景改造前的普通 token 样式。
- `DESIGN_SYSTEM.md` 恢复为浅色 Cloud Dancer 纸面、Plum 只作墨色、无全局渐变/光效的规则。
- 保留此前已确认的内容：新首页简洁文案、横向项目展板、案例 Editorial 网格、全站底部 Dock。

**删除文件**
- `src/components/layout/LivingBackground.tsx`

**修改文件**
- `src/app/layout.tsx`
- `src/app/globals.css`
- `src/app/page.tsx`
- `src/app/work/[slug]/page.tsx`
- `src/components/home/HomeDock.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/primitives/Button.tsx`
- `src/components/primitives/Text.tsx`
- `src/components/work/ProjectCard.tsx`
- `src/components/work/blocks/index.tsx`
- `src/components/work/blocks/Media.tsx`
- `src/components/work/blocks/ScrollAffordance.tsx`
- `DESIGN_SYSTEM.md`
- `HANDOFF.md`

**验证**
- 全局搜索确认 `liquid-*`、`LivingBackground`、`living-background`、`--glass` 无残留。
- `npx tsc --noEmit` 通过。
- 停止 dev 后执行 `npm run build` 通过，15 个静态页面全部生成。

---

## 本次会话(2026-07-01, Codex — Living Glass 性能紧急优化)

**用户反馈**:全站动态玻璃版本「非常非常卡顿」。

**根因**
- 全屏 148% 尺寸的 SVG `feTurbulence + feDisplacementMap` 持续参与合成。
- grain 层每 0.34s 重新位移。
- 每个 Beat/卡片均使用 26px backdrop blur，长案例同时存在十多个大面积 blur layer。
- pointer RAF 永久运行，并把 CSS variables 写到 `documentElement`，导致所有 glass pseudo-elements 跟随鼠标一起重绘。

**优化**
- 完全移除运行时 SVG filter（页面 `svg filter` 数量现为 0）。
- 保留颗粒纹理，但改成三层静态 micro radial pattern；`animation-name: none`。
- 背景流动改为单个 GPU mesh transform（12s drift）+ pointer pull，保留明显运动但不做像素级重算。
- pointer variables 只写入 `.living-background`，不再污染 root；RAF 仅在鼠标移动后运行，插值收敛即停止。
- 普通 glass blur `26px → 12px`、saturation `175% → 138%`；control blur `22px → 9px`；媒体框关闭 backdrop-filter；移动端 glass blur 降为 7px。
- 卡片 hover 改为固定微倾斜，不再让全页卡片随 root pointer variables 重算。

**修改文件**
- `src/components/layout/LivingBackground.tsx`
- `src/app/globals.css`
- `DESIGN_SYSTEM.md`
- `HANDOFF.md`

**验证**
- `npx tsc --noEmit` 通过。
- 浏览器确认：`svgFilters: 0`、`animatedGrain: none`、glass blur 12px、media blur none，无横向溢出。
- 颗粒椭圆背景、慢速流动、鼠标跟随与液态玻璃视觉仍保留。

---

## 本次会话(2026-07-01, Codex — 全站 Living Glass + 动态颗粒流体背景)

**用户授权**:参考 `IMG_0783.JPG` 的暖金/钴蓝/朱红/紫色椭圆网格与强颗粒质感，正式把全站从 Editorial Restraint 的静态纸面升级为动态 iOS 26 风格液态玻璃；用户明确确认同步修改 `DESIGN_SYSTEM.md`。

**背景系统**
- 新增 `LivingBackground.tsx`：全站固定程序化背景，不直接使用参考图片。
- 四组椭圆颗粒阵列（金、蓝、红、紫）叠加暖纸色光场，通过 SVG `feTurbulence + feDisplacementMap` 形成流体弯曲。
- 鼠标位置用 RAF 平滑追踪并写入 CSS variables；背景光场、玻璃高光与卡片倾斜共享同一位置数据，视觉响应具有连续惯性。
- 颗粒层由 3 组微型 radial pattern 叠加，并以 0.34s steps 位移，保留参考图的噪点/印刷颗粒感。
- 为性能移除持续重算 SVG turbulence frequency；流动由静态位移场 + GPU transform 的 12s mesh drift + pointer pull 驱动，效果保持明显。

**液态玻璃系统**
- `globals.css` 新增 `--glass-*` token、`.liquid-glass`、`.liquid-card`、`.liquid-control`、`.liquid-media`、`.liquid-dock`。
- 材质包含透明填充、26px backdrop blur、175% saturation、内外高光边缘、pointer-following specular、柔和深度阴影。
- 桌面 hover：大卡随鼠标最多约 3° 倾斜并上浮 5px；触屏不触发。
- `prefers-reduced-motion` 会关闭 mesh drift、grain flicker、pointer displacement 与 card tilt，保留静态玻璃结构。

**覆盖范围**
- 全站 LivingBackground。
- HomeDock、Button、Tag、Footer。
- Home / Work 的 ProjectSpread 与封面。
- 案例页开场 board、Beat、Prose、PullQuote、InsightCallout、RejectedPath、Reflection、NextProject。
- Figure、ScrollFigure、BeforeAfter、ProcessGallery、ImageRow、SplitFigure 的媒体边框与滚动容器。
- Aura / Monsora / Vetis / Foto Cube 的 scoped themes 增加对应 glass tokens，并改为透明产品色 overlay，使全局流体背景仍可透出。

**修改文件**
- `src/components/layout/LivingBackground.tsx`（新增）
- `src/app/layout.tsx`
- `src/app/globals.css`
- `src/app/page.tsx`
- `src/app/work/[slug]/page.tsx`
- `src/components/home/HomeDock.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/primitives/Button.tsx`
- `src/components/primitives/Text.tsx`
- `src/components/work/ProjectCard.tsx`
- `src/components/work/blocks/index.tsx`
- `src/components/work/blocks/Media.tsx`
- `src/components/work/blocks/ScrollAffordance.tsx`
- `DESIGN_SYSTEM.md`
- `HANDOFF.md`

**验证**
- 浏览器检查 1280×720 与 390×844：首页、ProjectSpread、Monsora 深色案例开场/正文均正常；颗粒、折射、Dock 与 glass layers 可见。
- 鼠标从视口左侧移到右侧时 `--pointer-x` 从约 10% 平滑跟随到约 90%，动态响应确认有效。
- `/work`、Monsora、Vetis、About、Resume：均无横向溢出、无图片加载失败、无 console error；Dock 与 glass surfaces 均存在。
- `npx tsc --noEmit` 通过。
- 停止 dev 后执行 `npm run build` 通过，15 个静态页面生成；随后重新启动 dev，当前地址 `http://localhost:3000`。

**文档影响**
- 已按用户明确授权更新 `DESIGN_SYSTEM.md`：方向改为 Living Glass Editorial；删除全局禁渐变/禁光效规则，补充 Living Field、Liquid Glass、ambient motion 与 reduced-motion 约束。
- 未修改 `PROJECT.md`、`IA.md`。

---

## 本次会话(2026-07-01, Codex — 修复 `.next` 缺失 geist vendor chunk)

**问题**:案例页出现 `Cannot find module './vendor-chunks/geist.js'`。根因是开发服务器运行时又执行了生产构建，`next dev` 与 `next build` 同时写入同一个 `.next`，导致运行中的 webpack runtime 引用已被替换的 chunk。

**处理**
- 停止旧的 3000 端口开发服务器。
- 删除可重建的 `.next/` 缓存。
- 重新执行 `npm run dev`，服务器已在 `http://localhost:3000` Ready。
- 未修改业务代码、内容或设计文档。

**给下一位 AI**
- 用户本机 `npm run dev` 运行期间，不要直接执行 `npm run build`；先停止 dev，再 build，完成后再重启 dev。两者共用 `.next`，并行/交叉执行会再次产生缺失 vendor chunk。

---

## 本次会话(2026-07-01, Codex — 底部 Dock 改为全站导航)

**完成内容**
- `HomeDock` 从首页局部组件提升到 root layout，Home / Work / About / Resume / 所有案例页均固定显示。
- Dock 使用当前 pathname 自动高亮；所有 `/work/*` 案例页均高亮 Work。
- 全站移除顶部 Header 渲染，避免上下两套导航并存。
- `body` 增加底部安全空间，避免 Dock 遮挡 Footer 或长页末尾内容。

**修改文件**
- `src/components/home/HomeDock.tsx`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `HANDOFF.md`

**验证**
- `npx tsc --noEmit` 通过。
- `npm run build` 通过，15 个静态页面全部生成。

**文档影响**
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。
- 全局导航已由顶部 Header 改为底部 Dock，`IA.md` §2 需要用户授权后同步。

---

## 本次会话(2026-07-01, Codex — 首页单屏 Hero + 底部导航 Dock)

**用户要求**:参考 `Screenshot 2026-06-30 at 21.01.26.png` 的首屏构图；首页导航移到底部，缩短主标题与辅助文案。

**完成内容**
- 首页隐藏全局顶部 Header，其他页面仍保留原 sticky Header。
- 新增首页底部固定圆形 Dock：Home / Work / About / Resume；当前 Home 使用反相胶囊标识，桌面与手机均常驻可见。
- Hero 改为接近单屏高度的克制构图：顶部身份信息、中部主陈述、底部地点与 Selected work 锚点。
- 主标题改为 `Hi, I'm Zephyr Lee. I make complex products feel clear.`；辅助文案缩为 `Product designer working across AI, systems, and interface craft.`。
- 移除首页 Hero 的 View work / Resume 双按钮，导航职责统一交给底部 Dock。

**修改文件**
- `src/components/home/HomeDock.tsx`（新增）
- `src/components/layout/Header.tsx`
- `src/app/page.tsx`
- `HANDOFF.md`

**验证**
- `npx tsc --noEmit` 通过。
- `npm run build` 通过，15 个静态页面全部生成。
- 浏览器检查 1280×720 与 390×844：标题换行、辅助文案和 Dock 均正常，无横向溢出。
- 已验证 Dock 的 Work 跳转：进入 `/work` 后首页 Dock 卸载、顶部 Header 恢复。

**文档影响**
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。
- 首页导航模型与 `IA.md` 的全局 Header 描述存在新增例外；确认设计后应授权同步 IA。

---

## 本次会话(2026-07-01, Codex — 参考 An Kong Portfolio 重构项目展示排版)

**用户授权**:以 `An Kong Portfolio.pdf` 仅作排版与界面设计参考，首页、Work 索引和案例页正文全部改。未复制参考作品集的内容、图片或品牌元素。

**完成内容**
- 首页与 `/work`：项目列表由「默认收起、hover 展开」改为常显封面的横向 Editorial spread。每个项目形成独立展板：超大标题、编号、封面、角色/周期、平台、指标和 CTA；桌面端图片与信息交替左右，移动端顺序统一向下阅读。
- 五个案例页：开场改为 landscape project board——超大项目名、案例编号/年份、左侧定位与元数据、右侧自然比例封面、下方三栏 TL;DR。封面不再强制裁成 16:9，Vetis 等接近方形素材能完整显示。
- 案例正文：`Beat` 改为宽幅两栏编辑网格（左侧章节编号/标题，右侧叙事）；`Figure`、`BeforeAfter`、`ProcessGallery`、`ScrollFigure`、`ImageRow`、`SplitFigure` 的宽幅上限统一到 1000px，使研究板、流程和最终 UI 更接近横向作品集展板。
- SectionNav：宽幅网格下为避免目录与正文重叠，显示阈值由 `xl` 调整为 `2xl`；中等桌面及以下隐藏。

**修改文件**
- `src/components/work/ProjectCard.tsx`
- `src/app/page.tsx`
- `src/app/work/page.tsx`
- `src/app/work/[slug]/page.tsx`
- `src/components/work/blocks/index.tsx`
- `src/components/work/blocks/Figure.tsx`
- `src/components/work/blocks/SectionNav.tsx`
- `HANDOFF.md`

**验证**
- `npx tsc --noEmit` 通过。
- `npm run build` 通过，15 个静态页面全部生成。
- 浏览器检查 1280px 桌面与 390px 移动端：首页、项目展板、Monsora/Vetis 案例开场及正文均无重叠。
- Aura、Vetis、Foto Cube、Monsora、Humidity 五个案例均无横向溢出、无图片加载失败、无浏览器 console error。

**文档影响**
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。
- 实现已与 `IA.md` §4 的「3 projects / compact rows」及当前 Home hover 模型不一致；如用户确认本版，下一步应授权同步 IA。

**推荐下一步**
- 用户本机浏览五个项目的长页，确认内容密度和交替顺序；确认后同步 `IA.md`，再针对 Humidity 的占位媒体补真实素材。

---

## 本次会话(2026-06-30, Codex — 稳定版完整备份)

**完成内容**
- 创建 `.backups/portfolio-stable-20260630-2325.tar.gz`，保存当前稳定版本的源码、配置、文档、字体与全部案例图片。
- 排除可重建内容：`node_modules/`、`.next/`、`tsconfig.tsbuildinfo`、`build_out.log` 与 `.backups/` 本身。
- 备份大小 56 MB，共 131 个条目；SHA-256：`1f26a987d5a0237bfa513f37f55d31eb0edada4d2989bdd6262508128876f2be`。

**修改文件**
- `.backups/portfolio-stable-20260630-2325.tar.gz`（新增稳定版备份）。
- `HANDOFF.md`（记录备份位置、范围与校验值）。

**文档影响**
- 未修改 `PROJECT.md`、`IA.md` 或 `DESIGN_SYSTEM.md`。

**给下一位 AI**
- 如需恢复，先把当前目录另存，再将此压缩包解压到空目录；不要直接覆盖现有项目。
- 推荐下一步：为项目初始化 Git，后续用提交记录管理稳定节点与回退。

---

## 本次会话(2026-06-30, Claude — Foto Cube 按真实素材全案重写 + 接图 + 浅色主题)

**背景(重要)**:旧 `foto-cube.mdx` 是**完全虚构**的「六面立方体相机 app」故事,与真实产品毫不相干。用户上传设计板 `Group 1171277033.pdf`(单页 PDF,1920×15408,138 张内嵌图),据此**彻底重写**。真实 Foto Cube = 面向**北美市场**的**硬件智能桌面显示器/相框**,把传统数码相框变成**情境感知的家庭助手**——照片 + 日历 + 任务一屏常显。我的角色=**主导 UI/UX 迭代 + AI 功能界面设计**(信息架构、glanceable 布局系统、贴合北美家庭的交互)。核心洞察:产品在共享家庭空间(厨房/客厅/书房)、被**多年龄家庭成员**使用、信息是**被动一眼读取**而非聚焦操作 → 设计目标=做减法、按 glance 排层级、首屏给时效高频信息。

**用户决定(本轮三问)**:① 深度=**短篇 3-Beat(非 flagship、无目录)**;② 成果数据=**不放虚构数字,用 Reflection 收尾**(板子是 UI/UX showcase,无真实指标);③ 配色=**加浅色作用域主题**。

**修改文件**
- `public/work/foto-cube/`(新增 7 张,从 PDF 裁切落盘):`cover.png`(标题+三机位 hero,自带浅色场景)、`usage.png`(Where/Who/How 场景)、`heatmap.png`(glance 注意力热力图)、`ia.png`(信息架构卡片)、`wireframe.png`(屏流程图)、`design-system.png`(6 主题+组件)、`final-ui.png`(成品屏网格)。用 PyMuPDF 按 y 区间裁切单页板,宽 1920,scale 1。
- `src/content/work/foto-cube.mdx`(整篇重写):3 个 Beat = 01 Context(usage Figure + heatmap Figure + PullQuote)/ 02 Structure(ia Figure + wireframe ScrollFigure + RejectedPath「当手机 app 来操作」)/ 03 Craft(design-system ScrollFigure + final-ui ScrollFigure + Reflection)。短篇、无 `id` 锚点、无 MetricGrid。
- `src/lib/projects.ts`(Foto Cube 元数据全换):tagline「glanceable smart-display assistant for the shared home」、role=UI/UX & AI feature interface design、platform=Hardware·smart desktop display、`metrics: []`(空,按用户「不放数字」)、tldr 三段重写;加 `cover:/work/foto-cube/cover.png` + `coverBleed:true`。`flagship` 仍 false、order 仍 4、无 sections(故无左侧目录)。
- `src/app/globals.css`(新增 `[data-theme='foto-cube']`):**浅色**主题——bg 柔和浅蓝 `#e9eef9`、渐变 `#e7edf9→#f5f1f3`(浅蓝→暖白,呼应产品常显屏),accent 取品牌蓝 `#2f6fd0` 作墨/动作色。
- `src/app/work/[slug]/page.tsx`(`THEMED_SLUGS` 加 `'foto-cube'`)。
- `src/components/work/ProjectCard.tsx`(ProjectRow 悬停展开区:`metrics` 为空时**不渲染那条 `border-t` 分隔块**,避免空边框线;大卡 `ProjectCard` 那条含 platform·year,空 metrics 不受影响)。

**修改原因**
- 旧文案事实全错(相机 app),按真实设计板重建叙事;板子是纯 UI/UX showcase 无成果数据,故按用户授权**不编造数字**,outcome 用 Reflection。
- RejectedPath「当手机 app 做」是真实可信的设计取舍(把桌面共享屏当成单人聚焦的手机 app 是品类默认陷阱),用于体现判断,符合 editorial restraint。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**
- 未改文档。Foto Cube 浅蓝主题落在 DESIGN_SYSTEM §2「Per-project case-page themes(按产品背景取色、muted)」规则内。
- AGENTS.md §5「Foto Cube 仍是 sample」已更新为写实;新增 AGENTS「最新交接」条。

**下一位 AI 接手时需要了解的上下文**
- `npx tsc --noEmit` 通过。Beat 开/闭 3/3;6 张引用图 100% 落盘命中(cover 在 projects.ts)。**未跑** `npm run build`(留用户本机)。
- `final-ui.png`(1920×2000)、`wireframe.png`(1920×1410)较大,`images.unoptimized:true` 下可接受(同 Vetis/Monsora 量级)。
- Foto Cube 无 `sections` → **无左侧目录**(符合短篇定位);若以后要目录,加 sections 即出(规则与 flagship 无关)。
- 浅蓝主题加图时:产品截图本身是浅底,在浅蓝场上是正常浅块,无亮块问题。

**建议下一步**
- 用户 `npm run dev` 看 `/work/foto-cube`:浅蓝主题对比度、cover 无框、两张长图 ScrollFigure 内滚、RejectedPath 叙事是否认可。
- 仅剩 Humidity App 还是推断 sample,可同法用真实素材重写。

---

## 本次会话(2026-06-30, Claude — Vetis 按真实素材全案重写 + 接图 + 作用域主题)

**背景(重要)**:旧 `vetis.mdx` 是**完全虚构**的「B2B 分析工具 dashboards→decisions」故事,与真实 Vetis 毫不相干。用户上传 `Vetis.zip`(10 张设计稿),据此**彻底重写**。真实 Vetis = 面向**生物制药实验室**的 **AI 知识库 B2B 产品**(统一实验记录/样本溯源/数据管理;NLP 引用式问答、智能搜索、自动归类、协作、洞察看板;答案优先而非归档优先)。我的角色=Lead Experience Designer(UI/UX)。

**用户决定(本轮三问)**:① 深度=**聚焦中篇(非 flagship)**;② 成果数据=**补可信虚构指标(经授权)**;③ 配色=**加 Vetis 作用域主题**。

**修改文件**
- `public/work/vetis/`(新增 10 张,从 zip 缩放落盘):`cover/overview/market-research/customer-demand/wireframe/ui-exploration/final-ui/design-system/components/project-introduction.png`。源图最大 7680px,已 LANCZOS 缩到 1200–1800 宽。`project-introduction.png` 落盘未用(备用)。
- `src/content/work/vetis.mdx`(整篇重写):6 个 Beat = 01 Context / 02 Research(market-research Figure + customer-demand ScrollFigure + InsightCallout)/ 03 Structure(overview + wireframe Figure)/ 04 Design(ui-exploration ScrollFigure + RejectedPath「重建传统文档库」+ final-ui ScrollFigure)/ 05 Craft(design-system + components 两张 ScrollFigure)/ 06 Outcome(MetricGrid + Reflection)。非 flagship,Beat 无 id 锚点。
- `src/lib/projects.ts`(Vetis 元数据全换):tagline/role=Lead Experience Designer·UI/UX、timeline 2025·~3mo、platform Web·desktop app、team、year 2025、metrics=**可信虚构**(−42% 文档检索耗时 / 3× 知识库搭建 / 4.6★ pilot,经授权)、tldr 三段重写;加 `cover:/work/vetis/cover.png` + `coverBleed:true`(封面自带浅紫场景)。`flagship` 仍 false,order 仍 3。
- `src/app/globals.css`(新增 `[data-theme='vetis']`):**浅色**主题(与 Aura/Monsora 的深色不同)——bg 柔和浅薰衣草 `#ece9f7`、渐变 `#e7e2f6→#f4f2fb`,accent 取品牌紫 `#6d4dfc` 作墨/动作色。Button(`bg-ink text-bg`)在浅主题下=深紫底浅字,与全局浅色行为一致(无需改组件)。
- `src/app/work/[slug]/page.tsx`(`THEMED_SLUGS` 加 `'vetis'`)。

**修改原因**
- 用户「这是作品集,信息都在里面,你可以修正不合理的地方」→ 旧文案事实全错,按 zip 素材重建真实叙事;市场/调研数字(45.2B 市场、需求占比 82/54/36 等)取自素材原图,成果指标按授权可信虚构。
- 这次图片是**真实文件**(zip 内),可直接处理落盘——区别于 Aura(figma 须用户手动导出)。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**
- 未改文档。Vetis 浅紫主题落在 DESIGN_SYSTEM §2「Per-project case-page themes(按产品背景取色、muted)」规则内——Vetis 产品本就是浅薰衣草底,故主题为浅色(规则只要求 muted/不太鲜艳,未要求必须深色)。
- AGENTS.md §5「Vetis 仍是 sample 文案 + 占位图」已过时,本轮已写实接图(见 AGENTS 更新)。

**下一位 AI 接手时需要了解的上下文**
- `npx tsc --noEmit` 通过。Beat 开/闭标签 6/6 平衡;9 张引用图 100% 落盘命中。**未跑** `npm run build`(留用户本机)。
- `final-ui.png`(1200×3532, ~5MB)、`ui-exploration.png`(~4MB)较大但 `images.unoptimized:true` 下可接受(同 Monsora 量级)。如在意性能可再压。
- 浅主题加图时注意:深色截图(若有)在浅薰衣草上是正常深块,无亮块问题(与 Aura/Monsora 的提醒相反)。

**建议下一步**
- 用户 `npm run dev` 看 `/work/vetis`:浅紫主题对比度、cover 无框是否合适、几张长图 ScrollFigure 内滚是否顺、RejectedPath 叙事是否认可。
- 若认可,Foto Cube / Humidity 仍是推断 sample,可同法用真实素材重写。

**追加(同会话,用户要左侧目录)**:把 SectionNav 从「flagship 才显示」**解耦为「有 sections 就显示」**——`page.tsx` 条件改成 `project.sections && <SectionNav>`;`SectionNav.tsx` 注释同步;Vetis `projects.ts` 加 6 项 sections(context/research/structure/design/craft/outcome);`vetis.mdx` 6 个 Beat 各加对应 `id`。Vetis 因此有目录但**仍非 flagship**(无 Flagship 标签、排序不变)。Aura/Monsora 不受影响(本就有 sections)。foto-cube/humidity 无 sections 仍不显示目录。`tsc` 通过。

---

## 本次会话(2026-06-30, Claude — Monsora hero 去框 + Aura 渐变调淡)

**修改文件**
- `src/lib/projects.ts`(`Project` 加 `coverBleed?: boolean`;Monsora 设 `coverBleed: true`)
- `src/app/work/[slug]/page.tsx`(cover 图分支:`coverBleed` 为真时去掉 `border border-border bg-surface-sunk`)
- `src/app/globals.css`(Aura 渐变顶色 `#2d3cb9`→`#27306a`,降饱和压亮)
- `HANDOFF.md`、`AGENTS.md`

**修改原因**
- 用户:Monsora 顶部 cover 的边框不好看。该图自带深色场景(笔电+平板 mockup),外框多余。改为数据驱动 `coverBleed`——仅 Monsora 去框;Aura 浅底三机位合成图仍保留边框(否则会成浮在深色上的亮块)。占位分支(无图)仍带框。
- 用户:Aura 背景上半部分太鲜艳。渐变顶色由鲜艳 `#2D3CB9` 调淡为 `#27306A`(更接近底部 `#141B53` 的柔和靛蓝),底色不变。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**
- 不影响。`coverBleed` 是 cover 渲染选项;Aura 渐变仍在 §2「案例页可作用域主题」规则内。

**下一位 AI 接手时需要了解的上下文**
- `npx tsc --noEmit` 通过。
- `coverBleed` 只作用于案例页顶部大 cover;Work/首页悬停展开里的小 cover 仍有边框(用户未要求改)。

**建议下一步**
- 用户 `npm run dev` 终验 `/work/aura`(渐变是否够淡)与 `/work/monsora`(hero 无框)。

---

## 本次会话(2026-06-30, Claude — 主题扩展到全局页眉/页脚 + Monsora 深灰主题 + 文档落规则)

**修改文件**
- `src/components/layout/ThemeScope.tsx`(新增 client 组件:把案例页主题镜像到 `<body>`,让全局 Header/Footer 同步变色;卸载时还原)
- `src/app/work/[slug]/page.tsx`(`THEMED_SLUGS={aura,monsora}`;wrapper `data-theme={slug}` + 渲染 `<ThemeScope>`)
- `src/app/globals.css`(注释改通用「按产品背景取色」;新增 `[data-theme='monsora']` 深灰主题块)
- `DESIGN_SYSTEM.md`(§intro 改「默认浅色、案例页可作用域主题」;§2 新增「Per-project case-page themes」规则;**经用户授权改文档**)
- `HANDOFF.md`

**修改原因**
- 用户反馈:Aura 页底部全局 Footer 仍是浅色,要同步深色。根因:Header/Footer 在 root layout、不在案例页 wrapper 内,拿不到 wrapper 的 `data-theme`。解法:`ThemeScope` 在挂载时把 `data-theme` 写到 `<body>`,CSS 变量沿 DOM 级联到 Header/Footer(二者全是 token 类,零改动跟随);离开页面卸载时还原。wrapper 仍保留 `data-theme`(SSR 即深色,正文不闪);body 主题由 client 设置,仅 Header/Footer 在直链首帧可能短暂浅色后转深。
- 用户定规则:每个项目案例页**按产品背景取色,不要太鲜艳/太亮/太暗**。已写进 `DESIGN_SYSTEM.md`(全局仍禁渐变/紫氛围,案例页是唯一豁免:作用域 token 块 + 柔和场渐变 + accent 取一个可读墨色)。
- Monsora 产品是黑底→新增深灰(warm charcoal,非纯黑)主题 `[data-theme='monsora']`,渐变 `#34343A→#232327`,accent 取浅紫 `#C8A9CF`(呼应紫色 IP)。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**
- **改了 DESIGN_SYSTEM.md(经授权)**:§intro + §2 新增 per-project 主题规则,与实现一致。IA 未改。
- 现在 `[data-theme]` 同时落在 wrapper 与 body:两处都画各自 box 的同款渐变,顶=蓝/底=深,Footer 在 body 底部=深色端,与正文末尾无缝。

**下一位 AI 接手时需要了解的上下文**
- `npx tsc --noEmit` 通过。
- 加主题项目只需两步:`globals.css` 加一个 `[data-theme='slug']` token 块 + 把 slug 加进 `page.tsx` 的 `THEMED_SLUGS`。
- Header `bg-bg/80` + backdrop-blur:主题下变半透明深色,正常。
- Monsora 的 ScatterField 紫色 IP / 深色 hero 在深灰上观感 OK;若发现某图是浅底会成亮块(同 Aura hero 提醒)。
- 直链首帧 Header/Footer 可能闪一下浅色(body 主题靠 client 设);正文无闪(wrapper SSR 已主题化)。要彻底消除需在 root layout 层按路由 SSR 设 body 主题(暂未做,成本高)。

**建议下一步**
- 用户 `npm run dev` 看 `/work/aura` 与 `/work/monsora`:Footer/Header 是否随主题、对比度、Monsora 深灰是否合适(可调 `#34343A/#232327` 或 accent)。
- 其余项目(vetis/foto-cube/humidity)若也要主题,给出各自产品背景色即可。

---

## 本次会话(2026-06-30, Claude — Aura 案例页深色主题 + 探索改单长图内滚 + 接图)

**修改文件**
- `src/app/globals.css`(新增 `[data-theme='aura']` token 块 + 靛蓝渐变背景)
- `src/app/work/[slug]/page.tsx`(Aura 时给最外层包 `data-theme="aura"`)
- `src/components/work/blocks/index.tsx`、`mdx-components.tsx`(新增并注册 `ScrollFigure` 单长图内滚块)
- `src/content/work/aura.mdx`(各 Figure/BeforeAfter 接 src;探索 ProcessGallery→`ScrollFigure` exploration.png)
- `src/lib/projects.ts`(Aura `cover: /work/aura/hero.png`)
- `public/work/aura/`(落盘 hero/research-competitors/structure-wireframes/exploration;EXPORT-LIST 更新)

**修改原因**
- 用户要 Aura 案例页背景用其产品配色(`#2D3CB9`→`#141B53` 线性渐变),文本随之适配。按 DESIGN_SYSTEM §8「主题=一组 token,组件零改动」:新增作用域 `[data-theme='aura']` 覆盖 `--bg/surface/border/text-*/accent`(文本转近白、主色转浅紫罗兰 `#A9B6FF`),并在该作用域设渐变背景。仅 `/work/aura` 包此属性,其余页面不受影响。Button(`bg-ink text-bg`)在深色 token 下自动反相为白底深字,无需改组件。
- 设计探索从 v1/v2/v3 三图并排改为单张长图 `exploration.png` + 内部滚动(新块 `ScrollFigure`,默认框高 70vh,未到底显示 `↓ scroll`)。
- hero/research-competitors/structure-wireframes/exploration 已落盘并接入。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**
- 未改文档。**明显出入(待许可同步)**:`DESIGN_SYSTEM.md` 写「仅浅色主题」「无渐变/无紫色氛围」「Plum 只作墨色」。Aura 页是用户明确要求的产品化深色主题例外——已用 §8 的 token 机制实现(可控、作用域内、非全局)。若要让文档自洽,需用户许可后在 DESIGN_SYSTEM 补「案例页可加产品作用域主题」一节。
- Plum 在 Aura 作用域被换成periwinkle(仅该页),全局 Plum 不变。

**下一位 AI 接手时需要了解的上下文**
- `npx tsc --noEmit` 通过。
- 主题靠 CSS 变量作用域级联:`[data-theme='aura']` 的后代(含 fixed 的 SectionNav)都继承深色 token,故组件无改动。
- 注意:`hero.png` 是浅底三机位图,放在深色页里会是一块亮色卡片(用户提供的素材,刻意保留);若想统一可让用户导深底版。
- 全局 Header/Footer 仍是浅色(在 layout 内、不在该 wrapper),深色页配浅色 chrome 属正常分区。
- 渐变默认 attachment(非 fixed):长页顶部蓝、向下转深靛,正文区基本是 `#141B53`,可读性好。

**建议下一步**
- 用户本机 `npm run dev` 看 `/work/aura`:渐变、文本对比度、TL;DR/卡片/Insight/Rejected 面板在深色下的观感;hero 亮卡是否要换深底版。
- 仍待导出:`design-home-before/after.png`、`craft-system.png`。

---

## 本次会话(2026-06-30, Claude — Aura 重写 + Work/Home 悬停展开行)

**修改文件**
- `src/components/work/ProjectCard.tsx`(`ProjectRow` 改造为「默认收起、hover 展开」)
- `src/app/page.tsx`(首页 Selected work 移除 flagship 专属 `ProjectCard`,五个 featured 统一走 `ProjectRow`)
- `src/content/work/aura.mdx`(按用户 PDF 全文重写 Aura 7 章叙事)
- `src/lib/projects.ts`(Aura 元数据:role/timeline/year=2023/team/tldr/metrics 对齐 PDF)
- `HANDOFF.md`、`AGENTS.md`(沟通偏好 + 本条交接)

**修改原因**
- 用户要求 Work/Home 的项目列表**默认全部收起、鼠标悬停展开,五个一致**(此前首页 Monsora 用大卡常驻展开、其余为行)。新 `ProjectRow`:收起态=标题+Flagship 标签+标语+platform·year 一行;hover 用纯 CSS `grid-template-rows 0fr→1fr` 展开出 cover(或占位)+ 前两个 metric + 「Read case study →」。`motion-reduce:transition-none` 降级即时展开;触屏无 hover 即保持收起行(点击进案例)。Work 索引页本就 map `ProjectRow`,自动继承。
- Aura(虚拟项目,按真实项目写)按用户提供的 PDF 重写:产品=AI 情绪感知 iOS App;问题=市面 mood 工具只记录不解读 + 用户分「速看/深读」两类;调研=竞品拆解(Apple Health/Mindfulness、Daily Mood Analysis、eMoods/GrowPal、Daylio/Moodnotes)+ 4 画像;结构=三组取舍(深度vs清晰/克制美学vs数据密度/社区繁vs简)→ 分层披露;设计=三目标 + 被拒「社区优先首页」;Craft=从零建系统(Jitter/Lottie 动效)、AURA Intelligence、Aura Pro;Impact 保留**可信虚构数字**(2.2× 30 日留存 / +26% 日打卡 / 4.7★ beta),经用户授权。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**
- 未改文档。**出入(待许可同步)**:`IA.md` §4 Home「Selected Work = 3 项目、cover 常显」与 flagship 卡片突出度,现改为五项默认收起 + hover 展开(cover 默认隐藏);`PROJECT.md` §8 把 Aura 描述为「sample / 占位」,现 Aura 已按 PDF 写实。
- `ProjectCard`(大卡)现已无引用,保留导出以备复用,未删。

**下一位 AI 接手时需要了解的上下文**
- `npx tsc --noEmit` 通过(EXIT=0)。未跑 `npm run build`(留用户本机)。
- Aura 仍无落盘图片,案例页 Figure/ProcessGallery/BeforeAfter 显示占位框(正常);PDF 里 Aura 是深色 UI,日后导出图请放 `public/work/aura/`。
- hover 展开依赖 `grid-rows-[0fr]→[1fr]` 动画(Chrome107+/Safari16+/FF),旧浏览器降级为瞬时展开,无碍。

**建议下一步**
- 用户本机 `npm run dev` 看 `/` 与 `/work`:五项是否默认收起、hover 平滑展开;Aura 案例页 7 章叙事是否符合预期。
- 若认可 IA Home 改为「收起+hover」模型,经许可后同步 `IA.md` §4 与 `PROJECT.md` §8 的 Aura 描述。

---

## 本次会话总览(2026-06-30, Claude)

一轮 Monsora 视觉/排版打磨,全部按用户逐条反馈。下方 §0.* 是每步的细粒度记录;这里是总览。

**功能/组件**
- 图片改为按原始比例渲染、**不裁切**;新增 `media`(800) 宽度,阅读列 `read` 660→760。
- **全站图片不可点击**(移除 click-to-zoom,固定规则)。
- 新增块:`SplitFigure`(左文右图,`scroll` 内滚)、`ImageRow`(横向滚动带)、`ScatterField`(IP 散布);`Beat` 加 `mark`。
- 滚动引导(`ScrollAffordance.tsx`):横滚默认靠右 + `← scroll`;纵向内滚 `↓ scroll`(到底消失)。
- `BeforeAfter`/`ProcessGallery` 改等高 box(`ratio`=该组最宽/最矮图),高图内滚,caption 回底部整行。
- TL;DR/cover 补 `mx-auto` 居中。

**内容/媒体**
- Monsora 全图接入:hero/cover、wireframe、exploration、feed-first-home、design-form-before/after、structure-home/after-tasks、design-visual-v1/v2、craft-growth-guide/ip、design-system、1–6 形象、logo 字标。
- Growth Guide 段 06→05;文案重写(事实不变)。

**核验**:每步 `npx tsc --noEmit` 通过。**未跑** `npm install` / `npm run build`(留给用户本机)。

**文档出入(待许可同步)**:`PROJECT.md`/`IA.md` 仍写 click-to-zoom、660 阅读列、wide 1000;`IA.md` §5 未含新块。详见 `AGENTS.md` 的「最新交接」。

---

### 0. 本次会话新增(2026-06-30, Claude — 修正 TL;DR / cover 未居中)

**修改文件**

- `src/app/work/[slug]/page.tsx`(TL;DR `<section>` 与 cover 两个 `<div>` 补 `mx-auto`)
- `HANDOFF.md`

**修改原因**

- 用户发现 TL;DR 白框看起来不居中。根因:它和 cover 用了 `max-w-wide`(1000)但缺 `mx-auto`,在容器里靠左、右侧留空;而文末 CTA 早已 `mx-auto` 居中——不一致导致视觉偏左。
- 给 TL;DR + cover(含占位分支)补 `mx-auto`,与 CTA、居中正文列统一居中。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 不影响。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过。
- 现在 header 是整宽(靠左),其下 TL;DR / cover / 正文列 / CTA 都居中——属正常(header 满宽,内容居中列)。

**建议下一步**

- 用户 `npm run dev` 确认 TL;DR / cover 居中。

---

### 0.-center 本次会话新增(2026-06-30, Claude — 滚动引导:横滚默认靠右+左箭头,内滚下箭头)

**修改文件**

- `src/components/work/blocks/ScrollAffordance.tsx`(新增 client 组件 `HScrollStrip`、`ScrollViewport`)
- `src/components/work/blocks/index.tsx`(`ImageRow` 用 `HScrollStrip`;`BeforeAfter`/`ProcessGallery`/`SplitFigure(scroll)` 用 `ScrollViewport`)
- `HANDOFF.md`

**修改原因**

- 用户:横向滚动默认展示最右、左侧给「向左」引导;需要纵向内滚的地方给「向下」引导标记。
- `HScrollStrip`(client):挂载时 `scrollLeft = scrollWidth`(默认最右);`scrollLeft>8` 时左侧显示 `← scroll` 小胶囊,滚到最左自动消失。监听 img `load`(图片晚到时重新靠右)+ resize。
- `ScrollViewport`(client):固定尺寸 box(`className` 给尺寸:aspect 比例 或 SplitFigure 的 `h-[70vh] md:absolute md:inset-0 md:h-auto`),内部 `absolute inset-0 overflow-y-auto` 滚动;`scrollHeight-clientHeight-scrollTop>8` 时底部显示 `↓ scroll` 胶囊,到底消失。矮图正好填满→无提示,高图→可滚+提示。
- 提示胶囊:`bg-surface` 实色 + 1px border + mono,`pointer-events-none`,**无渐变/光晕**(守 DESIGN_SYSTEM)。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 不影响。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过。提示用纯 client 逻辑(scroll/resize/img-load 监听),无第三方库。
- `bg-surface` 用实色(没用 `/90` 透明度修饰——本项目颜色是 CSS 变量 hex,Tailwind 透明度修饰可能失效)。
- 横滚默认最右是按用户要求;Structure items 顺序 before→after→after,故默认见到最后一张 + ← 引导。

**建议下一步**

- 用户 `npm run dev` 实测:横滚是否默认靠右、← 是否在有左内容时出现;Growth Guide / 表单高图 / v1 是否出现 ↓ 且到底消失。

---

### 0.-hint 本次会话新增(2026-06-30, Claude — ImageRow 横向滚动 + BeforeAfter/ProcessGallery 等高内滚 + caption 回底)

**修改文件**

- `src/components/work/blocks/index.tsx`(`ImageRow`、`BeforeAfter`、`ProcessGallery` 重写)
- `src/content/work/monsora.mdx`(BeforeAfter `ratio`→`aspect-[1240/937]`;ProcessGallery 加 `ratio="aspect-[2560/2042]"`)
- `HANDOFF.md`

**修改原因 / 三处改动**

1. **ImageRow(Structure 三图)→ 横向左右滚动**:容器改 `READ`(760,与上下文正文同宽);`flex overflow-x-auto`,每图固定高 `h-[300px] sm:h-[440px]`、宽自然,超出即左右滚(带 snap)。不再裁切(去掉之前的 object-cover 统一裁切)。
2. **BeforeAfter / ProcessGallery 等高内滚**:两图放进共享 `ratio` 的 box(`overflow-y-auto`)。把 `ratio` 设成**较矮(较宽比例)那张**:它正好填满、不滚;较高那张 `w-full h-auto` 超出 box 高度→内部纵向滚动。两栏因此等高。
   - 表单 before/after:before 0.931(高)/ after 1.323(矮)→ box=`aspect-[1240/937]`(after),before 内滚。
   - v1/v2:v1 0.956(高)/ v2 1.254(矮)→ box=`aspect-[2560/2042]`(v2),v1 内滚。
3. **共同 caption 放回底部整行**:撤销上一轮「caption 移到右下角」,改回 grid 下方全宽 `<p>`。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 不影响。`BeforeAfter`/`ProcessGallery` 不再用 `Media`(改为自带 box+img);`Media` 仍服务 `Figure` 与 `SplitFigure` 非滚动路径。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过。
- 关键规则:BeforeAfter/ProcessGallery 的 `ratio` 必须设为该组里**最宽(最矮)图**的比例,才能「矮图正好填满、高图内滚、两栏等高」。换图要重设 ratio。
- ImageRow 高度写死 `h-[300px]/sm:[440px]`,可调;横滚条出现在 760 容器内。
- 这几处的内滚 box 不裁切(滚动可看全图),符合「不裁切」原则。

**建议下一步**

- 用户 `npm run dev` 看:Structure 横滚是否顺、是否与正文同宽;表单/视觉两处两图是否等高、高图可内滚;caption 是否回到底部整行。

---

### 0.-scroll2 本次会话新增(2026-06-30, Claude — Growth Guide 长图改内部滚动,高度对齐左栏文字)

**修改文件**

- `src/components/work/blocks/index.tsx`(`SplitFigure` 加 `scroll` prop)
- `src/content/work/monsora.mdx`(Growth Guide SplitFigure 加 `scroll`)
- `HANDOFF.md`

**修改原因**

- 用户:Growth Guide 长图(1280×2398)太长,要做成内部滚动,外框高度和左侧文字一致。
- `SplitFigure` 新增 `scroll`:开启后图片放进一个 `overflow-y-auto` 滚动视口。
  - md+:figure `md:self-stretch md:relative`(grid 默认 stretch + self-stretch 覆盖外层 items-start),行高=左栏文字高;滚动框 `md:absolute md:inset-0` 填满 → 外框高度=文字高,长图在内部滚。
  - 移动端:滚动框 `max-h-[70vh] overflow-y-auto`(无绝对定位),封顶 70vh 内滚。
- scroll 模式下不渲染 figcaption(Growth Guide 本就无 caption,且绝对定位下 caption 会重叠)。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 不影响。`SplitFigure` 默认仍非滚动;`scroll` 为可选增强。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过。
- 原理依赖 grid stretch:左栏文字定义行高,图片栏用绝对定位脱流→不撑高→只随文字高。改文字多少会联动改滚动框高度。
- 移动端 70vh 是封顶值,可调。

**建议下一步**

- 用户 `npm run dev` 看 Growth Guide:桌面外框是否=左栏文字高、内部可滚;移动端 70vh 是否合适。

---

### 0.-scroll 本次会话新增(2026-06-30, Claude — BeforeAfter / ProcessGallery caption 移到右栏底部填空)

**修改文件**

- `src/components/work/blocks/index.tsx`(`BeforeAfter`、`ProcessGallery` 重构 caption 位置;删除无用 `itemSizes`)
- `HANDOFF.md`

**修改原因**

- 用户:这两块(Design 章表单 BeforeAfter、v1/v2 ProcessGallery)两图自然比例下右图较矮,右下角留空;原 caption 是整行铺底,要求把 caption 移到右下角空白处填补。
- 实现:grid 默认 `items-stretch`,把右栏(BeforeAfter 的 after 栏 / ProcessGallery 的最后一项)包成 `flex flex-col`,caption 用 `md:mt-auto md:pt-6` 推到该栏底部 → 正好落在较矮右图下方的空白里。移动端(堆叠)caption 用 `mt-4` 自然跟在最后一图下方。
- 仅当右图较矮时填补效果最佳(本例两处右图都较矮);右图更高时 caption 退化为紧跟其下,无害。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 不影响。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过。两块的 Media 不再传 `sizes`(随全站 img 简化)。
- caption 现在被限制在半栏宽度,长说明会多行换行——这是填补竖向空白的预期效果。

**建议下一步**

- 用户 `npm run dev` 看两处 caption 是否贴右下、填补到位。

---

### 0.-cap 本次会话新增(2026-06-30, Claude — Monsora cover 改用 hero.png)

**修改文件**

- `src/lib/projects.ts`(Monsora `cover`:`structure-home.png` → `hero.png`)
- `HANDOFF.md`

**修改原因**

- 用户要求 hero 图用 `hero.png`(1756×962 ≈ 16:9, RGBA)。
- `cover` 同时驱动:案例页顶部 cover(`aspect-[16/9]` object-cover,几乎不裁)、Home「Selected work」卡、Work 索引卡、OG 分享图——一处改全处更新。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 不影响。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过。
- `structure-home.png` 现仍用于 Structure 章 ImageRow 第三张;cover 已不再指向它。

**建议下一步**

- 用户 `npm run dev` 看 Monsora 顶部 cover 及 Home/Work 卡片是否为 hero.png。

---

### 0.-hero 本次会话新增(2026-06-30, Claude — 接入表单 before 图 design-form-before.png)

**修改文件**

- `public/work/monsora/`(`multi-field form.png` → 重命名 `design-form-before.png`,去空格、与 after 对齐)
- `src/content/work/monsora.mdx`(Design 05 章表单 BeforeAfter 加 `beforeSrc="/work/monsora/design-form-before.png"`)
- `HANDOFF.md`

**修改原因**

- 用户导出了 multi-field form 的 before 图(原名带空格 `multi-field form.png`,1466×1574)。空格文件名在 URL 里易出问题,重命名为 `design-form-before.png`。
- 接入 Design 章表单 BeforeAfter 的 before 侧;after 仍 `design-form-after.png`。
- before/after 比例不同(0.931 vs 1.323),自然比例渲染下高度不一致(BeforeAfter 走 Media 自然比例,非 ImageRow 裁切)。若用户嫌不齐,可改用 `ImageRow` 或给 BeforeAfter 加裁切模式。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 不影响。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过。
- 命名规范:Monsora 图尽量用无空格、`design-form-before/after` 这类语义名。

**建议下一步**

- 用户 `npm run dev` 看表单 before/after;若两图高度差太多想统一,告知改成裁切式。

---

### 0.-form 本次会话新增(2026-06-30, Claude — Structure 三图改统一横向 3 列 ImageRow)

**修改文件**

- `src/components/work/blocks/index.tsx`(新增 `ImageRow` 块)
- `mdx-components.tsx`(注册 `ImageRow`)
- `src/content/work/monsora.mdx`(Structure 04 章:原 BeforeAfter(feed-first + after-tasks)+ 独立 structure-home Figure → 合并为一个 `ImageRow` 三图)
- `HANDOFF.md`

**修改原因**

- 用户反馈 Structure 这三张图(feed-first-home / structure-after-tasks / structure-home)自然比例下高度参差、太乱;要求做成横向三图、尺寸相同、纵向裁切。
- 新增 `ImageRow`:`grid-cols-3`,每格固定 `aspect-[4/3]`、`object-cover object-top`(三图原比例 0.94–1.12 都比 4/3 窄,故只发生纵向裁切、保留顶部 nav/hero)。非交互(遵守不可点击规则)。容器 `WIDE`(1000)。
- 三格 caption:before · feed-first / after · task+progress / after · home as task+status;整体 caption 合并了原 BeforeAfter 与 structure-home 两条说明。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 未改文档。注意:`ImageRow` 是**有意的局部裁切**(object-cover),与「真图自然比例不裁切」的全局做法不同——仅此块为统一观感而裁切,`Media`(Figure 等)仍自然比例。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过。
- `ImageRow` 固定 3 列;若放 2 或 4 图需调 `grid-cols-3`。裁切比例由 `ratio`(默认 4/3)控制,`object-top` 保顶部。
- Structure 章不再有 BeforeAfter / 独立 structure-home Figure,三图都在 ImageRow 里。

**建议下一步**

- 用户 `npm run dev` 看 Structure 三图是否整齐、裁切位置(顶部)是否合适;可调 `ratio` 或 `object-top→object-center`。

---

### 0.-row 本次会话新增(2026-06-30, Claude — 全站图片不可点击,移除 click-to-zoom)

**修改文件**

- `src/components/work/blocks/Media.tsx`(移除整个 zoom/lightbox:state、useEffect、framer-motion、next/image、button 包裹;真图改为纯非交互 `<img>`,去掉 hover scale)
- `HANDOFF.md`

**修改原因**

- 用户规定:全站所有图片不可点击。
- `Media` 是所有图片块(Figure / SplitFigure / BeforeAfter / ProcessGallery)的共用底层,从根上移除点击放大,等于全站生效且无法被某个调用方重新打开(`zoomable` prop 保留在类型里但已忽略)。
- 同时去掉 `group-hover:scale` 悬停放大(避免暗示可交互)。封面/logo/IP 形象本就非交互。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 未改文档。**与文档有出入,需留意**:`PROJECT.md` §9 与 `IA.md` §5(Figure 块)记载图片「click-to-zoom / lazy-load」。本次按用户指令移除了 click-to-zoom(lazy-load 保留)。如要让文档与实现一致,需用户许可后再改 `PROJECT.md`/`IA.md`。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过;`grep` 确认 blocks 下已无 `setZoom/onClick/AnimatePresence`。
- `Media` 现在无 hooks、无 'use client',为纯渲染组件;真图自然比例、加边框圆角、`loading=lazy`。
- 不要再给图片加点击/放大行为(已是明确规则)。

**建议下一步**

- 用户 `npm run dev` 确认任何案例页图片点击均无反应、无放大遮罩。

---

### 0.-noclick 本次会话新增(2026-06-30, Claude — 接入 feed-first-home.png 到 Structure BeforeAfter before 侧)

**修改文件**

- `src/content/work/monsora.mdx`(Structure 04 章 BeforeAfter 加 `beforeSrc="/work/monsora/feed-first-home.png"`)
- `HANDOFF.md`

**修改原因**

- 用户改主意并导出了 before 图 `feed-first-home.png`(2560×2728, RGBA)。此前曾决定 before 侧留占位(见旧记录「structure-before-feed 不导出」),现接入真实图。
- before/after 两图比例不同(0.938 vs 1.122),自然比例渲染下高度会不一致,属正常。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 不影响。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过。
- 该 before 图体积较大(~3.2MB),`images.unoptimized:true` 下按原图加载;若后续在意性能可压缩。

**建议下一步**

- 用户 `npm run dev` 复核 Structure 章 before/after 两图显示与点击放大。

---

### 0.-feed 本次会话新增(2026-06-30, Claude — 修正:恢复 Design 章 v1/v2 ProcessGallery)

**修改文件**

- `src/content/work/monsora.mdx`(Design 05 章:把被误替换成单张 exploration Figure 的位置改回原 `ProcessGallery` 两图 v1/v2)
- `HANDOFF.md`

**修改原因**

- 之前误操作把 Design 章下面的 v1/v2 `ProcessGallery`(`design-visual-v1/v2.png`)整块替换成了一张 `exploration.png` 的 Figure。
- 用户要求改回。现已恢复原 `ProcessGallery`(v1·purple / v2·dark ring system,caption 原文),`exploration.png` 仅保留在 Research 03 章的 visual direction exploration board 一处。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 不影响。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过。`grep -c exploration.png` = 1(只剩 Research 那处),Design 章 ProcessGallery 已回 v1/v2。

**建议下一步**

- 用户 `npm run dev` 复核:Research 章=exploration 单图;Design 章=v1/v2 两图并排。

---

### 0.-fix 本次会话新增(2026-06-30, Claude — 接入 exploration.png 到 Research 视觉探索位)

**修改文件**

- `src/content/work/monsora.mdx`(Research 03 章 visual direction exploration board:`src` → `/work/monsora/exploration.png`,`ratio` → `aspect-[1606/1396]`)
- `HANDOFF.md`

**修改原因**

- 用户导出视觉探索图 `exploration.png`(1606×1396, RGBA),接入 Research 章「visual direction exploration board」原占位 Figure(原 `research-visual.png`)。
- 注意:**不是** Design 章下面的 v1/v2 ProcessGallery(`design-visual-v1/v2.png`),那块未动。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 不影响。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过。
- Monsora 图片落盘进度:wireframe.png(Structure)、exploration.png(Research)已接;v1/v2、growth-guide、design-system、craft-ip、structure-home、structure-after-tasks、design-form-after、1–6.png、logo.png 此前已就位。

**建议下一步**

- 用户 `npm run dev` 复核 Research 章视觉探索图位置/比例。

---

### 0.-expl 本次会话新增(2026-06-30, Claude — 接入 wireframe.png)

**修改文件**

- `src/content/work/monsora.mdx`(Structure 章线框图 `src` 改 `/work/monsora/wireframe.png`,`ratio` 改 `aspect-[1730/1124]`)
- `HANDOFF.md`

**修改原因**

- 用户导出了线框图 `wireframe.png`(1730×1124, RGBA),接入 Structure(04)章原占位 Figure。
- `src` 从 `structure-wireframes.png` 改为实际文件名 `wireframe.png`;`ratio` 设为真实比例(自然比例渲染下主要影响占位/预留)。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 不影响。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过。EXPORT-LIST 里原计划名是 `structure-wireframes.png`,实际落盘名为 `wireframe.png`,已对齐到代码。
- Monsora 仍未落盘的图(若有)继续显示占位;wireframe 现已显示真实图。

**建议下一步**

- 用户 `npm run dev` 看 Structure 章线框图是否正常、比例对。

---

### 0.-wf 本次会话新增(2026-06-30, Claude — SplitFigure 对齐阅读列 + logo 缩小)

**修改文件**

- `src/components/work/blocks/index.tsx`(`SplitFigure` 容器 `MEDIA`→`READ`;列比改 1:1 `md:grid-cols-2`)
- `src/app/work/[slug]/page.tsx`(标题 logo 高度 `h-9/lg:h-11` → `h-7/lg:h-9`)
- `HANDOFF.md`

**修改原因**

- 用户:Growth Guide split 的文字再窄一点,且「文字+图片」整块宽度要和其他正文一致。
- `SplitFigure` 容器从 800(media)收到 **760(read)= 阅读列宽**,左右边缘与 Beat/Prose 正文对齐;列比从 6:5 改 1:1,文字列约 356px(原 436,更窄),图片列约 356px(原 364,基本不变/略小)。两者兼顾。
- logo:用户嫌大,标题 wordmark 高度调小一档(桌面约 44→36px)。logo.png(884×124, RGBA)已落盘。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 未修改文档。`SplitFigure` 现默认 read 宽 + 1:1;`MEDIA`(800)仍由 BeforeAfter/ProcessGallery 使用。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过。
- `SplitFigure` 现在和正文同宽(760)、左右对齐;若复用想更宽可后续加 prop。

**建议下一步**

- 用户 `npm run dev` 复核 Growth Guide split 宽度/文字列、logo 大小。

---

### 0.-align 本次会话新增(2026-06-30, Claude — Monsora 标题右侧加 wordmark logo)

**修改文件**

- `src/lib/projects.ts`(`Project` 类型加 `logo?`;Monsora 加 `logo: '/work/monsora/logo.png'`)
- `src/app/work/[slug]/page.tsx`(标题行加 logo `<img>`,`ml-auto` 推到右侧空白)
- `HANDOFF.md`

**修改原因**

- 用户要求把 MONSORA wordmark(用 IP 眼睛拼成的横版字标)加到案例标题右边的空白处。
- 数据驱动:走 `project.logo` 字段(与 `cover` 同模式),只有 Monsora 设了。标题行 `flex` 中用 `ml-auto` 把 logo 推到最右;`hidden md:block`(窄屏不挤标题/Flagship 标签),`h-9 / lg:h-11`,`object-contain w-auto`,`aria-hidden`(h1 已念出 Monsora,避免重复)。

**⚠️ 待用户操作(图片未落盘)**

- 本次上传的 wordmark **没有进 uploads/也没在磁盘**,我只在对话里看得到、拿不到字节。代码已接 `/work/monsora/logo.png`,**用户需把那张横版字标存为** `public/work/monsora/logo.png` 才会显示(透明底 PNG 最佳)。存好刷新即可,无需改代码。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 未修改文档。logo 是产品真实字标,色彩来自作品本身,放在 Chrome 区标题行,克制。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过。
- logo 落盘前,Monsora 标题右侧会是裂图/空(md+);存入 `logo.png` 即恢复。
- 若字标比例很宽导致 h-11 时太长,可调 `page.tsx` 里 logo 的 `h-9/lg:h-11`。

**建议下一步**

- 用户把 wordmark 存为 `public/work/monsora/logo.png` → `npm run dev` 看标题右侧效果,按需调高度。

---

### 0.-logo 本次会话新增(2026-06-30, Claude — 6 个 IP「眼睛」形象散布到 Monsora 页)

**修改文件**

- `src/components/work/blocks/index.tsx`(`Beat` 加 `mark` prop;新增 `ScatterField` 块)
- `mdx-components.tsx`(注册 `ScatterField`)
- `src/app/work/[slug]/page.tsx`(叙事正文容器加 `relative`,供 ScatterField 定位锚点)
- `src/content/work/monsora.mdx`(顶部加 `ScatterField`;7 个 Beat 各加 `mark`,循环 1–6,07 回到 1)
- `HANDOFF.md`
- (素材:用户已放 `public/work/monsora/1.png`–`6.png`,均 RGBA 透明底,约 50–83px)

**修改原因**

- 用户要求把 6 个 IP「眼睛」形象散布全页、可重复,并选「两者结合」。
- 实现两层:
  1. **章节标记**:`Beat` 新增 `mark` prop,在区号/标签左侧渲染 28px 小形象;Monsora 7 个 Beat 循环用 1–6(07→1)。和结构绑定,最克制。
  2. **页边漂浮**:新增 `ScatterField`(`absolute inset-0`,锚定到设为 `relative` 的正文容器),沿正文全长在左右 gutter 散布 6 个小形象(32–44px、轻微旋转、opacity 90%)。`pointer-events-none` + `aria-hidden`,`hidden lg:block`(窄屏阅读列两侧没空间,自动隐藏)。放在 MDX 首位且 absolute,不占布局空间。
- 两处图片都走原生 `<img>`(透明 PNG,小尺寸)并加 `eslint-disable-next-line @next/next/no-img-element`。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 未修改文档。**需留意的张力**:`DESIGN_SYSTEM.md` 明确「不加装饰/spectacle」「不要紫色氛围」。这些 IP 形象是装饰性添加,且多为紫/淡紫——属用户明确要求。处理上尽量克制(小、少、gutter、非交互、窄屏隐藏),且它们是产品真实 IP(色彩来自作品本身),非 UI 氛围渐变。若日后要严格回归文档,这是第一处可回退点。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过。沙箱 `next lint` 仍因缺 eslint 依赖跑不了;img 规则已 inline disable。
- `ScatterField` 位置/尺寸/旋转写死在组件 `marks` 数组里,要调密度或位置改那里即可;它锚定「正文容器」(不含 header/TL;DR/cover/CTA),所以只散布在叙事区。
- `Beat.mark` 是通用 prop,只有 Monsora 传了;其他 case study 不受影响。
- 图片为透明底 RGBA,放在 Cloud Dancer 上无白底块。

**建议下一步**

- 用户本机 `npm run dev` 看 `/work/monsora`:确认章节标记 + gutter 漂浮的密度/大小/位置是否满意(可调 `ScatterField` 的 `marks` 或 `Beat` mark 尺寸 `h-7`)。

---

### 0.-ip 本次会话新增(2026-06-30, Claude — Growth Guide split 从 06 移到 05)

**修改文件**

- `src/content/work/monsora.mdx`
- `HANDOFF.md`

**修改原因**

- 用户指出 Growth Guide(生长图谱)这块文图应属于 **05 Design & iterations**,不该在 06 Craft。
- 把整个 `SplitFigure`(文+图)从 Beat 06 后移入 Beat 05,放在 `RejectedPath`(被拒的「评分堆叠」结果页)之后——Growth Guide 正是替代那张结果页的方向优先版,紧跟 RejectedPath 叙事最顺(拒→替代方案)。
- 开头句从「The Growth Guide is where it all lands」改为「In place of that score stack, the Growth Guide leads with…」,衔接上文被拒的结果页;其余文字与全部事实不变。
- 06 Craft 现以 system / intern / eyes characters 三段 + design-system 图 + IP characters 图 收尾,不再含 Growth Guide。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 未修改文档。仅 Monsora 内容顺序调整 + 一句衔接改写(用户指示)。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过。
- 05 现在顺序:intro → RejectedPath → **Growth Guide SplitFigure** → 表单 BeforeAfter → 视觉 ProcessGallery。若用户想把 Growth Guide 放到 05 末尾(ProcessGallery 之后)而非紧跟 RejectedPath,挪动 `SplitFigure` 块即可。
- Growth Guide 段落锚点仍在 `#design`(05)区域内,旗舰 SectionNav 无需改。

**建议下一步**

- 用户本机 `npm run dev` 看 `/work/monsora`:确认 Growth Guide 现处于 05、紧跟 RejectedPath 的位置是否符合预期。

---

### 0.-m 本次会话新增(2026-06-30, Claude — Growth Guide split 收窄 + 文案并入左栏)

**修改文件**

- `src/components/work/blocks/index.tsx`(`SplitFigure`:容器 `WIDE`→`MEDIA`;列比 `7fr_5fr`→`6fr_5fr`)
- `src/content/work/monsora.mdx`(Growth Guide 段:去掉图片 caption,把其信息并入左栏正文,并扩写成两段)
- `HANDOFF.md`

**修改原因**

- 用户反馈:Growth Guide split 左边字太少、整块太宽;希望把原 caption「Conclusion first…」文字并到左栏,文字窄一点、图片也小一丁点。
- 文案:删除右图 caption(原本与左段重复),把内容融入左栏并扩成两段(第一段=结论优先的理念,第二段=分层证据结构)。**全部真实事实保留**(结论优先 / 雷达+关键分作支撑非定论 / AI 聚类人评 / 站内+站外信号 / 优先级改版清单),仅改写表达——用户已明确授权可调内容。
- 尺寸:`SplitFigure` 容器由 1000(wide)收到 800(media);列比 6:5。文字列约 436px(原 583,更窄),图片列约 364px(原 416,小一丁点)。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 未修改文档。`SplitFigure` 仍是 §5「composable 块=工具箱」原则下的新增工具。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过。`SplitFigure` 现默认 media(800)+ 6:5;若别处复用想更宽可后续加 prop。
- Growth Guide 段现在无 caption,信息全在左栏两段正文里。
- Monsora 事实未变,只是表达重写(用户授权)。

**建议下一步**

- 用户本机 `npm run dev` 看 `/work/monsora` Craft 章 Growth Guide:确认左栏文字量/宽度、图片大小是否合适;需要再微调列比(6:5)或容器宽度(media)就说。

---

### 0.-w 本次会话新增(2026-06-30, Claude — Growth Guide 左文右图 split + 正文加宽)

**修改文件**

- `tailwind.config.ts`(`maxWidth.read` 660 → 760)
- `src/components/work/blocks/index.tsx`(新增 `SplitFigure` 块)
- `mdx-components.tsx`(注册 `SplitFigure`)
- `src/content/work/monsora.mdx`(Craft 章:Growth Guide 段从 Beat 内移出,改用 `SplitFigure` 左文右图)
- `HANDOFF.md`

**修改原因**

- 用户要求 Craft 章的 Growth Guide 部分改成「文字左、图片右」,且图片缩小;并把正文阅读列适当加宽。
- 新增 `SplitFigure` 块:`md:grid-cols-[7fr_5fr]`(文字 7、图片 5),`md:items-start` 顶对齐,移动端堆叠;`reverse` 可换成图左文右。容器仍 `max-w-wide`(1000)。图片走 `Media`(自然比例)。因为图片只占约 5/12 列宽(≈400px),自然就比原来整列 800px 小很多——满足「图片小一点」。
- 经用户确认:**只对 Growth Guide 这一段**做 split,Craft 其余文字、design-system 图、IP characters 图保持原整列布局。
- 正文宽度:`max-w-read` 660 → **760**(用户选「更宽」)。影响所有 Narrative 正文 / Beat / 非 wide Figure。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 未修改文档文件。但两处与文档记录有出入,需留意/日后经许可再补文档:
  - `DESIGN_SYSTEM.md` §3/§5 记载阅读列 ~660px(~68 字/行);现为 760px(~76 字/行)——用户主动要求。
  - `IA.md` §5 的块词汇表未含 `SplitFigure`;它是按「composable 块 = 工具箱」原则新增的工具,非重设计。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过。未跑本机 build。
- 现在 `read`(760)与 `media`(800)很接近:整列 wide 图只比正文宽 ~40px,属轻微 inset,不是 bug。若觉得层级不清可再调。
- `SplitFigure` 可复用:任何「一段文字 + 一张(尤其竖长)图」都可用,默认文左图右,传 `reverse` 图左文右。
- Growth Guide 段已从 Beat 06 移到 `SplitFigure` 里;Beat 06 现以「eyes characters」段收尾。

**建议下一步**

- 用户本机 `npm run dev` 看 `/work/monsora` Craft 章:确认 Growth Guide 左文右图比例、图片大小、正文加宽后的阅读手感;按需微调 `7fr_5fr` 比例或 `read` 宽度。

---

### 0.-pre 本次会话新增(2026-06-30, Claude — 图片按原始比例渲染,不再裁切拉伸)

**修改文件**

- `src/components/work/blocks/Media.tsx`
- `HANDOFF.md`

**修改原因**

- 用户反馈图片被强行套进固定比例框:长图被压短、短图被拉长。
- 根因:`Media` 真图分支用 `fill` + `object-cover` + 容器 `aspect-[…]`(比例来自 MDX 的 `ratio` 手填值)。一旦 `ratio` 与真实 PNG 比例不符,`object-cover` 就裁切填满框 → 看起来被压/被拉。很多 Figure 用的是通用 `aspect-[16/10]` / `16/9` 猜测值,和真图不一致。
- 改法:真图不再套固定比例框,改为 `<img class="w-full h-auto">`——宽度撑满列、高度跟随像素,永不裁切/压缩/拉伸。`ratio` prop 现在只用于「图未落盘时的占位框」尺寸预留。zoom 灯箱仍 `object-contain`(本就保比例)。
- 因 `images.unoptimized: true`,next/image 在本项目几乎无优化收益;真图用原生 `<img>`(加 `loading=lazy` / `decoding=async`),并对该行加 `eslint-disable-next-line @next/next/no-img-element` 保持 lint 干净。`Media` 的 `fit` / `sizes` 两个 prop 保留在类型里(向后兼容)但不再使用。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 未修改任何文档。行为变化:此前「图片裁成统一比例」其实是 bug,现在恢复为按原图比例展示。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过。沙箱内 `next lint` 因缺 eslint 依赖无法跑(老问题,待用户本机 `npm install`);img 规则已用 inline disable 覆盖。
- 取舍:取消固定比例框后,图片懒加载时不再预留高度,可能有轻微布局位移(CLS)。用户优先「比例正确」高于「零位移」,故接受;若要消除,需在真图上补 `width/height`(需知道真实像素)。
- MDX 里各 Figure 的 `ratio` 值现在对真图无视觉作用(仅占位用),无需逐个去改对;但如果以后想给真图预留高度防位移,这些值要校准成真实比例。
- 双图块(BeforeAfter / ProcessGallery)里两张图现在按各自原始高度排列,高度可能不齐——这是真实比例的正常结果,非 bug。

**建议下一步**

- 用户本机 `npm run dev` 打开 `/work/monsora` 复核每张图比例是否还原正确(尤其长图 growth-guide、横图 research-visual)。

---

### 0.0b 本次会话新增(2026-06-30, Claude — 图片缩小 + 图文间距加宽)

**修改文件**

- `tailwind.config.ts`(新增 `maxWidth.media = 800px`)
- `src/components/work/blocks/Figure.tsx`(wide 图改用 `max-w-media`;caption `mt-3 → mt-4`)
- `src/components/work/blocks/index.tsx`(新增 `MEDIA` 常量;`BeforeAfter` / `ProcessGallery` 容器由 `WIDE` 改 `MEDIA`;`sizes` 同步)
- `src/app/work/[slug]/page.tsx`(叙事正文块间距 `space-y-20 md:space-y-28 → space-y-24 md:space-y-32`,顶距同步)
- `HANDOFF.md`

**修改原因**

- 用户反馈案例页所有图片太大、且图文间距太挤。
- 图片缩小:新增 `media`(800px)宽度,所有叙事内嵌图(`Figure wide` / `BeforeAfter` / `ProcessGallery`)从 `wide`(1000px)收到 800px 居中。顶部 hero cover、TL;DR 面板、文末 CTA、NextProject 仍保持 `wide`(1000),避免页面对齐被打散。
- 间距加宽:正文块间距从 80/112px 提到 96/128px,正好落进 `DESIGN_SYSTEM.md` 记录的「Narrative 96–128px」区间(此前略低于下限);图注 `mt` 从 12 提到 16px。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 未修改任何文档文件。注意:`DESIGN_SYSTEM.md` §5 写「Wide media ~1000px」,本次给内嵌图新增了更窄的 `media`(800)inset——`wide`(1000)语义保留给 cover/结构面板,属新增非冲突。若用户认可此分层,后续可考虑在文档补一行(需用户许可才改文档)。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过。纯 token/className 改动,未跑本机 `npm run build`。
- 缩小是按宽度比例(1000→800,约 -20%),竖长图(如 growth-guide)同比变矮。
- hero cover 刻意未缩小(页面主视觉,且与上方 TL;DR 对齐);若用户也想缩 cover,改 `page.tsx` cover 块的 `max-w-wide` 即可。

**建议下一步**

- 用户本机 `npm run dev` 打开 `/work/monsora` 复核图片尺寸与图文呼吸感;按需微调 `media` 宽度(800)或正文 `space-y`。

---

### 0.-1 本次会话新增(2026-06-30, Claude — ProcessGallery 两图满宽修复)

**修改文件**

- `src/components/work/blocks/index.tsx`(`ProcessGallery`)
- `HANDOFF.md`

**修改原因**

- 用户反馈 Monsora「Design & iterations」章节里两张视觉方向图(First/Second direction)左右没顶满、偏左。
- 根因:`ProcessGallery` 用固定 `md:grid-cols-3`,只有 2 个 item 时占 3 列中的 2 列,右侧空一列 → 视觉偏左。
- 改为列数随 item 数量自适应:2 个 → `grid-cols-1 sm:grid-cols-2`(满宽两列),3 个及以上沿用 `grid-cols-2 md:grid-cols-3`;`sizes` 同步调整。
- 只改 Tailwind token 类,无硬编码值;未动 mdx 内容、未动三份核心文档。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 不影响。`DESIGN_SYSTEM.md`、`IA.md`、`PROJECT.md` 均未修改。

**下一位 AI 接手时需要了解的上下文**

- `npx tsc --noEmit` 通过。未在本机跑 `npm run build`(沙箱 next 版本限制,见旧记录);改动为纯 className,风险低。
- 两图仍是 `aspect-square`;图片落盘后(design-visual-v1 / v2)建议本机 `npm run dev` 复核满宽与点击放大。

**建议下一步**

- 用户本机 `npm run dev` 打开 `/work/monsora` 确认两图已左右顶满;继续 P0 落盘剩余 Monsora 图片。

---

### 0.0 上次会话新增(2026-06-30, Codex — Monsora TL;DR + cover fix)

**修改文件**

- `src/app/work/[slug]/page.tsx`
- `src/components/work/ProjectCard.tsx`
- `src/lib/projects.ts`
- `public/work/monsora/craft-growth-guide.png`(由错误文件名 `craft-growth-guide.png.png` 重命名)
- `HANDOFF.md`

**修改原因**

- 用户反馈 Monsora case study 顶部 TL;DR 区域空白太大、比例不协调,且下面图片没有加载。
- TL;DR 从纵向大段落卡改为更紧凑的三列扫描卡,减少空白和高度。
- case study 顶部 cover 现在会在 `project.cover` 存在时渲染真实图片;Monsora 已接 `cover: '/work/monsora/structure-home.png'`。
- Home/Work 使用的 `ProjectCard` 也支持渲染 `project.cover`,避免有封面时仍显示占位。
- 修正 `craft-growth-guide.png.png` 文件名,使 MDX 中的 `/work/monsora/craft-growth-guide.png` 能正常加载。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 不影响。`DESIGN_SYSTEM.md`、`IA.md`、`PROJECT.md` 均未修改。

**下一位 AI 接手时需要了解的上下文**

- `npm run build` 已通过。
- 生产预览下 `/work/monsora` 返回 200,顶部 cover HTML 已渲染 `/work/monsora/structure-home.png`,不再是 `cover · monsora` 占位。
- `/work/monsora/structure-home.png` 与 `/work/monsora/craft-growth-guide.png` 均返回 200。
- 仍未落盘的 Monsora 图片:`research-visual.png`、`structure-wireframes.png`;这些位置会继续显示占位,不是本次 bug。

**建议下一步**

- 用户继续导出 `research-visual.png` 和 `structure-wireframes.png` 到 `public/work/monsora/` 后,再检查 Monsora 全页图片完整性。

---

### 0.1 上次会话新增(2026-06-30, Codex — Monsora media slots)

**修改文件**

- `src/content/work/monsora.mdx`
- `EXPORT-LIST.md`
- `public/work/monsora/EXPORT-LIST.md`
- `HANDOFF.md`

**修改原因**

- 用户确认 Monsora 的 type / color 不拆图,改为一张设计系统图 `design-system.png`。
- 用户确认 `structure-before-feed.png`、`design-form-before.png`、`design-visual-v3.png` 不导出;其中 V3 空位从页面中移除。
- 用户确认 722:72709(评价广场)不要接入。
- 新增线框图位置,文件名为 `structure-wireframes.png`,放在 Structure 章节,用于承载用户流 / IA / wireframe 过程图。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 不影响。`DESIGN_SYSTEM.md`、`IA.md`、`PROJECT.md` 均未修改。

**下一位 AI 接手时需要了解的上下文**

- Monsora 页面现在需要导出的图片以 `EXPORT-LIST.md` 为准。
- `design-system.png` 对应 Figma node 717:1823(MONSORA Design System)。
- `structure-wireframes.png` 由用户自行选择合适线框图帧导出。
- `BeforeAfter` 里的 before 侧会保留干净占位标签,这是有意为之,不是缺图 bug。

**建议下一步**

- 用户把 PNG 放入 `public/work/monsora/` 后,跑 `npm run build` 并打开 Monsora 页面检查图片、占位、点击放大。

---

### 0.2 上次会话新增(2026-06-30, Codex)

**修改文件**

- 新增 `AGENTS.md`
- 更新 `HANDOFF.md`

**修改原因**

- 用户要求补一个 Claude / Codex 都能优先阅读的 AI 接手指南,以后新开对话只需先读 `AGENTS.md`。
- `AGENTS.md` 已写入项目背景、三份最高约束文档位置、开发规范、协作规则,并明确 Claude 负责设计决策、Codex 负责工程实现。
- 本次只做协作文档整理,没有改动代码和三份核心文档。

**是否影响 DESIGN_SYSTEM.md 或 IA.md**

- 不影响。`DESIGN_SYSTEM.md`、`IA.md`、`PROJECT.md` 均未修改。

**下一位 AI 接手时需要了解的上下文**

- 新会话先读 `AGENTS.md`,再读 `PROJECT.md` / `IA.md` / `DESIGN_SYSTEM.md`,最后看 `HANDOFF.md` 的最新记录。
- 三份核心文档仍是最高约束;如果实现与文档冲突,以文档为准。
- 代码实现继续遵守 token-driven 设计系统、Chrome vs Narrative 分区、IA 的 case-study landing-page 规则。

**建议下一步**

- 继续 P0: 放齐 Monsora 图片到 `public/work/monsora/`,然后在本机跑 `npm install` 和 `npm run build` 复核。
- 或进入 P1: 用真实资料重写 Humidity / Vetis / Foto Cube 中的一个 focused case study。

---

### 0.3 更早会话新增(2026-06-30)

- **生产 build 已实跑通过**:隔离副本(`/sessions/.../work/portfolio`,因用户 `node_modules` 仅含 macOS SWC、沙箱镜像无 14.2.35 的 Linux SWC,临时 pin 到 `next@14.2.33` 验证)`next build` 退出码 0,15 个页面全部预渲染,5 个 case study(含 Monsora)均 SSG 成功。MDX 管线 / `next/image`(unoptimized)/ 自托管字体均验证可用。`next lint` 零警告零错误。
- **修复真实 bug**:`BeforeAfter` 与 `ProcessGallery` 旧实现只渲染占位框、忽略 `monsora.mdx` 已传入的 `beforeSrc/afterSrc/src/ratio`——图片永远不会显示。已抽出共享客户端组件 `Media`(图片或占位回退 + 点击放大 + reduced-motion),`Figure/BeforeAfter/ProcessGallery` 三块统一走它。Monsora 预渲染 HTML 已确认含 `structure-after-tasks/design-visual-v3/craft-growth-guide` 等真实图片路径。
- **补 ESLint 依赖**:`.eslintrc.json` 早已 extends `next/core-web-vitals`,但 `eslint` / `eslint-config-next` 未在 `package.json`。已加入 devDependencies(`eslint@8.57.1` + `eslint-config-next@14.2.35`)。**用户需在本机跑一次 `npm install` 落地这两个依赖。**

---

### 1. 当前完成了什么

**Phase 3(案例研究 MDX 块系统)已落地:**

- MDX 管线接好:`@next/mdx` + 根 `mdx-components.tsx`(映射 markdown 元素 + 所有块,MDX 内无需 import)+ `src/types/mdx.d.ts`。`next.config.js` 用 `createMDX` 包裹,并设 `images.unoptimized: true`。
- 全部叙事块建成(`IA.md` §5):`Beat / Prose / PullQuote / Figure(可点击放大)/ BeforeAfter / ProcessGallery / RejectedPath / InsightCallout / MetricGrid / Reflection / NextProject` + 旗舰专用 `SectionNav`(滚动高亮)。
- `/work/[slug]` 重写为:读 `projects.ts` 元数据 → 渲染 header + 四项 meta 表 + 完整 TL;DR(problem/what/result)+ 旗舰左侧导航 + 末尾 CTA + NextProject;按 slug 静态 import MDX body。
- 5 个 case study 已 author(Aura 7-beat、Vetis/Foto Cube/Humidity focused)。
- `projects.ts` 扩展为 5 项目,顺序:**Monsora · Aura · Vetis · Foto Cube · Humidity App**;Monsora 与 Aura 均为 flagship。

**Monsora 已打磨为旗舰级、基于真实资料:**

- 7 章弧线全部基于真实 PRD/视觉 Brief + 与用户逐章确认:Context / Problem(发布→培育 reframe) / Research(要方向不要评分) / Structure(loop 非 feed) / Design(评分图被拒、一题一页、三版视觉) / Craft(从零建系统、眼睛 IP、生长指南) / Impact(保守内测信号 + 收获)。
- 13 处媒体的 `src` 已接入(指向 `/public/work/monsora/*.png`);`BeforeAfter/ProcessGallery/Figure` 已支持图片并回退占位。
- Figma 文件内已建素材页(`node-id=712-35`「📦 Portfolio Assets — Monsora」):13 个命名槽 + 从 UI Mvp 克隆的真实稿 + 一张「文件名 ← node」EXPORT-LIST 导出清单。
- `research-visual` 已导出(SECTION 722:2555),但因沙箱封锁未落盘(见 §4)。

**其他小改动(已确认):** Home hero eyebrow 改「UI UX Designer」、hero 段落改「UX/UI designer… AI-driven products… B2B SaaS and consumer」;顶部导航间距 `gap-7 → gap-10`。

---

### 2. 已确认的设计决策(勿遗漏)

**全局视觉(DESIGN_SYSTEM.md,全部已确认、禁改)**

- 方向「B skeleton + A soul」:Chrome(Workspace)vs Narrative(Journal)双声音,按区域划分不混用。
- 仅浅色主题;底色 Cloud Dancer `#F0EEE9`;Plum `#5A315D` **只作墨色**(链接/焦点/小标签/下划线),永不做背景/渐变/光晕。无渐变无紫色氛围。
- 字体:Geist Sans(主)/ Geist Mono(元数据纹理)/ Newsreader Italic(每屏一处情感重音,绝不用于正文)。自托管。
- Tokens 单一来源(`globals.css` 变量 + `tailwind.config.ts`),组件只用 token 类、不硬编码色值。
- 8pt 间距;容器 1120 / 阅读列 660 / 宽媒体 1000;圆角 8/10/12/full;统一缓动 `cubic-bezier(0.16,1,0.3,1)`;`Reveal` 单一滚动揭示,完整支持 `prefers-reduced-motion`。

**信息架构(IA.md,已确认、禁改)**

- 路由用「Work」非「Projects」;Contact 不进顶导(仅 footer + 文末 CTA)。
- 两读者流(recruiter 深链 / 自然浏览);Law A(每个 case study 自足,带 TL;DR + metrics)/ Law B(证据前置)。
- 案例 = 可组合块,非固定模板;7-beat 脊柱是工具箱不是清单。

**Monsora 内容决策(真实,已逐章确认)**

- 产品:面向 AI 视频/IP 原型创作者的 0→1「试映+反馈」平台(Output 上海,2026,约 2 个月 / 设计约 1 个月,Web,唯一 UI/UX 设计师;MVP 已上线、V2 进行中且作者未参与)。
- 核心 reframe:发布工具 → 培育/生长平台(**作者主导**)。
- 互惠机制 + 「种子/生长指南/灌溉(回响)/Monsora 观察」语言体系(**作者主导**);互惠门槛卡在「查看报告(回报点)」而非上传。
- AI + 真人双评互相校准;feed 降级、主页做任务/状态中心;评价分发给「背景相似、能力互补」者。
- 被拒方向(真实):复杂评分叠加图 → 改方向/帧级指引(调研:用户不喜复杂图、打分不准)。
- 一题一页表单降压;大色块友好界面;黄+紫(**调研中用户选出的最喜欢两色**);眼睛 IP 角色组;9 级字阶;实习生不规范设计由作者修正归一;深色偏好留 V2 明暗切换。
- 指标为**保守内测早期信号**(非长期效果),面试须如实说明「MVP 完成即离职、未拿成熟数据」。
- 项目结构:5 项目、Monsora 排首、双 flagship——经用户确认,刻意偏离「1 deep + 2 focused」。

---

### 3. 尚未完成(按优先级)

**P0**

1. 放 Monsora PNG 进 `public/work/monsora/`。**精确 node→文件名 映射以 `EXPORT-LIST.md` 为准**(用户选择自行导出落盘;沙箱 figma.com 仍 403,无法代下)。当前需要:growth-guide 719:1100 / design-system 717:1823 / structure-home 720:1472 / structure-after-tasks 717:1028 / design-form-after 717:1257 / craft-ip 722:72656 / design-visual-v1 722:1769 / design-visual-v2 722:2090 / research-visual 722:2555 / structure-wireframes(用户自选线框图帧)。已确认不导出:structure-before-feed / design-form-before / design-visual-v3 / 722:72709(评价广场)。
2. ~~`npm run build` 验证~~ **已在隔离副本跑通(见 §0)**。用户本机仍需 `npm install`(落地新增的 eslint 依赖)+ 一次 `npm run build` 用真实 `next@14.2.35` 复核(应一致)。

**P1**

3. Vetis / Foto Cube / Humidity 仍是**推断的 sample 文案**,需用真实项目重写(流程同 Monsora:逐章追问)。

4. Humidity 与 Monsora 叙事同质化(都「工程师做多了→砍掉」+「克制即设计」),重写时换角度。

5. 这三个项目的媒体仍是占位框。

**P2**

6. Aura 是否保留 flagship(当前与 Monsora 双 flagship,用户暂定保留)。

7. 旧叙事评审待办:Aura「Craft」beat 偏形容词需具体化;Foto Cube 缺 RejectedPath、深度最浅;多处 Reflection 主题趋同需去重。

---

### 4. 已知问题

- **沙箱封锁 figma.com(HTTP 403)**:无法自动下载 Figma 导出图到 `public/`,所有图须手动导出落盘。
- **Figma `get_metadata` 不可靠**:无 nodeId 时只列出一个 page;定位结构改用 `use_figma` + `throw` 诊断绕过。
- **提示注入**:本会话多次有伪造内容混入 Figma 工具返回(伪造旁白、假的「下载成功」bash 结果、诱导运行 curl「已预先批准」)。全部已忽略、未据其行动。后续操作 Figma 时继续只采信结构化真实返回。
- 图未落盘前,已接 `src` 的块在 dev 会显示裂图(正常现象)。
- ~~build 未实跑~~ **已跑通(§0)**;唯一环境坑:沙箱 npm 镜像最高只有 `@next/swc-linux-arm64-gnu@14.2.33`,故验证用 14.2.33。用户本机 macOS 上 14.2.35 正常,无须降级。

---

### 5. 下一次建议从哪里继续

1. 用户放齐 13 张图 → `npm install && npm run build`,修正首次构建可能的报错(优先看 MDX 解析、`next/image` 配置、字体路径)。
2. 本地 `npm run dev` 核对 Monsora 7 章图文与旗舰导航。
3. 之后选下一个项目深挖:建议先要 **Humidity** 的真实资料(并与 Monsora 去同质化),或回头打磨 Aura。流程沿用 Monsora:逐章追问真实信息 → 确认 → 落地,不编故事。

---

### 6. 禁止重新设计(已确认内容)

- `DESIGN_SYSTEM.md` 全部:颜色 / 字体 / 间距 / 网格 / 圆角 / 动效 / token 体系。
- `IA.md` 全部:路由、导航模型、两读者流、Law A/B、块词汇、7-beat 脊柱、内容/代码边界。
- `PROJECT.md` 的哲学(Editorial Restraint、两条规则)与技术栈(Next 14 / TS / Tailwind / Framer / 自托管字体 / MDX)。
- **Monsora 已确认的 7 章叙事与全部真实事实**:角色边界、互惠机制、语言体系、reframe、三版视觉、被拒方向、指标口径——不得改写或夸大。
- 已 author 的其他 case study 措辞(除非用户主动要求重写)。
- `projects.ts` 已确认的项目顺序、双 flagship、Monsora 元数据。
- 组件的 token 用法:不得在组件里硬编码色值/尺寸,一律走 token 类。
# 2026-07-01 — 首页广角手部 / Apple Pencil 一镜到底过渡（Codex）

## Files changed

- `src/components/home/SpatialHero.tsx`
- `src/app/globals.css`

## Why

- 将首页中央 Z 隧道替换为不露脸的 SVG 线稿手部与 Apple Pencil。
- 手和笔采用右侧近景、笔尖朝画面下方的夸张广角构图；鼠标提供轻微空间视差。
- 滚动时镜头向笔尖推进，笔尖绘制 SVG 路径；Cloud Dancer 纸面从下方上升，白色光线转为蓝色结构线，并自然衔接 `Selected Work`。
- 全程沿用单 RAF、`transform / opacity / strokeDashoffset`，无 Canvas、WebGL、滤镜或滚动劫持；`prefers-reduced-motion` 保留静态完整首屏。

## Verification

- `npx tsc --noEmit` 通过。
- `npm run build` 通过（15 个静态页面）。
- 浏览器验证桌面 1280×720 与移动端 390×844：无横向溢出、无 console error/warning，首屏与作品区衔接正常。
- 本地开发服务器已重启：`http://localhost:3000`。

## Docs / next context

- `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md` 未修改。
- 后续如需调整风格，优先微调 SVG 手指轮廓、笔尖焦点和滚动阶段比例，不引入图片人物或重型渲染。
# 2026-07-01 — 回退线稿手 / Apple Pencil 方案（Codex）

- 按用户要求完整撤销上一轮线稿手、Apple Pencil、SVG 笔画和纸面转场。
- `src/components/home/SpatialHero.tsx` 与 `src/app/globals.css` 已恢复到此前的 Z 时空隧道版本。
- `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md` 未修改。
- `npx tsc --noEmit` 通过；开发服务器继续运行于 `http://localhost:3000`。
# 2026-07-01 — 参考图线框人物 + 笔尖一镜到底（Codex）

## Files changed

- `public/home/wireframe-artist.png`（新增）
- `src/components/home/SpatialHero.tsx`
- `src/app/globals.css`

## Why

- 以用户提供的蓝色线框人物为明确视觉参考，用图像生成编辑清除原图浮动黑卡、文字和底部桌面，保留超广角手掌、笔、人物虚化与蓝色线框质感。
- 首页改为真实位图主体 + 轻量 SVG 空间笔画：鼠标只提供细微视差，滚动围绕真实笔尖放大，笔尖逐步画出悬浮路径。
- 路径末端展开为横向边界，随后自然进入 `Selected Work`；未加入 Canvas、WebGL 或重型滤镜。

## Verification

- `npm run build` 通过（15 个静态页面）。
- 最终微调后 `npx tsc --noEmit` 通过。
- 浏览器验证 1280×720 与 390×844：笔尖坐标准确、滚动连接不漂移、无横向溢出。
- 本地开发服务器：`http://localhost:3000`。

## Docs / next context

- `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md` 未修改。
- 主体素材由内置图像生成编辑得到，项目内最终文件为 `public/home/wireframe-artist.png`。
# 2026-07-01 — 再次回退线框人物方案（Codex）

- 按用户要求完整撤销线框人物位图、笔尖 SVG 路径、滚动放大和相关响应式样式。
- 删除 `public/home/wireframe-artist.png`。
- `src/components/home/SpatialHero.tsx` 与 `src/app/globals.css` 恢复为此前的 Z 时空隧道版本。
- `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md` 未修改。
- `npx tsc --noEmit` 通过；开发服务器继续运行于 `http://localhost:3000`。
# 2026-07-01 — Hero → Selected Work 穿梭衔接（Codex）

## Files changed

- `src/components/home/SpatialHero.tsx`
- `src/app/globals.css`
- `src/app/page.tsx`

## Why

- 保留现有 Z 时空隧道主体，仅重做 Hero 尾段与 Selected Work 的连接。
- 参考 Razorpay Sprint 26 的节奏抽象为：隧道对准视线 → 尾段加速推进 → 径向速度线掠过 → Cloud Dancer 入口从中心扩大 → 真实 Selected Work 提前从底部接管。
- Selected Work 使用负 margin 进入 Hero 尾段，删除原先蓝色 Hero 结束后的大段空白感；没有复制参考站素材。
- 动画继续使用单 RAF 和 `transform / opacity`，未加入 WebGL、Canvas 或滚动劫持；reduced-motion 下恢复普通上下衔接。

## Verification

- `npx tsc --noEmit` 通过。
- `npm run build` 通过（15 个静态页面）。
- 浏览器验证 1280×720 与 390×844：穿梭、内容接管正常，无横向溢出。
- 本地开发服务器已重启：`http://localhost:3000`。

## Docs / next context

- `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md` 未修改。
- 后续若调节强弱，优先修改 `tunnelEntry` 起点、`translateZ` 和 `.home-work-section` 的负 margin；不要更换 Z 主体。
# 2026-07-01 — 穿梭衔接改为固定镜头揭示（Codex）

- 用户明确不要 Hero 与 Selected Work 通过上下移动衔接。
- `SpatialHero.tsx` 现在直接控制 `.home-work-section`：作品区在穿梭阶段被反向位移固定于视口，不随页面向上滑；空间门通过 `clip-path: circle()` 从 Z 隧道中心揭示真实内容。
- 空间门完全打开时作品区已在最终位置，Hero 随后退出；之后才恢复正常页面滚动。
- `globals.css` 将作品区重叠量改为 `-100svh`，并补齐 reduced-motion 的普通流降级。
- 桌面 1280×720、移动端 390×844 验证：固定揭示正常、无横向溢出、无 console error/warning。
- `npm run build` 通过；本地服务已重启：`http://localhost:3000`。
- `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md` 未修改。
# 2026-07-01 — 移除半圆，升级中央蓝图穿梭（Codex）

- 删除白色实心圆扩张和作品区圆形 `clip-path` 揭示，不再出现下方半圆上滑。
- 中央穿梭升级为 30 条差异化径向速度线、9 个带网格的蓝图碎片、7 层旋转不规则线框门、十字坐标轴与中心菱形焦点。
- Z 主体继续沿中心轴极速放大；线框门和蓝图碎片掠过后，Selected Work 在尾端通过整屏快速交叉淡入接管，过程中内容区保持隐藏且固定，不上滑。
- 桌面 1280×720、移动端 390×844 验证：中央穿梭正常、无半圆、无横向溢出、无 console error/warning。
- `npm run build` 通过；开发服务器已重启：`http://localhost:3000`。
- `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md` 未修改。
# 2026-07-01 — 加长穿梭 + 黑色项目区（Codex）

- Hero 桌面高度从 `215svh` 延长至 `285svh`，移动端从 `175svh` 延长至 `230svh`；穿梭阶段由约后 46% 扩展为后 62%，节奏明显更长。
- 穿梭改为三阶段：蓝色蓝图空间加速 → 黑色深空接管、白色速度线继续飞行 → Selected Work 尾端快速整屏淡入。
- 提高 Z 轴推进、缩放、双向旋转和径向线框门旋转幅度；黑场层在中后段渐入，项目区只在最后 6% 接管。
- `.home-work-section` 增加局部深色 token：黑色背景、深灰表面、白色主文字、灰色辅助文字、浅紫链接；所有首页项目卡与元数据自动继承。
- 桌面 1280×720、移动端 390×844 验证：长穿梭、黑场、深色项目卡正常，无横向溢出、无 console error/warning。
- `npm run build` 通过；开发服务器已重启：`http://localhost:3000`。
- `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md` 未修改。
# 2026-07-01 — 完整回退穿梭动画（Codex）

- 按用户要求回退到加入 Hero→Selected Work 穿梭之前的版本。
- 删除中央线框门、速度线、蓝图碎片、黑场、作品区固定揭示、负 margin 与深色项目主题。
- `SpatialHero.tsx` 恢复为原始 Z 时空主体：鼠标轻视差 + 普通滚动旋转推进。
- 首页 Selected Work 恢复 Cloud Dancer 浅色背景，并按正常文档流从 Hero 下方进入。
- Hero 高度恢复桌面 `205svh`、移动端 `165svh`。
- `npx tsc --noEmit` 通过；开发服务器继续运行于 `http://localhost:3000`。
- `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md` 未修改。
# 2026-07-01 — 稳定版本存档（Codex）

- 当前“无穿梭动画”的稳定版本已打包为 `.backups/portfolio-stable-20260701-1632.tar.gz`。
- 存档包含源码、配置、锁文件、内容和 `public` 素材；排除可重新生成的 `node_modules`、`.next` 和 `.backups`。
- 恢复方式：解压后进入目录，运行 `npm install`，再运行 `npm run dev`。
- 存档已通过 gzip 完整性检查。
# 2026-07-01 — Codex：首页参考图方向重构 + 全站暗色基础主题

- 修改 `src/app/page.tsx`：移除蓝色 3D 滚动 Hero 与传统项目长列表，重构为黑白编辑网格首页；包含顶部身份栏、超大 ZEPHYR 字标、能力索引、视觉焦点、五个真实项目封面拼贴和结尾入口。
- 修改 `src/app/globals.css`：全站默认 tokens 改为暗色；新增首页专用响应式网格、单色图片处理与 hover 交互。各案例作用域主题保持原值。
- 未修改 `IA.md`、`DESIGN_SYSTEM.md`、`PROJECT.md`；本轮视觉方向已由 Zephyr 明确提出，但三份源文档尚未同步暗色规则与新首页结构。
- 下一步：浏览器视觉复核后调整桌面拼贴比例、移动端字标尺度与封面裁切焦点。

## 同日修正：首页改为参考图的交互式模块复刻

- 用户澄清：不是借鉴风格，而是把参考图本身拆成可交互网页；不能整张图作为背景。
- `src/app/page.tsx` 改为与参考图对应的三段式模块网格：身份/能力/眼睛、图表/UIUX/LEE/坐标/年份、眼睛/系统层级/DESIGN。
- 所有主要模块均为真实链接或 hover 交互；整页没有使用参考图作为背景。
- `public/home/eye-top.png` 为从用户参考图裁出的独立媒体模块，只用于眼睛卡片。
# 2026-07-01 — Codex：首页 Selected Work 接入 React Bits ChromaGrid

- 新增 `src/components/home/ChromaGrid.tsx`，按用户提供的 React Bits prompt 接入 GSAP 跟随光圈与离场淡出。
- `HomeLanding.tsx` 的五个项目带包进 ChromaGrid：默认全灰，鼠标附近恢复真实项目颜色；链接、排版、滚动视差保持不变。
- `globals.css` 新增 Chroma 遮罩样式；触屏设备不使用跟随遮罩，降低为轻度灰度；尊重 reduced motion。
- `package.json` / `package-lock.json` 新增 `gsap`。
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。
# 2026-07-01 — Codex：首页改为不可点击的模块化仪表板

- `HomeLanding.tsx` 全面重构为参考图的单屏多列网格：超大 ZEPHYR、能力清单、抽象地形、系统思维、LEE、UI/UX、Motion、网络、联系模块。
- 所有卡片/视觉模块均使用 `section/div/aside`，不可点击且无手型；只有顶部导航和右下 `View portfolio` 是链接。
- 首页隐藏全局浮动 Dock 与全局 Footer，避免破坏单屏仪表板构图；内页保持原行为。
- `globals.css` 新增 `.dashboard-*` 响应式实现；移动端按信息块纵向重排。
- 未修改 `PROJECT.md`、`IA.md`、`DESIGN_SYSTEM.md`。

## 同日修复：恢复首页长滚动内容与导航

- 仪表板仅作为首屏；其后恢复 Approach、Selected Work、Capabilities、Contact 长滚动内容。
- Selected Work 恢复五个案例入口，并继续使用 ChromaGrid 灰度到彩色光圈。
- 恢复首页浮动 HomeDock 与全局 Footer。

## 同日校准：严格保留参考图细节

- 按参考图真实像素比例重设三行网格：顶部 `5.85 / 49.05 / 45.1`，中部 `5.85 / 36.2 / 22.5 / 35.45`，底部 `35.9 / 23 / 19.7 / 21.4`。
- 从用户参考图裁出三块独立媒体模块：`terrain.png`、`landscape.png`、`network.png`，保留原图纹理、角标、文字与线条；未把整图设为背景。
- 其余模块继续使用真实 DOM；卡片仍不可点击。
# 2026-07-01 — Codex：首页仪表板模块独立动效

- 仅修改 `globals.css` 动效层，未改首页框架、网格、模板、文字或图片。
- 每个首屏模块有独立语言：轨道信号、字标微 glitch、地形光流、滚动脉冲、系统层级呼吸、LEE 套印偏移、UI/UX CRT/频谱、山脉扫描扰动、时间线节点、网络粒子脉冲、联系模块扫描与旋转状态标。
- 地形、山脉、网络始终使用原始裁切素材；动效只改变光照、位移、扫描层与节点亮度，不替换图案。
- 支持 `prefers-reduced-motion`；按用户常驻偏好，本轮未额外设计移动端动效。

## 同日增强：沙丘风化与机械皮肤山脉

- 右上沙丘：加强原图呼吸位移与明暗侵蚀，新增连续横向砂流、三层不同密度飞砂粒子、风化光带；沙丘素材本身未替换。
- 左下山脉：加强原图透视波动，叠加不规则多面体网格、四组局部面片高光与分段机械鳞片波；山脉轮廓与原始纹理保持可见。
- 两组动效强度明显提升，仍支持 reduced motion。
