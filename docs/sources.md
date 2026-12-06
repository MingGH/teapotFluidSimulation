# 来源

> 中文译本（2026 年 12 月）：由 PourLab 中文版维护者译自上游英文原文；代码标识符、命令与文献标题保留英文。如与上游英文版有出入，以上游为准。

编号对应 [`vision.md`](vision.md) 第 17 节与第 18.10 节中的文献目录。下表列出各来源在 PourLab 中的用途：

| #      | 来源                                                                 | 用途                                                                                 |
| ------ | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| 1      | Bridson & Müller-Fischer, _Fluid Simulation_, SIGGRAPH 2007 课程讲义 | MAC 网格、压力投影、自由液面边界、PIC/FLIP、MIC(0) PCG（`pressure.ts`、`solver.ts`） |
| 2      | Müller，Ten Minute Physics 第 18 集（MIT）                           | 仅作可行性参考；未复制代码（见 `THIRD_PARTY_NOTICES.md`）                            |
| 5      | NIST / IAPWS 液态水参考关联式                                        | 70 °C 下的水物性（`docs/physics.md`）                                                |
| 6      | 阿姆斯特丹大学，茶壶效应                                             | 壶唇贴附的背景；本模型不含表面张力或润湿                                             |
| 9      | MDN WebGPU                                                           | 决定保留 CPU worker 基准；不强制要求 WebGPU                                          |
| 10, 11 | GitHub Pages 与 Vite 静态部署指南                                    | 相对 `base`、Actions 部署                                                            |
| 12     | Jiang 等，_The Affine Particle-In-Cell Method_（2015）               | APIC 传输选项                                                                        |
| 13     | Ding、Shinar、Schroeder，_APIC for MAC grids_（2020）                | 交错网格上的逐分量仿射向量                                                           |
| 18     | MDN，Using Web Workers（可转移对象）                                 | 全新的可转移快照缓冲区、有界的拉取式帧                                               |

来源 3、4、7、8 及 14–17 为愿景文档中的方法比较提供了背景（SPH/DFSPH、PBF、MLS-MPM、Basilisk、对流背景、承接容器中的混合），但实现中并未使用。它们都没有为本茶壶场景给出混合百分比。
