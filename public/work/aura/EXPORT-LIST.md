# Aura — 图片导出清单

把导出的 PNG 放到 `public/work/aura/`，**文件名必须与下表完全一致**（无空格、全小写）。
代码里的 `src` 已按这些名字接好，落盘后刷新即显示；未落盘前显示占位框（正常）。

Aura 本身是深色 UI，建议保留原始深色背景。图片按原始比例渲染、不裁切。

| 文件名 | 用在哪 | 内容 | 状态 |
|---|---|---|---|
| `hero.png` | 案例页 cover + 首页/Work 卡 + OG | 三机位合成图（浅底） | ✅ 已就绪 |
| `research-competitors.png` | 03 Research · 竞品矩阵 | 竞品对比图 | ✅ 已就绪 |
| `structure-wireframes.png` | 04 Structure · 流程/线框 | 用户流 + IA + 线框 | ✅ 已就绪 |
| `exploration.png` | 05 Design · 探索（**单张长图，内部滚动**） | 首页探索从 dashboard → 单状态卡 → 状态+展开 的纵向长图 | ✅ 已就绪 |
| `design-home-before.png` | 05 Design · BeforeAfter「前」 | 数据密集的旧首页 | ⬜ 待导出 |
| `design-home-after.png` | 05 Design · BeforeAfter「后」 | 清晰状态、深度在下一层的新首页 | ⬜ 待导出 |
| `craft-system.png` | 06 Craft · 设计系统 | 设计系统总览：字阶 / 深色色板 / 组件 / AURA Intelligence | ⬜ 待导出 |

## 备注
- 设计探索已从「v1/v2/v3 三图并排」改为 **`exploration.png` 单张长图 + 内部滚动**（`ScrollFigure`，默认框高 70vh，到底前显示 ↓ scroll）。原 `design-state-v1/v2/v3.png` 不再需要。
- BeforeAfter 两张并排等高：较矮（较宽）那张作基准，另一张内部滚动；两张比例尽量接近。
- 命名规范：无空格、全小写、用 `-` 连接（与 Monsora 一致）。
