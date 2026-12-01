/* generated from src/pages/profile.jsx — do not edit */
const {
  useState,
  useRef,
  useEffect,
  useCallback,
  memo
} = React;
const {
  motion
} = window.Motion;
const ArrowUpRight = window.ArrowUpRight;
const FadingVideo = window.FadingVideo;
const BlurText = window.BlurText;
const Navbar = window.Navbar;
const fadeUp = window.fadeUp;
const _origError = console.error;
console.error = function (...args) {
  if (typeof args[0] === 'string' && args[0].includes('Each child in a list')) return;
  return _origError.apply(console, args);
};
const Hero = () => {
  return React.createElement("section", {
    className: "relative min-h-screen w-full overflow-hidden bg-black"
  }, React.createElement(FadingVideo, {
    src: "load_source/videos/hero-bg.mp4",
    className: "absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0",
    style: {
      width: '120%',
      height: '120%'
    }
  }), React.createElement("div", {
    className: "relative z-10 flex flex-col min-h-screen"
  }, React.createElement(Navbar, {
    current: "profile.html"
  }), React.createElement("div", {
    className: "flex-1 flex flex-col items-center justify-center pt-24 px-4 text-center"
  }, React.createElement(motion.div, {
    initial: fadeUp.initial,
    animate: fadeUp.animate,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
      delay: 0.4
    },
    className: "liquid-glass rounded-full inline-flex items-center gap-2"
  }, React.createElement("span", {
    className: "bg-white text-black px-3 py-1 text-xs font-semibold rounded-full"
  }, "About"), React.createElement("span", {
    className: "text-sm text-white/90 pr-3 font-body"
  }, "About Me \xB7 \u4E2A\u4EBA\u7B80\u4ECB")), React.createElement(BlurText, {
    text: "\u9EA6\u514B\u65AF\u97E6\u5996",
    className: "hero-title font-heading italic text-white leading-[0.8] max-w-2xl text-6xl md:text-7xl lg:text-[5.5rem] tracking-[-4px] mt-6"
  }), React.createElement(motion.p, {
    initial: fadeUp.initial,
    animate: fadeUp.animate,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
      delay: 0.8
    },
    className: "mt-4 text-sm md:text-base text-white max-w-2xl font-body font-light leading-tight"
  }, "\u5728\u71B5\u589E\u7684\u5B87\u5B99\u4E2D\u5BFB\u627E\u4FE1\u606F\u7684\u79E9\u5E8F \u2014\u2014 AI \u7814\u7A76\u8005 / \u5B89\u5168\u5206\u6790\u5E08 / \u786C\u4EF6\u6781\u5BA2")), React.createElement(motion.div, {
    initial: fadeUp.initial,
    animate: fadeUp.animate,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
      delay: 1.1
    },
    className: "flex flex-col items-center gap-4 pb-8 px-4"
  }, React.createElement("div", {
    className: "liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body"
  }, "\u5728\u4EE3\u7801\u3001\u6F0F\u6D1E\u4E0E\u786C\u4EF6\u7684\u4EA4\u754C\u5904\u6301\u7EED\u63A2\u7D22"))));
};
const identityCards = [{
  label: '角色',
  value: 'AI 研究者'
}, {
  label: '领域',
  value: '网络安全'
}, {
  label: '方向',
  value: '硬件漏洞'
}, {
  label: '理念',
  value: '在混沌中提炼秩序'
}];
const Identity = () => {
  return React.createElement("section", {
    className: "content-section"
  }, React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.3
    },
    transition: {
      duration: 0.7,
      ease: 'easeOut'
    }
  }, React.createElement("p", {
    className: "section-label"
  }, "// Identity"), React.createElement("h2", {
    className: "section-title"
  }, "\u9EA6\u514B\u65AF\u97E6\u5996"), React.createElement("p", {
    className: "text-sm md:text-base text-white/90 font-body font-light leading-relaxed max-w-3xl"
  }, "\"\u9EA6\u514B\u65AF\u97E6\u5996\"\u4E4B\u540D\u6E90\u81EA\u8A79\u59C6\u65AF\xB7\u514B\u62C9\u514B\xB7\u9EA6\u514B\u65AF\u97E6\u5728 1867 \u5E74\u63D0\u51FA\u7684\u601D\u60F3\u5B9E\u9A8C \u2014\u2014 \u4E00\u4E2A\u5047\u60F3\u7684\u667A\u80FD\u5B58\u5728\uFF0C\u80FD\u7B5B\u9009\u5FEB\u6162\u5206\u5B50\u3001\u9006\u8F6C\u71B5\u589E\uFF0C\u5728\u70ED\u529B\u5B66\u7684\u8FB9\u754C\u4E0A\u5B88\u62A4\u79E9\u5E8F\u3002\u4F5C\u4E3A\u6781\u5BA2\uFF0C\u6211\u540C\u6837\u5728\u4EE3\u7801\u4E0E\u6F0F\u6D1E\u7684\u6DF7\u6C8C\u4E2D\u5BFB\u627E\u79E9\u5E8F\u4E0E\u89C4\u5F8B\uFF0C\u4ECE\u566A\u58F0\u4E2D\u91CD\u6784\u7ED3\u6784\uFF0C\u4ECE\u7F3A\u9677\u4E2D\u63D0\u70BC\u8BA4\u77E5\u3002")), React.createElement("div", {
    className: "info-grid mt-10"
  }, identityCards.map((item, i) => React.createElement(motion.div, {
    key: item.label,
    className: "tech-card",
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.3
    },
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.1 * i
    }
  }, React.createElement("div", {
    className: "text-xs text-white/70 font-body uppercase tracking-wider"
  }, item.label), React.createElement("div", {
    className: "mt-3 font-heading italic text-white text-2xl md:text-3xl tracking-[-1px] leading-none"
  }, item.value)))));
};
const researchCards = [{
  title: '深度学习',
  tags: ['Diffusion', 'Transformer', 'DiT', 'U-Net'],
  body: '研究生成式 AI 核心架构，从去噪扩散概率模型到 Diffusion Transformer 的演进。'
}, {
  title: '网络安全',
  tags: ['EternalBlue', 'Spectre', 'Meltdown', 'CVE'],
  body: '剖析经典漏洞与硬件级攻击，从 SMBv1 协议缺陷到 CPU 推测执行侧信道。'
}, {
  title: '硬件安全',
  tags: ['Snapdragon', 'ROOT', 'TrustZone', 'Glitching'],
  body: '探索移动平台硬件漏洞利用与提权，从物理漏斗到安全世界突破。'
}];
const Research = () => {
  return React.createElement("section", {
    className: "content-section"
  }, React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.3
    },
    transition: {
      duration: 0.7,
      ease: 'easeOut'
    }
  }, React.createElement("p", {
    className: "section-label"
  }, "// Research"), React.createElement("h2", {
    className: "section-title"
  }, "\u7814\u7A76\u65B9\u5411")), React.createElement("div", {
    className: "info-grid mt-10"
  }, researchCards.map((card, i) => React.createElement(motion.div, {
    key: card.title,
    className: "tech-card flex flex-col",
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.3
    },
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.1 * i
    }
  }, React.createElement("div", {
    className: "flex flex-wrap gap-1.5 mb-6"
  }, card.tags.map(tag => React.createElement("span", {
    key: tag,
    className: "tag"
  }, tag))), React.createElement("div", {
    className: "flex-1"
  }), React.createElement("h3", {
    className: "font-heading italic text-white text-3xl md:text-4xl tracking-[-1px] leading-none"
  }, card.title), React.createElement("p", {
    className: "mt-3 text-sm text-white/90 font-body font-light leading-snug"
  }, card.body)))));
};
const skillCards = [{
  category: 'AI/ML',
  skills: ['PyTorch', 'Diffusion Models', 'Transformer', '训练优化']
}, {
  category: '安全分析',
  skills: ['漏洞分析', '逆向工程', 'PoC 开发', '缓解方案']
}, {
  category: '硬件',
  skills: ['故障注入', 'JTAG', '侧信道', 'TrustZone']
}, {
  category: '系统',
  skills: ['Linux 内核', 'Android', 'ARM 架构']
}, {
  category: '编程',
  skills: ['Python', 'C/C++', '汇编', 'Shell']
}, {
  category: '工具',
  skills: ['GDB', 'Ghidra', 'Radare2', 'QEMU']
}];
const Skills = () => {
  return React.createElement("section", {
    className: "content-section"
  }, React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.3
    },
    transition: {
      duration: 0.7,
      ease: 'easeOut'
    }
  }, React.createElement("p", {
    className: "section-label"
  }, "// Skills"), React.createElement("h2", {
    className: "section-title"
  }, "\u6280\u80FD\u77E9\u9635")), React.createElement("div", {
    className: "info-grid mt-10"
  }, skillCards.map((card, i) => React.createElement(motion.div, {
    key: card.category,
    className: "tech-card",
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.3
    },
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.08 * i
    }
  }, React.createElement("h3", {
    className: "font-heading italic text-white text-2xl md:text-3xl tracking-[-1px] leading-none"
  }, card.category), React.createElement("div", {
    className: "flex flex-wrap gap-1.5 mt-4"
  }, card.skills.map(s => React.createElement("span", {
    key: s,
    className: "tag"
  }, s)))))));
};
const journeyItems = ['深入研究 Diffusion 模型与 Transformer 架构', '分析永恒之蓝（EternalBlue）漏洞利用链', '研究 Spectre 幽灵指令注入侧信道攻击', '剖析 Meltdown 熔断指令与 KPTI 缓解', '探索骁龙 8 Gen5 物理漏斗 ROOT 提权'];
const Journey = () => {
  return React.createElement("section", {
    className: "content-section"
  }, React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.3
    },
    transition: {
      duration: 0.7,
      ease: 'easeOut'
    }
  }, React.createElement("p", {
    className: "section-label"
  }, "// Journey"), React.createElement("h2", {
    className: "section-title"
  }, "\u7814\u7A76\u5386\u7A0B")), React.createElement(motion.div, {
    className: "timeline",
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.2
    },
    transition: {
      duration: 0.7,
      ease: 'easeOut',
      delay: 0.2
    }
  }, journeyItems.map((item, i) => React.createElement("div", {
    key: i,
    className: "timeline-item"
  }, React.createElement("div", {
    className: "text-xs text-white/60 font-body tracking-wider mb-1"
  }, "STEP ", String(i + 1).padStart(2, '0')), React.createElement("div", {
    className: "text-base md:text-lg text-white font-body font-light leading-snug"
  }, item)))));
};
const principleCards = [{
  label: '深入底层',
  value: '从数学原理到硅片实现'
}, {
  label: '系统思维',
  value: '软件/硬件/协议全栈分析'
}, {
  label: '攻防兼备',
  value: '理解攻击才能构建防御'
}, {
  label: '持续探索',
  value: '技术演进永无止境'
}];
const Philosophy = () => {
  return React.createElement("section", {
    className: "content-section"
  }, React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.3
    },
    transition: {
      duration: 0.7,
      ease: 'easeOut'
    }
  }, React.createElement("p", {
    className: "section-label"
  }, "// Philosophy"), React.createElement("h2", {
    className: "section-title"
  }, "\u6781\u5BA2\u7406\u5FF5")), React.createElement(motion.div, {
    className: "formula",
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.3
    },
    transition: {
      duration: 0.7,
      ease: 'easeOut',
      delay: 0.2
    }
  }, "\" \u6B63\u5982\u9EA6\u514B\u65AF\u97E6\u5996\u5B88\u62A4\u7740\u70ED\u529B\u5B66\u7B2C\u4E8C\u5B9A\u5F8B\u7684\u8FB9\u754C\uFF0C\u6211\u5728\u4EE3\u7801\u4E0E\u786C\u4EF6\u7684\u8FB9\u754C\u4E0A\u5BFB\u627E\u90A3\u4E9B\u88AB\u9057\u5FD8\u7684\u6F0F\u6D1E\u4E0E\u53EF\u80FD\u6027\u3002\u6BCF\u4E00\u4E2A\u6F0F\u6D1E\u90FD\u662F\u7CFB\u7EDF\u7684\u4E0D\u5B8C\u7F8E\uFF0C\u800C\u7406\u89E3\u8FD9\u4E9B\u4E0D\u5B8C\u7F8E\uFF0C\u6B63\u662F\u901A\u5411\u66F4\u6DF1\u5C42\u6B21\u79E9\u5E8F\u7684\u94A5\u5319\u3002 \""), React.createElement("div", {
    className: "info-grid mt-6"
  }, principleCards.map((item, i) => React.createElement(motion.div, {
    key: item.label,
    className: "tech-card",
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.3
    },
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.1 * i
    }
  }, React.createElement("div", {
    className: "text-xs text-white/70 font-body uppercase tracking-wider"
  }, item.label), React.createElement("div", {
    className: "mt-3 text-base text-white font-body font-light leading-snug"
  }, item.value)))));
};
const App = () => {
  return React.createElement("div", {
    className: "bg-black"
  }, React.createElement(Hero, null), React.createElement(Identity, null), React.createElement(Research, null), React.createElement(Skills, null), React.createElement(Journey, null), React.createElement(Philosophy, null));
};
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App, null));
