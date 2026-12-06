# 倒茶实验室（PourLab 中文版）—— 倒出去的茶到底来自哪里？

[![locale](https://img.shields.io/badge/locale-zh--CN-brightgreen.svg)](https://teapot.996.ninja/)
[![Live demo](https://img.shields.io/badge/demo-teapot.996.ninja-0b5f99.svg)](https://teapot.996.ninja/)
[![License: GPL v3 or later](https://img.shields.io/badge/license-GPLv3%20or%20later-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178c6.svg)](https://www.typescriptlang.org/)
[![Coverage ≥ 95%](https://img.shields.io/badge/coverage-%E2%89%A595%25-brightgreen.svg)](vite.config.ts)

> **这是 PourLab 的非官方简体中文版。** 原项目由 [Marcel Petrick](https://github.com/marcelpetrick/teapotFluidSimulation) 开发，采用 GNU GPL v3（或更高版本）。本仓库在原版之上加入了中英双语界面与移动端排版调整，物理与算法没有改动。源码：[MingGH/teapotFluidSimulation](https://github.com/MingGH/teapotFluidSimulation)。

**从 1.5 L 的茶壶里倒出 400 mL：杯子里那些水原本在壶的哪一层？倒茶这个动作，又有没有把剩下的茶搅匀？**

PourLab 用浏览器里真正跑起来的 2D 流体模拟来回答这个问题——每一小团液体都保留着它**最初所在层的颜色**，永不改变。

**▶ 在线试玩：<https://teapot.996.ninja/>** —— 不用安装，不用账号；中文浏览器默认中文，右上角可切英文，也可用 `?lang=zh` / `?lang=en` 指定。

![中文界面：低进水口茶壶倾倒，颜色代表液体的起始层，右侧是接水杯的记账显示](media/zh/pot-teapot.png)

| 低进水口茶壶                                                                     | 德式玻璃壶（壶口在顶部）                              |
| -------------------------------------------------------------------------------- | ----------------------------------------------------- |
| ![壶嘴茶壶倾倒](media/zh/pot-teapot.png)                                         | ![德式玻璃壶倾倒](media/zh/pot-glass.png)             |
| 液体从低处进水口流出：**底部 25%、中部 52%、顶部 23%**，再加上原本就在壶嘴里的。 | 液体只能从壶沿溢出：**底部 0%、中部 39%、顶部 61%**。 |

![中文结果面板：倒出 400 mL 的成分为底部 25%、中部 52%、顶部 23%](media/zh/summary-teapot.png)

以上数字来自本仓库 v0.14 的中文界面（默认设置：1.5 L 装量、400 mL 目标、平缓倾倒）。原版用英文界面录制的演示见上游仓库的 `media/`。

## 3D 也能对上吗？

![浏览器 3D 视图播放离线 CPU 参考录像（录制于上游英文界面版本）](media/pourlab-v0.13.8-3d-teapot.gif)

录像使用 **5 mm 网格**，结束时倒出 **407 mL：底部 28%、中部 52%、顶部 20%**。
更细的 **4 mm** 离线参考解结束时是 **411 mL：底部 29%、中部 51%、顶部 20%**——与 2D 模型相差约 3 个百分点。两者都是圆柱形 1.5 L 茶壶、直径 2 cm 的圆壶嘴、400 mL 目标；这些是数值比较，**不是真实茶壶的实验验证**。
原始 3D 结果见 [`benchmarks/run3d.json`](benchmarks/run3d.json)，验证细节（含热学模式的加热方腔基准）见 [`docs/validation.md`](docs/validation.md)。

**3D 视图有两种模式。**「打开 3D 录像」播放离线 CPU 解算器的结果；「在你的 GPU 上跑 3D 实时」用同一套解算器的 WebGPU 版本，边算边看。两种模式都能旋转、缩放、平移。实时模式还可以重新开始、切到更细的 4 mm 网格，或用滑块自己倾斜壶身。没有 WebGPU 时实时按钮会禁用，录像仍然可用。
页面里附有 Firefox 与 Chrome 的设置说明，以及 Linux 和安卓的指引。在 Linux 上，即使显卡和驱动支持，也可能需要手动开启 WebGPU。

| 运行                                  | 模拟的倾倒 | 计算时间        | 相对真实时间  |
| ------------------------------------- | ---------- | --------------- | ------------- |
| 3D CPU，5 mm 网格，4.5 万粒子（半壶） | 11.5 s     | 684 s（单核）   | 慢约 60×      |
| 3D CPU，4 mm 网格，8.9 万粒子（半壶） | 11.5 s     | 1 636 s（单核） | 慢约 140×     |
| 3D GPU，5 mm 网格（RTX A2000 笔记本） | 11.5 s     | 6.4 s           | 快 1.8×       |
| 3D GPU，4 mm 网格（RTX A2000 笔记本） | 11.5 s     | 13.3 s          | 0.87×（更慢） |
| 2D 默认（浏览器内实时）               | —          | —               | 快 1.2×       |

GPU 解算器能复现 CPU 的结果：倒出体积相差 0.3% 以内，各层占比相差 1.3 个百分点以内（见 `scripts/verify-gpu.ts` 与 [`benchmarks/gpu3d.json`](benchmarks/gpu3d.json)）。你也可以在 [GPU 校验页](https://teapot.996.ninja/verify-gpu.html) 用自己的显卡跑同样的对比。GPU 的时间主要花在每个子步的两次压力求解上。

## 你能做什么

- **自动倒出 400 mL**（接近目标时自动回正），或用滑块**手动倾斜**。
- 选择**壶型**——壶嘴茶壶、德式玻璃壶、水罐——或**自己画一个壶**。
- 调整**装量、倾斜时序、分辨率（最高 128 格）、每格粒子数（最高 16）**、传输方案和**热效应**（上暖下冷分层、冷却对流）。
- 读懂答案：倒出液的成分、各层的超额比例、倒出液体最初所在区域的**地图**、混合分数，以及剩下的液体如何被重新排布。
- 切换**外观**：干净的实验室风格，或**赛博霓虹**（玻璃面板、发光液体）。
- 打开**声音**：生成的空间环境音，加上随流速变化的倒水声。
- 用链接**分享**初始设置；导出 **JSON**、**CSV** 和 **PNG**。
- 在 **3D** 里看这次倾倒：播放录像，或**在你的 GPU 上实时运行**（WebGPU）并自己倾斜壶身。[GPU 校验页](https://teapot.996.ninja/verify-gpu.html) 会在你的机器上把 GPU 解算器与 CPU 参考结果做对比。

每个控件都有说明它作用的工具提示。模型限制始终显示在结果旁边：这是一个**定性**的 2D 模型，不是你那只茶壶校准过的数字孪生。

## 性能与证据

审查在最大 180,035 个粒子时测了渲染提交开销：参考笔记本上 **147 ms → 11 ms**。这测的是提交工作量，不是最大分辨率下的实时模拟。
后续的[节拍测试](docs/performance.md)在最大粒子数下只暴露出约 10.9 次/秒的重绘机会；新的稠密像素渲染器把这个样本提高到约 60 次/秒，同时保留全部被模拟的粒子。
CPU 节流下的手机排版也有改善；真机性能仍未测量。方法与原始数据见[性能证据](docs/performance.md)。

「表观体积漂移」的门槛仍未达标。结果是探索性的，没有经过真实茶壶的实测验证。
[151 条需求矩阵](docs/requirements.md)记录了已完成的工作与仍然存在的缺口。

## 本地运行

```bash
npm ci
npm run dev          # http://localhost:5173
```

需要 Node.js **22.13+（22.x 内）、24.x 或 26+**，与开发工具声明的引擎范围一致。CI 使用 Node.js 24。`npm run build` 产出静态 `dist/`，可部署在任意子路径。

lint 工具链暂时把 `minimatch` 覆盖为 **11.0.6**，以规避 [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249)。等 ESLint 与 typescript-eslint 直接依赖修补版本后即可移除该覆盖。

## 访问统计与广告

线上站点在 `index.html` 的 `<head>` 里挂了两段第三方脚本：Umami 的页面访问统计，以及 Google AdSense 的加载器（配套的 `public/ads.txt` 会发布到站点根目录）。两者只作用于页面本身，模拟始终在 Web Worker 里离线运行，不上传任何计算数据；不需要它们时删掉对应的 `<script>` 与 `ads.txt` 即可。

## 质量

|                      |                                                                                                                                           |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `./localPipeline.sh` | 格式化 → lint → 类型检查 → 单元与集成测试（**覆盖率 ≥ 95%**）→ 构建 → **Chromium 与 Firefox 的 e2e**                                      |
| CI                   | 上游用 [GitHub Actions](.github/workflows/pipeline.yml) 跑同一套脚本并发布到 GitHub Pages；本仓库由 Cloudflare Pages 在每次推送后自动构建 |
| 物理检查             | 静水静止、投影收敛、移动壁面穿透、出流只计一次、台账闭合、确定性、解析扩散、浮力、网格细化研究                                            |

## 文档

> `docs/` 下的技术文档已全部译为中文（2026 年 12 月），代码标识符、命令与文献标题保留英文。上游英文原文见 <https://github.com/marcelpetrick/teapotFluidSimulation/tree/main/docs>。

- [用户指南](docs/guide.md)——操作步骤、控件、结果与限制
- [物理与数值方法](docs/physics.md)——方程、离散化、控制器、指标及其限制
- [验证报告](docs/validation.md)——实测验证、细化、敏感性、性能、3D CPU 与 GPU 结果
- [需求矩阵](docs/requirements.md)——151 条愿景需求、证据与剩余缺口
- [架构说明](docs/architecture.md)——C4 图与运行时流程图
- [交付计划](docs/plan.md)——阶段 A–F 的完成情况
- [产品规格](docs/vision.md)——原始愿景、调研与实现决策
- [性能证据](docs/performance.md)——测量结果与参考状态检查
- [对抗式自我审查](docs/red-team.md)——遗漏的缺陷、纠正措施与遗留问题
- [审查发现](docs/review.md)——确认的缺陷、修正与审查边界
- [文献来源](docs/sources.md)——所用文献及其用途
- [第三方声明](docs/THIRD_PARTY_NOTICES.md)——第三方组件与许可证
- [项目主问题](questions.md)——之后才能回答的测量与偏好
- [`scripts/README.md`](scripts/README.md)——辅助脚本（可验证提交、GIF 渲染、标定等）
- [`AGENTS.md`](AGENTS.md)——贡献规则

## 汉化说明

- 双语方式：英文原文是字典的 key，`src/i18n/zh.ts` 提供中文覆盖；缺译自动回落英文，不会出现空白。
- 语言选择：`?lang=` > 浏览器语言（`zh*` 走中文）> 已记住的选择；右上角按钮可切换，并把选择写进 URL。
- 覆盖范围：页面骨架、播放控件、结果面板、设置与预设、模型限制、诊断表、图表标签、工具提示、3D 面板、GPU 校验页与 WebGPU 帮助。
- 未改动：`src/sim/` 的求解器、运动、压力、传输与几何算法；`src/sim3d/`、`src/gpu3d/` 的计算内核。所有改动都可在 `git log` 里逐条查看。
- 缺译检查：`npx tsx scripts/check-i18n.ts` 会列出「源码里用到、字典里没有」的英文 key。

## 实现方式

| 方面       | 实现                                                                            |
| ---------- | ------------------------------------------------------------------------------- |
| 物理       | PIC/FLIP 或 MAC-APIC、MAC 网格、MIC(0)-PCG 压力求解、移动壁面通量、精确壁面碰撞 |
| 热学模型   | 温度输运、扩散，可选 Boussinesq 浮力                                            |
| 浏览器     | TypeScript、原生 DOM、Canvas 2D，以及独立的仿真 worker                          |
| 3D         | 离线 CPU 参考解 + 可选的 WebGPU 实时解算器；两种模式都用 Three.js 经 WebGL 渲染 |
| 声音       | 生成的 Web Audio，默认关闭，用户开启后才响                                      |
| 交付       | Vite、GitHub Actions、GitHub Pages（上游）；本中文版托管在 Cloudflare Pages     |
| 验证       | Vitest、覆盖率门槛、Chromium 与 Firefox 的 Playwright、lint 与类型检查          |
| 运行时依赖 | Three.js（MIT 许可，随站点附带许可文本）                                        |

原始实现由 Claude Code 依据书面愿景构建；上游的复审补充了正确性修复、界面改进、性能剖析与需求可追溯性。本中文版只做界面与排版改动。

## 许可

Copyright (C) 2026 Marcel Petrick &lt;mail@marcelpetrick.it&gt;。本程序是自由软件，采用 [GNU GPL v3 或更高版本](LICENSE)。原始代码由 AI 依据 [`docs/vision.md`](docs/vision.md) 中的规格生成。

**修改说明（GPLv3 §5a）：** 本仓库是上述程序的修改版本，修改内容包括：加入中英双语界面（`src/i18n/`、`index.html` 的 `data-i18n` 标记、各模块的 `t()` 调用）、把导出记录按查看者语言格式化、以及移动端排版调整（结果面板前置、紧凑页头、触控目标、吸顶播放条）。修改时间为 2026 年。完整源码见 <https://github.com/MingGH/teapotFluidSimulation>。
