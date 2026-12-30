/* ════════════════════════════════════════════════════════════════
   作业列表页（LP）· list.js
   - index.html 内联视图（#wb-pane-list.lp-root）：与宿主同文档，元素可直接选中调整；
     导航 / 角色切换 / 弹窗与宿主直连（window.__wbNav / LP.setRole / LP.onShow）
   - list.html 独立页（body.lp-root）：自带顶栏与账户菜单，入口走 location.href
   - 模板 DOM 与 CSS 均只有一份：DOM 由本文件注入，样式见 list.css（全部收在 .lp-root 下）
   - 全部演示 mock，无真实数据接入
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* 内联挂载点（宿主 index.html 的 #wb-pane-list）或独立页 body */
  const ROOT = document.querySelector('#wb-pane-list.lp-root') || document.body;
  const INLINE = ROOT.id === 'wb-pane-list';

  /* ══════════════════════ 模板（独立页含自带顶栏；内联态不渲染顶栏，由宿主全局顶栏提供） ══════════════════════ */
  const TOPNAV_HTML = `
<!-- ══════════ 顶栏（仅独立页） ══════════ -->
<header class="topnav">
  <div class="logo">
    <span class="logo-mark">演示学校</span>
    <span class="logo-name">进步中学</span>
  </div>
  <nav class="menu" id="global-menu">
    <div class="menu-item">首页</div>
    <div class="menu-item">备课授课</div>
    <div class="menu-item">学情分析</div>
    <div class="menu-item on">作业</div>
    <div class="menu-item">错题本</div>
    <div class="menu-item">考试</div>
    <div class="menu-item">校级管理</div>
    <div class="menu-item">试卷库</div>
    <div class="menu-item">教研集备</div>
    <div class="menu-item">班级管理</div>
  </nav>
  <div class="nav-right">
    <div class="nav-ico" id="nav-ico" title="应用中心">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
    </div>
    <div class="nav-sep"></div>
    <!-- 账户：角色视角切换已从顶部移到本下拉菜单（与讲评页顶栏保持一致） -->
    <div class="user-wrap" id="user-wrap">
      <button type="button" class="user" id="user-btn"
              aria-haspopup="menu" aria-expanded="false" aria-controls="user-menu" aria-label="账户菜单">
        <span class="user-name">jbgz001</span>
        <span class="role-badge" id="role-badge">任课教师</span>
        <svg class="caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
      </button>
      <div class="user-menu" id="user-menu" role="menu" aria-label="账户菜单">
        <div class="um-head">
          <div class="um-name">jbgz001</div>
          <div class="um-sub">演示学校 · 进步中学 · 教师账号</div>
        </div>
        <div class="um-label">身份视角</div>
        <button type="button" class="um-item on" role="menuitemradio" aria-checked="true" data-role="teacher">
          <span class="um-t">任课教师</span>
          <svg class="um-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 12 5 5L20 6"/></svg>
        </button>
        <button type="button" class="um-item" role="menuitemradio" aria-checked="false" data-role="leader">
          <span class="um-t">学科组长</span>
          <svg class="um-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 12 5 5L20 6"/></svg>
        </button>
        <div class="um-sep"></div>
        <button type="button" class="um-item" role="menuitem" data-act="profile"><span class="um-t">个人设置</span></button>
        <button type="button" class="um-item" role="menuitem" data-act="logout"><span class="um-t">退出登录</span></button>
      </div>
    </div>
  </div>
</header>`;

  const PAGE_HTML = `
<div class="page">

  <!-- ══════════ 筛选区 ══════════ -->
  <section class="filter-card">
    <span class="prd-badge" data-prd="LP-01" title="查看 PRD LP-01：筛选区">LP-01</span>
    <div class="f-row">
      <span class="f-label">年级选项</span>
      <label class="sel">
        <select id="f-year">
          <option>2024-2025学年</option>
          <option selected>2025-2026学年</option>
        </select>
      </label>
      <div class="grade-seg" id="f-grade">
        <span class="on">高一</span><span>高二</span>
      </div>
      <div class="f-right">
        <div class="date-range" onclick="LP.toast('演示原型：时间范围选择未接入','warn')">
          <span>2026-03-10</span><span class="sep">~</span><span>2026-09-10</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 9h18"/></svg>
        </div>
      </div>
    </div>
    <div class="f-row">
      <span class="f-label">任教班级</span>
      <div class="chip-grp" id="f-class"></div>
    </div>
    <div class="f-row">
      <span class="f-label">高级选项</span>
      <label class="sel">
        <select id="f-subject">
          <option value="">全部学科</option>
          <option>英语</option><option>语文</option><option>物理</option><option>化学</option><option>日语</option><option>历史</option>
        </select>
      </label>
      <label class="sel">
        <select id="f-module">
          <option value="">全部模块</option>
          <option>单元检测</option><option>专项训练</option><option>同步练习</option><option>作文</option>
        </select>
      </label>
      <div class="f-right">
        <div class="search-box">
          <input id="f-kw" type="text" placeholder="请输入作业名称或序号" aria-label="搜索作业名称或序号">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
        </div>
      </div>
    </div>
  </section>

  <!-- ══════════ 控制条 ══════════ -->
  <section class="ctrl-card">
    <span class="prd-badge" data-prd="LP-02" title="查看 PRD LP-02：控制条">LP-02</span>
    <span class="prd-badge prd-badge-r" data-prd="LP-06" title="查看 PRD LP-06：报告设置（组长及以上）">LP-06</span>
    <div class="list-hd">
      <div class="tabs" id="f-type"></div>
      <div class="right">
        <button class="btn btn-default perm-leader" type="button" id="btn-report-settings" onclick="LP.openReportSettings()" title="全校统一报告口径（仅学科组长及以上可见）">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          报告设置
        </button>
        <button class="btn btn-default" id="btn-toggle-all" aria-label="全部展开或收起">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 9l4 4 4-4"/></svg>
          <span id="toggle-all-txt">全部展开</span>
        </button>
        <button class="btn btn-primary" onclick="LP.toast('演示原型：制作作业答题卡流程未接入','warn')">制作作业答题卡</button>
      </div>
    </div>
    <div class="sort-row">
      <span class="sort-lb">排序</span>
      <button class="sort-item on" id="sort-time" aria-label="按最近提交时间排序">
        最近提交时间
        <svg id="sort-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v13M7 12l5 5 5-5"/></svg>
      </button>
      <span class="sort-stats" id="sort-stats"></span>
    </div>
  </section>

  <!-- ══════════ 作业卡片流 ══════════ -->
  <div class="prd-hw-wrap">
    <span class="prd-badge" data-prd="LP-03" title="查看 PRD LP-03：作业卡片">LP-03</span>
    <span class="prd-badge prd-badge-r" data-prd="LP-04" title="查看 PRD LP-04：班级行操作与报告准入">LP-04</span>
    <div class="hw-cards" id="hw-list"></div>
  </div>

  <div class="prd-ft-wrap">
  <span class="prd-badge" data-prd="LP-05" title="查看 PRD LP-05：空态与分页">LP-05</span>
  <div class="empty" id="empty">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 12h6M9 16h4M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>
    <div>当前筛选条件下暂无作业</div>
    <div style="font-size:12px">可尝试切换作业类型、班级或清空搜索关键词</div>
  </div>

  <!-- ══════════ 分页 ══════════ -->
  <div class="page-ft" id="page-ft"></div>
  </div>

</div>`;

  const RS_HTML = `
<!-- ══════════ 报告设置弹窗（仅学科组长及以上；全校统一口径） ══════════ -->
<div class="rs-mask" id="rsMask" aria-hidden="true">
  <div class="rs-dialog" role="dialog" aria-modal="true" aria-labelledby="rsTitle">
    <div class="rs-head">
      <div>
        <h3 id="rsTitle">报告设置</h3>
        <p class="rs-sub">全校统一口径 · 仅学科组长及以上可修改，任课教师不可见；保存后各班各科报告按同一份阈值判定</p>
      </div>
      <button type="button" class="rs-x" onclick="LP.closeReportSettings()" aria-label="关闭">✕</button>
    </div>
    <div class="rs-body">
      <!-- 1. 知识点掌握率档位 -->
      <section class="rs-sec">
        <div class="rs-sec-hd"><h4>知识点掌握率档位</h4><span>决定知识点诊断分档与图谱着色（四档）</span></div>
        <div class="rs-row">
          <div class="rs-item">
            <label for="rs-kp-ex">优秀 ≥</label>
            <span class="rs-num"><input type="number" id="rs-kp-ex" min="0" max="100" step="1" value="90"><i>%</i></span>
          </div>
          <div class="rs-item">
            <label for="rs-kp-master">掌握 ≥</label>
            <span class="rs-num"><input type="number" id="rs-kp-master" min="0" max="100" step="1" value="80"><i>%</i></span>
          </div>
          <div class="rs-item">
            <label for="rs-kp-weak">未掌握 &lt;</label>
            <span class="rs-num"><input type="number" id="rs-kp-weak" min="0" max="100" step="1" value="60"><i>%</i></span>
          </div>
          <span class="rs-auto">四档：优秀 ≥ <b id="rs-kp-ex-v">90</b>% · 掌握 <b id="rs-kp-range">80% – 90%</b> · 一般 <b id="rs-kp-general">60% – 80%</b> · 未掌握 &lt; <b id="rs-kp-weak-v">60</b>%</span>
        </div>
      </section>

      <!-- 2. 等级设置 -->
      <section class="rs-sec">
        <div class="rs-sec-hd"><h4>等级设置</h4><span>得分率累计口径，各档人数与占比均按此判定</span></div>
        <div class="rs-row">
          <div class="rs-item">
            <label for="rs-ex">优秀 ≥</label>
            <span class="rs-num"><input type="number" id="rs-ex" min="0" max="100" step="1" value="90"><i>%</i></span>
          </div>
          <div class="rs-item">
            <label for="rs-good">良好 ≥</label>
            <span class="rs-num"><input type="number" id="rs-good" min="0" max="100" step="1" value="80"><i>%</i></span>
          </div>
          <div class="rs-item">
            <label for="rs-pass">及格 ≥</label>
            <span class="rs-num"><input type="number" id="rs-pass" min="0" max="100" step="1" value="60"><i>%</i></span>
          </div>
          <div class="rs-item">
            <label for="rs-low">低分 &lt;</label>
            <span class="rs-num"><input type="number" id="rs-low" min="0" max="100" step="1" value="30"><i>%</i></span>
            <label class="rs-check"><input type="checkbox" id="rs-low-inclusive">包含 <b id="rs-low-inc-val">30</b>%</label>
          </div>
        </div>
      </section>

      <!-- 3. 提交率警示值 -->
      <section class="rs-sec">
        <div class="rs-sec-hd"><h4>提交率警示值</h4><span>班级提交率低于该值时，列表行与报告 KPI 转警示色</span></div>
        <div class="rs-row">
          <div class="rs-item">
            <label for="rs-subwarn">低于</label>
            <span class="rs-num"><input type="number" id="rs-subwarn" min="0" max="100" step="1" value="90"><i>%</i></span>
          </div>
          <span class="rs-auto">默认 90%，与班级报告「提交率 &lt; 90% 转警示」一致</span>
        </div>
      </section>
    </div>
    <div class="rs-foot">
      <button type="button" class="btn btn-default" onclick="LP.closeReportSettings()">取消</button>
      <button type="button" class="btn btn-primary" onclick="LP.saveReportSettings()">确定</button>
    </div>
  </div>
</div>

<div id="toast-host"></div>`;

  /* 注入 DOM：内联态不渲染自带顶栏（宿主全局顶栏已提供菜单与角色切换） */
  ROOT.insertAdjacentHTML('afterbegin', (INLINE ? '' : TOPNAV_HTML) + PAGE_HTML + RS_HTML);

  const $ = s => ROOT.querySelector(s);
  const byId = id => ROOT.querySelector('#' + id);

  /* ══════════════════════ 数据层（演示 mock） ══════════════════════ */
  /* status: reviewed=已批阅(回评) / pending=待批阅 / ended=已结束待批阅 */
  const HOMEWORK = [
    {
      id: 'HW-0910-U1', name: 'unit1 单元检测一', type: '校本作业', subject: '英语', module: '单元检测',
      classes: [
        { cls: '71', submitted: 35, total: 35, accuracy: 86.4, time: '2026-09-10 14:32', status: 'reviewed', ebook: true },
        { cls: '72', submitted: 35, total: 35, accuracy: null, time: '2026-09-10 14:31', status: 'pending', ebook: true },
        { cls: '73', submitted: 35, total: 35, accuracy: 88.1, time: '2026-09-10 14:30', status: 'reviewed', ebook: true },
        { cls: '74', submitted: 34, total: 35, accuracy: 84.8, time: '2026-09-10 14:29', status: 'reviewed', ebook: true },
        { cls: '75', submitted: 33, total: 35, accuracy: 81.2, time: '2026-09-10 14:28', status: 'reviewed', ebook: true },
        { cls: '76', submitted: 15, total: 35, accuracy: 79.4, time: '2026-09-10 14:27', status: 'reviewed', ebook: true },
      ]
    },
    {
      /* 化学演示作业：有讲评工作台、班级报告、年级报告（年级入口按权限仅学科组长视角显示），
         无作文题（id 不在 report-data.js 的 RP_ESSAY_HW 里），作文报告入口自动隐藏 */
      id: 'HW-0920-CHE', name: '2026年09月20日化学作业', type: '校本作业', subject: '化学', module: '同步练习',
      classes: [
        { cls: '71', submitted: 35, total: 35, accuracy: 82.6, time: '2026-09-20 16:12', status: 'reviewed', ebook: true },
        { cls: '72', submitted: 34, total: 35, accuracy: 85.3, time: '2026-09-20 16:08', status: 'reviewed', ebook: true },
        { cls: '73', submitted: 35, total: 35, accuracy: 88.7, time: '2026-09-20 16:05', status: 'reviewed', ebook: true },
        { cls: '74', submitted: 33, total: 35, accuracy: 80.4, time: '2026-09-20 15:58', status: 'reviewed', ebook: true },
        { cls: '75', submitted: 35, total: 35, accuracy: null, time: '2026-09-20 15:52', status: 'pending', ebook: true },
        { cls: '76', submitted: 31, total: 35, accuracy: 77.9, time: '2026-09-20 15:46', status: 'reviewed', ebook: true },
      ]
    },
    {
      id: 'TK-001', name: '【通用题卡 001】0813tongyong-批阅', type: '通用题卡', subject: '英语', module: '同步练习',
      classes: [
        { cls: '一班-勿动谢谢', submitted: 1, total: 14, accuracy: 72.0, time: '2026-08-13 14:02', status: 'reviewed' },
      ]
    },
    {
      id: 'TK-000', name: '【通用题卡 000】0812通用题卡不赋分---智批状态', type: '通用题卡', subject: '英语', module: '同步练习',
      classes: [
        { cls: '一班-勿动谢谢', submitted: 1, total: 14, accuracy: 85.0, time: '2026-08-12 17:50', status: 'reviewed' },
      ]
    },
    {
      id: 'HW-DFS', name: '大法师的', type: '在线作业', subject: '日语', module: '专项训练',
      classes: [
        { cls: '日语班', submitted: 0, total: 3, accuracy: null, time: '2026-07-17 23:59', status: 'ended' },
        { cls: '6班-改', submitted: 0, total: 59, accuracy: null, time: '2026-07-17 23:59', status: 'ended' },
        { cls: '一班-勿动谢谢', submitted: 1, total: 14, accuracy: null, time: '2026-07-17 23:59', status: 'ended' },
        { cls: '2班', submitted: 0, total: 67, accuracy: null, time: '2026-07-17 23:59', status: 'ended' },
      ]
    },
    {
      id: 'HW-0706-PHY', name: '2026年07月06日物理作业', type: '自制题卡', subject: '物理', module: '同步练习',
      classes: [
        { cls: '一班-勿动谢谢', submitted: 1, total: 13, accuracy: 91.7, time: '2026-07-06 13:38', status: 'reviewed', ebook: true },
        { cls: '6班-改', submitted: 1, total: 60, accuracy: 58.2, time: '2026-07-06 12:04', status: 'pending', ebook: true },
        { cls: '一班-勿动谢谢', submitted: 1, total: 13, accuracy: 88.3, time: '2026-07-06 10:35', status: 'reviewed', ebook: true },
        { cls: '6班-改', submitted: 1, total: 60, accuracy: null, time: '2026-07-06 10:33', status: 'pending', ebook: true },
      ]
    },
    {
      id: 'HW-0820-EN', name: '2026年08月20日英语作文（读后续写 + 应用文）', type: '校本作业', subject: '英语', module: '作文',
      classes: [
        { cls: '英语作文', submitted: 28, total: 32, accuracy: 79.5, time: '2026-08-20 16:20', status: 'reviewed', ebook: true },
        { cls: '71', submitted: 33, total: 35, accuracy: null, time: '2026-08-20 15:48', status: 'pending', ebook: true },
      ]
    },
    {
      id: 'HW-0818-CN', name: '2026年08月18日语文作文 · 材料作文', type: '校本作业', subject: '语文', module: '作文',
      classes: [
        { cls: '71', submitted: 34, total: 35, accuracy: 78.2, time: '2026-08-18 10:20', status: 'reviewed', ebook: true },
      ]
    },
    {
      /* 学科混排样例：同一份作业含语文材料作文 + 英语应用文 + 英语读后续写三道智批作文题，
         讲评页「作文报告」入口按题切换，模块集随当前题的学科整体变化 */
      id: 'HW-0822-MIX', name: '2026年08月22日周末综合作业', type: '校本作业', subject: '语文 + 英语', module: '作文',
      classes: [
        { cls: '71', submitted: 35, total: 35, accuracy: null, time: '2026-08-22 09:10', status: 'reviewed', ebook: true },
      ]
    },
    {
      id: 'HW-0815-CN', name: '语文周测 · 文言文阅读', type: '自制题卡', subject: '语文', module: '单元检测',
      classes: [
        { cls: '语文作文', submitted: 30, total: 32, accuracy: 68.4, time: '2026-08-15 10:12', status: 'pending', ebook: true },
        { cls: '李腾的班级', submitted: 25, total: 25, accuracy: 74.9, time: '2026-08-15 09:40', status: 'reviewed', ebook: true },
      ]
    },
  ];

  const CLASS_LIST = ['全部班级','李腾的班级','日语班','这个合并','语文作文','物理班','英语作文','哪个服你告诉我','金佑人生','一班-勿动谢谢','2班','5班','6班-改','66班','71','72','73','74','75','76'];
  const TYPE_LIST = ['全部','校本作业','自制题卡','在线作业','通用题卡'];
  const TYPE_TAG = { '校本作业':'tag-blue', '自制题卡':'tag-purple', '在线作业':'tag-orange', '通用题卡':'tag-cyan' };

  /* ══════════════════════ 角色视角（PRD 2.2 权限矩阵） ══════════════════════
     teacher 任课教师 → 整合班级报告 R1（对标与共性已拆解进 m2 / m3 / m4，向最优班学在 m6；隐藏他班明细与教师对比）
     leader  学科组长 → 班级对比报告 R3 / 组长年级报告 R4（全校本学科 · 含灰度净偏离） */
  const ROLES = [
    { k:'teacher', n:'任课教师', desc:'我的班：整合班级报告（R1，讲评清单带最优班对标、知识点分析与错因结构分析带共性归因）' },
    { k:'leader', n:'学科组长', desc:'全年级每个班：班级对比（R3）与年级报告（R4）' },
  ];
  function readRole(){
    const p = new URLSearchParams(location.search).get('role');
    if (p && ROLES.some(r => r.k === p)) return p;
    try { const s = sessionStorage.getItem('hw-role'); if (s && ROLES.some(r => r.k === s)) return s; } catch (e) {}
    return 'teacher';
  }
  const ROLE = readRole();
  function roleName(){ return (ROLES.find(r => r.k === state.role) || ROLES[0]).n; }
  /* 角色透传：teacher 保持 URL 干净，其余附加 role 参数 */
  function withRole(url){
    if (state.role === 'teacher') return url;
    return url + (url.indexOf('?') > -1 ? '&' : '?') + 'role=' + state.role;
  }
  /* 独立页自己的账户菜单切角色 */
  function switchRole(k){
    if (state.role === k) return;
    state.role = k;
    try { sessionStorage.setItem('hw-role', k); } catch (e) {}
    if (!INLINE) {
      try {
        const u = new URL(document.baseURI);
        if (k === 'teacher') u.searchParams.delete('role'); else u.searchParams.set('role', k);
        history.replaceState(null, '', u.href);
      } catch (e) {}
    }
    syncRole();
    render();
    toast('已切换至「' + roleName() + '」视角：' + (ROLES.find(r => r.k === k) || {}).desc);
  }
  /* 内联态角色由宿主账户菜单统一驱动（宿主调用 LP.setRole），不弹 toast（宿主已提示） */
  function setRole(k){
    if (state.role === k) return;
    state.role = k;
    try { sessionStorage.setItem('hw-role', k); } catch (e) {}
    syncRole();
    render();
  }
  function syncRole(){
    ROOT.querySelectorAll('#user-menu [data-role]').forEach(s => {
      const on = s.dataset.role === state.role;
      s.classList.toggle('on', on);
      s.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    const badge = byId('role-badge');
    if (badge) badge.textContent = roleName();
    /* 报告设置入口仅学科组长及以上可见；降为教师时同步收起已打开的弹窗 */
    ROOT.classList.toggle('role-leader', state.role === 'leader');
    if (state.role !== 'leader') closeReportSettings();
  }

  /* ══════════════════════ 未交学生名单（演示 mock） ══════════════════════ */
  /* 班级条目可显式给出 unsub 名单数组；未给出的按「总人数-已交人数」用确定性伪随机姓名补齐，
     保证每次刷新名单稳定、班内不重名（姓名池 30 姓 × 30 名，远大于最大班额 67） */
  const SURNAMES = ['李','王','张','刘','陈','杨','赵','黄','周','吴','徐','孙','胡','朱','高','林','何','郭','马','罗','梁','宋','郑','谢','韩','唐','冯','于','董','萧'];
  const GIVENS = ['子轩','雨欣','浩然','诗涵','宇航','欣怡','俊杰','雨桐','宇泽','佳琪','子墨','梦瑶','晨曦','欣妍','天佑','静怡','致远','思彤','文博','梓萱','昊然','语嫣','鹏飞','雅静','志强','若曦','泽宇','可欣','明轩','紫萱'];
  function seedRand(seed){
    let h = 0;
    for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
    return () => { h = (h * 1103515245 + 12345) >>> 0; return h / 4294967296; };
  }
  function genNames(n, seed){
    const rnd = seedRand(seed), used = new Set(), names = [];
    while (names.length < n){
      const nm = SURNAMES[Math.floor(rnd() * SURNAMES.length)] + GIVENS[Math.floor(rnd() * GIVENS.length)];
      if (!used.has(nm)) { used.add(nm); names.push(nm); }
    }
    return names;
  }
  HOMEWORK.forEach(hw => hw.classes.forEach(c => {
    if (c.total > c.submitted) c.unsub = c.unsub || genNames(c.total - c.submitted, hw.id + '|' + c.cls);
  }));

  /* ══════════════════════ 状态 ══════════════════════ */
  const state = { type:'全部', cls:'全部班级', subject:'', module:'', kw:'', sortDir:'desc', role:ROLE, openSet:new Set(['HW-0910-U1']) };

  /* ══════════════════════ 工具函数 ══════════════════════ */
  function toast(msg, type){
    const host = byId('toast-host');
    if (!host) return;
    const el = document.createElement('div');
    el.className = 'toast ' + (type || 'ok');
    el.innerHTML = '<span class="ic">' + (type === 'warn' ? '●' : '✓') + '</span><span>' + msg + '</span>';
    host.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; setTimeout(() => el.remove(), 300); }, 2200);
  }
  /* 比率分档：>=85 绿 / >=70 蓝 / >=50 橙 / <50 红 */
  function rateLevel(p){ return p >= 85 ? 'lv-success' : p >= 70 ? 'lv-normal' : p >= 50 ? 'lv-warn' : 'lv-danger'; }
  /* 提交率：已交/未交数字 + 渐变进度条 + 百分比（四档着色） */
  function submHtml(pct, sub, unsubNames){
    const lv = rateLevel(pct);
    const unsub = unsubNames.length;
    /* 未交数字：有名单时渲染为可悬浮查看名单的交互元素 */
    const unsubEl = unsub > 0
      ? '<span class="unsub-n" data-names="' + esc(unsubNames.join(',')) + '">' + unsub + '</span>'
      : '<span title="未交人数">' + unsub + '</span>';
    return '<div class="subm" role="img" aria-label="提交率 ' + pct.toFixed(1) + '%">'
      + '<span class="frac"><span title="已交人数">' + sub + '</span>/' + unsubEl + '</span>'
      + '<span class="bar"><i style="width:' + Math.min(pct,100) + '%"></i></span>'
      + '<span class="pct ' + lv + '">' + pct.toFixed(1) + '%</span>'
      + '</div>';
  }
  /* 得分率：四档底色 pill，仅数字 */
  function accPillHtml(p){
    if (p === null || p === undefined) return '<span class="acc-pill lv-none-pill" title="批阅完成后生成得分率">批阅后生成</span>';
    return '<span class="acc-pill ' + rateLevel(p) + '" title="得分率 ' + p.toFixed(1) + '%">' + p.toFixed(1) + '%</span>';
  }
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

  /* ══════════════════════ 组级汇总计算 ══════════════════════ */
  function summarize(hw){
    let sub = 0, tot = 0, accW = 0, accN = 0, pending = 0, latest = '';
    hw.classes.forEach(c => {
      sub += c.submitted; tot += c.total;
      if (c.accuracy !== null && c.submitted > 0) { accW += c.accuracy * c.submitted; accN += c.submitted; }
      if (c.status === 'pending' || c.status === 'ended') pending++;
      if (c.time > latest) latest = c.time;
    });
    return {
      clsCount: hw.classes.length,
      subRate: tot ? sub / tot * 100 : 0,
      sub, tot,
      avgAcc: accN ? accW / accN : null,
      pending, latest
    };
  }

  /* ══════════════════════ 渲染 ══════════════════════ */
  function filtered(){
    return HOMEWORK.map(hw => {
      let cls = hw.classes;
      if (state.cls !== '全部班级') cls = cls.filter(c => c.cls === state.cls);
      return { hw, cls };
    }).filter(({ hw, cls }) => {
      if (!cls.length) return false;
      if (state.type !== '全部' && hw.type !== state.type) return false;
      if (state.subject && hw.subject !== state.subject) return false;
      if (state.module && hw.module !== state.module) return false;
      if (state.kw && !hw.name.toLowerCase().includes(state.kw.toLowerCase()) && !hw.id.toLowerCase().includes(state.kw.toLowerCase())) return false;
      return true;
    });
  }

  function clsRowHtml(hw, c){
    const rate = c.total ? c.submitted / c.total * 100 : 0;
    const timeHtml = c.status === 'ended'
      ? '<span class="ended">已结束 ' + esc(c.time) + '</span>'
      : '<span class="lb">提交于</span>' + esc(c.time);
    /* 操作入口：待批阅/已结束 → 批阅（橙色待办）；已批阅 → 回评 */
    const mainAct = (c.status === 'reviewed')
      ? '<button class="act" onclick="LP.actOn(\'' + hw.id + '\',\'' + esc(c.cls) + '\',\'回评\')">回评</button>'
      : '<button class="act todo" onclick="LP.actOn(\'' + hw.id + '\',\'' + esc(c.cls) + '\',\'批阅\')">批阅</button>';
    const third = c.ebook
      ? '<button class="act" onclick="LP.actOn(\'' + hw.id + '\',\'' + esc(c.cls) + '\',\'电子作业本\')">电子作业本</button>'
      : '<div class="more-box"><button class="act" onclick="LP.toggleMore(event,this)">更多 ▾</button>'
        + '<div class="more-menu">'
        + '<div class="mi" onclick="LP.actOn(\'' + hw.id + '\',\'' + esc(c.cls) + '\',\'导出成绩单\')">导出成绩单</div>'
        + '<div class="mi" onclick="LP.actOn(\'' + hw.id + '\',\'' + esc(c.cls) + '\',\'催交提醒\')">催交提醒</div>'
        + '<div class="mi danger" onclick="LP.actOn(\'' + hw.id + '\',\'' + esc(c.cls) + '\',\'删除任务\')">删除任务</div>'
        + '</div></div>';
    return '<div class="cls-row">'
      + '<div><span class="cls-pill">' + esc(c.cls) + '</span></div>'
      + '<div>' + submHtml(rate, c.submitted, c.unsub || []) + '</div>'
      + '<div class="acc-cell"><span class="lb">得分率</span>' + accPillHtml(c.accuracy) + '</div>'
      + '<div class="t-cell">' + timeHtml + '</div>'
      + '<div class="sub-acts">' + mainAct
      + '<span class="act-sep"></span><button class="act" onclick="LP.actOn(\'' + hw.id + '\',\'' + esc(c.cls) + '\',\'查看详情\')">查看详情</button>'
      + '<span class="act-sep"></span>' + third
      + '<span class="act-sep"></span><button class="act" onclick="LP.actOn(\'' + hw.id + '\',\'' + esc(c.cls) + '\',\'班级报告\')">班级报告</button>'
      + '</div></div>';
  }

  const VISIBLE_ROWS = 2; /* 卡片收起态默认展示的班级行数 */
  function cardHtml(hw, cls){
    const sum = summarize({ classes: cls });
    const open = state.openSet.has(hw.id);
    const tagCls = TYPE_TAG[hw.type] || 'tag-gray';
    const needToggle = cls.length > VISIBLE_ROWS;
    const rows = (open || !needToggle) ? cls : cls.slice(0, VISIBLE_ROWS);
    const pendingHtml = sum.pending
      ? '<span class="pending-badge"><span class="dot"></span>' + sum.pending + ' 班待批阅</span>' : '';
    /* 年级入口仅组长渲染：年级对照信息已拆解进班级报告各模块（见 PRD CR-01 / CR-04 / CR-05 / CR-06 / CR-09），教师不设列表级入口。
       用独立变量装配，不再在三元表达式里拼串（旧写法会把数字当成 HTML 注入） */
    const leaderEntry = state.role === 'leader'
      ? '<button class="act" onclick="LP.actOn(\'' + hw.id + '\',null,\'年级报告\')" title="组长视角：本学科全年级 R4 报告（含共性薄弱、结论汇总）">年级报告</button>'
      : '';
    const accMeta = sum.avgAcc === null
      ? '<b class="lv-none">—</b>'
      : '<b class="' + rateLevel(sum.avgAcc) + '">' + sum.avgAcc.toFixed(1) + '%</b>';
    return '<div class="hw-card' + (open ? ' open' : '') + '" data-id="' + hw.id + '">'
      + '<div class="card-head">'
      +   '<div class="ch-row1"><span class="ch-name">' + esc(hw.name) + '</span>'
      +     '<span class="tag ' + tagCls + '">' + hw.type + '</span>'
      +     '<span class="tag tag-gray">' + hw.subject + '</span>'
      +     '<span class="ch-side">' + pendingHtml + leaderEntry + '</span>'
      +   '</div>'
      +   '<div class="ch-meta">'
      +     '<span>共 ' + sum.clsCount + ' 个班</span><span class="sep">|</span>'
      +     '<span>整体提交率 <b class="' + rateLevel(sum.subRate) + '">' + sum.subRate.toFixed(1) + '%</b></span><span class="sep">|</span>'
      +     '<span>平均得分率 ' + accMeta + '</span>'
      +   '</div>'
      + '</div>'
      + '<div class="cls-rows">' + rows.map(c => clsRowHtml(hw, c)).join('') + '</div>'
      + (needToggle
        ? '<div class="card-expand"><button class="expand-btn" data-expand="' + hw.id + '" aria-expanded="' + open + '">'
          + (open ? '收起' : '展开全部 ' + cls.length + ' 个班')
          + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 9l6 6 6-6"/></svg>'
          + '</button></div>'
        : '')
      + '</div>';
  }

  function render(){
    hideUnsubTip();
    const rows = filtered();
    rows.sort((a, b) => {
      const la = summarize({ classes: a.cls }).latest, lb = summarize({ classes: b.cls }).latest;
      const cmp = la < lb ? -1 : la > lb ? 1 : 0;
      return state.sortDir === 'desc' ? -cmp : cmp;
    });
    $('#hw-list').innerHTML = rows.map(({ hw, cls }) => cardHtml(hw, cls)).join('');
    $('#empty').classList.toggle('show', !rows.length);
    const clsTotal = rows.reduce((n, r) => n + r.cls.length, 0);
    const pendTotal = rows.reduce((n, r) => n + summarize({ classes: r.cls }).pending, 0);
    $('#sort-stats').innerHTML = '共 <b style="color:var(--text)">' + rows.length + '</b> 份作业 · <b style="color:var(--text)">' + clsTotal + '</b> 个班级任务'
      + (pendTotal ? ' · <span style="color:#d46b08">' + pendTotal + ' 个班级待批阅</span>' : '');
    $('#page-ft').innerHTML = rows.length
      ? '<span class="total">共 ' + rows.length + ' 份作业</span>'
        + '<span class="pg dis">上一页</span><span class="pg on">1</span><span class="pg dis">下一页</span>'
      : '';
    syncToggleAllBtn(rows);
  }

  /* ══════════════════════ 展开 / 收起 ══════════════════════ */
  function toggleGroup(id){
    state.openSet.has(id) ? state.openSet.delete(id) : state.openSet.add(id);
    render();
  }
  function syncToggleAllBtn(rows){
    const expandable = rows.filter(r => r.cls.length > VISIBLE_ROWS);
    const allOpen = expandable.length > 0 && expandable.every(r => state.openSet.has(r.hw.id));
    $('#toggle-all-txt').textContent = allOpen ? '全部收起' : '全部展开';
  }
  $('#btn-toggle-all').addEventListener('click', () => {
    const expandable = filtered().filter(r => r.cls.length > VISIBLE_ROWS);
    const allOpen = expandable.length > 0 && expandable.every(r => state.openSet.has(r.hw.id));
    expandable.forEach(r => allOpen ? state.openSet.delete(r.hw.id) : state.openSet.add(r.hw.id));
    render();
  });

  /* 事件代理：卡片底部展开按钮（button 原生支持键盘） */
  $('#hw-list').addEventListener('click', e => {
    const btn = e.target.closest('[data-expand]');
    if (btn) toggleGroup(btn.dataset.expand);
  });

  /* ══════════════════════ 未交学生名单悬浮浮层 ══════════════════════ */
  const unsubTip = document.createElement('div');
  unsubTip.className = 'unsub-tip';
  unsubTip.innerHTML = '<span class="arr"></span><div class="tt"></div><div class="names"></div>';
  /* 挂在列表根元素内（内联态即宿主 #wb-pane-list 内），与列表同显隐、共用 .lp-root 样式作用域 */
  ROOT.appendChild(unsubTip);
  let tipTimer;
  function showUnsubTip(anchor){
    const names = (anchor.dataset.names || '').split(',');
    if (!names.length) return;
    clearTimeout(tipTimer);
    tipTimer = setTimeout(() => {
      unsubTip.querySelector('.tt').innerHTML = '未交学生 <b>' + names.length + '</b> 人';
      unsubTip.querySelector('.names').innerHTML = names.map(n => '<span class="nm">' + esc(n) + '</span>').join('');
      unsubTip.classList.add('show');
      /* 先显示后测量尺寸，再做视口边缘防溢出定位 */
      const r = anchor.getBoundingClientRect();
      const tw = unsubTip.offsetWidth, th = unsubTip.offsetHeight;
      let x = r.left + r.width / 2 - tw / 2;
      x = Math.max(8, Math.min(x, window.innerWidth - tw - 8));
      let up = false;
      if (r.top - th - 12 >= 8) up = true;
      unsubTip.style.left = x + 'px';
      unsubTip.style.top = (up ? r.top - th - 12 : r.bottom + 12) + 'px';
      unsubTip.classList.toggle('tip-up', up);
    }, 120);
  }
  function hideUnsubTip(){ clearTimeout(tipTimer); unsubTip.classList.remove('show'); }
  /* hover 事件代理：进入未交数字显示，移出隐藏 */
  $('#hw-list').addEventListener('mouseover', e => {
    const n = e.target.closest('.unsub-n');
    if (n) showUnsubTip(n);
  });
  $('#hw-list').addEventListener('mouseout', e => {
    const n = e.target.closest('.unsub-n');
    if (n && !n.contains(e.relatedTarget)) hideUnsubTip();
  });
  /* 触屏设备：点击未交数字切换显示 */
  $('#hw-list').addEventListener('click', e => {
    const n = e.target.closest('.unsub-n');
    if (n) { e.stopPropagation(); showUnsubTip(n); }
  });
  document.addEventListener('click', e => { if (!e.target.closest('.unsub-n')) hideUnsubTip(); });
  window.addEventListener('scroll', hideUnsubTip, true);
  window.addEventListener('resize', hideUnsubTip);

  /* 排序：最近提交时间 升/降序切换 */
  $('#sort-time').addEventListener('click', () => {
    state.sortDir = state.sortDir === 'desc' ? 'asc' : 'desc';
    $('#sort-ic').innerHTML = state.sortDir === 'desc'
      ? '<path d="M12 5v13M7 12l5 5 5-5"/>' : '<path d="M12 19V6M7 12l5-5 5 5"/>';
    render();
  });

  /* ══════════════════════ 操作入口（按角色路由到 R1~R4） ══════════════════════ */
  /* 4.0：班级行「查看详情」→ 讲评试卷（带 hw 参数：讲评页据此识别作业，含作文题则显示「作文报告」入口）。
     内联态：同文档直接调用宿主导航 window.__wbNav（原 iframe postMessage rp-nav 的直连版），
     不改宿主地址栏；独立页仍走整页跳转 */
  function lpNav(url){
    if (INLINE) {
      let u;
      try { u = new URL(url, document.baseURI); } catch (e) { return; }
      const roleP = u.searchParams.get('role');
      const m = {
        type: 'rp-nav',
        to: u.searchParams.get('wb') || 'workbench',
        anchor: u.searchParams.get('anchor') || (u.hash ? u.hash.slice(1) : '')
      };
      /* 仅在 URL 明确携带 hw / cls / role 时透传：不带 role 表示沿用宿主当前身份，避免降级组长 */
      if (u.searchParams.has('hw')) m.hw = u.searchParams.get('hw') || '';
      if (u.searchParams.has('cls')) m.cls = u.searchParams.get('cls') || '';
      if (roleP === 'leader' || roleP === 'teacher') m.role = roleP;
      if (typeof window.__wbNav === 'function') window.__wbNav(m);
      return;
    }
    location.href = url;
  }
  function goLecture(hwId){
    /* 独立页同样透传当前角色（teacher 不带 role 参数保持 URL 干净） */
    lpNav(withRole('index.html?hw=' + encodeURIComponent(hwId)));
  }

  function actOn(hwId, cls, act){
    closeMoreMenus();
    const hw = HOMEWORK.find(h => h.id === hwId);
    const name = hw ? hw.name : hwId;
    const suffix = cls ? ' · ' + cls : '';
    if (act === '批阅') toast('进入批阅：' + name + suffix, 'warn');
    else if (act === '回评') toast('打开回评：' + name + suffix);
    /* 4.0：班级级「查看详情」→ 打开该作业的讲评试卷页 */
    else if (act === '查看详情') goLecture(hwId);
    else if (act === '班级报告') {
      /* R1 教师·班级单次报告 / R3 组长·班级对比报告；仅已批阅（含得分率）的班级可生成 */
      const entry = hw && hw.classes.find(c => c.cls === cls);
      if (entry && entry.status === 'reviewed' && entry.accuracy !== null) {
        /* 4.0：讲评页同页 tab 打开班级报告（index.html?wb=class，R1/R3 由 role 控制） */
        lpNav(withRole('index.html?wb=class&hw=' + encodeURIComponent(hwId) + '&cls=' + encodeURIComponent(cls)));
      } else {
        toast('班级报告：批阅完成后生成' + suffix, 'warn');
      }
    }
    else if (act === '年级报告') {
      /* 列表已不为教师渲染年级入口（见 hwCardHtml）；组长保留完整 R4 年级报告。
         教师分支保留为兜底：若由宿主或其他路径触发，仍统一进入整合班级报告 m3（知识点分析与共性归因） */
      const reviewed = hw && hw.classes.some(c => c.status === 'reviewed' && c.accuracy !== null);
      if (!reviewed){ toast('年级报告：暂无已批阅班级，无法生成' + suffix, 'warn'); return; }
      if (state.role === 'leader') {
        lpNav(withRole('index.html?wb=grade&hw=' + encodeURIComponent(hwId)));
      } else {
        const target = hw.classes.find(c => c.cls === state.cls && c.status === 'reviewed' && c.accuracy !== null)
          || hw.classes.find(c => c.status === 'reviewed' && c.accuracy !== null);
        lpNav('index.html?wb=class&hw=' + encodeURIComponent(hwId) + '&cls=' + encodeURIComponent(target.cls) + '&anchor=m3');
      }
    }
    else if (act === '删除任务') toast('演示原型：删除需二次确认，未接入', 'warn');
    else toast(act + '：' + name + suffix);
  }
  function toggleMore(ev, btn){
    ev.stopPropagation();
    const menu = btn.nextElementSibling;
    const willOpen = !menu.classList.contains('open');
    closeMoreMenus();
    if (willOpen) menu.classList.add('open');
  }
  function closeMoreMenus(){ ROOT.querySelectorAll('.more-menu.open').forEach(m => m.classList.remove('open')); }
  document.addEventListener('click', closeMoreMenus);

  /* ══════════════════════ 筛选控件初始化 ══════════════════════ */
  /* 作业类型 tabs */
  function renderTypeTabs(){
    const counts = {};
    HOMEWORK.forEach(hw => { counts[hw.type] = (counts[hw.type] || 0) + 1; });
    $('#f-type').innerHTML = TYPE_LIST.map(t => {
      const n = t === '全部' ? HOMEWORK.length : (counts[t] || 0);
      return '<div class="tab' + (state.type === t ? ' on' : '') + '" data-type="' + t + '">' + t + '<span class="n">(' + n + ')</span></div>';
    }).join('');
  }
  $('#f-type').addEventListener('click', e => {
    const tab = e.target.closest('.tab');
    if (!tab) return;
    state.type = tab.dataset.type;
    renderTypeTabs(); render();
  });

  /* 任教班级 chips */
  $('#f-class').innerHTML = CLASS_LIST.map(c =>
    '<span class="chip' + (state.cls === c ? ' on' : '') + '" data-cls="' + esc(c) + '">' + esc(c) + '</span>'
  ).join('');
  $('#f-class').addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    state.cls = chip.dataset.cls;
    ROOT.querySelectorAll('#f-class .chip').forEach(c => c.classList.toggle('on', c === chip));
    render();
  });

  /* 年级 seg */
  $('#f-grade').addEventListener('click', e => {
    const s = e.target.closest('span');
    if (!s) return;
    ROOT.querySelectorAll('#f-grade span').forEach(x => x.classList.toggle('on', x === s));
    toast('演示原型：年级切换后重新拉取作业列表');
  });

  /* 下拉 + 搜索 */
  $('#f-subject').addEventListener('change', e => { state.subject = e.target.value; render(); });
  $('#f-module').addEventListener('change', e => { state.module = e.target.value; render(); });
  let kwTimer;
  $('#f-kw').addEventListener('input', e => {
    clearTimeout(kwTimer);
    kwTimer = setTimeout(() => { state.kw = e.target.value.trim(); render(); }, 180);
  });

  /* ══════════════════════ 账户下拉（仅 list.html 独立页；内联态由宿主全局账户菜单驱动） ══════════════════════ */
  const userWrap = byId('user-wrap'), userBtn = byId('user-btn'), userMenu = byId('user-menu');
  function setUserMenu(open){
    if (!userBtn || !userMenu) return;
    userMenu.classList.toggle('open', open);
    userBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open){
      const cur = userMenu.querySelector('.um-item.on');
      if (cur) cur.focus();
    }
  }
  if (userBtn && userMenu){
    userBtn.addEventListener('click', e => { e.stopPropagation(); setUserMenu(!userMenu.classList.contains('open')); });
    userBtn.addEventListener('keydown', e => { if (e.key === 'ArrowDown'){ e.preventDefault(); setUserMenu(true); } });
    document.addEventListener('click', e => { if (userWrap && !userWrap.contains(e.target)) setUserMenu(false); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && userMenu.classList.contains('open')){ setUserMenu(false); userBtn.focus(); }
    });
    userMenu.addEventListener('click', e => {
      const it = e.target.closest('.um-item');
      if (!it) return;
      if (it.dataset.role){
        if (it.dataset.role === state.role) toast('当前已是「' + roleName() + '」视角');
        else switchRole(it.dataset.role);
        setUserMenu(false);
        return;
      }
      const act = it.dataset.act;
      if (act === 'profile') toast('演示原型：个人设置未接入','warn');
      else if (act === 'logout') toast('演示原型：退出登录未接入','warn');
      setUserMenu(false);
    });
  }

  /* ══════════════════════ 报告设置（仅学科组长及以上；全校统一口径） ══════════════════════
     三组口径供班级/年级报告共用：知识点掌握率档位（四档：优秀 / 掌握 / 一般 / 未掌握）、等级四档、提交率警示值。
     本页为演示数据，保存后仅写入会话配置并提示，列表卡片不按新阈值重算。 */
  const RS_KEY = 'hw-report-settings-v1';
  const RS_DEFAULTS = {
    kpEx: 90, kpMaster: 80, kpWeak: 60,
    ex: 90, good: 80, pass: 60, low: 30, lowInclusive: false,
    subWarn: 90
  };
  let reportSettings = Object.assign({}, RS_DEFAULTS);
  try {
    const raw = sessionStorage.getItem(RS_KEY);
    if (raw) reportSettings = Object.assign(reportSettings, JSON.parse(raw) || {});
  } catch (e) {}

  const RS_FIELDS = [
    ['rs-kp-ex','kpEx'], ['rs-kp-master','kpMaster'], ['rs-kp-weak','kpWeak'],
    ['rs-ex','ex'], ['rs-good','good'], ['rs-pass','pass'], ['rs-low','low'],
    ['rs-subwarn','subWarn']
  ];

  function openReportSettings(){
    if (state.role !== 'leader'){ toast('仅学科组长及以上可设置全校报告口径', 'warn'); return; }
    /* 旧会话配置可能缺少新增端点（如 kpEx），缺失时保留弹窗里的默认值 */
    RS_FIELDS.forEach(([id, key]) => {
      const el = byId(id);
      if (el && reportSettings[key] != null) el.value = reportSettings[key];
    });
    const inc = byId('rs-low-inclusive');
    if (inc) inc.checked = !!reportSettings.lowInclusive;
    syncRsDerived();
    const mask = byId('rsMask');
    if (!mask) return;
    mask.classList.add('open');
    mask.setAttribute('aria-hidden', 'false');
    const first = byId('rs-kp-master');
    if (first) setTimeout(() => first.focus(), 30);
  }

  function closeReportSettings(){
    const mask = byId('rsMask');
    if (!mask) return;
    mask.classList.remove('open');
    mask.setAttribute('aria-hidden', 'true');
  }

  /* 派生态：掌握率四档区间自动成对、低分运算符与包含值 */
  function syncRsDerived(){
    const read = id => { const el = byId(id); return el && el.value !== '' ? Number(el.value) : NaN; };
    const ex = read('rs-kp-ex'), master = read('rs-kp-master'), weak = read('rs-kp-weak');
    const setTxt = (id, txt) => { const el = byId(id); if (el) el.textContent = txt; };
    setTxt('rs-kp-ex-v', Number.isFinite(ex) ? String(ex) : '—');
    setTxt('rs-kp-weak-v', Number.isFinite(weak) ? String(weak) : '—');
    setTxt('rs-kp-range', (Number.isFinite(master) && Number.isFinite(ex)) ? (master + '% – ' + ex + '%') : '—');
    setTxt('rs-kp-general', (Number.isFinite(master) && Number.isFinite(weak)) ? (weak + '% – ' + master + '%') : '—');

    const inc = byId('rs-low-inclusive');
    const lowLb = ROOT.querySelector('label[for="rs-low"]');
    if (lowLb) lowLb.textContent = '低分 ' + (inc && inc.checked ? '≤' : '<');
    const lowVal = byId('rs-low');
    const incVal = byId('rs-low-inc-val');
    if (incVal && lowVal) incVal.textContent = lowVal.value === '' ? '—' : lowVal.value;
  }

  function saveReportSettings(){
    if (state.role !== 'leader'){ toast('仅学科组长及以上可设置全校报告口径', 'warn'); return; }
    const read = id => { const el = byId(id); return el ? Number(el.value) : NaN; };
    const next = {
      kpEx: read('rs-kp-ex'), kpMaster: read('rs-kp-master'), kpWeak: read('rs-kp-weak'),
      ex: read('rs-ex'), good: read('rs-good'), pass: read('rs-pass'), low: read('rs-low'),
      lowInclusive: !!(byId('rs-low-inclusive') || {}).checked,
      subWarn: read('rs-subwarn')
    };
    const nums = Object.keys(next).filter(k => k !== 'lowInclusive').map(k => next[k]);
    if (nums.some(v => !Number.isFinite(v) || v < 0 || v > 100)){ toast('各项阈值请填写 0–100 之间的数值', 'warn'); return; }
    if (next.kpMaster <= next.kpWeak){ toast('知识点档位需满足：未掌握阈值 < 掌握阈值', 'warn'); return; }
    if (next.kpEx <= next.kpMaster){ toast('知识点档位需满足：优秀阈值 > 掌握阈值', 'warn'); return; }
    if (!(next.ex > next.good && next.good > next.pass && next.pass > next.low)){
      toast('等级阈值需从高到低：优秀 > 良好 > 及格 > 低分', 'warn'); return;
    }

    reportSettings = next;
    try { sessionStorage.setItem(RS_KEY, JSON.stringify(next)); } catch (e) {}
    closeReportSettings();
    toast('全校口径已更新：等级 ' + next.ex + '/' + next.good + '/' + next.pass + '/' + next.low
      + ' · 知识点四档 ' + next.kpEx + '/' + next.kpMaster + '/' + next.kpWeak + ' · 提交率警示 ' + next.subWarn + '%（演示数据未按新口径重算）');
  }

  /* 输入实时联动 + 遮罩点击关闭 + Esc */
  (function initReportSettings(){
    const mask = byId('rsMask');
    if (!mask) return;
    mask.addEventListener('click', e => { if (e.target === mask) closeReportSettings(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && mask.classList.contains('open')) closeReportSettings();
    });
    ['rs-kp-master','rs-kp-weak','rs-la','rs-lb','rs-lc','rs-low'].forEach(id => {
      const el = byId(id);
      if (el) el.addEventListener('input', syncRsDerived);
    });
    const inc = byId('rs-low-inclusive');
    if (inc) inc.addEventListener('change', syncRsDerived);
  })();

  /* ══════════════════════ 独立页顶栏交互（内联态不渲染，宿主全局顶栏接管） ══════════════════════ */
  if (!INLINE) {
    const gmenu = byId('global-menu');
    if (gmenu) {
      gmenu.addEventListener('click', e => {
        const it = e.target.closest('.menu-item');
        if (!it || it.classList.contains('on')) return;
        toast('演示原型：' + it.textContent.trim() + ' 模块未接入，4.0 仅覆盖作业列表与讲评试卷');
      });
    }
    const navIco = ROOT.querySelector('.topnav .nav-ico');
    if (navIco) navIco.addEventListener('click', () => toast('演示原型：应用中心未接入', 'warn'));
  }

  /* ══════════════════════ 启动 ══════════════════════ */
  renderTypeTabs();
  syncRole();
  render();

  /* ══════════════════════ 宿主接口（同文档内联态） ══════════════════════
     - LP.setRole：宿主账户菜单切角色时同步列表（重渲染组长入口 / 报告设置入口）
     - LP.onShow：宿主切入列表视图时收尾浮层（未交名单 / 更多菜单）并按当前角色对齐 */
  window.LP = {
    toast: toast,
    actOn: actOn,
    toggleMore: toggleMore,
    lpNav: lpNav,
    openReportSettings: openReportSettings,
    closeReportSettings: closeReportSettings,
    saveReportSettings: saveReportSettings,
    setRole: setRole,
    onShow: function (role) {
      if (role === 'leader' || role === 'teacher') setRole(role);
      hideUnsubTip();
      closeMoreMenus();
      syncRole();
    }
  };
})();
