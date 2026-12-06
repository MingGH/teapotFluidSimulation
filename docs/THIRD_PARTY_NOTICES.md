# 第三方声明

> 中文译本（2026 年 12 月）：说明文字译为中文，许可证名称与条款正文保持英文原文。如与上游英文版有出入，以上游为准。

PourLab 自身的模拟、渲染与界面代码使用 GPL-3.0-or-later 许可。

求解器实现的是已发表的算法。没有从 Ten Minute Physics 演示中复制任何源代码。因此也不存在需要锁定的内嵌演示版本。算法参考文献见[来源](sources.md)。

## 随包发布的运行时依赖

按需加载的 3D 包中包含 **three.js** 及其 OrbitControls 模块。这些组件使用 MIT 许可证。版权声明与许可证全文随站点分发：[three.js 许可证](../public/THREE-LICENSE.txt)。

2D 基准版本不加载 three.js。它使用项目自带的 Canvas 渲染器与 worker 求解器。生产应用声明了一个运行时依赖：three.js。

## 开发依赖

TypeScript、Vite、Vitest、ESLint、typescript-eslint、Prettier、Playwright、happy-dom 与 tsx 用于支持开发与测试。它们的版本与许可证由 npm 记录在 `package-lock.json` 与已安装的包中。它们不属于应用的运行时依赖。
