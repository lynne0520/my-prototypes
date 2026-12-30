const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const fs = await import('node:fs/promises');
const outline = await page.evaluate(() => {
  function walk(el, depth, maxDepth) {
    if (depth > maxDepth) return '';
    const cls = (typeof el.className === 'string' ? el.className : '').split(/\s+/).filter(Boolean).filter(c => !c.startsWith('tox-')).slice(0, 4).join('.');
    let line = '  '.repeat(depth) + el.tagName.toLowerCase() + (cls ? '.' + cls : '');
    const directText = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).filter(Boolean).join(' ').slice(0, 60);
    if (directText) line += ' "' + directText + '"';
    if (el.tagName === 'IFRAME') line += ' [iframe src=' + (el.getAttribute('src') || '') + ']';
    let out = line + '\n';
    for (const c of el.children) out += walk(c, depth + 1, maxDepth);
    return out;
  }
  const d = document.querySelector('.ant-drawer-open');
  return walk(d, 0, 4);
});
await fs.writeFile("F:/07 project/作文智批题卡设置/_ref/drawer-outline.txt", outline, "utf8");
console.log(outline.slice(0, 6000));
// inspect tinymce iframes
const frames = await page.evaluate(() => [...document.querySelectorAll('.ant-drawer-open iframe')].map(f => {
  try {
    const d = f.contentDocument;
    return { id: f.id, bodyHTML: d.body.innerHTML.slice(0, 300), editable: d.body.contentEditable, designMode: d.designMode, bodyText: d.body.innerText.slice(0, 120) };
  } catch (e) { return { err: String(e) }; }
}));
console.log("FRAMES:", JSON.stringify(frames, null, 2));
