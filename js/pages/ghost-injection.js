/* generated from src/pages/ghost-injection.jsx — do not edit */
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
    current: "ghost-injection.html"
  }), React.createElement("div", {
    className: "flex-1 flex flex-col items-center justify-center pt-24 px-4 text-center"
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
    className: "w-1.5 h-1.5 rounded-full bg-red-400"
  }), "Hardware Vulnerability")), React.createElement(BlurText, {
    text: "\u5E7D\u7075\u6307\u4EE4\u6CE8\u5165 Spectre",
    className: "hero-title font-heading italic text-white leading-[0.8] max-w-3xl text-6xl md:text-7xl lg:text-[5.5rem] tracking-[-4px] mt-6"
  }), React.createElement(motion.p, {
    initial: fadeUp.initial,
    animate: fadeUp.animate,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
      delay: 0.8
    },
    className: "mt-4 text-sm md:text-base text-white/90 max-w-2xl font-body font-light leading-tight"
  }, React.createElement("span", {
    className: "cve-id mr-2"
  }, "CVE-2017-5753"), "\u63A8\u6D4B\u6267\u884C\u4E0E\u5206\u652F\u9884\u6D4B\u7684\u4FA7\u4FE1\u9053\u653B\u51FB"), React.createElement(motion.div, {
    initial: fadeUp.initial,
    animate: fadeUp.animate,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
      delay: 1.1
    },
    className: "flex items-center gap-6 mt-8"
  }, React.createElement("a", {
    href: "#overview",
    className: "liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-medium text-white flex items-center gap-2 font-body"
  }, "\u6DF1\u5165\u5206\u6790", React.createElement(ArrowUpRight, {
    className: "h-5 w-5"
  })), React.createElement("a", {
    href: "#mitigation",
    className: "flex items-center gap-2 text-sm font-medium text-white/80 font-body"
  }, "\u67E5\u770B\u7F13\u89E3\u63AA\u65BD"))), React.createElement(motion.div, {
    initial: fadeUp.initial,
    animate: fadeUp.animate,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
      delay: 1.3
    },
    className: "flex flex-col items-center gap-4 pb-8 px-4"
  }, React.createElement("div", {
    className: "liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body"
  }, "\u5728\u7845\u57FA\u7684\u63A8\u6D4B\u8DEF\u5F84\u4E0A\uFF0C\u8BFB\u53D6\u672C\u4E0D\u8BE5\u88AB\u770B\u89C1\u7684\u6570\u636E"))));
};
const overviewItems = [{
  label: 'CVE ID',
  value: 'CVE-2017-5753',
  mono: true
}, {
  label: '漏洞类型',
  value: '侧信道攻击（硬件级）'
}, {
  label: '根因',
  value: 'CPU 推测执行 + 分支预测'
}, {
  label: '影响范围',
  value: '几乎所有现代 CPU（Intel / AMD / ARM）'
}, {
  label: '披露时间',
  value: '2018 年 1 月'
}, {
  label: '攻击面',
  value: '用户态 → 内核态数据泄露'
}];
const Overview = () => {
  return React.createElement("section", {
    id: "overview",
    className: "bg-black"
  }, React.createElement("div", {
    className: "content-section"
  }, React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.2
    },
    transition: {
      duration: 0.7,
      ease: 'easeOut'
    }
  }, React.createElement("p", {
    className: "section-label"
  }, "// Overview"), React.createElement("h2", {
    className: "section-title"
  }, "\u5E7D\u7075\u6F0F\u6D1E\u6982\u8FF0"), React.createElement("p", {
    className: "text-sm md:text-base text-white/70 font-body font-light leading-relaxed max-w-3xl mb-10"
  }, "Spectre \u662F\u4E00\u7C7B\u57FA\u4E8E\u786C\u4EF6\u5B9E\u73B0\u7F3A\u9677\u7684\u4FA7\u4FE1\u9053\u6F0F\u6D1E\u5BB6\u65CF\u3002\u5B83\u5229\u7528\u73B0\u4EE3 CPU \u4E3A\u8FFD\u6C42\u6027\u80FD\u800C\u91C7\u7528\u7684\u300C\u63A8\u6D4B\u6267\u884C\u300D\u673A\u5236\uFF0C \u8BF1\u4F7F\u5904\u7406\u5668\u5728\u5206\u652F\u9884\u6D4B\u9519\u8BEF\u7684\u60C5\u51B5\u4E0B\u4ECD\u6267\u884C\u672C\u4E0D\u8BE5\u6267\u884C\u7684\u4EE3\u7801\u8DEF\u5F84\uFF0C\u518D\u901A\u8FC7\u7F13\u5B58\u4FA7\u4FE1\u9053\u628A\u673A\u5BC6\u6570\u636E\"\u4FA7\u6F0F\"\u51FA\u6765\u3002 \u5B83\u6253\u7834\u4E86\u8FDB\u7A0B\u9694\u79BB\u4E0E\u7279\u6743\u9694\u79BB\u7684\u6839\u672C\u5047\u8BBE\uFF0C\u5F71\u54CD\u8303\u56F4\u6A2A\u8DE8\u684C\u9762\u3001\u670D\u52A1\u5668\u4E0E\u79FB\u52A8\u5E73\u53F0\u3002"), React.createElement("div", {
    className: "info-grid"
  }, overviewItems.map(item => React.createElement("div", {
    key: item.label,
    className: "tech-card"
  }, React.createElement("div", {
    className: "text-xs text-white/60 font-body uppercase tracking-wider mb-3"
  }, item.label), React.createElement("div", {
    className: 'text-white text-lg ' + (item.mono ? 'font-mono' : 'font-heading italic tracking-[-0.5px]')
  }, item.value)))))));
};
const speculationCode = `if (x < array_size) {
    // 分支预测器可能"猜对"并推测执行
    val = array2[array1[x] * 512];
}`;
const Speculation = () => {
  return React.createElement("section", {
    className: "bg-black"
  }, React.createElement("div", {
    className: "content-section"
  }, React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.2
    },
    transition: {
      duration: 0.7,
      ease: 'easeOut'
    }
  }, React.createElement("p", {
    className: "section-label"
  }, "// Speculation"), React.createElement("h2", {
    className: "section-title"
  }, "\u5206\u652F\u9884\u6D4B\u4E0E\u63A8\u6D4B\u6267\u884C"), React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-6 mt-8"
  }, React.createElement("div", {
    className: "tech-card"
  }, React.createElement("h3", {
    className: "text-white font-heading italic text-2xl mb-3 tracking-[-0.5px]"
  }, "CPU \u6D41\u6C34\u7EBF\u4E0E\u5206\u652F\u9884\u6D4B\u5668"), React.createElement("p", {
    className: "text-sm text-white/75 font-body font-light leading-relaxed"
  }, "\u73B0\u4EE3\u5904\u7406\u5668\u91C7\u7528\u6DF1\u5EA6\u6D41\u6C34\u7EBF\uFF0C\u9047\u5230\u6761\u4EF6\u5206\u652F\u65F6\u82E5\u505C\u4E0B\u6765\u7B49\u5F85\u7ED3\u679C\u4F1A\u635F\u5931\u6570\u5341\u4E2A\u65F6\u949F\u5468\u671F\u3002 \u5206\u652F\u9884\u6D4B\u5668\uFF08Branch Predictor\uFF09\u901A\u8FC7\u5386\u53F2\u6A21\u5F0F\u731C\u6D4B\u5206\u652F\u8D70\u5411\uFF0C\u8BA9\u6D41\u6C34\u7EBF\u7EE7\u7EED\u586B\u5145\u5B9E\u6307\u4EE4\u3002")), React.createElement("div", {
    className: "tech-card"
  }, React.createElement("h3", {
    className: "text-white font-heading italic text-2xl mb-3 tracking-[-0.5px]"
  }, "\u63A8\u6D4B\u6267\u884C\uFF1A\u5148\u6267\u884C\u518D\u9A8C\u8BC1"), React.createElement("p", {
    className: "text-sm text-white/75 font-body font-light leading-relaxed"
  }, "\u5728\u9884\u6D4B\u65B9\u5411\u4E0A\uFF0CCPU \u4F1A\u5148\u300C\u63A8\u6D4B\u6267\u884C\u300D\u540E\u7EED\u6307\u4EE4\u5E76\u628A\u7ED3\u679C\u6682\u5B58\u4E8E\u5FAE\u67B6\u6784\u72B6\u6001\uFF08\u5982 Cache\uFF09\u3002 \u4E00\u65E6\u53D1\u73B0\u9884\u6D4B\u9519\u8BEF\uFF0C\u67B6\u6784\u72B6\u6001\u4F1A\u88AB\u56DE\u6EDA\uFF0C\u4F46\u7F13\u5B58\u7684\u75D5\u8FF9\u4E0D\u4F1A\u968F\u4E4B\u64A4\u9500\u2014\u2014\u8FD9\u6B63\u662F\u5E7D\u7075\u7684\u5165\u53E3\u3002"))), React.createElement("div", {
    className: "tech-card mt-6"
  }, React.createElement("h3", {
    className: "text-white font-heading italic text-2xl mb-3 tracking-[-0.5px]"
  }, "\u63A8\u6D4B\u6267\u884C\u7A97\u53E3"), React.createElement("p", {
    className: "text-sm text-white/75 font-body font-light leading-relaxed mb-4"
  }, "\u4ECE\u5206\u652F\u9884\u6D4B\u5230\u7ED3\u679C\u56DE\u6EDA\u4E4B\u95F4\u7684\u65F6\u95F4\u7A97\u53E3\uFF0C\u662F\u653B\u51FB\u8005\u53EF\u5229\u7528\u7684\u300C\u63A8\u6D4B\u6267\u884C\u7A97\u53E3\u300D\u3002 \u8D8A\u754C\u7684\u8BFB\u53D6\u4F1A\u53D1\u751F\u5728\u7A97\u53E3\u5185\uFF0C\u5BF9\u5E94\u7684\u7F13\u5B58\u884C\u5219\u4F1A\u88AB\u52A0\u8F7D\u8FDB L1\uFF0C\u4E3A\u4FA7\u4FE1\u9053\u7559\u4E0B\u53EF\u88AB\u63A2\u6D4B\u7684\u75D5\u8FF9\uFF1A"), React.createElement("div", {
    className: "code-block"
  }, React.createElement("pre", null, speculationCode))), React.createElement("div", {
    className: "tech-card mt-6"
  }, React.createElement("h3", {
    className: "text-white font-heading italic text-2xl mb-3 tracking-[-0.5px]"
  }, "\u5206\u652F\u9884\u6D4B\u547D\u4E2D\u7387"), React.createElement("p", {
    className: "text-sm text-white/75 font-body font-light leading-relaxed mb-2"
  }, "\u73B0\u4EE3\u5206\u652F\u9884\u6D4B\u5668\u5728\u5178\u578B\u5DE5\u4F5C\u8D1F\u8F7D\u4E0A\u7684\u547D\u4E2D\u7387\u6781\u9AD8\uFF0C\u653B\u51FB\u8005\u901A\u8FC7\u53CD\u590D\u8BAD\u7EC3\u53EF\u8BA9\u5176\u51E0\u4E4E\u300C\u5FC5\u7136\u731C\u5BF9\u300D\uFF0C \u4ECE\u800C\u7A33\u5B9A\u89E6\u53D1\u63A8\u6D4B\u6267\u884C\u5E76\u653E\u5927\u4FA7\u4FE1\u9053\u4FE1\u53F7\uFF1A"), React.createElement("div", {
    className: "formula"
  }, "P", React.createElement("sub", null, "predict"), " = N", React.createElement("sub", null, "hit"), " / (N", React.createElement("sub", null, "hit"), " + N", React.createElement("sub", null, "miss"), ") \xA0\u2248\xA0 95%~99%")))));
};
const flushReloadCode = `// Flush 阶段：把目标缓存行逐出
clflush(&array2[i * 512]);
// 等待推测执行完成
// Reload 阶段：测量访问时间
time1 = rdtsc();
access(array2[i * 512]);
time2 = rdtsc();
if (time2 - time1 < THRESHOLD) {
    // 缓存命中 → 推测执行访问了此地址
}`;
const attackSteps = [{
  title: '训练分支预测器',
  desc: '反复以合法输入调用同一分支，让预测器建立「分支会执行」的预期。'
}, {
  title: '触发越界推测执行',
  desc: '传入越界索引，预测器仍沿旧路径推测执行，读取本不该访问的机密数据。'
}, {
  title: '通过缓存留下痕迹',
  desc: '推测执行的内存访问把对应缓存行载入 L1，构成可被探测的微架构状态。'
}, {
  title: 'Flush+Reload 重建数据',
  desc: '逐出后重新加载探测数组，依据访问时间差反推出被读取的字节值。'
}];
const SideChannel = () => {
  return React.createElement("section", {
    className: "bg-black"
  }, React.createElement("div", {
    className: "content-section"
  }, React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.2
    },
    transition: {
      duration: 0.7,
      ease: 'easeOut'
    }
  }, React.createElement("p", {
    className: "section-label"
  }, "// Side Channel"), React.createElement("h2", {
    className: "section-title"
  }, "Cache \u4FA7\u4FE1\u9053\u653B\u51FB"), React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-6 mt-8"
  }, React.createElement("div", {
    className: "tech-card"
  }, React.createElement("h3", {
    className: "text-white font-heading italic text-2xl mb-3 tracking-[-0.5px]"
  }, "Flush+Reload \u6280\u672F"), React.createElement("p", {
    className: "text-sm text-white/75 font-body font-light leading-relaxed"
  }, "Flush+Reload \u662F\u4E00\u79CD\u5171\u4EAB\u5185\u5B58\u4E0B\u7684\u9AD8\u7CBE\u5EA6\u7F13\u5B58\u4FA7\u4FE1\u9053\uFF1A\u5148\u7528 ", React.createElement("span", {
    className: "cve-id"
  }, "clflush"), " \u628A\u76EE\u6807\u884C\u9010\u51FA\uFF0C \u7B49\u5F85\u53D7\u5BB3\u8005\u6267\u884C\uFF0C\u518D\u91CD\u65B0\u52A0\u8F7D\u5E76\u6D4B\u91CF\u8BBF\u95EE\u8017\u65F6\u3002\u82E5\u547D\u4E2D\u8BF4\u660E\u8BE5\u884C\u5DF2\u88AB\u53D7\u5BB3\u8005\u52A0\u8F7D\u8FDB\u7F13\u5B58\u3002")), React.createElement("div", {
    className: "tech-card"
  }, React.createElement("h3", {
    className: "text-white font-heading italic text-2xl mb-3 tracking-[-0.5px]"
  }, "\u65F6\u95F4\u5DEE\u6D4B\u91CF\uFF1A\u547D\u4E2D vs \u672A\u547D\u4E2D"), React.createElement("p", {
    className: "text-sm text-white/75 font-body font-light leading-relaxed"
  }, "\u7F13\u5B58\u547D\u4E2D\u901A\u5E38\u5728\u6570\u5341\u4E2A\u65F6\u949F\u5468\u671F\u5185\u8FD4\u56DE\uFF0C\u800C\u672A\u547D\u4E2D\u9700\u8BBF\u95EE\u4E3B\u5B58\u53EF\u8FBE\u6570\u767E\u5468\u671F\u3002 \u501F\u52A9 ", React.createElement("span", {
    className: "cve-id"
  }, "rdtsc"), " \u8BFB\u53D6\u65F6\u95F4\u6233\u8BA1\u6570\u5668\uFF0C\u653B\u51FB\u8005\u53EF\u4EE5\u6E05\u695A\u533A\u5206\u4E24\u79CD\u72B6\u6001\u5E76\u91CD\u5EFA\u673A\u5BC6\u5B57\u8282\u3002"))), React.createElement("div", {
    className: "code-block mt-6"
  }, React.createElement("pre", null, flushReloadCode)), React.createElement("div", {
    className: "timeline mt-8"
  }, attackSteps.map(step => React.createElement("div", {
    className: "timeline-item",
    key: step.title
  }, React.createElement("div", {
    className: "text-white font-heading italic text-xl tracking-[-0.5px]"
  }, step.title), React.createElement("div", {
    className: "text-sm text-white/70 font-body font-light mt-1 leading-relaxed"
  }, step.desc)))))));
};
const pocCode = `// 1. 训练分支预测器：用合法索引反复触发同一分支
for (int i = 0; i < 99; i++) victim_call(i);

// 2. 构造越界访问：传入恶意偏移，诱使推测执行读取机密
victim_call(secret_offset);   // x 越界 → array1[x] 指向内核数据

// 3. 通过缓存侧信道传递数据：推测执行中
//    array2[array1[x] * 512] 被加载进 L1

// 4. 重建泄露的机密数据：逐字节 Flush+Reload
for (int i = 0; i < 256; i++) {
    flush(&array2[i * 512]);
}
victim_call(secret_offset);
for (int i = 0; i < 256; i++) {
    if (reload_time(&array2[i * 512]) < THRESHOLD) {
        leaked_byte = i;   // 命中即为 array1[x] 的值
        break;
    }
}`;
const pocSteps = [{
  title: '训练分支预测器',
  desc: '以大量合法输入反复执行同一分支，使预测器「信任」该分支会被执行，建立稳定的预测路径。'
}, {
  title: '构造越界访问',
  desc: '利用推测执行读取内核或越界数据：传入恶意偏移，使 array1[x] 越界指向机密内存区域。'
}, {
  title: '通过缓存侧信道传递数据',
  desc: '推测执行的内存访问把 array2[secret * 512] 这一缓存行载入 L1，把数据值"编码"进缓存位置。'
}, {
  title: '重建泄露的机密数据',
  desc: '对探测数组逐行 Flush+Reload，找出命中行，其索引即为被读取字节的具体数值。'
}];
const PoC = () => {
  return React.createElement("section", {
    id: "poc",
    className: "bg-black"
  }, React.createElement("div", {
    className: "content-section"
  }, React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.2
    },
    transition: {
      duration: 0.7,
      ease: 'easeOut'
    }
  }, React.createElement("p", {
    className: "section-label"
  }, "// PoC"), React.createElement("h2", {
    className: "section-title"
  }, "\u6982\u5FF5\u9A8C\u8BC1\u5206\u6790"), React.createElement("p", {
    className: "text-sm md:text-base text-white/70 font-body font-light leading-relaxed max-w-3xl mb-8"
  }, "\u4E0B\u9762\u662F\u4E00\u4E2A\u5178\u578B Spectre V1\uFF08Bounds Check Bypass\uFF09PoC \u7684\u5B8C\u6574\u653B\u51FB\u6D41\u7A0B\u3002 \u5B83\u628A\u4E00\u6B21\u300C\u672C\u4E0D\u8BE5\u53D1\u751F\u300D\u7684\u8D8A\u754C\u8BFB\u53D6\uFF0C\u8F6C\u5316\u4E3A\u53EF\u88AB\u89C2\u5BDF\u7684\u7F13\u5B58\u4FA7\u4FE1\u9053\u4FE1\u53F7\uFF0C\u6700\u7EC8\u9010\u5B57\u8282\u91CD\u5EFA\u673A\u5BC6\u6570\u636E\u3002"), React.createElement("div", {
    className: "tech-card"
  }, pocSteps.map((step, idx) => React.createElement("div", {
    className: "method-step",
    "data-step": idx + 1,
    key: step.title
  }, React.createElement("div", {
    className: "text-white font-heading italic text-2xl tracking-[-0.5px]"
  }, step.title), React.createElement("div", {
    className: "text-sm text-white/75 font-body font-light mt-2 leading-relaxed"
  }, step.desc)))), React.createElement("div", {
    className: "code-block mt-6"
  }, React.createElement("pre", null, pocCode)))));
};
const mitigations = [{
  title: 'Retpoline',
  sub: '推测执行屏障',
  desc: '用间接分支跳转的替代实现，阻止推测执行沿错误目标前进，主要缓解 Spectre V2。'
}, {
  title: 'LFENCE 指令插入',
  sub: '序列化屏障',
  desc: '在边界检查后插入 LFENCE，强制处理器在确认条件前不进行推测执行，缓解 V1 越界访问。'
}, {
  title: 'KPTI',
  sub: '内核页表隔离',
  desc: '将内核页表与用户态完全隔离，消除用户态推测执行访问内核内存的路径。'
}, {
  title: '浏览器计时器精度降低',
  sub: '削弱侧信道',
  desc: '降低 performance.now / SharedArrayBuffer 等计时精度，使缓存时间差难以被测量。'
}, {
  title: '硬件微码更新',
  sub: 'CPU Microcode',
  desc: '厂商通过微码更新提供新的推测执行控制接口与间接分支限制机制（IBRS / IBPB / STIBP）。'
}, {
  title: 'Speculative Store Bypass 禁用',
  sub: 'SSBD',
  desc: '禁用「推测存储器旁路」，避免依赖旧值的推测加载被攻击者利用（Spectre V4）。'
}];
const Mitigation = () => {
  return React.createElement("section", {
    id: "mitigation",
    className: "bg-black"
  }, React.createElement("div", {
    className: "content-section"
  }, React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.2
    },
    transition: {
      duration: 0.7,
      ease: 'easeOut'
    }
  }, React.createElement("p", {
    className: "section-label"
  }, "// Mitigation"), React.createElement("h2", {
    className: "section-title"
  }, "\u7F13\u89E3\u4E0E\u9632\u5FA1"), React.createElement("p", {
    className: "text-sm md:text-base text-white/70 font-body font-light leading-relaxed max-w-3xl mb-10"
  }, "\u7531\u4E8E Spectre \u6839\u690D\u4E8E\u786C\u4EF6\u5FAE\u67B6\u6784\uFF0C\u65E0\u6CD5\u901A\u8FC7\u5355\u4E00\u8865\u4E01\u5F7B\u5E95\u6D88\u9664\u3002\u5F53\u524D\u7684\u9632\u5FA1\u4F53\u7CFB\u5728\u7F16\u8BD1\u5668\u3001\u64CD\u4F5C\u7CFB\u7EDF\u3001 \u6D4F\u89C8\u5668\u4E0E\u786C\u4EF6\u5FAE\u7801\u591A\u4E2A\u5C42\u9762\u534F\u540C\u5E03\u9632\uFF0C\u4EE5\u7F29\u5C0F\u63A8\u6D4B\u6267\u884C\u7A97\u53E3\u3001\u524A\u5F31\u4FA7\u4FE1\u9053\u53EF\u89C2\u6D4B\u6027\u3002"), React.createElement("div", {
    className: "info-grid"
  }, mitigations.map(m => React.createElement("div", {
    className: "tech-card",
    key: m.title
  }, React.createElement("div", {
    className: "flex items-center gap-2 mb-3"
  }, React.createElement("span", {
    className: "vuln-badge"
  }, "Mitigation")), React.createElement("div", {
    className: "text-white font-heading italic text-2xl tracking-[-0.5px]"
  }, m.title), React.createElement("div", {
    className: "text-xs text-white/60 font-body mt-1 mb-3"
  }, m.sub), React.createElement("div", {
    className: "text-sm text-white/75 font-body font-light leading-relaxed"
  }, m.desc)))))));
};
const App = () => {
  return React.createElement("div", {
    className: "bg-black"
  }, React.createElement(Hero, null), React.createElement(Overview, null), React.createElement(Speculation, null), React.createElement(SideChannel, null), React.createElement(PoC, null), React.createElement(Mitigation, null));
};
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App, null));
