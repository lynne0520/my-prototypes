const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const fs = await import('node:fs/promises');
const b64 = (await fs.readFile("F:/07 project/作文智批题卡设置/_ref/full-draw-1.png")).toString('base64');
const b64b = (await fs.readFile("F:/07 project/作文智批题卡设置/_ref/full-draw-2.png")).toString('base64');
const res = await page.evaluate(async ({ b64, b64b }) => {
  async function load(b) {
    const img = new Image(); img.src = 'data:image/png;base64,' + b; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0);
    return { data: ctx.getImageData(0, 0, img.width, img.height).data, width: img.width, height: img.height };
  }
  const A = await load(b64), B = await load(b64b);
  function rowRuns(im, y, thr = 128) {
    const { data, width } = im; const runs = []; let start = -1;
    for (let x = 0; x < width; x++) { const d = data[(y * width + x) * 4] < thr; if (d && start < 0) start = x; if (!d && start >= 0) { runs.push([start, x - 1]); start = -1; } }
    if (start >= 0) runs.push([start, width - 1]);
    return runs;
  }
  function colRuns(im, x, y0, y1, thr = 128) {
    const { data, width } = im; const runs = []; let start = -1;
    for (let y = y0; y <= y1; y++) { const d = data[(y * width + x) * 4] < thr; if (d && start < 0) start = y; if (!d && start >= 0) { runs.push([start, y - 1]); start = -1; } }
    if (start >= 0) runs.push([start, y1]);
    return runs;
  }
  const out = {};
  // answer box dashed lines in A: y 260..1115, check rows with many runs
  const dashedA = [];
  for (let y = 261; y < 1115; y++) {
    const runs = rowRuns(A, y);
    if (runs.length > 30) dashedA.push({ y, n: runs.length, x0: runs[0][0], x1: runs[runs.length - 1][1], firstWidths: runs.slice(0, 5).map(r => r[1] - r[0] + 1), gaps: runs.slice(1, 4).map((r, i) => r[0] - runs[i][1] - 1) });
  }
  out.dashedA = dashedA;
  // page2 dashed lines in B: y 0..980
  const dashedB = [];
  for (let y = 0; y < 980; y++) {
    const runs = rowRuns(B, y);
    if (runs.length > 30) dashedB.push({ y, n: runs.length, x0: runs[0][0], x1: runs[runs.length - 1][1] });
  }
  out.dashedB = dashedB;
  // vertical box borders in A: columns with long runs
  out.borderColsA = [13, 14, 15, 16, 784, 785, 786].map(x => ({ x, runs: colRuns(A, x, 100, 1300) }));
  // header interior detail rows
  out.headerRows = [118, 120, 125, 130, 140, 150, 160, 170, 180, 190, 200, 210, 220, 226, 228].map(y => ({ y, runs: rowRuns(A, y).slice(0, 40) }));
  // gray strip color samples
  const px = (im, x, y) => { const i = (y * im.width + x) * 4; return [im.data[i], im.data[i + 1], im.data[i + 2]]; };
  out.sampleGrayStrip = px(A, 400, 180);
  out.sampleBg = px(A, 500, 500);
  out.sampleDash = px(A, dashedA[0] ? dashedA[0].y : 320, 100);
  // bottom bars page1 detail: row 1150 runs
  out.bottomBarsA = { row1152: rowRuns(A, 1152), row1254: rowRuns(A, 1254) };
  out.bottomBarsB = { row1018: rowRuns(B, 1018) };
  // header box vertical lines: check column runs in header region 116..229 for several x
  out.headerCols = [14, 100, 300, 385, 386, 387, 388, 420, 421, 422, 423, 690, 700, 784, 785].map(x => ({ x, runs: colRuns(A, x, 110, 235).slice(0, 10) }));
  return out;
}, { b64, b64b });
// print compactly
console.log("DASHED A count", res.dashedA.length);
console.log(res.dashedA.map(d => d.y + ' n=' + d.n + ' x=' + d.x0 + '-' + d.x1 + ' w=' + JSON.stringify(d.firstWidths) + ' gap=' + JSON.stringify(d.gaps)).join('\n'));
console.log("DASHED B count", res.dashedB.length);
console.log(res.dashedB.map(d => d.y + ' n=' + d.n + ' x=' + d.x0 + '-' + d.x1).join('\n'));
console.log("BORDER COLS A", JSON.stringify(res.borderColsA));
console.log("HEADER ROWS");
for (const h of res.headerRows) console.log(h.y, JSON.stringify(h.runs));
console.log("samples", JSON.stringify(res.sampleGrayStrip), JSON.stringify(res.sampleBg), JSON.stringify(res.sampleDash));
console.log("bottomBarsA", JSON.stringify(res.bottomBarsA));
console.log("bottomBarsB", JSON.stringify(res.bottomBarsB));
console.log("headerCols", JSON.stringify(res.headerCols));
