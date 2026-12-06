// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Marcel Petrick
import { getLocale } from '../i18n/index';

// Shared setup guidance: inspect runtime capability rather than guessing from the browser name.

const ZH_HELP = `
    <p><strong>本次浏览器会话没有启用、也没有可用的 WebGPU。</strong>
      2D 模拟和录好的 3D 倾倒不依赖它，照样能用。</p>
    <details open>
      <summary title="实时 GPU 模拟所需的浏览器设置与检查">启用 WebGPU —— Linux、Firefox 与 Chrome</summary>
      <p><strong>Linux 上的 Firefox：</strong>打开 <code>about:config</code>，找到
        <code>dom.webgpu.enabled</code> 并设为 <code>true</code>。
        重启 Firefox，再刷新本页。Linux 支持仍是实验性的；
        Firefox Nightly 默认开启。如果仍然失败，到
        <code>about:support</code> 查看 WebGPU 与图形相关的失败信息。</p>
      <p><strong>Linux 上的 Chrome / Chromium：</strong>在
        <code>chrome://settings/system</code> 打开图形加速。访问
        <code>chrome://flags/#enable-unsafe-webgpu</code> 并启用；列表里如果有
        <code>chrome://flags/#enable-vulkan</code> 也一并启用。重启浏览器。
        在 <code>chrome://gpu</code> 里确认「WebGPU: Hardware accelerated」。
        如果没有 Vulkan 选项，Google 的指南给出了带
        <code>--enable-features=Vulkan</code> 与 <code>--enable-unsafe-webgpu</code> 启动的方法。</p>
      <p>请使用 <strong>HTTPS 或 localhost</strong>；Linux 上还需要支持 Vulkan 的显卡驱动。
        实验性设置并不保证你的浏览器一定能用上 GPU。</p>
      <p><strong>安卓手机：</strong>兼容设备上的 Chrome 支持 WebGPU。
        Firefox Android 稳定版目前没有开启；Beta/Nightly 属实验性支持。
        不改浏览器也能用 2D 模拟和 3D 录像。</p>
      <p>浏览器支持会变化。当前说明：
        <a href="https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Experimental_features#webgpu_api">Firefox</a>、
        <a href="https://developer.chrome.com/docs/web-platform/webgpu/troubleshooting-tips">Chrome</a>、
        <a href="https://github.com/gpuweb/gpuweb/wiki/Implementation-Status">安卓与各平台状态</a>。</p>
    </details>`;
export function showWebgpuHelp(doc: Document, visible: boolean): void {
  const box = doc.getElementById('webgpuHelp');
  if (!box) return;
  box.hidden = !visible;
  if (!visible || box.childElementCount) return;
  box.innerHTML =
    getLocale() === 'zh'
      ? ZH_HELP
      : `
    <p><strong>WebGPU is not enabled or available in this browser session.</strong>
      The 2D simulation and the recorded 3D pour work without it.</p>
    <details open>
      <summary title="Browser settings and checks for live GPU simulation">Enable WebGPU — Linux, Firefox and Chrome</summary>
      <p><strong>Firefox on Linux:</strong> open <code>about:config</code>, find
        <code>dom.webgpu.enabled</code> and set it to <code>true</code>.
        Restart Firefox, then reload this page. Linux support is experimental;
        Firefox Nightly enables it by default. If it still fails, inspect
        <code>about:support</code> for WebGPU and graphics failure details.</p>
      <p><strong>Chrome / Chromium on Linux:</strong> enable graphics acceleration in
        <code>chrome://settings/system</code>. Open
        <code>chrome://flags/#enable-unsafe-webgpu</code> and enable it; also enable
        <code>chrome://flags/#enable-vulkan</code> if listed. Relaunch the browser.
        Check <code>chrome://gpu</code> for “WebGPU: Hardware accelerated”.
        If the Vulkan flag is absent, Google's guide describes launching with
        <code>--enable-features=Vulkan</code> and <code>--enable-unsafe-webgpu</code>.</p>
      <p>Use <strong>HTTPS or localhost</strong>, and a GPU driver with Vulkan support on Linux.
        Experimental settings do not guarantee that your browser can use the GPU.</p>
      <p><strong>Android phones:</strong> Chrome supports WebGPU on compatible devices.
        Firefox Android stable does not currently enable it; Beta/Nightly support is experimental.
        The 2D simulation and recording are available without changing browsers.</p>
      <p>Browser support changes. Current instructions:
        <a href="https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Experimental_features#webgpu_api">Firefox</a>,
        <a href="https://developer.chrome.com/docs/web-platform/webgpu/troubleshooting-tips">Chrome</a>,
        <a href="https://github.com/gpuweb/gpuweb/wiki/Implementation-Status">Android and platform status</a>.</p>
    </details>`;
}
