/* NOVA Dental admin layout — essential clinic features with a refined, responsive workspace. */
(() => {
  const $ = (id) => document.getElementById(id);
  const dashboard = $('dashboardSection');
  if (!dashboard) return;

  const css = `
    :root{--nova-ink:#182f35;--nova-muted:#718187;--nova-line:#e5eceb;--nova-bg:#f5f8f7;--nova-teal:#176d70;--nova-teal-dark:#124f54;--nova-mint:#e7f2ef;--nova-gold:#c5a56a;--nova-card:#fff}
    body{background:var(--nova-bg);color:var(--nova-ink);font-family:"Noto Sans Arabic","Segoe UI",system-ui,sans-serif}
    .topbar{background:rgba(255,255,255,.94);border-bottom:1px solid var(--nova-line);box-shadow:0 3px 18px rgba(20,55,58,.035)}
    .topbar-inner{max-width:1600px;min-height:76px;padding:12px clamp(16px,3vw,42px)}
    .brand{font-size:21px;letter-spacing:.025em;color:var(--nova-ink)}.brand span{color:var(--nova-teal)}
    .subtitle{color:var(--nova-muted);font-size:11px}
    main{max-width:1600px;margin:0 auto;padding:24px clamp(12px,2.8vw,40px) 50px}
    #dashboardSection{min-width:0}
    .nova-shell{display:grid;grid-template-columns:248px minmax(0,1fr);gap:24px;align-items:start;direction:rtl}
    .nova-sidebar{position:sticky;top:96px;min-height:calc(100vh - 120px);padding:20px 14px;background:linear-gradient(165deg,#174e52,#123d43);border-radius:22px;color:#eff8f6;box-shadow:0 18px 42px rgba(17,65,69,.14)}
    .nova-side-brand{padding:5px 12px 22px;border-bottom:1px solid rgba(255,255,255,.13);margin-bottom:18px}
    .nova-side-brand strong{display:block;font-size:20px;letter-spacing:.06em}.nova-side-brand strong span{color:#d6bd8b}
    .nova-side-brand small{display:block;margin-top:5px;color:#b7d0ce;font-size:9px;letter-spacing:.16em;direction:ltr;text-align:right}
    .nova-nav-label{padding:8px 12px;color:#9dbfbc;font-size:10px;font-weight:800;letter-spacing:.08em}
    .nova-nav{display:grid;gap:5px}
    .nova-nav button{width:100%;display:flex;align-items:center;gap:12px;border:0;border-radius:12px;background:transparent;color:#d8e9e7;text-align:right;padding:12px 13px;font:600 13px inherit;cursor:pointer;transition:background .18s,color .18s,transform .18s}
    .nova-nav button:hover{background:rgba(255,255,255,.09);color:#fff;transform:translateX(-2px)}
    .nova-nav button.active{background:#f4f8f5;color:#174f53;box-shadow:0 7px 18px rgba(0,0,0,.09)}
    .nova-nav-icon{width:27px;height:27px;display:grid;place-items:center;border-radius:9px;background:rgba(255,255,255,.1);font-size:14px;flex:0 0 27px}
    .nova-nav button.active .nova-nav-icon{background:var(--nova-mint);color:var(--nova-teal)}
    .nova-sidebar-foot{position:static;margin:24px 8px 0;color:#a8c6c3;font-size:10px;line-height:1.8}
    .nova-workspace{min-width:0}
    .nova-toolbar{display:flex;align-items:center;justify-content:space-between;gap:16px;margin:0 0 22px;padding:4px 2px 20px;border-bottom:1px solid var(--nova-line)}
    .nova-toolbar h1{margin:0;color:var(--nova-ink);font-size:clamp(23px,2.5vw,31px);font-weight:800;letter-spacing:-.04em}
    .nova-toolbar p{margin:6px 0 0;color:var(--nova-muted);font-size:12px}
    .nova-toolbar .admin-eyebrow{display:block;color:#9b8253;font-size:9px;font-weight:800;letter-spacing:.16em;margin-bottom:7px;direction:ltr;text-align:right}
    .nova-toolbar-actions{display:flex;gap:8px;align-items:center}
    .nova-toolbar-actions .btn{min-height:41px;border-radius:11px;padding-inline:15px;white-space:nowrap}
    .btn{background:var(--nova-teal);border-radius:11px;box-shadow:none;transition:background .18s,transform .18s,box-shadow .18s}
    .btn:hover{background:var(--nova-teal-dark);transform:translateY(-1px);box-shadow:0 7px 16px rgba(23,109,112,.14)}
    .btn-light{background:#edf4f2;color:#28565a}.btn-light:hover{background:#e1eeeb;color:#174f53}
    .btn-green{background:#278064}.btn-red{background:#b75d55}
    .nova-overview{display:grid;gap:18px}
    .nova-welcome{position:relative;overflow:hidden;display:flex;justify-content:space-between;align-items:center;gap:20px;padding:25px 28px;border-radius:20px;background:linear-gradient(112deg,#174e52,#216f70);color:#fff;box-shadow:0 14px 30px rgba(23,91,94,.13)}
    .nova-welcome:after{content:"";position:absolute;width:250px;height:250px;border:1px solid rgba(255,255,255,.11);border-radius:50%;left:-85px;top:-150px;box-shadow:0 0 0 26px rgba(255,255,255,.025),0 0 0 54px rgba(255,255,255,.02)}
    .nova-welcome small{display:block;color:#c2dbd7;font-size:10px;letter-spacing:.12em;direction:ltr;text-align:right}
    .nova-welcome h2{margin:8px 0 5px;font-size:23px;color:#fff}.nova-welcome p{margin:0;color:#d2e4e1;font-size:12px}
    .nova-welcome-date{z-index:1;white-space:nowrap;padding:10px 13px;border:1px solid rgba(255,255,255,.2);border-radius:12px;color:#e5efed;font-size:11px}
    .stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:13px;margin:0}
    .stat{position:relative;overflow:hidden;padding:20px 19px;background:var(--nova-card);border:1px solid var(--nova-line);border-radius:17px;box-shadow:0 7px 22px rgba(21,57,60,.035)}
    .stat:after{content:"";position:absolute;left:-23px;bottom:-35px;width:95px;height:95px;border:1px solid #e8f0ed;border-radius:50%}
    .stat strong{display:block;margin-bottom:7px;color:var(--nova-ink);font-size:30px;font-weight:800;line-height:1.2}
    .stat span{color:var(--nova-muted);font-size:11px}
    .stat.today,.stat.pending,.stat.confirmed,.stat.unscheduled{border-top:1px solid var(--nova-line);border-inline-start:3px solid var(--nova-teal)}
    .stat.pending{border-inline-start-color:#c69a50}.stat.confirmed{border-inline-start-color:#39866c}.stat.unscheduled{border-inline-start-color:#8b9ca0}
    .section-panel,.manual-form,.appointment,.record-card{background:#fff;border:1px solid var(--nova-line);border-radius:17px;box-shadow:0 7px 22px rgba(21,57,60,.03)}
    .section-panel{padding:21px;margin-top:0;margin-bottom:15px}.manual-form{padding:21px;margin:0 0 17px}.appointment{padding:19px}.patient-row{border:1px solid var(--nova-line);border-radius:13px;background:#fff}.patient-detail,.schedule-box,.notes,.report-stat{background:#f3f8f6}
    input,select,textarea{border-color:#dce7e4;background:#fff;border-radius:11px;min-height:45px}input:focus,select:focus,textarea:focus{border-color:#5c9b91;box-shadow:0 0 0 3px rgba(42,125,119,.12)}
    .views{padding:5px;border:1px solid var(--nova-line);border-radius:13px;background:#f7faf9;width:max-content;max-width:100%}.view-btn{border:0;border-radius:9px;background:transparent;padding:9px 14px;color:var(--nova-muted)}.view-btn.active{background:var(--nova-teal);color:#fff}
    .filters{gap:10px}.date-tools{max-width:270px}.view-heading{margin-top:19px}
    .status{border-radius:8px}.empty{border-color:#dbe7e3;background:#fff;border-radius:14px}
    .footer-note{padding:18px 0;color:#9aa8a7}
    .nova-mobile-caption{display:none}
    @media(max-width:1100px){.nova-shell{grid-template-columns:210px minmax(0,1fr);gap:16px}.stats{grid-template-columns:repeat(2,minmax(0,1fr))}}

    /* The admin masthead is independent from the page content and spans the viewport. */
    .topbar{
      position:fixed!important;top:0!important;left:0!important;right:0!important;
      width:auto!important;max-width:none!important;min-width:0!important;
      z-index:1000!important;isolation:isolate;box-sizing:border-box!important
    }
    .topbar-inner{
      display:flex!important;align-items:center;justify-content:space-between;
      gap:12px;width:auto!important;max-width:none!important;margin:0!important;
      min-height:76px;padding:10px clamp(16px,3vw,42px)!important;
      box-sizing:border-box!important
    }
    body{padding-top:76px!important;overflow-x:hidden}
    .topbar-inner>div:first-child{flex:1 1 auto;min-width:0;max-width:100%}
    .topbar-inner .brand{max-width:100%;white-space:normal;overflow-wrap:normal;line-height:1.2}
    .topbar-inner .brand span{white-space:normal}
    .topbar-inner .subtitle{max-width:100%;white-space:normal;overflow-wrap:anywhere;line-height:1.4}
    #logoutBtn{flex:0 1 auto;min-width:0;max-width:45%;white-space:normal;overflow-wrap:anywhere;line-height:1.3}

    #dashboardSection,.nova-shell,.nova-workspace,.nova-page-content{width:100%;max-width:100%;min-width:0}
    .nova-page-content{display:block!important;height:auto!important;min-height:0!important;align-content:start!important}
    .nova-page-content>section{height:auto!important;min-height:0!important}
    .nova-shell{align-items:start}
    .nova-sidebar,.nova-workspace,.nova-overview{min-width:0}
    .nova-toolbar{min-width:0}
    .nova-toolbar>div:first-child{min-width:0;max-width:100%}
    .nova-toolbar h1,.nova-toolbar p,.nova-toolbar .admin-eyebrow{max-width:100%;overflow-wrap:anywhere;white-space:normal}
    .nova-toolbar-actions{max-width:100%;min-width:0}
    .nova-toolbar-actions .btn{max-width:100%;min-width:0;white-space:normal;overflow-wrap:anywhere}
    .nova-welcome{min-width:0}
    .nova-welcome>div:first-child{min-width:0;max-width:100%}
    .nova-welcome h2,.nova-welcome p{max-width:100%;overflow-wrap:anywhere}
    .nova-welcome-date{max-width:100%;white-space:normal;overflow-wrap:anywhere}
    
    .views{width:fit-content;max-width:100%;flex-wrap:wrap}
    .view-btn{min-width:0;max-width:100%;white-space:normal;overflow-wrap:anywhere}
    .filters{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr) minmax(0,1fr)}
    .appointment-head,.section-title,.toolbar,.view-heading{min-width:0;flex-wrap:wrap}
    .appointment-head>*,.section-title>*{min-width:0;max-width:100%;overflow-wrap:anywhere}
    .details,.form-grid,.report-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
    :root[dir="ltr"] .nova-setting-card{min-width:0}

    @media(max-width:760px){
      main{padding:15px 12px 35px!important;margin:0 auto!important}
      .nova-shell{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:13px!important;align-items:start!important}
      .nova-sidebar{position:static;width:100%;max-width:100%;min-height:0!important;padding:10px;overflow:hidden;border-radius:15px}
      .nova-side-brand,.nova-nav-label,.nova-sidebar-foot{display:none}
      .nova-nav{display:flex;min-width:0;max-width:100%;overflow-x:auto;gap:5px;scrollbar-width:thin}
      .nova-nav button{flex:0 0 auto;width:auto;min-width:0;max-width:100%;white-space:nowrap;padding:10px 12px}
      .nova-nav button:hover{transform:none}
      .nova-nav-icon{width:24px;height:24px;flex-basis:24px}
      .nova-workspace{width:100%;max-width:100%;min-width:0}

      /* Use grid instead of a flex stack: the title and actions occupy consecutive
         intrinsic rows, so the action row cannot be pushed to the bottom of a tall box. */
      .nova-toolbar{
        display:grid!important;grid-template-columns:minmax(0,1fr)!important;
        grid-template-rows:max-content max-content!important;
        align-content:start!important;justify-content:start!important;align-items:start!important;
        justify-items:stretch!important;gap:10px!important;
        width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;
        margin:0 0 15px!important;padding:4px 0 13px!important;
        flex:none!important;flex-wrap:nowrap!important;
      }
      .nova-toolbar>div:first-child{
        display:block!important;grid-column:1!important;grid-row:1!important;
        flex:none!important;width:100%!important;height:auto!important;min-height:0!important;
        max-height:none!important;margin:0!important;padding:0!important;align-self:start!important;
      }
      .nova-toolbar-actions{
        display:flex!important;grid-column:1!important;grid-row:2!important;
        flex:none!important;align-self:start!important;justify-self:stretch!important;
        width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;
        margin:0!important;padding:0!important;gap:7px!important;
        align-items:stretch!important;justify-content:stretch!important;flex-wrap:wrap!important;
      }
      .nova-toolbar-actions .btn{flex:1 1 140px!important;min-height:44px!important;width:auto!important}
      .nova-welcome{align-items:flex-start;flex-wrap:wrap}
      .nova-welcome>div:first-child{flex:1 1 280px;min-width:0}
    }
    @media(max-width:520px){
      .topbar-inner{min-height:76px!important;padding:9px 12px!important;gap:8px!important}
      .topbar-inner .brand{font-size:clamp(15px,4.5vw,18px);letter-spacing:0}
      .topbar-inner .subtitle{font-size:10px}
      #logoutBtn{max-width:40%;padding:8px 9px;font-size:10px}
      .nova-toolbar{gap:9px!important;padding-bottom:12px!important}
      .nova-toolbar-actions{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:7px!important}
      .nova-toolbar-actions .btn{flex:none!important;width:100%!important;min-width:0!important;min-height:44px!important;padding-inline:9px!important;font-size:11px}
      .nova-welcome-date{display:inline-block;margin-top:12px}
      .details,.form-grid,.report-grid{grid-template-columns:minmax(0,1fr)}
      .filters{grid-template-columns:repeat(2,minmax(0,1fr))}
      .filters input{grid-column:1/-1}
      .stats{grid-template-columns:repeat(2,minmax(0,1fr))}
    }
  `;
  const style = document.createElement('style');
  style.id = 'nova-admin-design-system';
  style.textContent = css;
  style.textContent += `
    /* Refined overview: focused hierarchy without shortcut or work-summary panels. */
    .nova-overview{gap:22px}
    .nova-welcome{min-height:190px;padding:clamp(22px,3.2vw,36px);border:1px solid rgba(255,255,255,.12);background:linear-gradient(118deg,#123f43 0%,#17666a 58%,#2a8580 100%);box-shadow:0 18px 42px rgba(20,78,79,.16)}
    .nova-welcome-copy{position:relative;z-index:2;max-width:620px}
    .nova-welcome small{font-size:9px;letter-spacing:.19em}
    .nova-welcome h2{font-size:clamp(23px,3vw,30px);letter-spacing:-.035em;line-height:1.35}
    .nova-welcome p{font-size:13px;line-height:1.9;max-width:480px}
    .nova-welcome-date-wrap{position:relative;z-index:2;display:grid;gap:7px;justify-items:start;padding:13px 16px;min-width:180px;border:1px solid rgba(255,255,255,.2);border-radius:15px;background:rgba(255,255,255,.09);backdrop-filter:blur(8px)}
    .nova-date-caption{font-size:10px;color:#c4dfd9}
    .nova-welcome-date{padding:0;border:0;font-size:12px;font-weight:700;color:#fff}
    .nova-welcome-orbit{position:absolute;width:290px;height:290px;left:8%;top:-195px;border:1px solid rgba(255,255,255,.12);border-radius:50%;box-shadow:0 0 0 28px rgba(255,255,255,.025),0 0 0 58px rgba(255,255,255,.02);pointer-events:none}
    .nova-overview-section-head{display:flex;align-items:end;justify-content:space-between;gap:16px;margin:2px 2px -5px}
    .nova-overview-section-head h2{margin:4px 0 2px;font-size:18px;color:var(--nova-ink)}
    .nova-overview-section-head p{margin:0;color:var(--nova-muted);font-size:11px}
    .nova-section-kicker{font:800 9px Manrope,system-ui,sans-serif;letter-spacing:.16em;color:#a18451}
    .nova-live-pill{display:inline-flex;align-items:center;gap:8px;padding:8px 11px;border:1px solid var(--nova-line);border-radius:30px;background:var(--nova-card);color:var(--nova-muted);font-size:10px;white-space:nowrap}
    .nova-live-pill i{width:7px;height:7px;border-radius:50%;background:#4d9b76;box-shadow:0 0 0 4px rgba(77,155,118,.12)}
    .nova-overview .stats{gap:14px}
    .nova-overview .stat{min-height:116px;display:flex;flex-direction:column;justify-content:center;padding:21px 22px;border-radius:18px;transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}
    .nova-overview .stat:hover{transform:translateY(-3px);box-shadow:0 14px 30px rgba(21,57,60,.075);border-color:#c9dcd5}
    .nova-overview .stat strong{font-size:34px;font-variant-numeric:tabular-nums}
    .nova-overview .stat span{font-size:12px;font-weight:600}
    .nova-overview .stat.today{background:linear-gradient(145deg,#fff,#f4faf8)}
    .nova-overview .stat.pending{background:linear-gradient(145deg,#fff,#fcf8f0)}
    .nova-overview .stat.confirmed{background:linear-gradient(145deg,#fff,#f3faf5)}
    .nova-overview .stat.unscheduled{background:linear-gradient(145deg,#fff,#f5f7f8)}
    @media(max-width:760px){.nova-overview{gap:16px}.nova-welcome{min-height:0;align-items:flex-start;flex-direction:column;gap:18px;padding:22px}.nova-welcome-date-wrap{min-width:0;width:100%;grid-template-columns:auto 1fr;align-items:center;justify-items:start}.nova-welcome-date{justify-self:end}.nova-overview-section-head{align-items:flex-start;flex-direction:column;gap:10px}.nova-overview .stats{gap:9px}.nova-overview .stat{min-height:98px;padding:15px}.nova-overview .stat strong{font-size:29px}}
    @media(prefers-reduced-motion:reduce){.nova-overview .stat{transition:none}.nova-overview .stat:hover{transform:none}}

    /* Mobile: keep the welcome card content-led instead of distributing it
       across an artificially tall flex container. */
    @media(max-width:760px){
      .nova-welcome{
        display:flex!important;flex-direction:column!important;
        justify-content:flex-start!important;align-items:stretch!important;
        align-content:flex-start!important;gap:14px!important;
        height:auto!important;min-height:0!important;max-height:none!important;
      }
      .nova-welcome-copy{flex:0 0 auto!important;width:100%!important}
      .nova-welcome-date-wrap{
        flex:0 0 auto!important;width:100%!important;min-height:0!important;
        margin:0!important;justify-self:start!important;
      }
      .nova-welcome-date{margin:0!important}
    }

    /* Touch screens must not emulate hover as a sticky pressed state. */
    @media(hover:none),(pointer:coarse){
      .nova-nav button:hover{background:transparent!important;color:#d8e9e7!important;transform:none!important;box-shadow:none!important}
      .nova-nav button:active{background:transparent!important;color:#d8e9e7!important;transform:none!important}
      .nova-nav button.active{background:#f4f8f5!important;color:#174f53!important}
      .nova-nav button.active .nova-nav-icon{background:var(--nova-mint)!important;color:var(--nova-teal)!important}
      .nova-nav button,.btn,.view-btn{ -webkit-tap-highlight-color:transparent!important;tap-highlight-color:transparent!important}
      .nova-nav button:focus:not(:focus-visible),.btn:focus:not(:focus-visible),.view-btn:focus:not(:focus-visible){outline:none!important;box-shadow:none!important}
    }
    @media(hover:hover) and (pointer:fine){
      .nova-nav button:hover{background:rgba(255,255,255,.09);color:#fff;transform:translateX(-2px)}
    }
  `;
  document.head.append(style);

  const oldToolbar = dashboard.querySelector('.nova-admin-toolbar');
  const oldNav = dashboard.querySelector('.views[role="tablist"]');
  const appointmentSection = $('appointmentsSection');
  const stats = appointmentSection?.querySelector('.stats');
  const insights = appointmentSection?.querySelector('.insights-panel');
  if (oldNav) oldNav.remove();

  const shell = document.createElement('div'); shell.className = 'nova-shell';
  const sidebar = document.createElement('aside'); sidebar.className = 'nova-sidebar';
  sidebar.innerHTML = `
    <div class="nova-side-brand"><strong>NOVA <span>Dental</span></strong><small>WEBSITE REQUESTS</small></div>
    <div class="nova-nav-label">القائمة الرئيسية</div>
    <nav class="nova-nav" aria-label="التنقل الرئيسي"></nav>
    <div class="nova-sidebar-foot">NOVA Dental Studio<br>إدارة طلبات الموقع</div>`;
  const nav = sidebar.querySelector('.nova-nav');
  const workspace = document.createElement('div'); workspace.className = 'nova-workspace';
  const overview = document.createElement('section'); overview.className = 'nova-overview'; overview.id = 'nova-overview';
  overview.innerHTML = `
    <div class="nova-welcome">
      <div class="nova-welcome-copy">
        <small>NOVA DENTAL STUDIO / OVERVIEW</small>
        <h2>مرحباً بك في لوحة طلبات الحجز</h2>
        <p>كل ما تحتاجه لمتابعة يوم العيادة، في مساحة واضحة ومنظمة.</p>
      </div>
      <div class="nova-welcome-date-wrap">
        <span class="nova-date-caption">تاريخ اليوم</span>
        <div class="nova-welcome-date" id="nova-today-date"></div>
      </div>
      <span class="nova-welcome-orbit" aria-hidden="true"></span>
    </div>
    <div class="nova-overview-section-head">
      <div><span class="nova-section-kicker">DAILY SNAPSHOT</span><h2>مؤشرات العيادة</h2><p>نظرة مباشرة على حالة الحجوزات اليوم.</p></div>
      <span class="nova-live-pill"><i aria-hidden="true"></i> بيانات محدثة</span>
    </div>`;

  const header = document.createElement('div'); header.className = 'nova-toolbar';
  const heading = document.createElement('div'); heading.innerHTML = `<span class="admin-eyebrow">NOVA DENTAL STUDIO / WORKSPACE</span><h1 id="nova-page-title">نظرة عامة</h1><p id="nova-page-description">ملخص طلبات الحجز الواردة من الموقع.</p>`;
  const actions = document.createElement('div'); actions.className = 'nova-toolbar-actions';
  const refresh = $('refreshBtn');
  if (refresh) { refresh.classList.add('btn-light'); actions.append(refresh); }
  const exportCsv = document.createElement('button'); exportCsv.type = 'button'; exportCsv.className = 'btn btn-light'; exportCsv.textContent = 'تصدير المواعيد CSV';
  exportCsv.addEventListener('click', () => window.novaExportAppointmentsCsv?.()); actions.append(exportCsv);
  header.append(heading, actions);

  const navItems = [
    ['overview','⌂','نظرة عامة','ملخص طلبات الحجز الواردة من الموقع.'],
    ['appointmentsSection','▦','طلبات الحجز','مراجعة الطلبات والتواصل مع أصحابها.'],
    ['reportsSection','▤','التقارير','تقارير وإحصائيات طلبات الحجز خلال فترة تختارها.'],
    ['setupSection','⚙','الإعدادات','تغيير لغة النظام ومظهره.']
  ];
  const buttons = new Map();
  navItems.forEach(([id,icon,label]) => {
    const b = document.createElement('button'); b.type = 'button'; b.dataset.novaPage = id;
    b.innerHTML = `<span class="nova-nav-icon" aria-hidden="true">${icon}</span><span>${label}</span>`;
    b.setAttribute('aria-controls', id === 'overview' ? 'nova-overview' : id);
    b.addEventListener('click', () => showPage(id)); nav.append(b); buttons.set(id,b);
  });

  // Put the original functional sections into the new visual workspace.
  const content = document.createElement('div'); content.className = 'nova-page-content';
  if (stats) overview.append(stats);
  const dashboardMessage = $('dashboardMessage');
  if (dashboardMessage) overview.append(dashboardMessage);
  if (insights) overview.append(insights);
  if (appointmentSection) appointmentSection.insertBefore(overview, appointmentSection.firstChild);
  if (oldToolbar) oldToolbar.remove();
  const sections = ['appointmentsSection','reportsSection','setupSection'].map($).filter(Boolean);
  sections.forEach(section => { content.append(section); });
  // Overview is the landing page; the appointment section remains the source of the original KPI elements.
  content.prepend(overview);
  workspace.append(header, content);
  shell.append(sidebar, workspace);
  dashboard.replaceChildren(shell);

  const titles = Object.fromEntries(navItems.map(([id,,label,description]) => [id,{label,description}]));
  const originalShowSection = window.showSection;
  function showPage(id) {
    overview.hidden = id !== 'overview';
    sections.forEach(section => { section.hidden = section.id !== id; });
    buttons.forEach((button,key) => {
      const active = key === id;
      button.classList.toggle('active', active);
      if (active) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    const meta = titles[id] || titles.overview;
    $('nova-page-title').textContent = meta.label;
    $('nova-page-description').textContent = meta.description;
    window.NOVAAdminPreferences?.apply();
    if (id !== 'overview' && typeof originalShowSection === 'function') originalShowSection(id);
    if (id === 'appointmentsSection') $('selectedDate')?.dispatchEvent(new Event('change'));
  }
  window.showSection = (id) => showPage(id);
  window.novaShowAdminPage = showPage;
  const updateDate = () => { const lang = document.documentElement.lang || 'ar'; $('nova-today-date').textContent = new Intl.DateTimeFormat(lang + '-DZ',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date()); };
  updateDate();
  window.addEventListener('nova:preferences-changed', updateDate);
  showPage('overview');
})();
