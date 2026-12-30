const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const fs = await import('node:fs/promises');
async function analyze(path) {
  const b64 = (await fs.readFile(path)).toString('base64');
  const res = await page.evaluate(async (b64) => {
    const img = new Image();
    img.src = 'data:image/png;base64,' + b64;
    await img.decode();
    const c = document.createElement('canvas');
    c.width = img.width; c.height = img.height;
    const ctx = c.getContext('2d');
    ctx.drawImage(img, 0, 0);
    const { data, width, height } = ctx.getImageData(0, 0, img.width, img.height);
    const dark = (x, y) => { const i = (y * width + x) * 4; return data[i] < 128; };
    // row bands: rows with any dark pixel, group consecutive
    const rowInfo = [];
    for (let y = 0; y < height; y++) {
      let cnt = 0, minx = 1e9, maxx = -1;
      for (let x = 0; x < width; x++) if (dark(x, y)) { cnt++; if (x < minx) minx = x; if (x > maxx) maxx = x; }
      rowInfo.push({ y, cnt, minx, maxx });
    }
    const bands = [];
    let cur = null;
    for (const r of rowInfo) {
      if (r.cnt > 0) {
        if (!cur) cur = { y0: r.y, y1: r.y, maxCnt: r.cnt, minx: r.minx, maxx: r.maxx, total: r.cnt };
        else { cur.y1 = r.y; cur.maxCnt = Math.max(cur.maxCnt, r.cnt); cur.minx = Math.min(cur.minx, r.minx); cur.maxx = Math.max(cur.maxx, r.maxx); cur.total += r.cnt; }
      } else if (cur) { bands.push(cur); cur = null; }
    }
    if (cur) bands.push(cur);
    return { width, height, bands: bands.map(b => ({ y: b.y0 + '-' + b.y1, h: b.y1 - b.y0 + 1, maxCnt: b.maxCnt, x: b.minx + '-' + b.maxx })) };
  }, b64);
  console.log("==== " + path);
  console.log("size", res.width, res.height, "bands", res.bands.length);
  for (const b of res.bands) console.log(JSON.stringify(b));
}
await analyze("F:/07 project/作文智批题卡设置/_ref/sheet-page-1.png");
