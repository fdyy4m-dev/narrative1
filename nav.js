(function () {
    if (window.__narraNav) return;
    window.__narraNav = true;

    var css = '' +
        '.narra-burger{display:none;position:fixed;top:calc(10px + env(safe-area-inset-top,0px));left:10px;z-index:1200;width:42px;height:42px;border-radius:12px;border:1px solid var(--border,#E8E0D4);background:var(--surface,#FAF7F2);box-shadow:0 4px 14px rgba(58,51,40,.18);cursor:pointer;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:0;-webkit-tap-highlight-color:transparent}' +
        '.narra-burger span{display:block;width:18px;height:2px;border-radius:2px;background:var(--carob,#725C3A);transition:transform .25s ease,opacity .2s ease}' +
        '.narra-burger:active{transform:scale(.94)}' +
        'body.nav-open .narra-burger span:nth-child(1){transform:translateY(7px) rotate(45deg)}' +
        'body.nav-open .narra-burger span:nth-child(2){opacity:0}' +
        'body.nav-open .narra-burger span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}' +
        '.narra-scrim{position:fixed;inset:0;background:rgba(58,51,40,.45);backdrop-filter:blur(2px);-webkit-backdrop-filter:blur(2px);opacity:0;pointer-events:none;transition:opacity .25s ease;z-index:1100}' +
        'body.nav-open .narra-scrim{opacity:1;pointer-events:auto}' +
        '@media (max-width:768px){' +
            '.narra-burger{display:flex}' +
            '.sidebar{display:flex !important;position:fixed !important;top:0;left:0;bottom:0;height:100vh !important;height:100dvh !important;width:264px;max-width:84vw;padding-top:64px;transform:translateX(-104%);visibility:hidden;pointer-events:none;transition:transform .28s cubic-bezier(.22,.8,.3,1),visibility 0s linear .28s;z-index:1150;box-shadow:0 18px 50px rgba(58,51,40,.35);border-right:1px solid var(--border,#E8E0D4);overflow-y:auto;overflow-x:hidden}' +
            'body.nav-open .sidebar{transform:translateX(0);visibility:visible;pointer-events:auto;transition:transform .28s cubic-bezier(.22,.8,.3,1),visibility 0s}' +
            'body.nav-open{overflow:hidden}' +
            '.top-bar{padding-left:62px !important}' +
            '.matrix-topbar{padding-left:56px !important}' +
            '.ch-topbar{padding-left:46px !important}' +
            '.w-topbar{padding-left:46px !important}' +
        '}' +
        '@media (prefers-reduced-motion:reduce){.sidebar,.narra-scrim,.narra-burger span{transition:none !important}}';

    var style = document.createElement('style');
    style.id = 'narra-nav-css';
    style.textContent = css;
    document.head.appendChild(style);

    var scrim = document.createElement('div');
    scrim.className = 'narra-scrim';
    scrim.setAttribute('aria-hidden', 'true');
    document.body.appendChild(scrim);

    var btn = document.createElement('button');
    btn.className = 'narra-burger';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Открыть навигацию');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span></span><span></span><span></span>';
    document.body.appendChild(btn);

    function setOpen(open) {
        document.body.classList.toggle('nav-open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.setAttribute('aria-label', open ? 'Закрыть навигацию' : 'Открыть навигацию');
        scrim.setAttribute('aria-hidden', open ? 'false' : 'true');
    }

    btn.addEventListener('click', function () {
        setOpen(!document.body.classList.contains('nav-open'));
    });

    scrim.addEventListener('click', function () { setOpen(false); });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setOpen(false);
    });

    document.addEventListener('click', function (e) {
        if (e.target.closest && e.target.closest('.sidebar a')) setOpen(false);
    });

    var mq = window.matchMedia('(max-width:768px)');
    function sync() { if (!mq.matches) setOpen(false); }
    if (mq.addEventListener) mq.addEventListener('change', sync);
    else if (mq.addListener) mq.addListener(sync);
    window.addEventListener('resize', sync);
    window.addEventListener('orientationchange', sync);
})();