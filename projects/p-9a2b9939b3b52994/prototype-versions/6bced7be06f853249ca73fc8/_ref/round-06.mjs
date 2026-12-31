const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const fs = await import('node:fs/promises');
const data = await page.evaluate(() => {
  const d = document.querySelector('.ant-drawer-open');
  const editables = [...d.querySelectorAll('[contenteditable]')].map(e => ({ tag: e.tagName, cls: e.className.slice(0,80), ce: e.getAttribute('contenteditable'), text: e.innerText.slice(0, 150), html: e.innerHTML.slice(0, 150), rect: (r => ({x: r.x, y: r.y, w: r.width, h: r.height}))(e.getBoundingClientRect()) }));
  const sections = [...d.querySelectorAll('section, .edit-form__item')].map(s => ({ cls: s.className, heading: s.querySelector('h3')?.innerText, html: s.outerHTML.length }));
  const html = d.outerHTML;
  const buttons = [...d.querySelectorAll('button')].filter(b => !b.closest('.tox-toolbar')).map(b => ({ text: b.innerText.trim(), cls: b.className, aria: b.getAttribute('aria-label') }));
  const info = d.querySelector('.edit-form__info')?.outerHTML;
  return { editables, sections, buttons, info, htmlLen: html.length };
});
console.log(JSON.stringify(data, null, 2));
const raw = await page.evaluate(() => document.querySelector('.ant-drawer-open').outerHTML);
// strip svg to reduce noise, save cleaned
const cleaned = raw.replace(/<svg[\s\S]*?<\/svg>/g, '<svg/>');
await fs.writeFile("F:/07 project/作文智批题卡设置/_ref/drawer-clean.html", cleaned, "utf8");
console.log("cleaned len", cleaned.length);
