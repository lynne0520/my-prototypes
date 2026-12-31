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
    const rows = [];
    for (let y = 0; y < height; y++) {
      let cnt = 0, minx = 1e9, maxx = -1, runs = 0, maxRun = 0, runLen = 0, prev = false;
      for (let x = 0; x < width; x++) {
        const d = dark(x, y);
        if (d) { cnt++; if (x < minx) minx = x; if (x > maxx) maxx = x; runLen++; if (!prev) runs++; if (runLen > maxRun) maxRun = runLen; }
        else runLen = 0;
        prev = d;
      }
      rows.push({ y, cnt, minx, maxx, runs, maxRun });
    }
    const bands = [];
    let cur = null;
    for (const r of rows) {
      if (r.cnt > 0) {
        if (!cur) cur = { y0: r.y, y1: r.y, rows: [r] };
        else { cur.y1 = r.y; cur.rows.push(r); }
      } else if (cur) { bands.push(cur); cur = null; }
    }
    if (cur) bands.push(cur);
    return bands.map(b => {
      const mx = b.rows.reduce((a, r) => r.cnt > a.cnt ? r : a, b.rows[0]);
      return { y0: b.y0, y1: b.y1, h: b.y1 - b.y0 + 1, minx: Math.min(...b.rows.map(r => r.minx)), maxx: Math.max(...b.rows.map(r => r.maxx)), peakCnt: mx.cnt, peakRuns: mx.runs, peakMaxRun: mx.maxRun };
    });
  }, b64);
  console.log("==== " + path, res.length);
  for (const b of res) console.log(JSON.stringify(b));
}
await analyze("F:/07 project/作文智批题卡设置/_ref/full-draw-1.png");
await analyze("F:/07 project/作文智批题卡设置/_ref/full-draw-2.png");
