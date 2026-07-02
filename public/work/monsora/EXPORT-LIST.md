# Monsora 图片导出清单

把导出的 PNG 直接放进**本文件夹**(`public/work/monsora/`),文件名**严格**按下表。代码已接好:有图即渲染(支持点击放大),无图自动回退为带标签的占位框,build 不会报错。

Figma 文件:`MONSORA`(fileKey `UTgMFiYGDfoeOCvZKYPR7k`),素材页「📦 Portfolio Assets — Monsora」node 712:35。
导出设置建议:PNG,2x。

## 直接对应(node → 文件名)

| 目标文件名 | Figma node | 帧名 |
|---|---|---|
| `craft-growth-guide.png` | 719:1100 | 生长图谱(Growth Guide 结果页) |
| `design-system.png` | 717:1823 | MONSORA Design System |
| `structure-home.png` | 720:1472 | 苗圃 / 任务中心(下午好 ZEPHYR) |
| `structure-after-tasks.png` | 717:1028 | 我的作品 / 深色首页 |
| `design-form-after.png` | 717:1257 | 职业身份 / 一题一页 |
| `craft-ip.png` | 722:72656 | IP 眼睛组件组(Group 921) |
| `design-visual-v1.png` | 722:1769 | v1(紫色版) |
| `design-visual-v2.png` | 722:2090 | V2(深色圆环版) |
| `research-visual.png` | 722:2555 | 在另一页(SECTION) |
| `structure-wireframes.png` | 你选择的线框图帧 | 线框图 / 用户流 / IA 草图 |

## 已决定不再导出的旧槽

- `craft-typescale.png` / `craft-color.png`:已合并为 `design-system.png`。
- `structure-before-feed.png`:不导出;页面会显示「feed-first home」占位标签。
- `design-form-before.png`:不导出;页面会显示「one long multi-field form」占位标签。
- `design-visual-v3.png`:已从页面移除,不需要导出。
- 722:72709(评价广场):不要接入,不需要导出。

放好图后告诉我,我跑一次 build 校验并确认 7 章图文与放大都正常。
