/* generated from src/pages/eternal-blue.jsx — do not edit */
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
const inView = {
  once: true,
  margin: '-80px'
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
    current: "eternal-blue.html"
  }), React.createElement("div", {
    className: "hero-stack flex-1 flex flex-col items-center justify-center pt-24 px-4 text-center"
  }, React.createElement(motion.div, {
    initial: fadeUp.initial,
    animate: fadeUp.animate,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
      delay: 0.3
    }
  }, React.createElement("span", {
    className: "vuln-badge"
  }, React.createElement("span", {
    className: "inline-block w-1.5 h-1.5 rounded-full bg-red-400"
  }), "Critical Vulnerability")), React.createElement(BlurText, {
    text: "\u6C38\u6052\u4E4B\u84DD EternalBlue",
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
    className: "cve-id"
  }, "CVE-2017-0144"), ' · ', React.createElement("span", {
    className: "cve-id"
  }, "MS17-010"), ' — ', "SMBv1 \u534F\u8BAE\u7F13\u51B2\u533A\u6EA2\u51FA\u6F0F\u6D1E\u6DF1\u5EA6\u5206\u6790"), React.createElement(motion.div, {
    initial: fadeUp.initial,
    animate: fadeUp.animate,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
      delay: 1.1
    },
    className: "flex items-stretch gap-4 mt-8 justify-center flex-wrap"
  }, React.createElement("div", {
    className: "liquid-glass rounded-[1.25rem] p-5 w-[200px] flex flex-col"
  }, React.createElement("div", {
    className: "font-heading italic text-white text-4xl tracking-[-1px] leading-none"
  }, "8.1"), React.createElement("div", {
    className: "text-xs text-white font-body font-light mt-2"
  }, "CVSS \u8BC4\u5206 \xB7 High")), React.createElement("div", {
    className: "liquid-glass rounded-[1.25rem] p-5 w-[200px] flex flex-col"
  }, React.createElement("div", {
    className: "font-heading italic text-white text-4xl tracking-[-1px] leading-none"
  }, "RCE"), React.createElement("div", {
    className: "text-xs text-white font-body font-light mt-2"
  }, "\u8FDC\u7A0B\u4EE3\u7801\u6267\u884C")), React.createElement("div", {
    className: "liquid-glass rounded-[1.25rem] p-5 w-[200px] flex flex-col"
  }, React.createElement("div", {
    className: "font-heading italic text-white text-4xl tracking-[-1px] leading-none"
  }, "2017"), React.createElement("div", {
    className: "text-xs text-white font-body font-light mt-2"
  }, "\u62AB\u9732\u5E74\u4EFD \xB7 4 \u6708")))), React.createElement(motion.div, {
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
  }, "\u4ECE SMBv1 \u534F\u8BAE\u7F3A\u9677\u5230 DoublePulsar \u540E\u95E8 \xB7 \u5B8C\u6574\u5229\u7528\u94FE\u5256\u6790"))));
};
const overviewCards = [{
  label: 'CVE ID',
  value: 'CVE-2017-0144',
  mono: true
}, {
  label: '影响协议',
  value: 'SMBv1 (Server Message Block)'
}, {
  label: 'CVSS 评分',
  value: '8.1 (High)'
}, {
  label: '披露时间',
  value: '2017 年 4 月'
}, {
  label: '攻击类型',
  value: '远程代码执行 (RCE)'
}, {
  label: '影响范围',
  value: 'Windows XP ~ Windows Server 2016'
}];
const Overview = () => {
  return React.createElement("section", {
    className: "relative w-full bg-black"
  }, React.createElement("div", {
    className: "content-section"
  }, React.createElement(motion.p, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    },
    className: "section-label"
  }, "// Overview"), React.createElement(motion.h2, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.05
    },
    className: "section-title"
  }, "\u6F0F\u6D1E\u6982\u8FF0"), React.createElement(motion.p, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.1
    },
    className: "text-sm md:text-base text-white/70 font-body font-light leading-snug max-w-3xl mb-10"
  }, "EternalBlue\uFF08\u6C38\u6052\u4E4B\u84DD\uFF09\u662F\u7531\u7F8E\u56FD\u56FD\u5BB6\u5B89\u5168\u5C40\uFF08NSA\uFF09\u5F00\u53D1\u3001\u540E\u88AB Shadow Brokers \u7EC4\u7EC7\u6CC4\u9732\u7684 SMBv1 \u534F\u8BAE\u6F0F\u6D1E\u5229\u7528\u5DE5\u5177\u3002\u8BE5\u6F0F\u6D1E\u5B58\u5728\u4E8E Windows SMBv1 \u534F\u8BAE\u5BF9 Transaction2 \u8BF7\u6C42\u7684\u5904\u7406\u903B\u8F91\u4E2D\uFF0C\u653B\u51FB\u8005\u65E0\u9700\u4EFB\u4F55\u8EAB\u4EFD\u8BA4\u8BC1\u5373\u53EF\u901A\u8FC7\u53D1\u9001\u7279\u5236 SMB \u6570\u636E\u5305\u89E6\u53D1\u7F13\u51B2\u533A\u6EA2\u51FA\uFF0C\u6700\u7EC8\u5728\u76EE\u6807\u7CFB\u7EDF\u4E0A\u6267\u884C\u4EFB\u610F\u4EE3\u7801\u30022017 \u5E74 5 \u6708 WannaCry \u52D2\u7D22\u75C5\u6BD2\u5229\u7528\u6B64\u6F0F\u6D1E\u5728\u5168\u7403\u8303\u56F4\u5185\u5927\u89C4\u6A21\u4F20\u64AD\uFF0C\u9020\u6210\u91CD\u5927\u5F71\u54CD\u3002"), React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.15
    },
    className: "info-grid"
  }, overviewCards.map(card => React.createElement("div", {
    key: card.label,
    className: "tech-card"
  }, React.createElement("div", {
    className: "text-xs text-white/60 font-body uppercase tracking-wider mb-3"
  }, card.label), React.createElement("div", {
    className: 'font-heading italic text-white text-2xl tracking-[-0.5px] leading-tight' + (card.mono ? ' font-mono not-italic' : '')
  }, card.value))))));
};
const VulnMechanism = () => {
  return React.createElement("section", {
    className: "relative w-full bg-black"
  }, React.createElement("div", {
    className: "content-section"
  }, React.createElement(motion.p, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    },
    className: "section-label"
  }, "// Vulnerability"), React.createElement(motion.h2, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.05
    },
    className: "section-title"
  }, "SMBv1 \u7F13\u51B2\u533A\u6EA2\u51FA"), React.createElement(motion.p, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.1
    },
    className: "text-sm md:text-base text-white/70 font-body font-light leading-snug max-w-3xl mb-8"
  }, "\u6F0F\u6D1E\u6839\u6E90\u4E8E SMBv1 \u534F\u8BAE\u5728\u5904\u7406 Transaction2 Secondary \u8BF7\u6C42\u65F6\uFF0C\u5BF9 FEA\uFF08File Extended Attributes\uFF09\u5217\u8868\u7684\u5C3A\u5BF8\u8BA1\u7B97\u5B58\u5728\u7B26\u53F7\u6269\u5C55\u7F3A\u9677\u3002\u670D\u52A1\u5668\u5728 ", React.createElement("code", {
    className: "text-white/90"
  }, "_srvNetSMBTransacteBuffer"), " \u4E2D\u4EE5 16 \u4F4D\u6709\u7B26\u53F7\u6574\u6570\u8BFB\u53D6 FEA \u5217\u8868\u957F\u5EA6\uFF0C\u4F46\u5728\u540E\u7EED\u5206\u914D\u4E0E\u62F7\u8D1D\u65F6\u5374\u4F7F\u7528 32 \u4F4D\u65E0\u7B26\u53F7\u8BED\u4E49\uFF0C\u5BFC\u81F4\u7F13\u51B2\u533A\u6309\u8F83\u5C0F\u5C3A\u5BF8\u5206\u914D\u3001\u5374\u6309\u8F83\u5927\u5C3A\u5BF8\u5199\u5165\u6570\u636E\uFF0C\u5F62\u6210\u975E\u5206\u9875\u6C60\u4E2D\u7684\u5806\u6EA2\u51FA\u3002"), React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.15
    },
    className: "formula"
  }, "alloc_size = (int16)FEA_list_size \xA0\u2260\xA0 copy_size = (uint32)FEA_list_size"), React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.2
    },
    className: "code-block"
  }, React.createElement("pre", null, `// SMBv1 Transaction2 Secondary 请求处理伪代码
// 漏洞点：FEA 列表长度的符号扩展不一致

NTSTATUS SrvSmbTransaction2Secondary(...) {
    // 从 SMB 数据包中读取 FEA 列表大小（16 位有符号）
    int16  feaListSize16 = *(int16*)(reqData + FEA_SIZE_OFFSET);

    // 分配非分页池缓冲区 —— 使用 16 位有符号值
    // 当 feaListSize16 为负数时，分配极小缓冲区
    ULONG allocSize = (ULONG)(int16)feaListSize16;   // ← 溢出点：截断为小值
    buffer = SrvNetSMBTransacteBuffer(allocSize);

    // 拷贝数据 —— 使用 32 位原始长度
    // 实际写入字节数远大于分配大小 → 堆溢出
    RtlCopyMemory(buffer,
                  reqData + FEA_LIST_OFFSET,
                  feaListSize32);                       // ← 越界写入

    // 后续解析 FEA 列表，触发非分页池元数据破坏
    SrvSmbParseFeaList(buffer, feaListSize32);
}`)), React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.25
    },
    className: "info-grid mt-8"
  }, React.createElement("div", {
    className: "tech-card"
  }, React.createElement("div", {
    className: "text-xs text-white/60 font-body uppercase tracking-wider mb-3"
  }, "\u89E6\u53D1\u4F4D\u7F6E"), React.createElement("div", {
    className: "font-heading italic text-white text-xl tracking-[-0.5px] leading-tight"
  }, "Transaction2 Secondary \u8BF7\u6C42"), React.createElement("div", {
    className: "text-xs text-white/60 font-body font-light mt-2"
  }, "SMB \u547D\u4EE4\u5B57 0x32")), React.createElement("div", {
    className: "tech-card"
  }, React.createElement("div", {
    className: "text-xs text-white/60 font-body uppercase tracking-wider mb-3"
  }, "\u5185\u5B58\u533A\u57DF"), React.createElement("div", {
    className: "font-heading italic text-white text-xl tracking-[-0.5px] leading-tight"
  }, "\u975E\u5206\u9875\u6C60 (NonPagedPool)"), React.createElement("div", {
    className: "text-xs text-white/60 font-body font-light mt-2"
  }, "\u5185\u6838\u6001\u5806\u6EA2\u51FA")), React.createElement("div", {
    className: "tech-card"
  }, React.createElement("div", {
    className: "text-xs text-white/60 font-body uppercase tracking-wider mb-3"
  }, "\u8BA4\u8BC1\u8981\u6C42"), React.createElement("div", {
    className: "font-heading italic text-white text-xl tracking-[-0.5px] leading-tight"
  }, "\u65E0\u9700\u8BA4\u8BC1"), React.createElement("div", {
    className: "text-xs text-white/60 font-body font-light mt-2"
  }, "\u533F\u540D SMB \u8FDE\u63A5\u5373\u53EF\u89E6\u53D1")))));
};
const exploitChain = [{
  title: '发送恶意 SMBv1 Negotiate 请求',
  desc: '攻击者向目标 445 端口发送精心构造的 SMBv1 Negotiate 请求，协商建立会话并准备后续 Transaction2 数据包。'
}, {
  title: '触发 SRVNET 缓冲区溢出',
  desc: '通过 Transaction2 Secondary 请求注入超长 FEA 列表，利用符号扩展缺陷使缓冲区分配过小，造成非分页池堆溢出。'
}, {
  title: '写入 shellcode 到非分页池',
  desc: '溢出数据覆盖相邻池块元数据，将 shellcode 精准布置到可控的非分页池内存区域，等待执行流劫持。'
}, {
  title: '劫持执行流到 shellcode',
  desc: '通过破坏池块结构触发释放后重用，使内核执行流跳转到预先布置的 shellcode 地址，完成控制流劫持。'
}, {
  title: '加载 DoublePulsar 后门',
  desc: 'shellcode 在内核态植入 DoublePulsar 后门，驻留于非分页池，不落地任何文件，极其隐蔽。'
}, {
  title: '获取 SYSTEM 权限',
  desc: '通过后门执行任意 payload（如 DLL 注入到 lsass.exe），最终获得目标系统最高权限。'
}];
const ExploitChain = () => {
  return React.createElement("section", {
    className: "relative w-full bg-black"
  }, React.createElement("div", {
    className: "content-section"
  }, React.createElement(motion.p, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    },
    className: "section-label"
  }, "// Exploit Chain"), React.createElement(motion.h2, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.05
    },
    className: "section-title"
  }, "EternalBlue \u5229\u7528\u94FE"), React.createElement(motion.p, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.1
    },
    className: "text-sm md:text-base text-white/70 font-body font-light leading-snug max-w-3xl mb-8"
  }, "EternalBlue \u7684\u5229\u7528\u94FE\u7ECF\u8FC7\u9AD8\u5EA6\u5DE5\u7A0B\u5316\u8BBE\u8BA1\uFF0C\u4ECE\u521D\u59CB SMB \u8BF7\u6C42\u5230\u6700\u7EC8 SYSTEM \u6743\u9650\u83B7\u53D6\u4EC5\u9700\u6570\u6B21\u7F51\u7EDC\u4EA4\u4E92\u3002\u6574\u4E2A\u5229\u7528\u8FC7\u7A0B\u5B8C\u5168\u5728\u5185\u6838\u6001\u5B8C\u6210\uFF0C\u65E0\u9700\u7528\u6237\u6001\u843D\u5730\u6587\u4EF6\uFF0C\u662F\u6F0F\u6D1E\u5229\u7528\u5DE5\u7A0B\u7684\u7ECF\u5178\u6848\u4F8B\u3002"), React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.15
    },
    className: "timeline"
  }, exploitChain.map((item, idx) => React.createElement("div", {
    key: idx,
    className: "timeline-item"
  }, React.createElement("div", {
    className: "text-xs text-white/50 font-body mb-1"
  }, "STEP ", String(idx + 1).padStart(2, '0')), React.createElement("div", {
    className: "font-heading italic text-white text-xl tracking-[-0.5px] leading-tight"
  }, item.title), React.createElement("div", {
    className: "text-sm text-white/70 font-body font-light mt-2 leading-snug"
  }, item.desc)))), React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.2
    },
    className: "mt-10"
  }, React.createElement("h3", {
    className: "font-heading italic text-white text-3xl tracking-[-1px] mb-4"
  }, "\u5173\u952E\u6B65\u9AA4\u8BE6\u89E3"), React.createElement("div", {
    className: "method-step",
    "data-step": "1"
  }, React.createElement("div", {
    className: "font-heading italic text-white text-xl tracking-[-0.5px]"
  }, "SMBv1 Negotiate \u534F\u5546"), React.createElement("p", {
    className: "text-sm text-white/70 font-body font-light mt-2 leading-snug"
  }, "\u653B\u51FB\u8005\u901A\u8FC7 TCP 445 \u7AEF\u53E3\u5EFA\u7ACB SMB \u8FDE\u63A5\uFF0C\u53D1\u9001 Negotiate \u8BF7\u6C42\u58F0\u660E\u652F\u6301 SMBv1 \u65B9\u8A00\uFF0C\u76EE\u6807\u670D\u52A1\u5668\u54CD\u5E94\u5E76\u5B8C\u6210\u4F1A\u8BDD\u534F\u5546\u3002\u6B64\u9636\u6BB5\u65E0\u9700\u4EFB\u4F55\u51ED\u8BC1\u3002")), React.createElement("div", {
    className: "method-step",
    "data-step": "2"
  }, React.createElement("div", {
    className: "font-heading italic text-white text-xl tracking-[-0.5px]"
  }, "Transaction2 \u89E6\u53D1\u6EA2\u51FA"), React.createElement("p", {
    className: "text-sm text-white/70 font-body font-light mt-2 leading-snug"
  }, "\u53D1\u9001\u6784\u9020\u7684 Transaction2 Secondary \u8BF7\u6C42\uFF08\u547D\u4EE4\u5B57 0x32\uFF09\uFF0C\u5176\u4E2D FEA \u5217\u8868\u957F\u5EA6\u5B57\u6BB5\u8BBE\u4E3A\u7279\u6B8A\u503C\uFF08\u5982 0x10000\uFF09\uFF0C\u89E6\u53D1 ", React.createElement("code", {
    className: "text-white/90"
  }, "SrvNetSMBTransacteBuffer"), " \u4E2D\u7684\u7B26\u53F7\u6269\u5C55\u7F3A\u9677\uFF0C\u5BFC\u81F4\u975E\u5206\u9875\u6C60\u5806\u6EA2\u51FA\u3002")), React.createElement("div", {
    className: "method-step",
    "data-step": "3"
  }, React.createElement("div", {
    className: "font-heading italic text-white text-xl tracking-[-0.5px]"
  }, "Pool \u6C60\u55B7\u5C04\u4E0E shellcode \u5E03\u7F6E"), React.createElement("p", {
    className: "text-sm text-white/70 font-body font-light mt-2 leading-snug"
  }, "\u5229\u7528\u524D\u901A\u8FC7\u5927\u91CF SMB \u8BF7\u6C42\u8FDB\u884C\u975E\u5206\u9875\u6C60\u55B7\u5C04\uFF0C\u5C06\u5185\u5B58\u5E03\u5C40\u6574\u5F62\u4E3A\u53EF\u9884\u6D4B\u72B6\u6001\u3002\u6EA2\u51FA\u6570\u636E\u7CBE\u51C6\u8986\u76D6\u76F8\u90BB\u6C60\u5757\u7684 ", React.createElement("code", {
    className: "text-white/90"
  }, "POOL_HEADER"), " \u4E0E ", React.createElement("code", {
    className: "text-white/90"
  }, "SRVNET_BUFFER_HDR"), "\uFF0C\u5C06 shellcode \u5199\u5165\u53EF\u63A7\u5730\u5740\u3002")), React.createElement("div", {
    className: "method-step",
    "data-step": "4"
  }, React.createElement("div", {
    className: "font-heading italic text-white text-xl tracking-[-0.5px]"
  }, "\u6267\u884C\u6D41\u52AB\u6301"), React.createElement("p", {
    className: "text-sm text-white/70 font-body font-light mt-2 leading-snug"
  }, "\u88AB\u7834\u574F\u7684\u6C60\u5757\u5728\u540E\u7EED\u91CA\u653E\u6216\u89E3\u6790\u8FC7\u7A0B\u4E2D\u89E6\u53D1\u53D7\u63A7\u51FD\u6570\u6307\u9488\u8C03\u7528\uFF0C\u5185\u6838\u6267\u884C\u6D41\u8DF3\u8F6C\u5230 shellcode\u3002shellcode \u5B8C\u6210\u6C60\u72B6\u6001\u4FEE\u590D\u4EE5\u907F\u514D\u84DD\u5C4F\uFF0C\u968F\u540E\u690D\u5165\u540E\u95E8\u3002")), React.createElement("div", {
    className: "method-step",
    "data-step": "5"
  }, React.createElement("div", {
    className: "font-heading italic text-white text-xl tracking-[-0.5px]"
  }, "DoublePulsar \u9A7B\u7559"), React.createElement("p", {
    className: "text-sm text-white/70 font-body font-light mt-2 leading-snug"
  }, "shellcode \u5728 ", React.createElement("code", {
    className: "text-white/90"
  }, "srv.sys"), " \u9A71\u52A8\u7684 SMB \u5904\u7406\u51FD\u6570\u4E2D\u690D\u5165 hook\uFF0C\u62E6\u622A\u540E\u7EED SMB \u8BF7\u6C42\u3002\u901A\u8FC7\u7279\u5B9A\u53C2\u6570\u7EC4\u5408\u89E6\u53D1\u540E\u95E8\u903B\u8F91\uFF0C\u5B9E\u73B0\u7EAF\u5185\u5B58\u9A7B\u7559\uFF0C\u65E0\u6587\u4EF6\u843D\u5730\u3002")), React.createElement("div", {
    className: "method-step",
    "data-step": "6"
  }, React.createElement("div", {
    className: "font-heading italic text-white text-xl tracking-[-0.5px]"
  }, "SYSTEM \u6743\u9650\u83B7\u53D6"), React.createElement("p", {
    className: "text-sm text-white/70 font-body font-light mt-2 leading-snug"
  }, "\u901A\u8FC7 DoublePulsar \u7684 APC \u6CE8\u5165\u6216 DLL \u6CE8\u5165\u529F\u80FD\uFF0C\u5C06 payload \u6CE8\u5165\u5230 ", React.createElement("code", {
    className: "text-white/90"
  }, "lsass.exe"), " \u7B49\u9AD8\u6743\u9650\u8FDB\u7A0B\uFF0C\u6700\u7EC8\u83B7\u5F97 SYSTEM \u7EA7\u522B\u63A7\u5236\u6743\uFF0C\u53EF\u6267\u884C\u4EFB\u610F\u547D\u4EE4\u3002")))));
};
const DoublePulsar = () => {
  return React.createElement("section", {
    className: "relative w-full bg-black"
  }, React.createElement("div", {
    className: "content-section"
  }, React.createElement(motion.p, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    },
    className: "section-label"
  }, "// Backdoor"), React.createElement(motion.h2, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.05
    },
    className: "section-title"
  }, "DoublePulsar \u540E\u95E8"), React.createElement(motion.p, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.1
    },
    className: "text-sm md:text-base text-white/70 font-body font-light leading-snug max-w-3xl mb-8"
  }, "DoublePulsar \u662F\u4E0E EternalBlue \u914D\u5957\u4F7F\u7528\u7684\u5185\u6838\u6001\u540E\u95E8\uFF0C\u7531 NSA \u5F00\u53D1\u3002\u5B83\u901A\u8FC7 hook ", React.createElement("code", {
    className: "text-white/90"
  }, "srv.sys"), " \u9A71\u52A8\u4E2D\u7684 SMB \u5904\u7406\u51FD\u6570\u5B9E\u73B0\u9A7B\u7559\uFF0C\u6574\u4E2A\u540E\u95E8\u5B8C\u5168\u9A7B\u7559\u4E8E\u5185\u5B58\u975E\u5206\u9875\u6C60\uFF0C\u4E0D\u5199\u5165\u4EFB\u4F55\u78C1\u76D8\u6587\u4EF6\uFF0C\u5177\u5907\u6781\u9AD8\u7684\u9690\u853D\u6027\u3002"), React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.15
    },
    className: "info-grid"
  }, React.createElement("div", {
    className: "tech-card"
  }, React.createElement("div", {
    className: "text-xs text-white/60 font-body uppercase tracking-wider mb-3"
  }, "\u9A7B\u7559\u673A\u5236"), React.createElement("div", {
    className: "font-heading italic text-white text-xl tracking-[-0.5px] leading-tight mb-2"
  }, "\u975E\u5206\u9875\u6C60 Hook"), React.createElement("p", {
    className: "text-xs text-white/70 font-body font-light leading-snug"
  }, "\u4FEE\u6539 ", React.createElement("code", {
    className: "text-white/90"
  }, "srv.sys"), " \u4E2D SrvTransaction2DispatchTable \u51FD\u6570\u6307\u9488\uFF0C\u52AB\u6301\u6240\u6709 SMB Trans2 \u8BF7\u6C42\u5904\u7406\u6D41\u7A0B\u3002")), React.createElement("div", {
    className: "tech-card"
  }, React.createElement("div", {
    className: "text-xs text-white/60 font-body uppercase tracking-wider mb-3"
  }, "\u9690\u853D\u901A\u4FE1"), React.createElement("div", {
    className: "font-heading italic text-white text-xl tracking-[-0.5px] leading-tight mb-2"
  }, "SMB \u53C2\u6570\u7279\u5F81\u503C"), React.createElement("p", {
    className: "text-xs text-white/70 font-body font-light leading-snug"
  }, "\u540E\u95E8\u901A\u8FC7\u68C0\u6D4B SMB \u8BF7\u6C42\u4E2D\u7279\u5B9A\u53C2\u6570\u5B57\u6BB5\uFF08\u5982 ", React.createElement("code", {
    className: "text-white/90"
  }, "WriteAndX"), " \u7684 Key/Offset \u5B57\u6BB5\uFF09\u7684\u7279\u6B8A\u503C\u8BC6\u522B\u63A7\u5236\u6307\u4EE4\uFF0C\u65E0\u9700\u989D\u5916\u7F51\u7EDC\u7AEF\u53E3\u3002")), React.createElement("div", {
    className: "tech-card"
  }, React.createElement("div", {
    className: "text-xs text-white/60 font-body uppercase tracking-wider mb-3"
  }, "\u6838\u5FC3\u529F\u80FD"), React.createElement("div", {
    className: "font-heading italic text-white text-xl tracking-[-0.5px] leading-tight mb-2"
  }, "APC / DLL \u6CE8\u5165"), React.createElement("p", {
    className: "text-xs text-white/70 font-body font-light leading-snug"
  }, "\u652F\u6301\u4E24\u79CD payload \u6295\u9012\u6A21\u5F0F\uFF1AAPC \u6CE8\u5165\uFF08\u9488\u5BF9\u7528\u6237\u6001\u8FDB\u7A0B\uFF09\u4E0E DLL \u6CE8\u5165\uFF08\u52A0\u8F7D\u4EFB\u610F\u52A8\u6001\u5E93\uFF09\uFF0C\u5747\u4EE5 SYSTEM \u6743\u9650\u6267\u884C\u3002")), React.createElement("div", {
    className: "tech-card"
  }, React.createElement("div", {
    className: "text-xs text-white/60 font-body uppercase tracking-wider mb-3"
  }, "\u68C0\u6D4B\u65B9\u6CD5"), React.createElement("div", {
    className: "font-heading italic text-white text-xl tracking-[-0.5px] leading-tight mb-2"
  }, "Trans2 \u54CD\u5E94\u6307\u7EB9"), React.createElement("p", {
    className: "text-xs text-white/70 font-body font-light leading-snug"
  }, "\u540E\u95E8\u5B58\u5728\u65F6\uFF0CTrans2 \u54CD\u5E94\u4E2D\u7684 ", React.createElement("code", {
    className: "text-white/90"
  }, "TotalParameterCount"), " \u7B49\u5B57\u6BB5\u8FD4\u56DE 0x51\uFF0881\uFF09\uFF0C\u53EF\u4F5C\u4E3A\u53EF\u9760\u68C0\u6D4B\u6307\u7EB9\u3002"))), React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.2
    },
    className: "code-block mt-8"
  }, React.createElement("pre", null, `// DoublePulsar 后门检测脚本伪代码（Python）
// 通过分析 SMB Trans2 响应特征判断后门是否驻留

def detect_doublepulsar(target_ip):
    # 建立 SMBv1 连接
    conn = SMBv1Connection(target_ip, port=445)
    conn.negotiate()
    conn.session_setup_anonymous()

    # 发送特制 Trans2 请求
    # 后门会劫持此请求并返回特征响应
    trans2_resp = conn.send_trans2(
        setup_count=1,
        setup=[0x0000],          # TRANS2_FIND_FIRST2
        parameter_count=26,      # 探测后门的关键参数
        data=b'\\x00' * 16
    )

    # 指纹判断：后门响应的特征字段
    if (trans2_resp.total_parameter_count == 0x51 and
        trans2_resp.total_data_count == 0x00 and
        trans2_resp.parameter_displacement == 0x10000000):

        # 进一步验证：multiplex_id 与 tree_id 的异常关系
        if trans2_resp.multiplex_id == (trans2_resp.tree_id + 0x10):
            return {
                'status': 'INFECTED',
                'backdoor': 'DoublePulsar',
                'evidence': 'Trans2 response fingerprint matched (0x51)',
                'risk': 'SYSTEM-level compromise via EternalBlue chain'
            }

    return {'status': 'CLEAN', 'evidence': 'No DoublePulsar fingerprint detected'}

# 网段批量扫描
for host in scan_subnet('192.168.1.0/24'):
    result = detect_doublepulsar(host)
    if result['status'] == 'INFECTED':
        alert_security_team(host, result)`)), React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.25
    },
    className: "formula"
  }, "fingerprint \xA0=\xA0 TotalParameterCount(0x51) \xA0\u2227\xA0 TotalDataCount(0x00)")));
};
const mitigationCards = [{
  label: 'MS17-010 补丁',
  value: '微软官方修复',
  desc: '安装 KB4012212/KB4012215 安全更新，修复 FEA 列表长度计算缺陷。'
}, {
  label: '禁用 SMBv1',
  value: '协议层防御',
  desc: '通过注册表或 PowerShell 移除 SMBv1 协议支持，从根源消除漏洞面。'
}, {
  label: '网络分段',
  value: '架构层防御',
  desc: '将关键资产隔离于独立网段，限制 SMB 协议跨段传播路径。'
}, {
  label: '入侵检测',
  value: 'IDS / IPS',
  desc: '部署 SMBv1 异常流量检测规则，识别 EternalBlue 与 DoublePulsar 特征。'
}, {
  label: '端口过滤',
  value: '445 / 139',
  desc: '在边界防火墙封禁 SMB 相关端口，禁止公网访问内网文件共享服务。'
}, {
  label: '蜜罐部署',
  value: '主动防御',
  desc: '部署 SMB 蜜罐捕获攻击行为，实时预警扫描与利用尝试。'
}];
const Mitigation = () => {
  return React.createElement("section", {
    className: "relative w-full bg-black"
  }, React.createElement("div", {
    className: "content-section"
  }, React.createElement(motion.p, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    },
    className: "section-label"
  }, "// Mitigation"), React.createElement(motion.h2, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.05
    },
    className: "section-title"
  }, "\u4FEE\u590D\u65B9\u6848\u4E0E\u9632\u5FA1"), React.createElement(motion.p, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.1
    },
    className: "text-sm md:text-base text-white/70 font-body font-light leading-snug max-w-3xl mb-10"
  }, "\u9488\u5BF9 EternalBlue \u7684\u9632\u5FA1\u5E94\u91C7\u53D6\u7EB5\u6DF1\u9632\u5FA1\u7B56\u7565\uFF1A\u53CA\u65F6\u5B89\u88C5\u5B98\u65B9\u8865\u4E01\u4E3A\u9996\u8981\u63AA\u65BD\uFF0C\u8F85\u4EE5\u534F\u8BAE\u7981\u7528\u3001\u7F51\u7EDC\u5206\u6BB5\u3001\u5165\u4FB5\u68C0\u6D4B\u3001\u7AEF\u53E3\u8FC7\u6EE4\u4E0E\u871C\u7F50\u90E8\u7F72\uFF0C\u6784\u5EFA\u591A\u5C42\u9632\u62A4\u4F53\u7CFB\uFF0C\u786E\u4FDD\u5373\u4F7F\u5355\u5C42\u5931\u6548\u4ECD\u80FD\u963B\u6B62\u653B\u51FB\u94FE\u4F20\u64AD\u3002"), React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.15
    },
    className: "info-grid"
  }, mitigationCards.map(card => React.createElement("div", {
    key: card.label,
    className: "tech-card"
  }, React.createElement("div", {
    className: "flex items-center justify-between mb-3"
  }, React.createElement("div", {
    className: "text-xs text-white/60 font-body uppercase tracking-wider"
  }, card.label), React.createElement("span", {
    className: "vuln-badge",
    style: {
      background: 'rgba(74, 222, 128, 0.12)',
      borderColor: 'rgba(74, 222, 128, 0.35)',
      color: 'rgba(187, 247, 208, 0.95)'
    }
  }, React.createElement("span", {
    className: "inline-block w-1.5 h-1.5 rounded-full bg-green-400"
  }), "Defense")), React.createElement("div", {
    className: "font-heading italic text-white text-xl tracking-[-0.5px] leading-tight mb-2"
  }, card.value), React.createElement("p", {
    className: "text-xs text-white/70 font-body font-light leading-snug"
  }, card.desc)))), React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: inView,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.2
    },
    className: "code-block mt-8"
  }, React.createElement("pre", null, `// PowerShell：禁用 SMBv1 协议（Windows 10 / Server 2016+）
// 以管理员权限运行

# 检测 SMBv1 是否启用
Get-WindowsOptionalFeature -Online -FeatureName SMB1Protocol

# 禁用 SMBv1 协议（需重启生效）
Disable-WindowsOptionalFeature -Online -FeatureName SMB1Protocol -NoRestart

# 同时通过注册表禁用（兼容旧系统）
Set-ItemProperty -Path "HKLM:\\SYSTEM\\CurrentControlSet\\Services\\LanmanServer\\Parameters" \\
                 -Name "SMB1" -Value 0 -Type DWord

# 防火墙规则：封禁 445 / 139 端口入站
New-NetFirewallRule -DisplayName "Block SMB Inbound" -Direction Inbound -Protocol TCP -LocalPort 445,139 -Action Block -Profile Any

Write-Host "SMBv1 已禁用，445/139 端口入站已封禁" -ForegroundColor Green`))));
};
const App = () => {
  return React.createElement("div", {
    className: "bg-black"
  }, React.createElement(Hero, null), React.createElement(Overview, null), React.createElement(VulnMechanism, null), React.createElement(ExploitChain, null), React.createElement(DoublePulsar, null), React.createElement(Mitigation, null));
};
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App, null));
