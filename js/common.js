/* ---------- 公共 React 组件（React.createElement 写法，无需 Babel 编译） ---------- */
/* 依赖：React 18、Framer Motion (window.Motion)、config.js (window.navItems)     */

/* ---------- Icons ---------- */
window.ArrowUpRight = function (props) {
  const className = props.className;
  return React.createElement(
    'svg',
    {
      xmlns: 'http://www.w3.org/2000/svg',
      width: '24',
      height: '24',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: '2',
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      className: className,
    },
    React.createElement('path', { d: 'M7 17L17 7' }),
    React.createElement('path', { d: 'M7 7h10v10' })
  );
};

window.Play = function (props) {
  const className = props.className;
  return React.createElement(
    'svg',
    {
      xmlns: 'http://www.w3.org/2000/svg',
      width: '24',
      height: '24',
      viewBox: '0 0 24 24',
      fill: 'currentColor',
      className: className,
    },
    React.createElement('polygon', { points: '6 4 20 12 6 20 6 4' })
  );
};

window.ClockIcon = function () {
  return React.createElement(
    'svg',
    {
      xmlns: 'http://www.w3.org/2000/svg',
      width: '28',
      height: '28',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'white',
      strokeWidth: '2',
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
    },
    React.createElement('circle', { cx: '12', cy: '12', r: '10' }),
    React.createElement('polyline', { points: '12 6 12 12 16 14' })
  );
};

window.GlobeIcon = function () {
  return React.createElement(
    'svg',
    {
      xmlns: 'http://www.w3.org/2000/svg',
      width: '28',
      height: '28',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'white',
      strokeWidth: '2',
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
    },
    React.createElement('circle', { cx: '12', cy: '12', r: '10' }),
    React.createElement('line', { x1: '2', y1: '12', x2: '22', y2: '12' }),
    React.createElement('path', {
      d: 'M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z',
    })
  );
};

/* ---------- fadeUp 动画常量 ---------- */
window.fadeUp = {
  initial: { filter: 'blur(10px)', opacity: 0, y: 20 },
  animate: { filter: 'blur(0px)', opacity: 1, y: 0 },
};

/* ---------- FadingVideo (custom rAF crossfade, no CSS transitions) ---------- */
/* A 20 MB background clip is a desktop-only luxury: phones get a static
   gradient in the same palette instead of downloading it. */
function videoAllowed() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-data: reduce)').matches) return false;
  const conn = navigator.connection || {};
  if (conn.saveData) return false;
  if (/^(slow-)?2g$|^3g$/.test(conn.effectiveType || '')) return false;
  // 以「短边」判定设备档位：竖屏手机 390 / 横屏手机 390 都会落选，
  // 平板（768 起）与桌面保留背景视频。素材已压到 1.9 MB。
  return Math.min(window.innerWidth, window.innerHeight) >= 760;
}

window.FadingVideo = React.memo(function FadingVideo(props) {
  const src = props.src;
  const poster = props.poster;
  const className = props.className;
  const style = props.style;
  const allowed = React.useMemo(videoAllowed, []);

  const videoRef = React.useRef(null);
  const fadeRafRef = React.useRef(null);
  const fadingOutRef = React.useRef(false);
  const visibleRef = React.useRef(true);
  const armedRef = React.useRef(false);

  const FADE_MS = 500;
  const FADE_OUT_LEAD = 0.55;

  const fadeTo = React.useCallback(function (target, duration) {
    const video = videoRef.current;
    if (!video) return;
    if (fadeRafRef.current) {
      cancelAnimationFrame(fadeRafRef.current);
    }
    const startOpacity = parseFloat(video.style.opacity) || 0;
    const startTime = performance.now();
    const step = function (now) {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const op = startOpacity + (target - startOpacity) * t;
      video.style.opacity = op;
      if (t < 1) {
        fadeRafRef.current = requestAnimationFrame(step);
      } else {
        video.style.opacity = target;
        fadeRafRef.current = null;
      }
    };
    fadeRafRef.current = requestAnimationFrame(step);
  }, []);

  React.useEffect(
    function () {
      const video = videoRef.current;
      if (!video) return;

      const maybePlay = function () {
        if (!armedRef.current || !visibleRef.current) return;
        const p = video.play();
        if (p && p.catch) p.catch(function () {});
      };

      const onLoadedData = function () {
        // With a poster the frame is already painted at full opacity, so the
        // swap to live video needs no fade — it would only flash.
        if (!poster) {
          video.style.opacity = 0;
          fadeTo(1, FADE_MS);
        }
        maybePlay();
      };

      const onTimeUpdate = function () {
        const remaining = video.duration - video.currentTime;
        if (!fadingOutRef.current && video.duration &&
            remaining <= FADE_OUT_LEAD && remaining > 0) {
          fadingOutRef.current = true;
          fadeTo(0, FADE_MS);
        }
      };

      const onEnded = function () {
        video.style.opacity = 0;
        setTimeout(function () {
          try {
            video.currentTime = 0;
          } catch (e) {}
          const p = video.play();
          if (p && p.catch) p.catch(function () {});
          fadingOutRef.current = false;
          fadeTo(1, FADE_MS);
        }, 100);
      };

      video.addEventListener('loadeddata', onLoadedData);
      video.addEventListener('timeupdate', onTimeUpdate);
      video.addEventListener('ended', onEnded);

      // Safety net: if metadata already loaded
      if (video.readyState >= 2) onLoadedData();

      // Arm playback only once the page is loaded: the hero clip must not
      // compete with the LCP text.
      const arm = function () {
        armedRef.current = true;
        maybePlay();
      };
      let armTimer = null;
      if (document.readyState === 'complete') {
        armTimer = setTimeout(arm, 220);
      } else {
        window.addEventListener('load', function () {
          armTimer = setTimeout(arm, 220);
        }, { once: true });
      }

      // Never decode a full-bleed video that nobody can see.
      let io = null;
      if ('IntersectionObserver' in window) {
        io = new IntersectionObserver(
          function (entries) {
            const onScreen = entries[0].isIntersecting;
            visibleRef.current = onScreen;
            if (onScreen) {
              maybePlay();
            } else if (!video.paused) {
              video.pause();
            }
          },
          { threshold: 0.15 }
        );
        io.observe(video);
      }

      return function () {
        if (fadeRafRef.current) cancelAnimationFrame(fadeRafRef.current);
        if (armTimer) clearTimeout(armTimer);
        if (io) io.disconnect();
        video.removeEventListener('loadeddata', onLoadedData);
        video.removeEventListener('timeupdate', onTimeUpdate);
        video.removeEventListener('ended', onEnded);
      };
    },
    [fadeTo]
  );

  if (!allowed) {
    return React.createElement('div', {
      className: className,
      'aria-hidden': 'true',
      style: Object.assign(
        {
          background:
            'radial-gradient(95% 70% at 52% 10%, rgba(255, 176, 120, 0.26), transparent 64%),' +
            'radial-gradient(70% 60% at 16% 34%, rgba(120, 190, 255, 0.14), transparent 70%),' +
            'radial-gradient(80% 80% at 84% 92%, rgba(150, 120, 255, 0.12), transparent 72%),' +
            'linear-gradient(180deg, #150f09, #0a0a0d 55%, #05060a)',
        },
        style
      ),
    });
  }

  return React.createElement('video', {
    ref: videoRef,
    src: src,
    poster: poster,
    className: className,
    // A poster paints the first frame immediately (LCP); without one the video
    // waits for decoded data and fades in.
    style: Object.assign({ opacity: poster ? 1 : 0 }, style),
    autoPlay: true,
    muted: true,
    playsInline: true,
    preload: 'metadata',
  });
});

/* ---------- BlurText (word-by-word blur-in) ---------- */
window.BlurText = function (props) {
  const text = props.text;
  const className = props.className;

  const ref = React.useRef(null);
  const inViewArr = React.useState(false);
  const inView = inViewArr[0];
  const setInView = inViewArr[1];

  const words = text.split(' ');

  React.useEffect(function () {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      function (entries) {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return function () {
      observer.disconnect();
    };
  }, []);

  const motion = window.Motion.motion;

  return React.createElement(
    'p',
    {
      ref: ref,
      className: className,
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        rowGap: '0.1em',
      },
    },
    words.map(function (word, i) {
      return React.createElement(
        motion.span,
        {
          key: i,
          initial: { filter: 'blur(10px)', opacity: 0, y: 50 },
          animate: inView
            ? {
                filter: ['blur(10px)', 'blur(5px)', 'blur(0px)'],
                opacity: [0, 0.5, 1],
                y: [50, -5, 0],
              }
            : { filter: 'blur(10px)', opacity: 0, y: 50 },
          transition: {
            duration: 0.7,
            times: [0, 0.5, 1],
            ease: 'easeOut',
            delay: (i * 100) / 1000,
          },
          style: { display: 'inline-block', marginRight: '0.28em' },
        },
        word
      );
    })
  );
};

/* ---------- Navbar (通用导航栏，自适应桌面 / 平板 / 手机) ---------- */
window.Navbar = function (props) {
  const current = props.current || '';
  const navItems = window.navItems || [];
  const h = React.createElement;
  const useState = React.useState;

  const openState = useState(false);
  const open = openState[0];
  const setOpen = openState[1];

  const dropState = useState(false);
  const dropOpen = dropState[0];
  const setDropOpen = dropState[1];

  const dropRef = React.useRef(null);

  const scrolledState = useState(false);
  const scrolled = scrolledState[0];
  const setScrolled = scrolledState[1];

  React.useEffect(function () {
    let ticking = false;
    const update = function () {
      const next = window.scrollY > 30;
      setScrolled(function (prev) { return prev === next ? prev : next; });
      ticking = false;
    };
    const onScroll = function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return function () { window.removeEventListener('scroll', onScroll); };
  }, []);

  const primaryHrefs = ['index.html', 'software.html', 'profile.html', 'typewriter/', 'contact.html'];
  const researchHrefs = [
    'diffusion-transformer.html',
    'eternal-blue.html',
    'ghost-injection.html',
    'meltdown.html',
    'snapdragon-root.html',
  ];
  const byHref = {};
  navItems.forEach(function (item) { byHref[item.href] = item; });

  // Esc 关闭菜单 / 下拉
  React.useEffect(function () {
    const onKey = function (e) {
      if (e.key === 'Escape') { setOpen(false); setDropOpen(false); }
    };
    window.addEventListener('keydown', onKey);
    return function () { window.removeEventListener('keydown', onKey); };
  }, []);

  // 移动菜单打开时锁定页面滚动
  React.useEffect(function () {
    document.body.classList.toggle('site-menu-open', open);
    return function () { document.body.classList.remove('site-menu-open'); };
  }, [open]);

  // 点击外部关闭下拉
  React.useEffect(function () {
    if (!dropOpen) return;
    const onDown = function (e) {
      if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return function () { document.removeEventListener('pointerdown', onDown); };
  }, [dropOpen]);

  const link = function (href, label, extraClass) {
    return h(
      'a',
      {
        key: href,
        href: href,
        className: 'site-link' +
          (href === current ? ' is-active' : '') +
          (extraClass ? ' ' + extraClass : ''),
        onClick: function () { setOpen(false); setDropOpen(false); },
      },
      label
    );
  };

  const researchLinks = researchHrefs.map(function (href) {
    return byHref[href] ? link(href, byHref[href].label) : null;
  });

  const desktopLinks = h(
    'div',
    { className: 'site-links', role: 'menubar' },
    link('index.html', '首页'),
    link('software.html', '软件作品'),
    h(
      'div',
      { className: 'site-drop', ref: dropRef },
      h(
        'button',
        {
          type: 'button',
          className: 'site-link site-drop-btn' + (researchHrefs.indexOf(current) >= 0 ? ' is-active' : ''),
          'aria-expanded': String(dropOpen),
          'aria-haspopup': 'true',
          onClick: function () { setDropOpen(!dropOpen); },
        },
        '研究档案',
        h('span', { className: 'site-caret', 'aria-hidden': 'true' }, '▾')
      ),
      dropOpen
        ? h('div', { className: 'site-drop-menu', role: 'menu' }, researchLinks)
        : null
    ),
    link('profile.html', '个人简介'),
    link('typewriter/', '打字练习'),
    link('contact.html', '联系我')
  );

  const mobileGroups = [
    { title: 'NAVIGATION', hrefs: primaryHrefs },
    { title: 'RESEARCH ARCHIVE', hrefs: researchHrefs },
  ];

  const mobilePanel = h(
    'div',
    {
      className: 'site-mobile-panel' + (open ? ' is-open' : ''),
      role: 'dialog',
      'aria-modal': 'true',
      'aria-hidden': String(!open),
    },
    mobileGroups.map(function (group) {
      return h(
        'div',
        { className: 'site-mobile-group', key: group.title },
        h('p', null, group.title),
        group.hrefs.map(function (href) {
          const item = byHref[href];
          if (!item) return null;
          return h(
            'a',
            {
              key: href,
              href: href,
              className: href === current ? 'is-active' : '',
              onClick: function () { setOpen(false); },
            },
            h('span', null, item.label),
            h('small', null, href === 'index.html' ? 'HOME' :
              href === 'software.html' ? 'WORKS' :
              href === 'profile.html' ? 'ABOUT' :
              href === 'contact.html' ? 'CONTACT' : 'RESEARCH')
          );
        })
      );
    }),
    h(
      'a',
      { className: 'site-nav-cta', href: 'contact.html', onClick: function () { setOpen(false); } },
      '写一封信',
      h(window.ArrowUpRight, { className: 'h-4 w-4' })
    )
  );

  return h(
    React.Fragment,
    null,
    h(
      'nav',
      {
        className: 'site-nav' + (scrolled ? ' is-scrolled' : ''),
        'aria-label': '主导航',
        'data-lg-lens': '',
        'data-lg-strength': '0.8',
      },
      h(
        'a',
        { className: 'site-brand', href: 'index.html', 'aria-label': '麦克斯韦妖 · 首页' },
        h('span', { className: 'site-brand-mark' }, 'a'),
        h(
          'span',
          { className: 'site-brand-copy' },
          h('b', null, '麦克斯韦妖'),
          h('small', null, 'MAXWELL\'S DEMON')
        )
      ),
      desktopLinks,
      h(
        'a',
        { className: 'site-nav-cta', href: 'https://github.com/MKSW1', target: '_blank', rel: 'noopener' },
        'GitHub',
        h(window.ArrowUpRight, { className: 'h-3.5 w-3.5' })
      ),
      h(
        'button',
        {
          type: 'button',
          className: 'site-menu-btn',
          'aria-label': open ? '关闭菜单' : '打开菜单',
          'aria-expanded': String(open),
          onClick: function () { setOpen(!open); },
        },
        h('span', null),
        h('span', null),
        h('span', null)
      )
    ),
    mobilePanel
  );
};
