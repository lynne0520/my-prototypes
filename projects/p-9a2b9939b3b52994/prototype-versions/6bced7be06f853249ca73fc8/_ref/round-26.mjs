const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
// reopen drawer
await page.evaluate(() => { const a = [...document.querySelectorAll('a')].filter(x => x.innerText.trim() === '录入/审校')[0]; a.click(); });
await page.waitForTimeout(1800);
const res = await page.evaluate(() => {
  const d = document.querySelector('.ant-drawer-open');
  const pick = (el) => {
    if (!el) return null;
    const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
    return { rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)], padding: cs.padding, margin: cs.margin, bg: cs.backgroundColor, border: cs.border, radius: cs.borderRadius, fontSize: cs.fontSize, fontWeight: cs.fontWeight, color: cs.color, display: cs.display, gap: cs.gap, flexDirection: cs.flexDirection, overflow: cs.overflowY };
  };
  const q = (s) => d.querySelector(s);
  return {
    wrapper: pick(d.querySelector('.ant-drawer-content-wrapper')),
    header: pick(d.querySelector('.ant-drawer-header')),
    titleWrap: pick(q('.question-edit-drawer__title')),
    titleSpan: pick(q('.question-edit-drawer__title span')),
    submitBtn: pick(q('.question-edit-drawer__title button')),
    closeBtn: pick(q('.ant-drawer-close')),
    body: pick(q('.ant-drawer-body')),
    editForm: pick(q('.edit-form')),
    info: pick(q('.edit-form__info')),
    infoSpans: [...d.querySelectorAll('.edit-form__info > span')].map(s => { const r = s.getBoundingClientRect(); return { text: s.innerText, rect: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)] }; }),
    divider: pick(q('.edit-form__info .ant-divider')),
    tag: pick(q('.edit-form__info .ant-tag')),
    main: pick(q('.edit-form__main')),
    col1: pick(q('.edit-form__column')),
    col2: pick(q('.edit-form__column__criteria')),
    items: [...d.querySelectorAll('.edit-form__item')].map(pick),
    headings: [...d.querySelectorAll('.edit-form__heading')].map(pick),
    criteriaHeader: pick(q('.edit-form__criteria-header')),
    exampleBtn: pick(q('.edit-form__criteria-header button')),
    alert: pick(q('.ant-alert')),
    alertMsg: pick(q('.ant-alert-message')),
    alertIcon: pick(q('.ant-alert-icon')),
    toolbar0: pick(q('.edit-form__toolbar')),
    toolbarTox: pick(q('.edit-form__toolbar .tox-tinymce')),
    toolbarInner: pick(q('.edit-form__toolbar .tox-toolbar')),
    toxBtn: pick(q('.edit-form__toolbar .tox-tbtn')),
    editorWrap0: pick(q('.edit-form__editor-wrap')),
    editables: [...d.querySelectorAll('.answer-sheet-editor')].map(pick),
    criteriaSpin: pick(q('.edit-form__criteria-spin')),
  };
});
console.log(JSON.stringify(res, null, 1).replace(/\n\s+/g, ' '));
const shot = await page.screenshot({ path: "F:/07 project/作文智批题卡设置/_ref/09-drawer-measured.png" });
console.log("SHOT:", shot);
