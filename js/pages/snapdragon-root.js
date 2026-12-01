/* generated from src/pages/snapdragon-root.jsx — do not edit */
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
    current: "snapdragon-root.html"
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
    className: "inline-block w-1.5 h-1.5 rounded-full bg-red-400"
  }), "Hardware Exploit")), React.createElement(BlurText, {
    text: "\u9A81\u9F99 8 Gen5 \u7269\u7406\u6F0F\u6597 ROOT",
    className: "hero-title font-heading italic text-white leading-[0.8] max-w-3xl text-6xl md:text-7xl lg:text-[5.5rem] tracking-[-4px] mt-6"
  }), React.createElement(motion.p, {
    initial: fadeUp.initial,
    animate: fadeUp.animate,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
      delay: 0.8
    },
    className: "mt-4 text-sm md:text-base text-white max-w-2xl font-body font-light leading-tight"
  }, React.createElement("span", {
    className: "cve-id mr-2"
  }, "Snapdragon 8 Gen5"), "Qualcomm Snapdragon 8 Gen5 \xB7 \u786C\u4EF6\u7EA7\u6F0F\u6D1E\u5229\u7528\u5B9E\u73B0 Android ROOT \u63D0\u6743"))));
};
const overviewCards = [{
  label: '目标平台',
  value: 'Snapdragon 8 Gen5'
}, {
  label: '架构',
  value: 'ARM v9 / Cortex-X4'
}, {
  label: '安全模块',
  value: 'TrustZone / SEAndroid'
}, {
  label: 'Bootloader',
  value: '锁定状态'
}, {
  label: '攻击面',
  value: '物理漏斗（硬件级）'
}, {
  label: '目标',
  value: '获取 root 权限'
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
  }, "\u7814\u7A76\u80CC\u666F")), React.createElement(motion.div, {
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
const surfaceCompareCards = [{
  label: 'JTAG 接口',
  vector: '调试总线直连',
  difficulty: '中',
  risk: '可读写 SoC 寄存器'
}, {
  label: 'eMMC / UFS',
  vector: '物理拆芯片',
  difficulty: '高',
  risk: '直接读取分区镜像'
}, {
  label: '电压故障',
  vector: 'Vcc 瞬时跌落',
  difficulty: '高',
  risk: '绕过签名校验'
}, {
  label: '时钟故障',
  vector: '时钟毛刺注入',
  difficulty: '极高',
  risk: '跳过安全检查指令'
}];
const AttackSurface = () => {
  const glitchCode = `; === 电压/时钟故障注入时序控制伪代码 ===
; 目标：在 Bootloader 签名校验指令窗口内注入故障
; 仅作原理演示，非可执行利用代码

target_addr  = 0x0100_0A40      ; 签名校验比较指令地址
trigger_off  = 12.4 us          ; 上电后到目标指令的近似偏移
glitch_width = 80 ns            ; 故障脉冲宽度（Vcc 跌落或时钟毛刺）

setup_trigger():
  arm_scope(channel=1, edge='rising')        ; 外部触发源
  delay(trigger_off)                          ; 延时至签名校验窗口
  fire_glitch(width=glitch_width, type='voltage')
  ; 预期效果：CMP 指令结果被破坏 -> 跳转条件反转
  ; 签名校验失败却被识别为通过 -> 进入未授权代码路径

retry_loop():
  for shift in range(-200ns, +200ns, step=10ns):
    adjust_trigger(trigger_off + shift)
    fire_glitch(...)
    observe_bootlog()
    if "unlock granted" in log:
      record_hit(shift)
      break`;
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
  }, "// Attack Surface"), React.createElement("h2", {
    className: "section-title"
  }, "\u7269\u7406\u6F0F\u6597\u653B\u51FB\u9762")), React.createElement(motion.div, {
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
  }, "\u9A81\u9F99 8 Gen5 \u5728\u82AF\u7247\u5C42\u9762\u63D0\u4F9B\u4E86\u591A\u5C42\u786C\u4EF6\u9694\u79BB\uFF0C\u4F46\u5728", React.createElement("strong", {
    className: "text-white"
  }, "\u7269\u7406\u63A5\u89E6"), "\u524D\u63D0\u4E0B\uFF0C \u4ECD\u53EF\u901A\u8FC7\u5BF9\u7845\u57FA\u4FE1\u53F7\u7684\u76F4\u63A5\u5E72\u9884\u7ED5\u8FC7\u8F6F\u4EF6\u5C42\u9632\u5FA1\u3002\u4E3B\u8981\u653B\u51FB\u9762\u6DB5\u76D6\u8C03\u8BD5\u63A5\u53E3\u3001\u5B58\u50A8\u4ECB\u8D28\u76F4\u8FDE\u4E0E", React.createElement("strong", {
    className: "text-white"
  }, "\u6545\u969C\u6CE8\u5165\uFF08Glitching\uFF09"), "\u4E24\u5927\u7C7B\u3002"), React.createElement("p", {
    className: "text-sm md:text-base text-white/85 font-body font-light leading-relaxed max-w-3xl"
  }, React.createElement("strong", {
    className: "text-white"
  }, "JTAG/\u8C03\u8BD5\u63A5\u53E3"), "\u66B4\u9732 SoC \u5185\u90E8\u603B\u7EBF\uFF0C\u914D\u5408\u672A\u7981\u7528\u7684 debug TAP \u53EF\u8BFB\u5199\u5173\u952E\u5BC4\u5B58\u5668\uFF1B", React.createElement("strong", {
    className: "text-white"
  }, "eMMC/UFS"), "\u7269\u7406\u8BBF\u95EE\u5141\u8BB8\u79BB\u7EBF\u955C\u50CF\u5206\u533A\u5E76\u5206\u6790\u52A0\u5BC6\u65B9\u6848\uFF1B \u800C", React.createElement("strong", {
    className: "text-white"
  }, "\u7535\u538B/\u65F6\u949F\u6545\u969C\u6CE8\u5165"), "\u5219\u662F\u5728\u5173\u952E\u5B89\u5168\u68C0\u67E5\u6307\u4EE4\u7A97\u53E3\u671F\u7834\u574F\u6307\u4EE4\u6267\u884C\u7ED3\u679C\uFF0C \u4F7F\u7B7E\u540D\u6821\u9A8C\u7B49\u6D41\u7A0B\u88AB\u8DF3\u8FC7\u6216\u53CD\u8F6C\u3002"), React.createElement("div", {
    className: "code-block mt-6"
  }, React.createElement("pre", null, React.createElement("code", null, glitchCode))), React.createElement("div", {
    className: "formula"
  }, "\u6545\u969C\u7A97\u53E3 \u2282 \u7B7E\u540D\u6821\u9A8C\u6307\u4EE4\u6267\u884C\u5468\u671F"), React.createElement("div", {
    className: "info-grid mt-8"
  }, surfaceCompareCards.map(card => React.createElement("div", {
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
  }, "\u5411\u91CF"), React.createElement("span", {
    className: "text-sm text-white font-body font-light leading-snug"
  }, card.vector)), React.createElement("div", {
    className: "flex items-start gap-2"
  }, React.createElement("span", {
    className: "cve-id text-[10px] mt-0.5"
  }, "\u96BE\u5EA6"), React.createElement("span", {
    className: "text-sm text-white/80 font-body font-light leading-snug"
  }, card.difficulty)), React.createElement("div", {
    className: "flex items-start gap-2"
  }, React.createElement("span", {
    className: "cve-id text-[10px] mt-0.5"
  }, "\u98CE\u9669"), React.createElement("span", {
    className: "text-sm text-white/80 font-body font-light leading-snug"
  }, card.risk)))))))));
};
const Bootloader = () => {
  const timelineSteps = [{
    title: '进入 Emergency Download (EDL) 模式',
    desc: '通过测试点短接或专用 USB 桥强制进入高通 EDL，等待 Firehose 加载。'
  }, {
    title: '物理故障注入绕过 Firehose 签名',
    desc: '在 Firehose 签名校验指令窗口注入电压故障，使鉴权流程被跳过。'
  }, {
    title: '写入自定义 Bootloader',
    desc: '通过未授权 Firehose 通道刷入修补过的 ABL/XBL 镜像到 aboot 分区。'
  }, {
    title: '解锁 fastboot',
    desc: '自定义 Bootloader 关闭 unlock 校验，暴露 fastboot oem unlock 接口。'
  }];
  const bootSteps = [{
    step: '1',
    title: 'EDL 模式进入',
    desc: '断电状态下短接测试点或使用 EDL Cable，连接后设备上报 Qualcomm HS-USB QDLoader 9008，等待 host 加载 Firehose 程序。'
  }, {
    step: '2',
    title: 'Firehose 签名绕过',
    desc: 'Firehose 镜像在加载前需通过根证书签名校验。通过故障注入破坏 CMP/BNE 指令结果，使校验失败被误判为通过。'
  }, {
    step: '3',
    title: '自定义 Bootloader 写入',
    desc: 'Firehose 通道开放后，使用 program指令将修补过的 ABL（Android Bootloader）写入 aboot 分区，patch 掉 unlock 鉴权逻辑。'
  }, {
    step: '4',
    title: 'fastboot 解锁',
    desc: '重启进入修补后的 Bootloader，执行 fastboot oem unlock / flashing unlock，跳过 OEM 限制与等待期，设备进入解锁状态。'
  }];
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
  }, "// Bootloader"), React.createElement("h2", {
    className: "section-title"
  }, "Bootloader \u6F0F\u6D1E\u5229\u7528")), React.createElement(motion.div, {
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
  }, "\u9AD8\u901A\u5E73\u53F0 Bootloader \u91C7\u7528", React.createElement("strong", {
    className: "text-white"
  }, "XBL + ABL"), "\u53CC\u5C42\u67B6\u6784\uFF1AXBL\uFF08eXtensible Boot Loader\uFF09 \u4E3A\u65E9\u671F\u56FA\u4EF6\uFF0C\u8D1F\u8D23\u786C\u4EF6\u521D\u59CB\u5316\u4E0E\u7B7E\u540D\u6839\uFF1BABL\uFF08Android Bootloader\uFF09\u5B9E\u73B0 fastboot \u534F\u8BAE\u4E0E\u89E3\u9501\u7B56\u7565\u3002"), React.createElement("p", {
    className: "text-sm md:text-base text-white/85 font-body font-light leading-relaxed max-w-3xl"
  }, "fastboot \u6A21\u5F0F\u4E0B\uFF0C", React.createElement("strong", {
    className: "text-white"
  }, "\u89E3\u9501\u547D\u4EE4"), "\u53D7 OEM \u7B56\u7565\u7EA6\u675F\uFF0C \u901A\u5E38\u9700\u8981\u8054\u7F51\u9274\u6743\u4E0E\u7B49\u5F85\u671F\u3002\u7269\u7406\u6F0F\u6597\u901A\u8FC7", React.createElement("strong", {
    className: "text-white"
  }, "EDL + \u6545\u969C\u6CE8\u5165"), "\u8DEF\u5F84\u7ED5\u8FC7\u8BE5\u5C42\u9274\u6743\uFF0C \u76F4\u63A5\u63A7\u5236 aboot \u5206\u533A\uFF0C\u4ECE\u800C\u5B9E\u73B0\u65E0 OEM \u6388\u6743\u7684\u89E3\u9501\u3002"), React.createElement("div", {
    className: "timeline mt-8"
  }, timelineSteps.map(step => React.createElement("div", {
    className: "timeline-item",
    key: step.title
  }, React.createElement("div", {
    className: "text-white font-heading italic text-xl tracking-[-0.5px]"
  }, step.title), React.createElement("div", {
    className: "text-sm text-white/70 font-body font-light mt-1 leading-relaxed"
  }, step.desc)))), React.createElement("div", {
    className: "mt-10"
  }, bootSteps.map(s => React.createElement("div", {
    key: s.step,
    className: "method-step",
    "data-step": s.step
  }, React.createElement("div", {
    className: "font-heading italic text-white text-xl tracking-[-0.5px]"
  }, s.title), React.createElement("p", {
    className: "mt-2 text-sm text-white/80 font-body font-light leading-snug max-w-3xl"
  }, s.desc)))))));
};
const trustzoneCards = [{
  label: '安全监视器',
  value: 'ARM Trusted Firmware (EL3) · SMC 调度入口'
}, {
  label: 'QSEE',
  value: 'Qualcomm Secure Execution Environment · TA 运行时'
}, {
  label: 'Keymaster',
  value: '硬件密钥派生与签名服务（Android Keystore 后端）'
}, {
  label: 'QSEECOM',
  value: 'Linux 侧 TA 加载与通信接口（应用层入口）'
}, {
  label: 'Secure Boot',
  value: '根信任链 · 镜像签名校验起点'
}, {
  label: 'Rollback Protection',
  value: '回滚计数器 · 防止降级到已修复版本'
}];
const TrustZone = () => {
  const qseeCode = `; === QSEE TA 通信伪代码（用户态 -> 安全世界） ===
; 仅展示调用结构，非可执行利用代码

// 用户态应用通过 QSEECOM 加载并调用 Trusted Application
fd = open("/dev/qseecom", O_RDWR);
ioctl(fd, QSEECOM_LOAD_TA, &ta_info);   // 加载目标 TA 镜像
ioctl(fd, QSEECOM_SEND_CMD, &req_buf);   // 发送命令到安全世界

// 物理漏斗注入点：
// 在 TA 镜像签名校验指令窗口注入故障，
// 使未签名 / 修补过的 TA 镜像被加载进 QSEE
// -> 在 EL1/S-EL1 拥有执行权限
// -> 可调用 Keymaster 私有接口

// 安全世界侧伪代码（TA 内）：
func handle_cmd(cmd, payload):
  if cmd == CMD_DERIVE_KEY:
    // Keymaster 私有派生路径
    key = keymaster_derive(payload.seed)
    return key   // 私有设备密钥被读出 -> 攻击者获取`;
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
  }, "// TrustZone"), React.createElement("h2", {
    className: "section-title"
  }, "TrustZone \u5B89\u5168\u4E16\u754C\u7A81\u7834")), React.createElement(motion.div, {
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
  }, "ARM TrustZone"), "\u5C06\u5904\u7406\u5668\u5212\u5206\u4E3A\u5B89\u5168\u4E16\u754C\uFF08Secure World\uFF09\u4E0E\u6B63\u5E38\u4E16\u754C\uFF08Normal World\uFF09\uFF0C \u901A\u8FC7 monitor \u6A21\u5F0F\u5207\u6362\u9694\u79BB\u3002\u5B89\u5168\u4E16\u754C\u8FD0\u884C QSEE\uFF0C\u627F\u8F7D Keymaster\u3001Widevine\u3001DRM \u7B49\u9AD8\u4EF7\u503C TA\uFF0C \u662F Android \u786C\u4EF6\u7EA7\u5BC6\u94A5\u4FDD\u62A4\u7684\u6700\u540E\u9632\u7EBF\u3002"), React.createElement("p", {
    className: "text-sm md:text-base text-white/85 font-body font-light leading-relaxed max-w-3xl"
  }, "\u7269\u7406\u6F0F\u6597\u7684\u5173\u952E\u4EF7\u503C\u5728\u4E8E\uFF1A\u5728", React.createElement("strong", {
    className: "text-white"
  }, "TA \u955C\u50CF\u7B7E\u540D\u6821\u9A8C"), "\u7A97\u53E3\u6CE8\u5165\u6545\u969C\uFF0C \u4F7F\u672A\u6388\u6743 TA \u88AB\u52A0\u8F7D\u8FDB QSEE \u6267\u884C\u3002\u653B\u51FB\u8005\u83B7\u5F97 EL1/S-EL1 \u6743\u9650\u540E\uFF0C \u53EF\u76F4\u63A5\u8C03\u7528 ", React.createElement("strong", {
    className: "text-white"
  }, "Keymaster"), " \u79C1\u6709\u63A5\u53E3\uFF0C \u6D3E\u751F\u5E76\u8BFB\u51FA\u7531\u786C\u4EF6\u4FDD\u62A4\u7684\u8BBE\u5907\u5BC6\u94A5\uFF0C\u4ECE\u6839\u672C\u4E0A\u74E6\u89E3 Keystore \u4F53\u7CFB\u3002"), React.createElement("div", {
    className: "code-block mt-6"
  }, React.createElement("pre", null, React.createElement("code", null, qseeCode))), React.createElement("div", {
    className: "formula"
  }, "\u7269\u7406\u6545\u969C \u2295 \u7B7E\u540D\u6821\u9A8C \u2192 \u4EFB\u610F TA \u52A0\u8F7D \u2192 Keymaster \u79C1\u94A5\u6CC4\u9732"), React.createElement("div", {
    className: "info-grid mt-8"
  }, trustzoneCards.map(card => React.createElement("div", {
    key: card.label,
    className: "tech-card"
  }, React.createElement("div", {
    className: "text-xs text-white/60 font-body uppercase tracking-wider"
  }, card.label), React.createElement("div", {
    className: "mt-3 text-sm text-white font-body font-light leading-snug"
  }, card.value)))))));
};
const bypassCards = [{
  label: 'Verified Boot',
  value: '通过 TrustZone 漏洞禁用镜像完整性校验链'
}, {
  label: 'dm-verity',
  value: '修补 vbmeta 标志位，绕过块设备完整性校验'
}, {
  label: 'SEAndroid',
  value: '加载宽松策略或 setenforce 0 关闭强制模式'
}, {
  label: 'KASLR',
  value: '通过物理读取 boot 镜像获取内核加载基址'
}, {
  label: 'Rollback',
  value: '同步回滚计数器防止 OTA 拒绝降级'
}, {
  label: 'SafetyNet',
  value: '修改硬件证明链以绕过完整性远程校验'
}];
const Root = () => {
  const rootSteps = [{
    step: '1',
    title: '通过物理漏斗获取 Bootloader 解锁',
    desc: '完成 EDL + 故障注入路径，解锁 fastboot 并关闭 OEM 鉴权约束。'
  }, {
    step: '2',
    title: '刷入自定义 recovery',
    desc: '通过 fastboot flash recovery 写入修补过的 TWRP/OrangeFox 镜像，建立离线刷写环境。'
  }, {
    step: '3',
    title: '利用 TrustZone 漏洞禁用 Verified Boot',
    desc: '通过 TA 注入关闭 vbmeta 校验链，使后续 boot/system 修改不被回滚或拒绝启动。'
  }, {
    step: '4',
    title: '修补 init / magisk 注入',
    desc: '修补 ramdisk 中的 init.rc，在 zygote 启动前注入 magisk daemon，建立 su 通道与挂载命名空间隔离。'
  }, {
    step: '5',
    title: '绕过 SEAndroid 策略',
    desc: '加载宽松策略或通过 magiskpolicy 动态 patch 规则，使 root 上下文不被强制模式拦截。'
  }, {
    step: '6',
    title: '获取持久化 root 权限',
    desc: '同步回滚计数器与 vbmeta 状态，确保重启后 root 与隐藏能力持久生效，并具备 OTA 兼容性。'
  }];
  const rootCode = `; === ROOT 提权关键流程伪代码 ===
; 仅展示控制流结构，非可执行利用代码

// 1. 在修补 init 中注入 magisk daemon
function patched_init_main():
  mount_magisk_tmpfs("/sbin")
  start_daemon("magiskd")         // 在 zygote 之前拉起
  setup_mount_namespace()          // 隔离 root 挂载视图
  call_original_init()             // 交还控制权给系统

// 2. SEAndroid 策略 patch
function patch_sepolicy():
  rules = load_custom_rules("magisk.policies")
  for rule in rules:
    inject_sepolicy(rule)          // 允许 su 上下文越权
  setenforce(0)                    // 兜底：关闭强制模式

// 3. 持久化：同步回滚与 vbmeta
function persist_root():
  sync_rollback_counter()
  patch_vbmeta_flags(DISABLE_VERIFICATION)
  install_magisk_to_boot()         // 重打包 boot 镜像
  reboot()                         // 重启后 root 持久生效`;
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
  }, "// Root"), React.createElement("h2", {
    className: "section-title"
  }, "ROOT \u63D0\u6743\u5B9E\u73B0")), React.createElement(motion.div, {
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
  }, rootSteps.map(s => React.createElement("div", {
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
  }, React.createElement("pre", null, React.createElement("code", null, rootCode))), React.createElement(motion.div, {
    initial: fadeUp.initial,
    whileInView: fadeUp.animate,
    viewport: {
      once: true,
      amount: 0.2
    },
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delay: 0.2
    },
    className: "mt-10"
  }, React.createElement("p", {
    className: "text-xs text-white/60 font-body uppercase tracking-wider mb-4"
  }, "\u9632\u5FA1\u7ED5\u8FC7\u6E05\u5355"), React.createElement("div", {
    className: "info-grid"
  }, bypassCards.map(card => React.createElement("div", {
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
  }, React.createElement(Hero, null), React.createElement(Overview, null), React.createElement(AttackSurface, null), React.createElement(Bootloader, null), React.createElement(TrustZone, null), React.createElement(Root, null));
};
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App, null));
