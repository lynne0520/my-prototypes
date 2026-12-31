const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const fs = await import('node:fs/promises');
const rects = await page.evaluate(() => {
  const sel = {
    header: '.jby-app-header',
    backPage: '.backPage',
    content: '.auto-review',
    sheetLayout: '.sheet-layout',
    sheetDraw: '.sheet-draw',
    handleLayout: '.handle-layout',
    cardHead: '.card-head',
    cardContent: '.card-content',
    subjective: '.subjective-review',
    actions: '.question-table__actions',
    tableWrap: '.question-table .ant-table-wrapper',
    topBar: '.backPage',
  };
  const out = {};
  for (const [k, s] of Object.entries(sel)) {
    const el = document.querySelector(s);
    if (!el) { out[k] = null; continue; }
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    out[k] = { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), padding: cs.padding, margin: cs.margin, bg: cs.backgroundColor, border: cs.border, radius: cs.borderRadius };
  }
  out.vw = innerWidth; out.vh = innerHeight; out.dpr = devicePixelRatio;
  out.docScrollHeight = document.querySelector('#webMicroMainRouterBox')?.scrollHeight;
  // css variables on root
  const rootCS = getComputedStyle(document.documentElement);
  out.vars = {};
  for (const v of ['--primary-color','--jby-primary-color']) out.vars[v] = rootCS.getPropertyValue(v);
  // table cell styles
  const th = document.querySelector('.question-table th');
  if (th) { const cs = getComputedStyle(th); out.th = { h: Math.round(th.getBoundingClientRect().height), bg: cs.backgroundColor, color: cs.color, fontSize: cs.fontSize, fontWeight: cs.fontWeight, borderBottom: cs.borderBottom, padding: cs.padding }; }
  const td = document.querySelector('.question-table td');
  if (td) { const cs = getComputedStyle(td); out.td = { h: Math.round(td.getBoundingClientRect().height), color: cs.color, fontSize: cs.fontSize, padding: cs.padding, borderBottom: cs.borderBottom }; }
  const btn1 = document.querySelector('.question-table__action-item button');
  if (btn1) { const cs = getComputedStyle(btn1); out.actionBtn = { h: Math.round(btn1.getBoundingClientRect().height), color: cs.color, fontSize: cs.fontSize, bg: cs.backgroundColor, border: cs.border, radius: cs.borderRadius, padding: cs.padding }; }
  const item = document.querySelector('.question-table__action-item');
  if (item) { const cs = getComputedStyle(item); out.actionItem = { h: Math.round(item.getBoundingClientRect().height), bg: cs.backgroundColor, border: cs.border, radius: cs.borderRadius, padding: cs.padding, margin: cs.margin, display: cs.display, cls: item.className }; }
  return out;
});
console.log(JSON.stringify(rects, null, 2));
// save toast
await page.click('button:has-text("保 存")');
await page.waitForTimeout(1200);
const toast = await page.evaluate(() => [...document.querySelectorAll('.ant-message, .ant-notification, .ant-message-notice')].map(m => m.innerText) );
console.log("TOAST:", JSON.stringify(toast));
const shot = await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/07-save-toast.png" });
console.log("SHOT:", shot);
