const task = await useTaskSpace("zhipi-tika-setting");
const page = task.page("p1");
const styles = await page.evaluate(() => {
  const q = (s) => document.querySelector(s);
  const pick = (el, props) => {
    if (!el) return null;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const o = { rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) } };
    props.forEach(p => o[p] = cs[p]);
    return o;
  };
  return {
    logoWrap: pick(q('.jby-app-header .left .cursor-pointer'), ['fontSize','fontWeight','color','padding','height']),
    logoImg: pick(q('.jby-app-header img.logo'), ['width','height','marginRight']),
    logoText: pick(q('.jby-app-header .left span'), ['fontSize','fontWeight','color','marginLeft']),
    menuItem: pick(q('.menu-box li span'), ['fontSize','color','padding','margin','lineHeight']),
    menuUl: pick(q('.menu-box'), ['gap','padding']),
    goBtn: pick(q('.dx-button-tutorial'), ['background','color','border','borderRadius','height','padding','fontSize','marginLeft']),
    userName: pick(q('.user-name'), ['fontSize','color','marginLeft']),
    avatar: pick(q('.user-avatar-img .ant-avatar'), ['width','height','marginLeft']),
    backText: pick(q('.backPage__text'), ['fontSize','color','cursor']),
    backTitle: pick(q('.backPage .title'), ['fontSize','fontWeight','color']),
    saveBtn: pick([...document.querySelectorAll('.back-extra button')][0], ['background','color','border','borderRadius','height','padding','fontSize']),
    dlBtn: pick([...document.querySelectorAll('.back-extra button')][1], ['background','color','border','borderRadius','height','padding','fontSize','marginLeft']),
    cardHeadText: pick(q('.card-head span'), ['fontSize','fontWeight','color']),
    cardHeadBar: pick(q('.card-head div'), ['width','height','background','borderRadius','marginRight']),
    optTitle: pick(q('.subjective-review .option-title span'), ['fontSize','fontWeight','color','marginBottom']),
    actionItem: pick(q('.question-table__action-item'), ['background','border','borderRadius','padding','height','marginRight']),
    actionBtn: pick(q('.question-table__action-item button'), ['color','fontSize','padding','height','lineHeight','fontWeight']),
    actionIcon: pick(q('.question-table__action-item .question-table__tip-icon'), ['fontSize','marginRight','color']),
    arrow: pick(q('.question-table__actions > a > span'), ['color','marginLeft','fontSize']),
    tableHeaderCell: pick(q('.question-table th'), ['padding','height','background','color','fontSize','fontWeight','borderBottom','textAlign']),
    refreshIcon: pick(q('.question-table th .anticon-sync'), ['color','fontSize','marginRight','verticalAlign']),
    rowLink: pick(q('.question-table td a'), ['color','fontSize','cursor']),
    rowTdn: pick([...document.querySelectorAll('.question-table td')][2], ['color','fontSize','padding']),
    scrollbarThumb: null,
    toolBox: pick(q('.tool-box'), ['position','right','bottom','width','height']),
    helpWrap: pick(q('.help-wrap'), ['position','right','bottom','width','height']),
    headerMenuLi: pick(q('.menu-box li'), ['margin','padding','fontSize','color']),
  };
});
console.log(JSON.stringify(styles, null, 2));
