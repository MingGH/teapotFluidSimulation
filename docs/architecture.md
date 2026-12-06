# 架构

> 中文译本（2026 年 12 月）：由 PourLab 中文版维护者译自上游英文原文；代码标识符、命令与文献标题保留英文。如与上游英文版有出入，以上游为准。

PourLab 是一个静态 Web 应用：一切都运行在访问者的浏览器里。各图沿用[C4 模型](https://c4model.com/)（上下文 → 容器 → 组件），并为两个真正关键的运行时循环补了流程图：仿真子步，以及渲染与 worker 之间的交换。

## 第 1 层 — 系统上下文

```mermaid
C4Context
  title PourLab - system context
  Person(visitor, "Visitor", "Curious tea drinker, teacher or engineer")
  Person(dev, "Maintainer", "Develops and releases PourLab")
  System(pourlab, "PourLab", "Browser fluid experiment: where does poured tea come from, does pouring mix the pot?")
  System_Ext(pages, "GitHub Pages", "Static hosting of the built site")
  System_Ext(gha, "GitHub Actions", "Runs localPipeline.sh and deploys")
  Rel(visitor, pourlab, "Runs experiments, changes settings, draws pots, exports records", "HTTPS, browser")
  Rel(pages, pourlab, "Serves HTML/JS/CSS")
  Rel(dev, gha, "Pushes to main")
  Rel(gha, pages, "Deploys dist/")
```

## 第 2 层 — 容器

```mermaid
C4Container
  title PourLab - containers (all inside the visitor's browser)
  Person(visitor, "Visitor")
  System_Boundary(browser, "Browser tab") {
    Container(ui, "Main thread UI", "TypeScript, Canvas 2D", "Controls, settings, shape editor, rendering, charts, tables, exports, look and mode switches")
    Container(audio, "Soundscape", "Web Audio API", "Generated space ambience and a pour sound driven by the discharge rate")
    ContainerDb(prefs, "localStorage", "Per-viewer preferences", "Chosen look and light/dark mode")
    Container(worker, "Simulation worker", "TypeScript Web Worker", "Steps the solver continuously; answers frame requests with the latest state")
    ContainerDb(url, "URL query", "Query string", "All settings incl. a drawn pot: reproducible share links")
  }
  System_Ext(pages, "GitHub Pages")
  Rel(visitor, ui, "Clicks, drags, keyboard")
  Rel(ui, worker, "init / play / pause / step / tilt / speed / frame / export", "postMessage")
  Rel(worker, ui, "ready / frame (transferable snapshots) / export / error", "postMessage")
  Rel(ui, url, "Reads and writes settings")
  Rel(ui, audio, "enable / volume / pour level")
  Rel(ui, prefs, "Remembers look and mode")
  Rel(pages, ui, "Static files")
```

## 第 3 层 — 组件

```mermaid
C4Component
  title PourLab - components
  Container_Boundary(main, "Main thread") {
    Component(app, "App", "src/ui/app.ts", "Settings form, playback, timeline, comparison, exports, tooltips")
    Component(editor, "ShapeEditor", "src/ui/shapeEditor.ts", "Drag-and-drop pot outline")
    Component(scene, "Scene renderer", "src/render/scene.ts", "Vessel, parcels, pathlines, arrows, glass, initial map")
    Component(charts, "Charts", "src/render/charts.ts", "Bins, bias, time series")
    Component(help, "Tooltips", "src/ui/help.ts", "What every control is and what it influences")
    Component(sound, "Soundscape", "src/audio/soundscape.ts", "Drones, space wind, shimmer, pour noise")
    Component(view3d, "3D viewer", "src/view3d/ (three.js, lazy chunks)", "Recorded or live 3D pour with orbit, zoom and pan")
    Component(gpu3d, "WebGPU 3D solver", "src/gpu3d/ (WGSL compute)", "Live 3D PIC/FLIP on the GPU; verified against src/sim3d")
  }
  Container_Boundary(wk, "Worker") {
    Component(host, "SimulationHost", "src/worker/host.ts", "Command handling, time-budgeted pumping, metrics snapshots")
    Component(solver, "Simulation", "src/sim/solver.ts", "MAC grid, PIC/FLIP or APIC, projection, advection, ledger, thermal")
    Component(pressure, "PressureSolver", "src/sim/pressure.ts", "PCG with MIC(0) or a multigrid V-cycle (src/sim/multigrid.ts)")
    Component(vessel, "Vessel geometry", "src/sim/vessel.ts", "Capsule SDF, outflow section, pose transforms")
    Component(motion, "PourController", "src/sim/motion.ts", "Automatic pour or manual tilt")
    Component(metrics, "Metrics", "src/sim/metrics.ts", "Composition, bins, region matrix, segregation, survivor cohort")
    Component(record, "Experiment record", "src/sim/experiment.ts", "JSON/CSV export, model limits")
  }
  Component(config, "Config", "src/sim/config.ts", "Presets, settings validation, URL round-trip, drawn pots")
  Rel(app, editor, "hosts")
  Rel(app, help, "applies")
  Rel(app, sound, "drives")
  Rel(app, view3d, "opens on demand; fetches data/pour3d.bin.gz")
  Rel(view3d, gpu3d, "live mode: steps the solver, reads positions back per frame")
  Rel(app, scene, "draws with")
  Rel(app, charts, "draws with")
  Rel(app, config, "validates settings")
  Rel(app, host, "messages")
  Rel(host, solver, "advance / snapshot")
  Rel(host, metrics, "computes")
  Rel(host, record, "exports")
  Rel(solver, pressure, "solves")
  Rel(solver, vessel, "collides / classifies")
  Rel(solver, motion, "asks for tilt")
```

## 离线校核与参考工具（Node，不随浏览器发布）

```mermaid
flowchart LR
  subgraph sim[src/sim]
    S2[2D Simulation]
  end
  subgraph s3[src/sim3d]
    S3[Simulation3D: 3D MAC grid, MIC0-PCG 3D, cylindrical teapot with round spout]
  end
  B1[benchmarks/run.ts: refinement and sensitivity] --> S2
  B2[benchmarks/cavity.ts: heated cavity vs de Vahl Davis] --> S2
  B3[benchmarks/mg.ts: MIC0 vs multigrid] --> S2
  B4[benchmarks/run3d.ts: 3D reference pour] --> S3
  R1[scripts/render-gif.ts: GIFs from the built app] --> APP[Production build]
  R2[scripts/render3d.ts: 3D playback GIF] --> S3
  R3[scripts/record3d.ts: recording for the browser 3D view] --> S3
  R3 --> D[(public/data/pour3d.bin.gz)]
  R4[scripts/verify-gpu.ts: GPU vs CPU in headless Chromium] --> G[src/gpu3d WebGPU solver]
  G -->|seeded from| S3
  R4 --> J
  B1 --> J[(benchmarks/*.json)]
  B2 --> J
  B4 --> J
  J --> V[docs/validation.md]
```

## 仿真子步

```mermaid
flowchart TD
  A[Controller: tilt at t+dt<br/>wall angular velocity] --> B[Classify cells<br/>solid / liquid / air]
  B --> C[Particles to grid<br/>PIC/FLIP or APIC]
  C --> D[Gravity, buoyancy,<br/>viscosity]
  D --> E[Moving-wall face velocities]
  E --> F[PCG pressure solve<br/>residual + divergence logged]
  F --> G[Extrapolate velocities]
  G --> H[Grid to particles]
  H --> I[Density correction<br/>positions only, logged]
  I --> J[RK2 advection<br/>SDF collision at t+dt]
  J --> K{Crossed lip section?}
  K -- yes --> L[Discharged, counted once]
  K -- no --> M{Left the pot elsewhere?}
  M -- yes --> N[Spilled]
  M -- no --> O[Stays in pot]
  L --> P[Thermal transport]
  N --> P
  O --> P
```

## 渲染循环与 worker 交换

```mermaid
sequenceDiagram
  participant R as requestAnimationFrame
  participant A as App (main thread)
  participant W as Worker loop
  participant H as SimulationHost
  loop every 0-50 ms
    W->>H: pump(now): advance toward real time x speed,<br/>at most 12 ms of work, bounded time debt
  end
  loop every display frame
    R->>A: tick()
    alt running and no request in flight
      A->>W: {type: frame}
      W->>H: handle(frame)
      H-->>W: latest snapshot, diagnostics, metrics every 6th frame
      W-->>A: frame (transferable buffers)
      A->>A: store frame for the timeline, draw scene and panels
    end
  end
```

## 实时 3D 运行（WebGPU）

实时模式（`src/view3d/live.ts`、`src/gpu3d/solver.ts`）在 GPU 上运行与 3D 参考实现相同的子步。一个子步对应一个命令缓冲区。逐步推进时，CPU 会回读一个 64 字节的统计块。下一个稳定子步与倾倒控制器都需要这个块。该回读以落后一个子步的方式流水化。

```mermaid
sequenceDiagram
  participant R as requestAnimationFrame
  participant V as LivePourViewer (main thread)
  participant S as GpuSimulation3D
  participant G as GPU (WebGPU queue)
  loop every display frame
    R->>V: tick(dt): goal clock += dt x speed (at most 0.25 s ahead)
    V->>S: readRenderPositions() (one request at a time)
    S->>G: write positions + mirror image, copy (about 1 MB)
    G-->>V: positions into the WebGL point cloud
    V->>V: tilt the pot, render with WebGL, update the info line
  end
  loop while simulated time < goal clock
    V->>S: step()
    S->>S: dt from stats of the substep before last, controller.advance
    S->>G: params, then classify, compact liquid cells, P2G (fixed-point atomics),<br/>gravity and wall faces, PCG, gradient, extrapolate, G2P,<br/>density correction PCG, advect + discharge, copy stats
    G-->>S: stats of the previous substep (counts, max speed, divergence)
  end
```

流体微团用 WebGL 绘制，不直接从求解器缓冲区取。在混合 GPU 笔记本上，Chromium 无法从独立 GPU 呈现 WebGPU 画布（见 `docs/validation.md`）。

## 资源归属与渲染开销

2D worker 持有流体微团状态。快照数组在传输前先复制；发送方从不会以转移的方式交出求解器数组。接口只允许一个尚未完成的帧请求。时间轴存储包含位置、状态、速度以及可选温度。

初始位置图按实验、状态取值和主题缓存。仅位置变化无法改变该图；状态或主题改变则使其失效。流体微团达到 20,000 个或更多时，受支持的不透明来源视图会把每个流体微团栅格化到一张缓存的离屏图像中。这样避免了数量庞大的重叠路径。其他不透明视图使用连续着色的路径。半透明颜色、发光和形状标记仍逐个绘制。绘制顺序与来源标签保持不变。

3D 查看器持有自己的场景几何、材质和控件。实时加载器还持有自己的 GPU 设备。释放会在替换运行开始之前回收这些资源。启动是串行化的。实时任务失败时会停止回放并给出提示信息。

## 交付流水线

```mermaid
flowchart LR
  dev[Commit] --> vs[scripts/verify-staged.sh<br/>pipeline on the staged tree]
  vs --> push[git push main]
  push --> gha[GitHub Actions: localPipeline.sh]
  gha --> f[format] --> l[lint] --> t[typecheck] --> c[tests + coverage >= 95 %] --> b[build] --> e[e2e Chromium + Firefox]
  e --> d[Deploy dist/ to GitHub Pages]
```
