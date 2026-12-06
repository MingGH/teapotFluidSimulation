// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Marcel Petrick
// Modified (C) 2026 PourLab 中文版 contributors: Simplified Chinese overlay.
//
// Keys are the exact English UI strings (whitespace-normalised). A key that is missing here
// falls back to English at runtime, so this file can grow without breaking the page.

export const ZH: Record<string, string> = {
  PourLab: '倒茶实验室',
  'When you pour tea, which water leaves the pot, and does pouring stir what stays?':
    '倒茶的时候，壶里哪些水会流出去？倒的动作又会不会搅动剩下的？',
  Look: '外观',
  'Lab (clean)': '实验室（简洁）',
  'Cyber neon': '赛博霓虹',
  'Light or dark mode': '明暗模式',
  Auto: '跟随系统',
  Light: '浅色',
  Dark: '深色',
  'Sound: off': '声音：关',
  'Sound: on': '声音：开',
  Volume: '音量',
  'Source & docs': '源码与文档',
  'Switch the interface language between Simplified Chinese and English. (Reloads the current run.)':
    '在简体中文和英文之间切换界面语言（会重新加载当前实验）。',
  Simulation: '模拟',
  Playback: '播放',
  'Pour 400 mL': '倒出 400 mL',
  'Pour {ml} mL': '倒出 {ml} mL',
  Play: '播放',
  Pause: '暂停',
  Step: '单步',
  Reset: '重置',
  'Tilt by hand': '手动倾斜',
  View: '视图',
  Colour: '着色',
  'Starting layer': '起始层',
  'Poured parcels only': '只显示已倒出的粒子',
  Speed: '速度',
  Temperature: '温度',
  Highlight: '高亮',
  'all layers': '全部层',
  'bottom third': '底部三分之一',
  'middle third': '中层三分之一',
  'top third': '顶部三分之一',
  Pathlines: '迹线',
  'Velocity arrows': '速度箭头',
  'Shape markers': '形状标记',
  Diagnostics: '诊断',
  Legend: '图例',
  '2D cross-section · open pot · enlarged spout': '2D 截面 · 敞口 · 放大的壶嘴',
  'prompt.pour': '哪一层会先到你的杯子？按 <strong>倒出</strong>。',
  'Timeline (stored frames; pause to scrub)': '时间轴（已存帧；暂停后可拖动）',
  Results: '结果',
  'Answer so far': '目前的结果',
  'results.hint': '探索性的 2D 模型，体积都是 2D 等效值。<a href="#limits">模型限制</a>。',
  Comparisons: '对比',
  'Compare with no pour': '与「不倾倒」对比',
  'Try a slower pour': '试试更慢地倒',
  'Change the pot': '换个壶',
  'Where did the poured liquid start?': '倒出去的液体原本在哪？',
  'Initial positions of parcels that were poured': '已倒出粒子的初始位置',
  'Initial pot: parcels that have left are coloured by layer; the rest are grey.':
    '初始壶体：已经流出的粒子按层着色，其余为灰色。',
  'Composition per 50 mL poured': '每 50 mL 倒出液的成分',
  'Composition of each 50 mL of discharge': '每 50 mL 倒出液的成分',
  'Over-representation B per layer': '各层的超额比例 B',
  'Bias ratio per starting layer': '各起始层的超额比例 B',
  'Discharged volume over time': '倒出体积随时间变化',
  'Tilt angle over time': '倾角随时间变化',
  'Data tables': '数据表',
  'Run comparison': '运行对比',
  'Finished runs appear here.': '完成的运行会出现在这里。',
  Export: '导出',
  'JSON record': '导出 JSON 记录',
  'CSV metrics': '导出 CSV 指标',
  Settings: '设置',
  'Experiment settings': '实验设置',
  Preset: '预设',
  'Draw your own pot': '自己画一个壶',
  'Choose a shape, then drag its points. The blue area previews the fill. The orange point is the pouring lip. Keep the top open: draw from the back rim, around the base, to the lip.':
    '先选一个形状，再拖动它的控制点。蓝色区域预览装水后的液面，橙色点是壶口。顶部要保持敞开：从后沿起笔，沿壶底绕到壶口。',
  'Glass pot': '玻璃壶',
  Pitcher: '水罐',
  Bowl: '碗',
  'Tall jug': '高身水罐',
  'Next point': '下一个点',
  'Add point after selection': '在选中点后插入',
  'Remove point': '删除这个点',
  'Pot shape editor': '壶形编辑器',
  'Keyboard: Home/End selects an endpoint. Arrow keys move it 1 mm; Shift moves it 5 mm.':
    '键盘：Home / End 选端点；方向键每次移动 1 mm，按住 Shift 移动 5 mm。',
  'Use this pot': '使用这个壶',
  Numerics: '数值设置',
  'Thermal (Version 2)': '热学（第二版）',
  'Apply & reset': '应用并重启',
  'Copy share link': '复制分享链接',
  'Changing settings restarts the experiment. Settings are stored in the page URL.':
    '修改设置会重启实验。设置保存在页面 URL 里。',
  'Model limits': '模型限制',
  'How to read this': '怎么读这些结果',
  'howto.advection': '<strong>平流</strong>把每个粒子沿着流场搬走；颜色是永久的标签，粒子不会变色。',
  'howto.stirring':
    '<strong>搅拌</strong>让粒子重新排布，使不同层并排出现。我们用 1、2、4 cm 分箱算出的分离度 <em>S</em> 来度量：数值越低，该尺度上的混合越均匀。',
  'howto.diffusion':
    '<strong>扩散</strong>在分子尺度上抹平差异；在几秒内可以忽略，也不是你在这里看到的现象。',
  'howto.removal':
    '<strong>被倒走不等于被搅匀</strong>：把某一层倒掉，剩下的看起来会更均匀。「幸存者队列」对比用的是同一批粒子在倾倒前后的状态，把这两件事分开。',
  'howto.pathline':
    '<strong>迹线</strong>追踪单个粒子的运动轨迹，它不等同于流线（流线是某一瞬间的流动方向）。',
  '3D view': '3D 视图',
  '3D view — recorded reference or live on your GPU': '3D 视图 —— 离线参考录像，或用你的 GPU 实时计算',
  'view3d.intro':
    '同一次 400 mL 的倾倒，换成 3D（圆柱形 1.5 L 茶壶，真正的圆形壶嘴）。<strong>录像</strong>由 CPU 参考解算器离线算出；<strong>实时</strong>跑的是同一套解算器的 WebGPU 版本（已与 CPU 结果核对：<a href="./verify-gpu.html">GPU 校验</a>）。拖动旋转、滚轮或双指缩放、右键或双指拖动平移——倾倒过程中也可以操作。',
  'WebGPU setup help': 'WebGPU 设置帮助',
  '3D playback': '3D 播放',
  Restart: '重新开始',
  'Reset view': '重置视角',
  'Live run': '实时运行',
  'Gentle 400 mL pour, 5 mm cells': '平缓倒出 400 mL，5 mm 网格',
  'Gentle 400 mL pour, 4 mm cells (finer, slower)': '平缓倒出 400 mL，4 mm 网格（更细，更慢）',
  'Tilt by hand, 5 mm cells': '手动倾斜，5 mm 网格',
  Tilt: '倾斜',
  'Tilt angle (degrees)': '倾斜角度（度）',
  '3D playback position': '3D 播放位置',
  'Rotatable 3D view of the recorded pour': '可旋转的 3D 倾倒录像',
  'footer.note':
    'PourLab 是 GNU GPL v3 或更高版本下的自由软件；这是 2D 定性模型，详见「模型限制」。3D 视图使用 <a href="./THREE-LICENSE.txt">MIT 许可的 three.js</a>。<br /><strong>倒茶实验室 · PourLab 中文版</strong>：非官方简体中文版，源码与改动见 <a href="https://github.com/MingGH/teapotFluidSimulation">MingGH/teapotFluidSimulation</a>；原项目由 Marcel Petrick 开发（<a href="https://github.com/marcelpetrick/teapotFluidSimulation">原仓库</a>）。',
  'No liquid has left through the spout or lip yet.': '还没有液体从壶嘴或壶口流出去。',
  "Where did the cup's liquid start? Of {ml} mL poured: {parts}.":
    '杯里的液体原本在哪？倒出 {ml} mL，其中：{parts}。',
  'Target {target} mL; actual {ml} mL ({over} mL).': '目标 {target} mL，实际 {ml} mL（{over} mL）。',
  'Target {target} mL; poured so far {ml} mL.': '目标 {target} mL，目前倒出 {ml} mL。',
  'Most over-represented origin: {layer} (B = {b}; B = 1 means proportional sampling).':
    '倒出液中占比超出初始占比最多的一层：{layer}（B = {b}；B = 1 表示按初始占比抽取）。',
  'the liquid left behind stayed largely layered': '剩下的液体基本保持分层',
  'the liquid left behind was partly rearranged': '剩下的液体被部分重排',
  'the liquid left behind was substantially rearranged': '剩下的液体被明显重排',
  'What happened to the rest? For the parcels still in the pot, segregation at the {cm} cm scale went from {initial} to {now} (ratio {ratio}): {verdict} at this scale.':
    '剩下的液体怎么样？对仍留在壶里的粒子，{cm} cm 尺度上的分离度从 {initial} 变为 {now}（比值 {ratio}）：在这个尺度上，{verdict}。',
  'Preparing experiment...': '正在准备实验……',
  'Start (tilt by hand)': '开始（手动倾斜）',
  'Tilt and return': '倾斜后回正',
  'Run (no pour)': '运行（不倒出）',
  '{deg} deg': '{deg}°',
  Vessel: '容器',
  'Teapot (low-inlet spout)': '茶壶（低进水口壶嘴）',
  'German glass teapot (cylinder, top lip)': '德式玻璃壶（直筒，壶口出流）',
  'Pitcher (rim lip)': '水罐（壶沿出流）',
  'Open tank (test)': '敞口水槽（测试）',
  'Drawn pot (shape editor)': '自己画的壶（形状编辑器）',
  'Heated cavity (thermal test)': '加热方腔（热学测试）',
  Pouring: '倾倒方式',
  'Automatic pour to the target': '自动倒到目标量',
  'Tilt by hand (slider)': '手动倾斜（滑块）',
  'Resolution (cells across body)': '分辨率（壶身横向格数）',
  '44 (fast)': '44（快）',
  '64': '64',
  '96 (slow)': '96（慢）',
  '128 (finest, very slow)': '128（最细，很慢）',
  'Particles per cell': '每格粒子数',
  '4 per cell (fast)': '每格 4 个（快）',
  '9 per cell': '每格 9 个',
  '16 per cell (slow)': '每格 16 个（慢）',
  'Transfer scheme': '传输方案',
  'Thermal mode': '热学模式',
  'Off (uniform)': '关闭（温度均匀）',
  'Passive colour only (no buoyancy)': '被动着色（无浮力）',
  'Coupled buoyancy': '浮力耦合',
  Fill: '装量',
  'Target discharge': '目标倒出量',
  'Tilt-in duration': '倾斜到位时长',
  'Hold angle': '保持倾角',
  'Return duration': '回正时长',
  'Simulated duration': '模拟总时长',
  'FLIP fraction': 'FLIP 比例',
  'Top temperature': '顶部温度',
  'Bottom temperature': '底部温度',
  Coefficient: '系数',
  'Cooling coefficient': '冷却系数',
  Seed: '随机种子',
  none: '无',
  'n/a': '不适用',
  off: '关闭',
  explicit: '显式',
  '(converged)': '（已收敛）',
  '(NOT converged)': '（未收敛）',
  'no target': '无目标',
  'free-slip, voxelised': '自由滑移，体素化',
  '(partial)': '（未满）',
  '{from}-{to} mL{partial}: {parts}': '{from}–{to} mL{partial}：{parts}',
  '{layer}: B = {b}': '{layer}：B = {b}',
  '(APIC)': '（APIC）',
  'Ready: {n} parcels, grid {nx}x{ny}, cell {mm} mm. {reduced}':
    '就绪：{n} 个粒子，网格 {nx}×{ny}，格距 {mm} mm。{reduced}',
  'Reduced motion: press Play to start.': '已启用「减少动态效果」：按「播放」开始。',
  'Error: {message}': '出错：{message}',
  't = {time} s of {duration} s, tilt {angle} deg ({phase}), poured {ml} mL{rt}{done}':
    '时间 {time} s（共 {duration} s），倾角 {angle}°（{phase}），已倒出 {ml} mL{rt}{done}',
  ' (computing at {pct}% of the chosen speed)': '（以所选速度的 {pct}% 计算）',
  ' - finished': ' · 已完成',
  wait: '等待',
  'tilt-in': '倾斜',
  hold: '保持',
  return: '回正',
  rest: '静置',
  done: '完成',
  manual: '手动',
  circle: '圆形',
  square: '方形',
  triangle: '三角',
  'started in {layer} third ({marker} marker)': '起始层：{layer}三分之一（{marker}标记）',
  'Pathlines: trails of 30 sample parcels since the start, drawn relative to the pot (they move with it). Solid dot = where the parcel is now; hollow ring = where it left through the lip. The dashed line is the lip section that counts poured liquid.':
    '迹线：30 个样本粒子从开始到现在的轨迹，相对壶体绘制（随壶一起动）。实心点 = 粒子当前位置；空心圈 = 它从壶口流出的位置。虚线标出壶口处的计量截面（经过它的液体才计入倒出量）。',
  '{time} s (stored frame; charts and tables show latest results)':
    '{time} s（已存帧；图表和数据表显示最新结果）',
  'Share link copied.': '分享链接已复制。',
  'PNG export is not available in this browser.': '这个浏览器不支持导出 PNG。',
  'WebGPU is not enabled or available in this session. See the setup help below, or open the 3D recording.':
    '本次会话没有启用或没有可用的 WebGPU。看下面的设置帮助，或者直接打开 3D 录像。',
  'Starting the live 3D run on your GPU...': '正在用你的 GPU 启动 3D 实时计算……',
  'Loading the 3D recording...': '正在加载 3D 录像……',
  'Live 3D run': '3D 实时运行',
  '{mode} unavailable: {reason}': '{mode}不可用：{reason}',
  'Live 3D run stopped: {reason}. Start a new live run to request a fresh GPU device, or open the recording.':
    '3D 实时运行中断：{reason}。重新开始一次实时运行以申请新的 GPU 设备，或者改看录像。',
  'Live 3D simulation, computed now on your GPU (WebGPU port of the 3D solver; half pot simulated and mirrored, 5 or 4 mm cells, no surface tension). Drag to rotate, scroll to zoom, right-drag to pan.':
    '3D 实时模拟，此刻正在你的 GPU 上计算（3D 解算器的 WebGPU 版本；模拟半个壶体后镜像，5 或 4 mm 网格，不含表面张力）。拖动旋转，滚轮缩放，右键拖动平移。',
  'Recorded 3D simulation (playback). Drag to rotate, scroll to zoom, right-drag to pan.':
    '3D 录像（回放）。拖动旋转，滚轮缩放，右键拖动平移。',
  'Live: {speed}{done}': '实时：{speed}{done}',
  '{rtf}x real time, ': '实时速度 {rtf} 倍 · ',
  'finished, ': '已完成 · ',
  '{prefix}t = {time} s, tilt {angle} deg, poured {ml} mL':
    '{prefix}t = {time} s，倾角 {angle}°，已倒出 {ml} mL',
  ': {bottom} % bottom, {middle} % middle, {top} % top': '：底部 {bottom}%，中部 {middle}%，顶部 {top}%',
  Layer: '层',
  'Initial share F': '初始占比 F',
  'Poured share P': '倒出占比 P',
  'B = P/F': 'B = P/F',
  'Poured mL': '倒出量（mL）',
  'Bin (mL)': '分箱（mL）',
  'From layer': '起始层',
  'Bin size': '分箱尺度',
  'S remaining now': '当前剩余 S',
  'S initial (all)': '初始 S（全部）',
  'Survivors: S initial': '幸存者：初始 S',
  'Survivors: S now': '幸存者：当前 S',
  Excluded: '已排除',
  Run: '运行',
  Composition: '成分',
  'Survivors S (2 cm) initial -> now': '幸存者 S（2 cm）初始 → 当前',
  'Res.': '分辨率',
  'bottom zone': '底部区域',
  'middle zone': '中部区域',
  'top zone': '顶部区域',
  spout: '壶嘴',
  discharged: '已倒出',
  spilled: '洒出',
  lost: '未计入',
  'Origin of poured liquid (initially in spout: {ml} mL)': '倒出液体的来源（初始就在壶嘴里的：{ml} mL）',
  'Composition per 50 mL of discharge (2D-equivalent mL)': '每 50 mL 倒出液的成分（2D 等效 mL）',
  'Where each starting layer is now (row-normalised; zones use the initial layer heights in pot coordinates)':
    '各起始层现在在哪（按行归一化；分区边界按壶体坐标系中的初始层高）',
  'Segregation S (lower = more uniform at that scale; bins with < 4 parcels excluded). Survivor cohort: {n} parcels.':
    '分离度 S（越低表示该尺度越均匀；粒子少于 4 个的分箱已排除）。幸存者队列：{n} 个粒子。',
  'Finished runs in this session': '本次会话已完成的运行',
  'Initial volume': '初始体积',
  'In pot': '壶内',
  Discharged: '已倒出',
  'Target / overshoot': '目标 / 超出量',
  Spilled: '洒出',
  'Unaccounted (lost)': '未计入（损失）',
  'Ledger error': '台账误差',
  'Simulated time': '模拟时间',
  'Grid / cell size': '网格 / 格距',
  Parcels: '粒子数',
  'Substeps last frame / dt': '上一帧子步数 / dt',
  'Pressure iterations (max)': '压力迭代（最大）',
  'Pressure residual': '压力残差',
  'Pressure failures': '压力求解失败次数',
  'Max divergence before / after': '投影前 / 后最大散度',
  'Interior parcel density': '内部粒子密度',
  'Represented-volume drift': '代表体积漂移',
  Transfer: '传输',
  'Density correction': '密度修正',
  'Wall collisions': '壁面碰撞',
  'Wall treatment': '壁面处理',
  Viscosity: '运动黏度',
  'Thermal diffusivity': '热扩散系数',
  'Mean temperature': '平均温度',
  'Max speed': '最大速度',
  'Compute per frame': '每帧计算耗时',
  'Model version': '模型版本',
  'discharged volume, 50 mL bins': '累计倒出体积，50 mL 分箱',
  'B = share poured / share initially': 'B = 倒出占比 / 初始占比',
  'time (s)': '时间（s）',
  'Gentle 400 mL pour': '平缓倒出 400 mL',
  'Still pot (no pour)': '静止壶（不倒出）',
  'Faster pour, matched discharge': '更快的倒法（倒出量相同）',
  'Slower pour, matched discharge': '更慢的倒法（倒出量相同）',
  'Tilt and return, no spill': '倾斜后回正，不洒出',
  'Rim-pouring pitcher': '壶沿出流的水罐',
  'German glass teapot (top lip)': '德式玻璃壶（壶口出流）',
  'Repeated pours (2 x 200 mL)': '分两次倒（2 × 200 mL）',
  'Warm above cool, then pour': '上暖下冷，再倒出',
  'Wall and surface cooling (exaggerated)': '壁面与表面冷却（夸张）',
  'Heated cavity, Ra 1e4 (thermal benchmark)': '加热方腔，Ra 1e4（热学基准）',
  'Hydrostatic tank (numerical test)': '静水槽（数值测试）',
  'Tilting tank, no spill (numerical test)': '倾斜水槽，不洒出（数值测试）',
  'Version 1': '第一版',
  'Later version 1': '第一版后续',
  'Version 2': '第二版',
  Verification: '验证',
  'Main scenario: low-inlet spout teapot, smooth tilt, return near the target.':
    '主场景：低进水口茶壶，平缓倾斜，接近目标量时回正。',
  'Control: identical initial state left upright for the same time; shows numerical drift.':
    '对照：同样的初始状态，直立放置同样长的时间；用来显示数值漂移。',
  'Motion sensitivity: same target volume, quicker and steeper tilt.':
    '运动敏感性：同样的目标量，更快更陡地倾斜。',
  'Motion sensitivity: same target volume, slow and shallow tilt.':
    '运动敏感性：同样的目标量，更慢更浅地倾斜。',
  'Isolates the effect of motion from removal: tilt below the spill angle and return.':
    '把「运动」和「倒走」分开：倾角低于洒出角，倾斜后回正。',
  'Geometry sensitivity: liquid leaves over a rim lip instead of a low-inlet spout.':
    '几何敏感性：液体从壶沿溢出，而不是从低进水口的壶嘴流出。',
  'Wide glass cylinder without a spout: liquid can only leave over the lip at the rim, so the top of the pot reaches the cup first.':
    '没有壶嘴的宽口玻璃直筒：液体只能从壶沿溢出，所以壶顶的水先到杯子里。',
  'Cumulative exchange: two half-size pours with a pause between them.':
    '累积交换：分两次半量倒出，中间停顿。',
  'Stable buoyancy stratification (75 degC top, 65 degC bottom) with Boussinesq coupling.':
    '稳定的浮力分层（顶部 75℃、底部 65℃），开启 Boussinesq 耦合。',
  'Convection before pouring. Heat-transfer coefficients are exaggerated so cooling acts within seconds.':
    '倒之前的对流。传热系数被夸大，好让冷却在几秒内起作用。',
  'Verification of the thermal mode: hot left wall, cold right wall, closed box. The measured Nusselt number is compared with de Vahl Davis (1983).':
    '热学模式的验证：左壁热、右壁冷、封闭方腔。测得的努塞尔数与 de Vahl Davis (1983) 对比。',
  'Verification: a resting open tank must stay at rest with no volume loss.':
    '验证：静止的敞口水槽必须保持静止，且不损失体积。',
  'Verification: moving walls must not let parcels tunnel or lose volume.':
    '验证：移动的壁面不能漏粒子，也不能造成体积损失。',
  '2D cross-section: liquid cannot flow around the sides of the pot; volumes are 2D-equivalent (constant effective depth).':
    '2D 截面：液体无法绕过壶的两侧流动；体积都是「2D 等效」的（按固定有效厚度换算）。',
  'Generic labelled vessel geometry, not a measured teapot; the 2D spout is far wider than a real spout so flow rates are not real-vessel predictions.':
    '通用标注的容器几何，不是实测的茶壶；2D 里的壶嘴比真壶嘴宽得多，所以流量不能当成真实壶的预测。',
  'Uniform-density liquid unless thermal coupling is on; constant water properties at 70 degC.':
    '除非开启热耦合，否则液体密度均匀；水的物性取 70℃ 下的常数。',
  'No boiling, evaporation, tea extraction, air dynamics (open vent assumed), lid, surface tension, wetting or drips; no tea bag.':
    '不模拟沸腾、蒸发、茶叶萃取、空气动力学（默认敞口通气）、壶盖、表面张力、润湿或挂壁；没有茶包。',
  'Walls are free-slip and voxelised on the pressure grid (stair-stepped); wall boundary layers are not resolved.':
    '壁面是自由滑移的，在压力网格上体素化（阶梯状）；壁面边界层没有被解析。',
  'The receiving glass is an accounting display only; liquid in it is not simulated.':
    '接水的杯子只是记账显示，杯里的液体并没有被模拟。',
  'Numerical stabilisation: PIC/FLIP blend {blend}, position-only density correction {correction}; both can move parcels and are logged.':
    '数值稳定化：PIC/FLIP 混合 {blend}，仅按位置做密度修正 {correction}；两者都会移动粒子，都会被记录。',
  'Exploratory model: represented-volume drift can exceed the provisional 1% gate even when the parcel ledger closes.':
    '探索性模型：即使粒子台账闭合，表观体积漂移也可能超过暂定的 1% 门槛。',
  'Not validated against measurements; results are a qualitative instrument, not a calibrated digital twin.':
    '没有和实测数据对照验证；结果是定性工具，不是校准过的数字孪生。',
  'Temperature is carried passively and does NOT affect the motion.': '温度只被动输运，完全不影响流动。',
  'Boussinesq buoyancy with linear expansion; cooling uses prescribed heat-transfer coefficients on cell faces (front/back walls ignored).':
    'Boussinesq 浮力，线性膨胀；冷却用网格面上的给定传热系数（前后壁不计）。',
  bottom: '底部',
  middle: '中部',
  top: '顶部',
  'Open 3D recording': '打开 3D 录像',
  'Run 3D live on your GPU': '在你的 GPU 上跑 3D 实时',
  'glass (accounting only)': '接水杯（仅记账）',
  'back rim': '后沿',
  'lip (pours here)': '壶口（从这里倒出）',
  'Switch the look: clean lab, or cyber neon with glass panels and glowing liquid. Remembered in this browser.':
    '切换外观：干净的实验室风格，或带玻璃面板和发光液体的赛博霓虹。会记住你在本浏览器的选择。',
  'Follow the light or dark setting of your system.': '跟随系统的浅色 / 深色设置。',
  'Always use the light colours (lab look).': '始终使用浅色配色（实验室观感）。',
  'Always use the dark colours (lab look). Cyber neon is always dark.':
    '始终使用深色配色（实验室观感）。赛博霓虹永远是深色。',
  'Turn the generated soundscape on or off: a calm space ambience, plus a pouring sound whose loudness follows how much tea is flowing.':
    '打开或关闭生成的声音：安静的空间环境音，加上随茶水流速变响的倒水声。',
  'Overall sound volume.': '整体音量。',
  'Load the recorded 3D reference pour (about 2 MB, loaded only now) and view it in 3D: drag to rotate, scroll to zoom, right-drag to pan.':
    '加载离线算好的 3D 参考倾倒（约 2 MB，点开时才加载）并在 3D 里查看：拖动旋转、滚轮缩放、右键拖动平移。',
  'Compute the 3D pour live on your graphics card (WebGPU) with the GPU port of the 3D solver. Needs a browser with WebGPU; otherwise use the recording.':
    '在你的显卡上用 WebGPU 实时计算这次 3D 倾倒，跑的是 3D 解算器的 GPU 版本。需要支持 WebGPU 的浏览器；否则请用录像。',
  'Play or pause the 3D view (recording or live run). You can rotate and zoom the view at any time.':
    '播放或暂停 3D 视图（录像和实时运行都适用）。视角随时可以旋转、缩放。',
  'Start the 3D pour again from the beginning.': '从头重新开始这次 3D 倾倒。',
  'Speed of the 3D view. Live runs never take larger time steps: if your GPU cannot keep up, the pour runs slower than chosen and the info line shows the measured speed.':
    '3D 视图的播放速度。实时运行不会放大时间步：GPU 跟不上时，倾倒会比你选的慢，信息行会显示实测速度。',
  'What the live 3D run computes: the gentle 400 mL pour at 5 mm or finer 4 mm cells, or a pot you tilt yourself with the Tilt slider.':
    '实时 3D 运行算什么：5 mm 网格的平缓 400 mL 倾倒、更细的 4 mm 网格，或者用「倾斜」滑块自己倒的壶。',
  'Live run, tilt by hand: the angle you ask for; the pot follows like a hand would (smoothly, rate-limited).':
    '实时运行、手动倾斜：你指定的角度；壶会像被手扶着一样平滑跟随（有速率限制）。',
  'Return the camera to the starting view.': '相机回到初始视角。',
  'Jump to any moment of the 3D recording.': '跳到 3D 录像中的任意时刻。',
  'Start the experiment: the pot tilts, liquid leaves through the spout or lip, then the pot returns upright near the target volume.':
    '开始实验：壶倾斜，液体从壶嘴或壶口流出，接近目标体积时壶回正。',
  'Play or pause the simulation (keyboard: Space). Pausing keeps the state; nothing is lost.':
    '播放或暂停模拟（快捷键：空格）。暂停会保留状态，什么都不会丢。',
  'Advance exactly 1/60 s of simulated time, then pause. Useful to inspect the flow frame by frame.':
    '精确推进 1/60 s 模拟时间，然后暂停。适合逐帧观察流动。',
  'Restart the current experiment from its initial state with the same settings and seed.':
    '用同样的设置和随机种子，从初始状态重新开始当前实验。',
  'Playback speed: how fast simulated time runs compared with real time. It changes only the viewing rate, not the physics or the pour motion.':
    '播放速度：模拟时间相对真实时间跑多快。它只影响观看速率，不改变物理，也不改变倾倒动作。',
  'Tilt the pot by hand (degrees). The pot follows smoothly like a hand would; every input is recorded in the JSON export so the run can be reproduced.':
    '手动倾斜壶（单位：度）。壶会像被手扶着一样平滑跟随；每次输入都会记进 JSON 导出，方便复现。',
  'Scrub through stored frames of this run (pause first). Frames are stored states, not a backward simulation.':
    '在本次运行的已存帧里拖动（先暂停）。存的是状态快照，不是反向模拟。',
  'Colour the parcels by their starting layer, show only poured parcels, colour by speed, or by temperature (thermal mode).':
    '按粒子的起始层着色；只显示出水的粒子；按速度着色；或按温度着色（热学模式）。',
  'Show one starting layer in colour and dim the others, to follow where that layer goes.':
    '只给某一层上色、其余变暗，用来追踪这一层去了哪里。',
  'Trails of 30 sample parcels relative to the pot. Solid dot = current position, hollow ring = where the parcel left through the lip.':
    '30 个样本粒子相对壶体的轨迹。实心点 = 当前位置，空心圈 = 粒子从壶口流出的位置。',
  'Arrows show the instantaneous velocity of the liquid (direction and speed) on a coarse grid.':
    '箭头表示液体的瞬时速度（方向和大小），画在较粗的网格上。',
  'Draw the three layers with different shapes (circle, square, triangle) as well as colours, for colour-blind readers and print.':
    '除了颜色，再用三种形状（圆、方、三角）区分三层，方便色觉障碍读者和黑白打印。',
  'Open the diagnostics: volume ledger, pressure solver convergence, divergence, density drift, numerical corrections and performance.':
    '打开诊断：体积台账、压力求解收敛、散度、密度漂移、数值修正和性能。',
  'Load the control experiment: the same pot left upright for the same time, to see how much the numerics alone move the liquid.':
    '载入对照实验：同一把壶直立放同样长的时间，看看仅靠数值误差液体自己会动多少。',
  'Load the slower pour with the same 400 mL target, to compare how pouring speed changes the result.':
    '载入同样 400 mL 目标的更慢倒法，比较倒得快慢如何改变结果。',
  'Cycle through the pot models: teapot with a low spout -> German glass teapot with a top lip -> pitcher.':
    '依次切换壶型：低进水口茶壶 → 壶口出流的德式玻璃壶 → 壶沿水罐。',
  'The pot at the start. Parcels that have already been poured are coloured by layer; the rest are grey. It answers: which water did I pour?':
    '初始壶体。已经倒出去的粒子按层着色，其余为灰色。它回答：我到底倒走了哪些水？',
  'Composition of each successive 50 mL of poured liquid. Hover a bar for numbers. The last bar can be partial.':
    '每 50 mL 倒出液的成分，按先后顺序。鼠标悬停可看数字。最后一格可能是未满的。',
  'B = share of a layer in the cup / share in the pot at the start. B = 1 means that layer was poured in proportion; above 1, over-represented.':
    'B = 某层在杯中的占比 / 该层初始在壶中的占比。B = 1 表示按比例倒出；大于 1 表示这一层被超额倒出。',
  'Poured volume over time; the dashed line is the target.': '倒出体积随时间变化；虚线是目标值。',
  'Tilt angle of the pot over time.': '壶的倾角随时间变化。',
  'Download the current view as a PNG image.': '把当前画面下载成 PNG。',
  'Download the full experiment record: settings, geometry, motion and manual inputs, diagnostics, metrics, history and model limits.':
    '下载完整实验记录：设置、几何、运动与手动输入、诊断、指标、历史数据和模型限制。',
  'Download the time history and the 50 mL composition bins as CSV for spreadsheets.':
    '把时间历史和 50 mL 成分分箱下载成 CSV，方便用表格软件打开。',
  'Ready-made experiments from the project vision: pours, controls, pot models, thermal cases and numerical tests.':
    '项目愿景里的现成实验：各种倒法、对照、壶型、热学情形和数值测试。',
  'Check the settings and restart the experiment with them. Invalid values are explained below the form.':
    '校验设置并用它重启实验。不合法的值会在表单下方说明。',
  'Copy a link that reproduces exactly these settings (including a drawn pot) for anyone.':
    '复制一个能精确复现当前设置（包括手画的壶）的链接。',
  'Pot shape editor. Drag points to reshape the wall; double-click a wall to add a point; select a point and press Delete to remove it.':
    '壶形编辑器。拖动控制点改变壶壁；双击壶壁可加点；选中点后按 Delete 删除。',
  'Use the drawn outline as the pot and restart. The fill is lowered automatically if the pot would overflow.':
    '用画出的轮廓当壶并重启。如果壶会溢出，装量会自动降低。',
  'Select the next wall point. Use arrow keys to move the selected point.':
    '选中下一个壶壁控制点。用方向键移动选中的点。',
  'Insert a point halfway along the wall after the selection, then drag it into place.':
    '在选中点之后的壶壁上插入一个中点，然后拖到位。',
  'Remove the selected wall point (a pot needs at least three).':
    '删除选中的壶壁控制点（一把壶至少需要三个点）。',
  'Start the editor from the German glass teapot: wide cylinder, lip at the top.':
    '从德式玻璃壶开始编辑：宽口直筒，壶口在上。',
  'Start the editor from the pitcher: rounded body with a rising rim lip.':
    '从水壶开始编辑：圆润的壶身，带升起的壶沿。',
  'Start the editor from a wide, shallow bowl with sloped sides.': '从一个宽而浅、侧壁倾斜的碗开始。',
  'Start the editor from a tall, narrow jug with a flared lip.': '从一个高而窄、壶口外张的杯子开始。',
  'Pot model. Teapot: low inlet and spout. German glass teapot: wide glass cylinder with a lip at the top, so it pours from the surface. Pitcher: rim lip. Drawn pot: your own shape from the editor. Heated cavity: closed box for the thermal benchmark.':
    '壶型。茶壶：进水口低、有壶嘴。德式玻璃壶：宽口玻璃直筒，壶口在上，所以从表层出流。水壶：壶沿出流。自己画的壶：用编辑器画出的形状。加热方腔：热学基准用的封闭方盒。',
  'Automatic: the pot tilts and returns by itself near the target. Tilt by hand: you control the angle with the slider.':
    '自动：壶自己倾斜，接近目标量时回正。手动：你用滑块控制角度。',
  'How much tea is in the pot at the start (2D-equivalent mL). More fill raises the level and adds parcels; it is limited so the pot does not overflow at rest.':
    '开始时壶里有多少茶（2D 等效 mL）。装得越多液面越高、粒子越多；上限保证静置时不溢出。',
  'How much the automatic pour aims to pour. The pot starts returning upright shortly before this; the actual amount is always reported.':
    '自动倒出想达到的量。壶会在接近这个量之前就开始回正；实际倒了多少总会如实报告。',
  'Seconds the automatic pour takes to tilt the pot to the hold angle. Shorter = more abrupt, more sloshing.':
    '自动倾倒时，倾斜到保持角度用多少秒。越短越突然，晃得越厉害。',
  'Tilt angle reached by the automatic pour, after which the pot tilts slowly further while pouring.':
    '自动倾倒达到的倾角；之后壶会一边倒一边缓慢继续倾斜。',
  'Seconds to bring the pot back upright. A slow return lets more liquid follow.':
    '把壶扶正用多少秒。回正越慢，跟出来的液体越多。',
  'Total simulated time of the experiment, including the settling after the pour.':
    '实验的模拟总时长，包括倒完之后静置的时间。',
  'Resolution: grid cells across the pot body. Higher = finer flow detail and more parcels, but slower (each step roughly doubles the cost).':
    '分辨率：壶身的横向网格数。越高流动细节越细、粒子越多，但越慢（每一步大致翻倍）。',
  'Liquid parcels per grid cell at the start (4, 9 or 16). More parcels = smoother transport and finer colour detail, slower.':
    '初始时每个网格里的液体粒子数（4、9 或 16）。粒子越多，传输越平滑、颜色越细，但越慢。',
  'How velocities move between parcels and the grid. PIC/FLIP blends a smooth and a lively scheme; APIC keeps rotation better. A numerical choice.':
    '速度如何在粒子和网格之间传递。PIC/FLIP 混合了平滑和活泼两种方案；APIC 更能保持旋转。这是数值选择。',
  'FLIP fraction of the PIC/FLIP blend: 1 = lively, little numerical damping; lower = smoother but more artificial mixing.':
    'PIC/FLIP 混合里的 FLIP 比例：1 = 活泼、数值阻尼小；越低越平滑，但人为混合更多。',
  'Random seed for the tiny jitter of the starting parcel positions. Same seed + settings = identical run.':
    '初始粒子位置微扰的随机种子。同样的种子 + 同样的设置 = 完全相同的运行。',
  'Off: uniform temperature. Passive: temperature is carried along as a colour but does not move the liquid. Coupled: warm liquid rises (buoyancy).':
    '关闭：温度均匀。被动：温度只作为颜色被携带，不驱动液体。耦合：暖液体上升（浮力）。',
  'Starting temperature at the top of the liquid (degC). A linear profile is used between bottom and top.':
    '液体顶部的起始温度（℃）。底部到顶部之间用线性分布。',
  'Starting temperature at the bottom of the liquid (degC).': '液体底部的起始温度（℃）。',
  'Heat-transfer coefficient for walls and surface (W/m2K). 0 = no cooling. Large values exaggerate cooling so convection appears within seconds.':
    '壁面和表面的传热系数（W/m2K）。0 = 不冷却。数值很大时冷却被夸大，几秒内就能看到对流。',
  '{label} must be between {min} and {max} {unit}.': '{label} 必须在 {min} 到 {max} {unit} 之间。',
  'Resolution must be one of {list}.': '分辨率必须是 {list} 之一。',
  'Unknown vessel.': '未知的容器类型。',
  'Particles per cell must be 4, 9 or 16.': '每格粒子数必须是 4、9 或 16。',
  'Unknown control mode.': '未知的倾倒方式。',
  'The drawn pot outline could not be read.': '无法读取手绘的壶体轮廓。',
  'This pot overflows above {max} mL: lower the fill.': '这个壶超过 {max} mL 就会溢出：请把装水量调低。',
  'Unknown transfer scheme.': '未知的传输格式。',
  'Unknown thermal mode.': '未知的热学模式。',
  'Target discharge must be smaller than the fill.': '目标倒出量必须小于装量。',
  '{pct}% {layer}': '{layer} {pct}%',
  'Sound is not supported in this browser.': '这个浏览器不支持生成声音。',
  'Pot cross-section with liquid parcels coloured by starting layer': '壶的 2D 截面，液体粒子按起始层着色',
  '{label} must be a number.': '{label} 必须是数字。',
  'A drawn pot needs 3 to 24 wall points.': '手绘的壶需要 3 到 24 个壶壁控制点。',
  'The pot must be 6 to 32 cm wide.': '壶的宽度必须在 6 到 32 cm 之间。',
  'The pot must be 5 to 25 cm high.': '壶的高度必须在 5 到 25 cm 之间。',
  'Draw from the back rim (left) round to the pouring lip (right).': '请从后沿（左）沿壶底画到壶口（右）。',
  'Both the back rim and the lip must be at least 4 cm above the bottom.':
    '后沿和壶口都必须比壶底高出至少 4 cm。',
  'A drawn pot needs at least three wall points.': '手绘的壶至少需要三个壶壁控制点。',
  'Select a point to edit its position.': '选择一个控制点来编辑它的位置。',
  'Point {i} of {n}: {x} cm across, {y} cm high.': '第 {i} 个控制点（共 {n} 个）：横向 {x} cm，高度 {y} cm。',
  'The simulation worker failed. Reload the page to retry.': '模拟 worker 启动失败，请刷新页面重试。',
  'PIC/FLIP, FLIP fraction {ratio}': 'PIC/FLIP，FLIP 比例 {ratio}',
  '{n} (depth b = {cm} cm)': '{n} 个（2D 等效深度 b = {cm} cm）',
  'Gentle 400 mL pour (teapot)': '平缓倒出 400 mL（茶壶）',
  'Still teapot, no pour (control)': '静止茶壶，不倒出（对照）',
  'Faster 400 mL pour (teapot)': '更快的 400 mL 倒法（茶壶）',
  'Slower 400 mL pour (teapot)': '更慢的 400 mL 倒法（茶壶）',
  'Tilt and return without spilling (teapot)': '倾斜后回正，不洒出（茶壶）',
  'Gentle 400 mL pour (rim pitcher)': '平缓倒出 400 mL（壶沿水罐）',
  'Gentle 400 mL pour (German glass teapot)': '平缓倒出 400 mL（德式玻璃壶）',
  'Two 200 mL pours (teapot)': '分两次各倒 200 mL（茶壶）',
  'Warm above cool, coupled buoyancy, 400 mL pour': '上暖下冷、浮力耦合，倒出 400 mL',
  'Cooling-driven convection, then 400 mL pour': '冷却驱动的对流，再倒出 400 mL',
  'Hydrostatic open tank (verification)': '静水敞口水槽（验证）',
  'Tilting open tank (verification)': '倾斜敞口水槽（验证）',
  passive: '被动',
  coupled: '耦合',
  deg: '°',
  Explicit: '显式',
  '从一个高而窄、壶口外张的杯子开始。': '从一个高而窄、壶口外张的水罐开始。',
  '从一个宽而浅、侧壁倾斜的碗开始。': '从一个宽而浅、侧壁倾斜的碗开始。',
  'PourLab GPU check': '倒茶实验室 · GPU 校验',
  'Runs the WebGPU 3D solver on your GPU next to the CPU reference solver and compares them. Nothing is sent anywhere. The full pour compares against a stored CPU reference result.':
    '在你的 GPU 上运行 WebGPU 3D 解算器，与 CPU 参考解算器并排对比。不会向任何地方发送数据。完整倾倒这一项对比的是离线存好的 CPU 参考结果。',
  'Back to PourLab': '返回倒茶实验室',
  'Looking for a WebGPU adapter...': '正在查找 WebGPU 适配器……',
  'Compare 40 substeps (10 mm)': '对比 40 个子步（10 mm）',
  'Run the 5 mm pour': '运行 5 mm 倒出',
  'Run both solvers for 40 substeps from the same state at 10 mm cells and compare every parcel':
    '让两套解算器从同一状态、10 mm 网格各走 40 个子步，并逐个粒子对比',
  'Run the whole gentle 400 mL pour at 5 mm cells on the GPU and compare with the recorded CPU result':
    '在 GPU 上跑完整的 400 mL 平缓倾倒（5 mm 网格），并与录好的 CPU 结果对比',
  'GPU checks cannot run: WebGPU is not enabled or available in this session.':
    'GPU 校验无法运行：本次会话没有启用、也没有可用的 WebGPU。',
  'GPU error: {msg}': 'GPU 错误：{msg}',
  'WebGPU adapter: {name}': 'WebGPU 适配器：{name}',
  'unknown vendor': '未知厂商',
  'WebGPU unavailable: {reason}': 'WebGPU 不可用：{reason}',
  '{value}, moved {x} m in total': '{value}，累计位移 {x} m',
  '{count} collisions, {x} m in total': '{count} 次，累计位移 {x} m',
};
