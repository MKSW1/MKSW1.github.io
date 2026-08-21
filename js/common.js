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
window.FadingVideo = React.memo(function FadingVideo(props) {
  const src = props.src;
  const className = props.className;
  const style = props.style;

  const videoRef = React.useRef(null);
  const fadeRafRef = React.useRef(null);
  const fadingOutRef = React.useRef(false);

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

      const onLoadedData = function () {
        video.style.opacity = 0;
        const p = video.play();
        if (p && p.catch) p.catch(function () {});
        fadeTo(1, FADE_MS);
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

      return function () {
        if (fadeRafRef.current) cancelAnimationFrame(fadeRafRef.current);
        video.removeEventListener('loadeddata', onLoadedData);
        video.removeEventListener('timeupdate', onTimeUpdate);
        video.removeEventListener('ended', onEnded);
      };
    },
    [fadeTo]
  );

  return React.createElement('video', {
    ref: videoRef,
    src: src,
    className: className,
    style: Object.assign({ opacity: 0 }, style),
    autoPlay: true,
    muted: true,
    playsInline: true,
    preload: 'auto',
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

/* ---------- Navbar (通用导航栏) ---------- */
window.Navbar = function (props) {
  const current = props.current || '';
  const navItems = window.navItems || [];

  // Logo
  const logo = React.createElement(
    'div',
    {
      className: 'liquid-glass rounded-full w-12 h-12 flex items-center justify-center',
    },
    React.createElement(
      'span',
      { className: 'font-heading italic text-white text-2xl leading-none' },
      'a'
    )
  );

  // 导航链接（从 window.navItems 读取，当前页面高亮）
  const navLinks = navItems.map(function (item) {
    const isActive = item.href === current;
    return React.createElement(
      'a',
      {
        key: item.href,
        href: item.href,
        className:
          'px-3 py-2 text-sm font-medium font-body rounded-full transition-all duration-200 ' +
          (isActive
            ? 'text-white bg-white/10 '
            : 'text-white/70 hover:text-white hover:bg-white/10 active:scale-95'),
      },
      item.label
    );
  });

  // 返回首页按钮
  const homeBtn = React.createElement(
    'a',
    {
      href: 'index.html',
      className:
        'bg-white text-black rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap flex items-center gap-1 font-body transition-all duration-200 hover:bg-white/90 active:scale-95',
    },
    '返回首页',
    React.createElement(window.ArrowUpRight, { className: 'h-4 w-4' })
  );

  // 中间链接容器（liquid-glass）
  const linksContainer = React.createElement(
    'div',
    {
      className: 'hidden md:flex liquid-glass rounded-full px-1.5 py-1.5 items-center gap-1',
    },
    navLinks,
    homeBtn
  );

  // 右侧占位（保持 logo 居中对称）
  const spacer = React.createElement('div', { className: 'w-12 h-12 invisible' });

  return React.createElement(
    'nav',
    { className: 'fixed top-4 left-0 right-0 px-8 lg:px-16 z-50' },
    React.createElement(
      'div',
      { className: 'flex items-center justify-between' },
      logo,
      linksContainer,
      spacer
    )
  );
};
