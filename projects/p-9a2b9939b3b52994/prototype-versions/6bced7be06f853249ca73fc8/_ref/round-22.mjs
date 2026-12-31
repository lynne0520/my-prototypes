const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const fs = await import('node:fs/promises');
await page.cdp("Emulation.setDeviceMetricsOverride", { width: 1778, height: 2900, deviceScaleFactor: 1, mobile: false });
await page.waitForTimeout(1500);
const rect = await page.evaluate(() => {
  const r = document.querySelector('.sheet-layout').getBoundingClientRect();
  const draws = [...document.querySelectorAll('.sheet-draw')].map(d => { const rr = d.getBoundingClientRect(); return { x: rr.x, y: rr.y, w: rr.width, h: rr.height }; });
  return { layout: { x: r.x, y: r.y, w: r.width, h: r.height }, draws, scrollH: document.querySelector('.sheet-layout').scrollHeight, clientH: document.querySelector('.sheet-layout').clientHeight };
});
console.log(JSON.stringify(rect));
// capture each sheet-draw fully
for (let i = 0; i < rect.draws.length; i++) {
  const d = rect.draws[i];
  const res = await page.cdp("Page.captureScreenshot", { format: "png", clip: { x: d.x, y: d.y, width: d.w, height: d.h, scale: 1 }, captureBeyondViewport: true });
  await fs.writeFile(`F:/07 project/作文智批题卡设置/_ref/full-draw-${i+1}.png`, Buffer.from(res.data, 'base64'));
  console.log("saved draw", i + 1, d.w, d.h);
}
const res2 = await page.cdp("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: 1778, height: 1700, scale: 1 } });
await fs.writeFile("F:/07 project/作文智批题卡设置/_ref/full-top.png", Buffer.from(res2.data, 'base64'));
await page.cdp("Emulation.clearDeviceMetricsOverride");
