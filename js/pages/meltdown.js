/* generated from src/pages/meltdown.jsx — do not edit */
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
    src: "load_source/videos/capabilities-bg-1400.mp4",
    poster: "load_source/videos/capabilities-bg-1400.jpg",
    className: "absolute inset-0 w-full h-full object-cover z-0"
  }), React.createElement("div", {
    className: "relative z-10 flex flex-col min-h-screen"
  }, React.createElement(Navbar, {
    current: "meltdown.html"
  }), React.createElement("div", {
    className: "hero-stack flex-1 flex flex-col items-center justify-center pt-24 px-4 text-center"
  }, React.createElement(motion.div, {
    initial: fadeUp.initial,
    animate: fadeUp.animate,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
      delay: 0.4
    }
  }, React.createElement("span", {
    className: "vuln-badge"
  }, React.createElement("span", {
    className: "inline-block w-1.5 h-1.5 rounded-full bg-red-400"
  }), "Hardware Vulnerability")), React.createElement(BlurText, {
    text: "\u7194\u65AD\u6307\u4EE4 Meltdown",
    className: "hero-title font-heading italic text-white leading-[0.8] max-w-3xl text-6xl md:text-7xl lg:text-[5.5rem] tracking-[-4px] mt-6"
  }), React.createElement(motion.p, {
    initial: fadeUp.initial,
    animate: fadeUp.animate,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
      delay: 0.8
    },
    className: "hero-sub mt-4 text-sm md:text-base text-white max-w-2xl font-body font-light leading-tight"
  }, React.createElement("span", {
    className: "cve-id mr-2"
  }, "CVE-2017-5754"), "\u4E71\u5E8F\u6267\u884C\u6253\u7834\u5185\u5B58\u9694\u79BB\uFF0C\u8BFB\u53D6\u4EFB\u610F\u5185\u6838\u5185\u5B58"))));
};
const overviewCards = [{
  label: 'CVE ID',
  value: 'CVE-2017-5754'
}, {
  label: '漏洞类型',
  value: '特权提升 / 内存越界读取'
}, {
  label: '根因',
  value: 'CPU 乱序执行 + 权限检查延迟'
}, {
  label: '主要影响',
  value: 'Intel CPU（AMD 基本不受影响）'
}, {
  label: '披露时间',
  value: '2018年1月'
}, {
  label: '攻击效果',
  value: '读取内核内存任意地址'
}];
const Overview = () => {
  return React.createElement("section", {
    className: "relative w-full bg-black"
  }, React.createElement("div", {
    className: "content-section"
  }, React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.3
    },
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }, React.createElement("p", {
    className: "section-label"
  }, "// Overview"), React.createElement("h2", {
    className: "section-title"
  }, "\u7194\u65AD\u6F0F\u6D1E\u6982\u8FF0")), React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.2
    },
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.1
    },
    className: "info-grid mt-8"
  }, overviewCards.map(card => React.createElement("div", {
    key: card.label,
    className: "tech-card"
  }, React.createElement("div", {
    className: "text-xs text-white/60 font-body uppercase tracking-wider"
  }, card.label), React.createElement("div", {
    className: "mt-3 font-heading italic text-white text-2xl leading-tight tracking-[-0.5px]"
  }, card.value))))));
};
const OutOfOrder = () => {
  const meltdownCode = `; x0 = 非法内核地址，val = 泄露的字节值
mov al, byte [x0]          ; 1. 乱序执行读取内核内存
shl al, 12                 ; 2. 左移12位作为索引
mov ebx, [array + rax]     ; 3. 访问探测数组（留下缓存痕迹）
; 虽然步骤1最终会触发异常，但步骤3的缓存副作用已留下`;
  return React.createElement("section", {
    className: "relative w-full bg-black"
  }, React.createElement("div", {
    className: "content-section"
  }, React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.3
    },
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }, React.createElement("p", {
    className: "section-label"
  }, "// Out-of-Order"), React.createElement("h2", {
    className: "section-title"
  }, "\u4E71\u5E8F\u6267\u884C\u4E0E\u6743\u9650\u68C0\u67E5")), React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.2
    },
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.1
    },
    className: "mt-8 space-y-6"
  }, React.createElement("p", {
    className: "text-sm md:text-base text-white/85 font-body font-light leading-relaxed max-w-3xl"
  }, "\u73B0\u4EE3 CPU \u4E3A\u63D0\u5347\u541E\u5410\u91CF\u91C7\u7528", React.createElement("strong", {
    className: "text-white"
  }, "\u4E71\u5E8F\u6267\u884C"), "\u673A\u5236\uFF1A\u6307\u4EE4\u5728\u8D44\u6E90\u5C31\u7EEA\u540E\u5373\u5F00\u59CB\u6267\u884C\uFF0C \u800C\u975E\u4E25\u683C\u6309\u7A0B\u5E8F\u987A\u5E8F\u3002\u8FD9\u610F\u5473\u7740\u4E00\u6761\u8BBF\u95EE\u5185\u6838\u5185\u5B58\u7684\u6307\u4EE4\uFF0C\u4F1A\u5728\u6743\u9650\u68C0\u67E5\u5B8C\u6210\u4E4B\u524D\u5C31\u5148\u53D1\u51FA\u5185\u5B58\u8BFB\u53D6\u8BF7\u6C42\u3002"), React.createElement("p", {
    className: "text-sm md:text-base text-white/85 font-body font-light leading-relaxed max-w-3xl"
  }, "\u6743\u9650\u68C0\u67E5\u901A\u5E38\u9700\u8981\u6570\u5341\u4E2A\u5468\u671F\u624D\u80FD\u5B8C\u6210\uFF0C\u800C\u6570\u636E\u4ECE L1 \u7F13\u5B58\u8FD4\u56DE\u4EC5\u9700\u6570\u4E2A\u5468\u671F\u3002\u5F53\u6743\u9650\u68C0\u67E5\u5931\u8D25\u5E76\u89E6\u53D1\u5F02\u5E38\u65F6\uFF0C CPU \u4F1A\u4E22\u5F03\u4E71\u5E8F\u6267\u884C\u7684\u7ED3\u679C\uFF0C\u4F46", React.createElement("strong", {
    className: "text-white"
  }, "\u8FD9\u4E9B\u6307\u4EE4\u5F15\u53D1\u7684\u7F13\u5B58\u526F\u4F5C\u7528\u5E76\u4E0D\u4F1A\u88AB\u56DE\u6EDA"), "\u2014\u2014 \u8FD9\u6B63\u662F Meltdown \u653B\u51FB\u7684\u7269\u7406\u57FA\u7840\u3002"), React.createElement("div", {
    className: "code-block mt-6"
  }, React.createElement("pre", null, React.createElement("code", null, meltdownCode))), React.createElement("div", {
    className: "formula"
  }, "\u5F02\u5E38\u89E6\u53D1\u65F6\u95F4 > \u7F13\u5B58\u526F\u4F5C\u7528\u4EA7\u751F\u65F6\u95F4"), React.createElement("p", {
    className: "text-sm text-white/70 font-body font-light leading-relaxed max-w-3xl"
  }, "\u5173\u952E\u70B9\uFF1A\u653B\u51FB\u8005\u65E0\u9700\u76F4\u63A5\u83B7\u53D6\u88AB\u8BFB\u53D6\u7684\u503C\uFF0C\u800C\u662F\u901A\u8FC7\u540E\u7EED\u7684", React.createElement("strong", {
    className: "text-white"
  }, "\u4FA7\u4FE1\u9053\u5206\u6790"), "\uFF0C \u4ECE\u63A2\u6D4B\u6570\u7EC4\u7684\u8BBF\u95EE\u5EF6\u8FDF\u4E2D\u91CD\u5EFA\u51FA\u4E71\u5E8F\u6267\u884C\u9636\u6BB5\u8BFB\u53D6\u7684\u5B57\u8282\u3002"))));
};
const compareCards = [{
  label: '根因',
  meltdown: '乱序执行',
  spectre: '推测执行（分支预测）'
}, {
  label: '攻击目标',
  meltdown: '任意内核地址',
  spectre: '受分支预测限制'
}, {
  label: '利用难度',
  meltdown: '较低',
  spectre: '较高'
}, {
  label: '影响范围',
  meltdown: 'Intel 为主',
  spectre: '几乎所有现代 CPU'
}, {
  label: '缓解方式',
  meltdown: 'KPTI',
  spectre: 'Retpoline / LFENCE'
}];
const Comparison = () => {
  return React.createElement("section", {
    className: "relative w-full bg-black"
  }, React.createElement("div", {
    className: "content-section"
  }, React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.3
    },
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }, React.createElement("p", {
    className: "section-label"
  }, "// Comparison"), React.createElement("h2", {
    className: "section-title"
  }, "Meltdown vs Spectre")), React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.2
    },
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.1
    },
    className: "info-grid mt-8"
  }, compareCards.map(card => React.createElement("div", {
    key: card.label,
    className: "tech-card"
  }, React.createElement("div", {
    className: "text-xs text-white/60 font-body uppercase tracking-wider"
  }, card.label), React.createElement("div", {
    className: "mt-4 space-y-2"
  }, React.createElement("div", {
    className: "flex items-start gap-2"
  }, React.createElement("span", {
    className: "cve-id text-[10px] mt-0.5"
  }, "M"), React.createElement("span", {
    className: "text-sm text-white font-body font-light leading-snug"
  }, card.meltdown)), React.createElement("div", {
    className: "flex items-start gap-2"
  }, React.createElement("span", {
    className: "cve-id text-[10px] mt-0.5"
  }, "S"), React.createElement("span", {
    className: "text-sm text-white/80 font-body font-light leading-snug"
  }, card.spectre))))))));
};
const Exploit = () => {
  const steps = [{
    step: '1',
    title: '设置信号处理函数',
    desc: '注册 SIGSEGV 处理函数，用于在非法内存访问触发异常后恢复执行流，避免进程崩溃。'
  }, {
    step: '2',
    title: 'Flush 探测数组缓存',
    desc: '使用 clflush 指令将探测数组所有缓存行逐出，确保后续 Reload 阶段的访问延迟可度量。'
  }, {
    step: '3',
    title: '执行乱序读取序列',
    desc: '触发非法内核地址读取，乱序执行阶段访问探测数组并留下缓存痕迹，随后异常被信号处理函数捕获。'
  }, {
    step: '4',
    title: '信号处理恢复执行',
    desc: 'siglongjmp 或 setjmp/longjmp 跳转回主流程，绕过异常点继续执行。'
  }, {
    step: '5',
    title: 'Reload 探测数组',
    desc: '遍历探测数组测量访问时间，命中缓存的行访问显著更快，由此推断泄露字节的值。'
  }, {
    step: '6',
    title: '逐字节重建内核数据',
    desc: '对每个目标地址重复上述 Flush+Reload 流程，逐字节拼接出内核内存内容。'
  }];
  const frCode = `; Flush+Reload 探测核心
; rdi = 探测数组基址，rcx = 数组大小（按 4096 对齐）
flush_loop:
  clflush [rdi]              ; 逐出缓存行
  add rdi, 4096              ; 步进一个 page（避免预取干扰）
  dec rcx
  jnz flush_loop

; ---- 触发 Meltdown 乱序读取 ----
mov al, byte [kernel_addr]   ; 非法读内核
shl al, 12                   ; 字节值 -> 页索引
mov ebx, [probe + rax]       ; 留下缓存痕迹（异常随后触发）

; ---- Reload 计时 ----
reload_loop:
  rdtsc                       ; 读时间戳计数器 -> edx:eax
  mov esi, eax
  mov eax, [rdi]             ; 访问探测数组某行
  rdtsc
  sub eax, esi               ; 计算访问延迟
  ; 若延迟 < 阈值 => 命中 => 该索引即泄露字节
  add rdi, 4096
  dec rcx
  jnz reload_loop`;
  return React.createElement("section", {
    className: "relative w-full bg-black"
  }, React.createElement("div", {
    className: "content-section"
  }, React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.3
    },
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }, React.createElement("p", {
    className: "section-label"
  }, "// Exploit"), React.createElement("h2", {
    className: "section-title"
  }, "\u653B\u51FB\u6D41\u7A0B\u8BE6\u89E3")), React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.2
    },
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.1
    },
    className: "mt-8"
  }, steps.map(s => React.createElement("div", {
    key: s.step,
    className: "method-step",
    "data-step": s.step
  }, React.createElement("div", {
    className: "font-heading italic text-white text-xl tracking-[-0.5px]"
  }, s.title), React.createElement("p", {
    className: "mt-2 text-sm text-white/80 font-body font-light leading-snug max-w-3xl"
  }, s.desc)))), React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.2
    },
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.15
    },
    className: "code-block mt-10"
  }, React.createElement("pre", null, React.createElement("code", null, frCode)))));
};
const mitigationCards = [{
  label: 'KPTI 补丁',
  value: 'Linux 4.15 引入内核页表隔离，用户态/内核态分立页表'
}, {
  label: 'KAISER',
  value: '德国 Gruss 团队早期方案，KPTI 的前身'
}, {
  label: '硬件微码更新',
  value: 'CPU 厂商通过微码修复乱序执行权限检查时序'
}, {
  label: 'LFENCE 屏障',
  value: '在敏感路径插入 LFENCE 阻断乱序执行越界'
}];
const KPTI = () => {
  return React.createElement("section", {
    className: "relative w-full bg-black"
  }, React.createElement("div", {
    className: "content-section"
  }, React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.3
    },
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }, React.createElement("p", {
    className: "section-label"
  }, "// KPTI"), React.createElement("h2", {
    className: "section-title"
  }, "\u5185\u6838\u9875\u8868\u9694\u79BB KPTI")), React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.2
    },
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.1
    },
    className: "mt-8 space-y-6"
  }, React.createElement("p", {
    className: "text-sm md:text-base text-white/85 font-body font-light leading-relaxed max-w-3xl"
  }, React.createElement("strong", {
    className: "text-white"
  }, "KPTI\uFF08Kernel Page Table Isolation\uFF09"), "\u662F Meltdown \u7684\u6838\u5FC3\u8F6F\u4EF6\u7F13\u89E3\u65B9\u6848\u3002 \u5176\u539F\u7406\u662F\u8BA9\u7528\u6237\u6001\u4E0E\u5185\u6838\u6001\u4F7F\u7528", React.createElement("strong", {
    className: "text-white"
  }, "\u4E24\u5957\u4E0D\u540C\u7684\u9875\u8868"), "\uFF1A\u7528\u6237\u6001\u8FD0\u884C\u65F6\u4EC5\u6620\u5C04\u6781\u5C11\u91CF\u7684 \u5185\u6838\u5165\u53E3 trampoline\uFF0C\u800C\u4E0D\u6620\u5C04\u5185\u6838\u4E3B\u4F53\u5730\u5740\u7A7A\u95F4\u3002"), React.createElement("p", {
    className: "text-sm md:text-base text-white/85 font-body font-light leading-relaxed max-w-3xl"
  }, "\u8FD9\u6837\u5373\u4F7F\u4E71\u5E8F\u6267\u884C\u5C1D\u8BD5\u8BBF\u95EE\u5185\u6838\u5730\u5740\uFF0C\u7531\u4E8E\u7528\u6237\u6001\u9875\u8868\u4E2D\u6839\u672C\u4E0D\u5B58\u5728\u5BF9\u5E94\u6620\u5C04\uFF0CCPU \u53EA\u4F1A\u5F97\u5230\u4E00\u4E2A\u201C\u4E0D\u5B58\u5728\u201D\u7684\u7ED3\u679C\uFF0C \u4E0D\u4F1A\u4EA7\u751F\u53EF\u88AB\u4FA7\u4FE1\u9053\u89C2\u6D4B\u7684\u7F13\u5B58\u526F\u4F5C\u7528\u3002", React.createElement("strong", {
    className: "text-white"
  }, "\u4ECE\u6839\u6E90\u4E0A\u5207\u65AD\u4E86 Meltdown \u7684\u5229\u7528\u8DEF\u5F84"), "\u3002"), React.createElement("p", {
    className: "text-sm md:text-base text-white/85 font-body font-light leading-relaxed max-w-3xl"
  }, "\u4EE3\u4EF7\u662F\u6BCF\u6B21\u7CFB\u7EDF\u8C03\u7528\u3001\u4E2D\u65AD\u3001\u5F02\u5E38\u8FDB\u51FA\u5185\u6838\u90FD\u9700\u8981\u5207\u6362\u9875\u8868\uFF0C\u5E26\u6765\u989D\u5916 TLB flush \u5F00\u9500\u3002", React.createElement("strong", {
    className: "text-white"
  }, "PCID\uFF08Process-Context Identifier\uFF09"), "\u673A\u5236\u5141\u8BB8\u591A\u4E2A\u9875\u8868\u4E0A\u4E0B\u6587\u5171\u5B58\u4E8E TLB\uFF0C \u53EF\u663E\u8457\u964D\u4F4E\u5207\u6362\u6210\u672C\uFF0C\u662F KPTI \u6027\u80FD\u4F18\u5316\u7684\u5173\u952E\u3002"), React.createElement("div", {
    className: "info-grid mt-8"
  }, mitigationCards.map(card => React.createElement("div", {
    key: card.label,
    className: "tech-card"
  }, React.createElement("div", {
    className: "text-xs text-white/60 font-body uppercase tracking-wider"
  }, card.label), React.createElement("div", {
    className: "mt-3 text-sm text-white font-body font-light leading-snug"
  }, card.value)))))));
};
const App = () => {
  return React.createElement("div", {
    className: "bg-black"
  }, React.createElement(Hero, null), React.createElement(Overview, null), React.createElement(OutOfOrder, null), React.createElement(Comparison, null), React.createElement(Exploit, null), React.createElement(KPTI, null));
};
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App, null));
