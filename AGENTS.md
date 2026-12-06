# AGENTS.md —— 编码代理的工作规则

项目：**PourLab / 倒茶实验室**——浏览器里的 2D 流体实验，回答「倒出去的茶来自哪里，倒茶会不会把壶里搅匀」。
规格：[`docs/vision.md`](docs/vision.md)。计划与状态：[`docs/plan.md`](docs/plan.md)。架构：[`docs/architecture.md`](docs/architecture.md)。

> 本仓库是 PourLab 的非官方简体中文版。界面文案通过 `src/i18n/` 的 `t()` 翻译，英文原文仍是字典的 key；物理与算法内核未改动。修改记录见 `git log`。

## 基本规则

- 直接在 `main` 上工作。提交保持原子性，信息用 [Conventional Commits](https://www.conventionalcommits.org/) 格式（`feat:`、`fix:`、`perf:`、`test:`、`docs:`、`ci:`、`build:`、`refactor:`、`chore:`）。
- 语义化版本写在 `package.json`：每次提交递增补丁版本（`scripts/bump-version.sh patch`）；大功能递增次版本（`... minor`）。
- 每次提交都必须是绿的。用 `scripts/commit.sh "type(scope): subject" [body…]`：它会在暂存区的精确内容上跑完整流水线（`scripts/verify-staged.sh`），只有通过才提交并推送。不要把校验输出通过 `tail` 之类的管道截断，以致掩盖退出码。
- 覆盖率保持 行 / 语句 / 函数 **≥ 95%**（分支 ≥ 85%），在 `vite.config.ts` 中强制。
- 许可证 GPL-3.0-or-later。新文件开头写 `// SPDX-License-Identifier: GPL-3.0-or-later` 与 `// Copyright (C) 2026 Marcel Petrick`；中文版新增文件另加一行修改说明。
- 依赖版本精确锁定。**TypeScript 保持在 6.0.x**，直到 typescript-eslint 支持 7.x。
- 界面上的每个控件都必须有工具提示（`src/ui/help.ts`）；有测试强制这一点。中文版新增控件同样要补 `CONTROL_HELP` 条目。
- 每种外观下，各层的颜色都必须通过色觉缺陷（CVD）调色板校验；颜色永远只由不可变的层标签决定（发光效果画在底层，不能代替颜色）。
- 声音默认关闭，直到用户主动打开；音频由 Web Audio 生成，不使用音频文件，也不走网络。

## 物理诚实性规则（来自愿景文档）

- 绝不伪造出流或结果；绝不为了让数字达到目标而删除粒子。
- 起始层标签不可变；颜色只能由标签推导。指标必须来自粒子的原始状态。
- 数值稳定化措施要记录、要扫描对比；它们不是物理。
- 保持运行确定性：只走完整的稳定子步，与时间如何切块无关；手动输入要记录。
- 性能改动必须让参考倾倒逐位一致，否则要给出理由、重新标定（`scripts/calibrate-anticipation.ts`）并写进 `docs/validation.md`。
- 结果旁边必须展示模型限制；2D 等效体积必须标注。
- 浏览器 3D 视图有两种模式：**录像**（离线 CPU 解算器的结果，比实时慢约 60×）和**实时**（WebGPU 运行）。永远标明当前是哪种；绝不能把录像说成实时，实时运行要显示实测速度。
- WebGPU 3D 解算器（`src/gpu3d/`，`docs/plan.md` 阶段 F）在每次内核改动后，都必须把 CPU 3D 结果复现到规定的容差内（`scripts/verify-gpu.ts`、`e2e/gpuSolver.spec.ts`）。没有 WebGPU 时，页面回退到录像。

## 目录结构

| 路径           | 用途                                                          |
| -------------- | ------------------------------------------------------------- |
| `src/sim/`     | 与浏览器无关的求解器、几何、运动、指标、配置、导出            |
| `src/worker/`  | worker 宿主（可测试、按时间预算泵送）与 worker 入口           |
| `src/render/`  | Canvas 场景与图表                                             |
| `src/ui/`      | 应用、形状编辑器、工具提示文案                                |
| `src/i18n/`    | 中英双语：locale 判定、`t()`、中文覆盖字典（中文版新增）      |
| `src/audio/`   | 生成的空间环境音与倒水声                                      |
| `src/sim3d/`   | 离线 3D 参考解算器（仅 Node，不属于网页应用）                 |
| `src/view3d/`  | 3D 查看器：录像回放与 WebGPU 实时运行（three.js，按需懒加载） |
| `src/gpu3d/`   | WebGPU 3D 解算器（WGSL 内核、宿主、CPU 对比、GPU 校验页）     |
| `public/data/` | 随站点提供的 3D 倾倒录像（`scripts/record3d.ts`）             |
| `tests/`       | Vitest 单元与集成测试（UI 用 happy-dom）                      |
| `e2e/`         | Playwright，针对构建后在 Pages 子路径下的站点                 |
| `scripts/`     | 辅助脚本，说明见 `scripts/README.md`                          |
| `benchmarks/`  | 基准、剖析与性能运行器，以及提交在仓库里的结果                |
| `docs/`        | 物理、验证、架构、文献                                        |
| `media/`       | 展示用 GIF/截图，按渲染时的版本命名；中文版截图在 `media/zh/` |

## 命令

`npm ci`、`npm run dev`、`npm test`、`npm run coverage`、`npm run build`、`npm run e2e`、
`./localPipeline.sh`、`npx tsx benchmarks/profile.ts`、`npx tsx scripts/render-gif.ts <preset> <out.gif>`。

中文版额外提供 `npx tsx scripts/check-i18n.ts`：列出源码里用到、但 `src/i18n/zh.ts` 没有的英文 key。
