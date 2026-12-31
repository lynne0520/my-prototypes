const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const fs = await import('node:fs/promises');
await page.cdp("Emulation.setDeviceMetricsOverride", { width: 1778, height: 1500, deviceScaleFactor: 1, mobile: false });
await page.waitForTimeout(800);
async function captureSheet(index, path) {
  await page.evaluate((i) => {
    const el = document.querySelectorAll('.sheet-draw')[i];
    el.scrollIntoView({ block: 'start' });
  }, index);
  await page.waitForTimeout(600);
  const rect = await page.evaluate((i) => {
    const r = document.querySelectorAll('.sheet-draw')[i].getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height };
  }, index);
  console.log("rect", index, JSON.stringify(rect));
  const res = await page.cdp("Page.captureScreenshot", { format: "png", clip: { x: rect.x, y: Math.max(0, rect.y), width: rect.w, height: Math.min(rect.h, 1500 - Math.max(0, rect.y)), scale: 1 }, captureBeyondViewport: true });
  await fs.writeFile(path, Buffer.from(res.data, 'base64'));
  console.log("saved", path);
}
await captureSheet(0, "F:/07 project/作文智批题卡设置/_ref/sheet-page-1.png");
await captureSheet(1, "F:/07 project/作文智批题卡设置/_ref/sheet-page-2.png");
await page.cdp("Emulation.clearDeviceMetricsOverride");
