const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const fs = await import('node:fs/promises');
await page.cdp("Emulation.setDeviceMetricsOverride", { width: 1778, height: 935, deviceScaleFactor: 1, mobile: false });
await page.waitForTimeout(800);
async function clip(name, x, y, w, h, scale) {
  const res = await page.cdp("Page.captureScreenshot", { format: "png", clip: { x, y, width: w, height: h, scale }, captureBeyondViewport: true });
  await fs.writeFile(`F:/07 project/作文智批题卡设置/_ref/crop-${name}.png`, Buffer.from(res.data, 'base64'));
  console.log("saved", name);
}
await clip("header-left", 0, 0, 420, 48, 3);
await clip("header-right", 620, 0, 1158, 48, 1.5);
await clip("backbar", 0, 48, 1778, 48, 1.2);
await clip("panel", 1310, 90, 480, 320, 2.5);
const scrollInfo = await page.evaluate(() => {
  const el = document.querySelector('.sheet-layout');
  const cs = getComputedStyle(el);
  return { overflow: cs.overflow, overflowY: cs.overflowY, padding: cs.padding, scrollbarWidth: cs.scrollbarWidth, scrollHeight: el.scrollHeight, clientHeight: el.clientHeight, clientWidth: el.clientWidth, offsetWidth: el.offsetWidth };
});
console.log(JSON.stringify(scrollInfo));
await page.cdp("Emulation.clearDeviceMetricsOverride");
