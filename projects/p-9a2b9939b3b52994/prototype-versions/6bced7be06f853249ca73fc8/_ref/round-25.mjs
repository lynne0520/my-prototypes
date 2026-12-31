const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const fs = await import('node:fs/promises');
const b64 = (await fs.readFile("F:/07 project/作文智批题卡设置/_ref/full-draw-1.png")).toString('base64');
const res = await page.evaluate(async ({ b64 }) => {
  const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0);
  const { data, width } = ctx.getImageData(0, 0, img.width, img.height);
  const rowRuns = (y, thr = 128) => { const runs = []; let s = -1; for (let x = 0; x < width; x++) { const d = data[(y * width + x) * 4] < thr; if (d && s < 0) s = x; if (!d && s >= 0) { runs.push([s, x - 1]); s = -1; } } if (s >= 0) runs.push([s, width - 1]); return runs; };
  const colRuns = (x, y0, y1, thr = 128) => { const runs = []; let s = -1; for (let y = y0; y <= y1; y++) { const d = data[(y * width + x) * 4] < thr; if (d && s < 0) s = y; if (!d && s >= 0) { runs.push([s, y - 1]); s = -1; } } if (s >= 0) runs.push([s, y1]); return runs; };
  const px = (x, y) => { const i = (y * width + x) * 4; return [data[i], data[i + 1], data[i + 2]]; };
  return {
    row164: rowRuns(164), row214: rowRuns(214), row165: rowRuns(165), row215: rowRuns(215),
    row272: rowRuns(272), row275: rowRuns(275),
    colStrips: [387, 388, 390, 394, 410, 418, 420, 421, 422, 423, 425].map(x => ({ x, runs: colRuns(x, 110, 235) })),
    colors: { s394_140: px(394, 140), s402_140: px(402, 140), s394_225: px(394, 225), s415_180: px(415, 180), s385_180: px(385, 180), s300_180: px(300, 180) },
    grayCols: [...Array(45)].map((_, i) => { const x = 383 + i; return x + ':' + px(x, 224).join(','); }).join(' '),
  };
}, { b64 });
console.log(JSON.stringify(res, null, 1).replace(/\n\s+/g, ' '));
