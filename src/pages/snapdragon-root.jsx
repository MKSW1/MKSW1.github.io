const { useState, useRef, useEffect, useCallback, memo } = React;
    const { motion } = window.Motion;

    // 引用公共组件
    const ArrowUpRight = window.ArrowUpRight;
    const FadingVideo = window.FadingVideo;
    const BlurText = window.BlurText;
    const Navbar = window.Navbar;
    const fadeUp = window.fadeUp;

    // Suppress benign Framer Motion list-key warnings
    const _origError = console.error;
    console.error = function (...args) {
      if (typeof args[0] === 'string' && args[0].includes('Each child in a list')) return;
      return _origError.apply(console, args);
    };

    /* ---------- Hero ---------- */
    const Hero = () => {
      return (
        <section className="relative min-h-screen w-full overflow-hidden bg-black">
          <FadingVideo
            src="load_source/videos/hero-bg.mp4"
            className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0"
            style={{ width: '120%', height: '120%' }}
          />

          <div className="relative z-10 flex flex-col min-h-screen">
            <Navbar current="snapdragon-root.html" />

            <div className="flex-1 flex flex-col items-center justify-center pt-24 px-4 text-center">
              {/* Badge */}
              <motion.div
                initial={fadeUp.initial}
                animate={fadeUp.animate}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.4 }}
              >
                <span className="vuln-badge">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-400"></span>
                  Hardware Exploit
                </span>
              </motion.div>

              {/* Headline */}
              <BlurText
                text="骁龙 8 Gen5 物理漏斗 ROOT"
                className="hero-title font-heading italic text-white leading-[0.8] max-w-3xl text-6xl md:text-7xl lg:text-[5.5rem] tracking-[-4px] mt-6"
              />

              {/* Subheading */}
              <motion.p
                initial={fadeUp.initial}
                animate={fadeUp.animate}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.8 }}
                className="mt-4 text-sm md:text-base text-white max-w-2xl font-body font-light leading-tight"
              >
                <span className="cve-id mr-2">Snapdragon 8 Gen5</span>
                Qualcomm Snapdragon 8 Gen5 · 硬件级漏洞利用实现 Android ROOT 提权
              </motion.p>
            </div>
          </div>
        </section>
      );
    };

    /* ---------- Section 1: 背景概述 ---------- */
    const overviewCards = [
      { label: '目标平台', value: 'Snapdragon 8 Gen5' },
      { label: '架构', value: 'ARM v9 / Cortex-X4' },
      { label: '安全模块', value: 'TrustZone / SEAndroid' },
      { label: 'Bootloader', value: '锁定状态' },
      { label: '攻击面', value: '物理漏斗（硬件级）' },
      { label: '目标', value: '获取 root 权限' },
    ];

    const Overview = () => {
      return (
        <section className="relative w-full bg-black">
          <div className="content-section">
            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <p className="section-label">{"// Overview"}</p>
              <h2 className="section-title">研究背景</h2>
            </motion.div>

            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="info-grid mt-8"
            >
              {overviewCards.map((card) => (
                <div key={card.label} className="tech-card">
                  <div className="text-xs text-white/60 font-body uppercase tracking-wider">{card.label}</div>
                  <div className="mt-3 font-heading italic text-white text-2xl leading-tight tracking-[-0.5px]">
                    {card.value}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- Section 2: 攻击面分析 ---------- */
    const surfaceCompareCards = [
      { label: 'JTAG 接口', vector: '调试总线直连', difficulty: '中', risk: '可读写 SoC 寄存器' },
      { label: 'eMMC / UFS', vector: '物理拆芯片', difficulty: '高', risk: '直接读取分区镜像' },
      { label: '电压故障', vector: 'Vcc 瞬时跌落', difficulty: '高', risk: '绕过签名校验' },
      { label: '时钟故障', vector: '时钟毛刺注入', difficulty: '极高', risk: '跳过安全检查指令' },
    ];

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

      return (
        <section className="relative w-full bg-black">
          <div className="content-section">
            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <p className="section-label">{"// Attack Surface"}</p>
              <h2 className="section-title">物理漏斗攻击面</h2>
            </motion.div>

            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="mt-8 space-y-6"
            >
              <p className="text-sm md:text-base text-white/85 font-body font-light leading-relaxed max-w-3xl">
                骁龙 8 Gen5 在芯片层面提供了多层硬件隔离，但在<strong className="text-white">物理接触</strong>前提下，
                仍可通过对硅基信号的直接干预绕过软件层防御。主要攻击面涵盖调试接口、存储介质直连与
                <strong className="text-white">故障注入（Glitching）</strong>两大类。
              </p>
              <p className="text-sm md:text-base text-white/85 font-body font-light leading-relaxed max-w-3xl">
                <strong className="text-white">JTAG/调试接口</strong>暴露 SoC 内部总线，配合未禁用的 debug TAP 可读写关键寄存器；
                <strong className="text-white">eMMC/UFS</strong>物理访问允许离线镜像分区并分析加密方案；
                而<strong className="text-white">电压/时钟故障注入</strong>则是在关键安全检查指令窗口期破坏指令执行结果，
                使签名校验等流程被跳过或反转。
              </p>

              <div className="code-block mt-6">
                <pre><code>{glitchCode}</code></pre>
              </div>

              <div className="formula">
                故障窗口 ⊂ 签名校验指令执行周期
              </div>

              <div className="info-grid mt-8">
                {surfaceCompareCards.map((card) => (
                  <div key={card.label} className="tech-card">
                    <div className="text-xs text-white/60 font-body uppercase tracking-wider">{card.label}</div>
                    <div className="mt-4 space-y-2">
                      <div className="flex items-start gap-2">
                        <span className="cve-id text-[10px] mt-0.5">向量</span>
                        <span className="text-sm text-white font-body font-light leading-snug">{card.vector}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="cve-id text-[10px] mt-0.5">难度</span>
                        <span className="text-sm text-white/80 font-body font-light leading-snug">{card.difficulty}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="cve-id text-[10px] mt-0.5">风险</span>
                        <span className="text-sm text-white/80 font-body font-light leading-snug">{card.risk}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- Section 3: Bootloader 解锁 ---------- */
    const Bootloader = () => {
      const timelineSteps = [
        { title: '进入 Emergency Download (EDL) 模式', desc: '通过测试点短接或专用 USB 桥强制进入高通 EDL，等待 Firehose 加载。' },
        { title: '物理故障注入绕过 Firehose 签名', desc: '在 Firehose 签名校验指令窗口注入电压故障，使鉴权流程被跳过。' },
        { title: '写入自定义 Bootloader', desc: '通过未授权 Firehose 通道刷入修补过的 ABL/XBL 镜像到 aboot 分区。' },
        { title: '解锁 fastboot', desc: '自定义 Bootloader 关闭 unlock 校验，暴露 fastboot oem unlock 接口。' },
      ];

      const bootSteps = [
        { step: '1', title: 'EDL 模式进入', desc: '断电状态下短接测试点或使用 EDL Cable，连接后设备上报 Qualcomm HS-USB QDLoader 9008，等待 host 加载 Firehose 程序。' },
        { step: '2', title: 'Firehose 签名绕过', desc: 'Firehose 镜像在加载前需通过根证书签名校验。通过故障注入破坏 CMP/BNE 指令结果，使校验失败被误判为通过。' },
        { step: '3', title: '自定义 Bootloader 写入', desc: 'Firehose 通道开放后，使用 program指令将修补过的 ABL（Android Bootloader）写入 aboot 分区，patch 掉 unlock 鉴权逻辑。' },
        { step: '4', title: 'fastboot 解锁', desc: '重启进入修补后的 Bootloader，执行 fastboot oem unlock / flashing unlock，跳过 OEM 限制与等待期，设备进入解锁状态。' },
      ];

      return (
        <section className="relative w-full bg-black">
          <div className="content-section">
            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <p className="section-label">{"// Bootloader"}</p>
              <h2 className="section-title">Bootloader 漏洞利用</h2>
            </motion.div>

            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="mt-8 space-y-6"
            >
              <p className="text-sm md:text-base text-white/85 font-body font-light leading-relaxed max-w-3xl">
                高通平台 Bootloader 采用<strong className="text-white">XBL + ABL</strong>双层架构：XBL（eXtensible Boot Loader）
                为早期固件，负责硬件初始化与签名根；ABL（Android Bootloader）实现 fastboot 协议与解锁策略。
              </p>
              <p className="text-sm md:text-base text-white/85 font-body font-light leading-relaxed max-w-3xl">
                fastboot 模式下，<strong className="text-white">解锁命令</strong>受 OEM 策略约束，
                通常需要联网鉴权与等待期。物理漏斗通过<strong className="text-white">EDL + 故障注入</strong>路径绕过该层鉴权，
                直接控制 aboot 分区，从而实现无 OEM 授权的解锁。
              </p>

              <div className="timeline mt-8">
                {timelineSteps.map((step) => (
                  <div className="timeline-item" key={step.title}>
                    <div className="text-white font-heading italic text-xl tracking-[-0.5px]">{step.title}</div>
                    <div className="text-sm text-white/70 font-body font-light mt-1 leading-relaxed">{step.desc}</div>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                {bootSteps.map((s) => (
                  <div key={s.step} className="method-step" data-step={s.step}>
                    <div className="font-heading italic text-white text-xl tracking-[-0.5px]">{s.title}</div>
                    <p className="mt-2 text-sm text-white/80 font-body font-light leading-snug max-w-3xl">{s.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- Section 4: TrustZone 突破 ---------- */
    const trustzoneCards = [
      { label: '安全监视器', value: 'ARM Trusted Firmware (EL3) · SMC 调度入口' },
      { label: 'QSEE', value: 'Qualcomm Secure Execution Environment · TA 运行时' },
      { label: 'Keymaster', value: '硬件密钥派生与签名服务（Android Keystore 后端）' },
      { label: 'QSEECOM', value: 'Linux 侧 TA 加载与通信接口（应用层入口）' },
      { label: 'Secure Boot', value: '根信任链 · 镜像签名校验起点' },
      { label: 'Rollback Protection', value: '回滚计数器 · 防止降级到已修复版本' },
    ];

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

      return (
        <section className="relative w-full bg-black">
          <div className="content-section">
            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <p className="section-label">{"// TrustZone"}</p>
              <h2 className="section-title">TrustZone 安全世界突破</h2>
            </motion.div>

            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="mt-8 space-y-6"
            >
              <p className="text-sm md:text-base text-white/85 font-body font-light leading-relaxed max-w-3xl">
                <strong className="text-white">ARM TrustZone</strong>将处理器划分为安全世界（Secure World）与正常世界（Normal World），
                通过 monitor 模式切换隔离。安全世界运行 QSEE，承载 Keymaster、Widevine、DRM 等高价值 TA，
                是 Android 硬件级密钥保护的最后防线。
              </p>
              <p className="text-sm md:text-base text-white/85 font-body font-light leading-relaxed max-w-3xl">
                物理漏斗的关键价值在于：在<strong className="text-white">TA 镜像签名校验</strong>窗口注入故障，
                使未授权 TA 被加载进 QSEE 执行。攻击者获得 EL1/S-EL1 权限后，
                可直接调用 <strong className="text-white">Keymaster</strong> 私有接口，
                派生并读出由硬件保护的设备密钥，从根本上瓦解 Keystore 体系。
              </p>

              <div className="code-block mt-6">
                <pre><code>{qseeCode}</code></pre>
              </div>

              <div className="formula">
                物理故障 ⊕ 签名校验 → 任意 TA 加载 → Keymaster 私钥泄露
              </div>

              <div className="info-grid mt-8">
                {trustzoneCards.map((card) => (
                  <div key={card.label} className="tech-card">
                    <div className="text-xs text-white/60 font-body uppercase tracking-wider">{card.label}</div>
                    <div className="mt-3 text-sm text-white font-body font-light leading-snug">{card.value}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- Section 5: ROOT 提权流程 ---------- */
    const bypassCards = [
      { label: 'Verified Boot', value: '通过 TrustZone 漏洞禁用镜像完整性校验链' },
      { label: 'dm-verity', value: '修补 vbmeta 标志位，绕过块设备完整性校验' },
      { label: 'SEAndroid', value: '加载宽松策略或 setenforce 0 关闭强制模式' },
      { label: 'KASLR', value: '通过物理读取 boot 镜像获取内核加载基址' },
      { label: 'Rollback', value: '同步回滚计数器防止 OTA 拒绝降级' },
      { label: 'SafetyNet', value: '修改硬件证明链以绕过完整性远程校验' },
    ];

    const Root = () => {
      const rootSteps = [
        { step: '1', title: '通过物理漏斗获取 Bootloader 解锁', desc: '完成 EDL + 故障注入路径，解锁 fastboot 并关闭 OEM 鉴权约束。' },
        { step: '2', title: '刷入自定义 recovery', desc: '通过 fastboot flash recovery 写入修补过的 TWRP/OrangeFox 镜像，建立离线刷写环境。' },
        { step: '3', title: '利用 TrustZone 漏洞禁用 Verified Boot', desc: '通过 TA 注入关闭 vbmeta 校验链，使后续 boot/system 修改不被回滚或拒绝启动。' },
        { step: '4', title: '修补 init / magisk 注入', desc: '修补 ramdisk 中的 init.rc，在 zygote 启动前注入 magisk daemon，建立 su 通道与挂载命名空间隔离。' },
        { step: '5', title: '绕过 SEAndroid 策略', desc: '加载宽松策略或通过 magiskpolicy 动态 patch 规则，使 root 上下文不被强制模式拦截。' },
        { step: '6', title: '获取持久化 root 权限', desc: '同步回滚计数器与 vbmeta 状态，确保重启后 root 与隐藏能力持久生效，并具备 OTA 兼容性。' },
      ];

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

      return (
        <section className="relative w-full bg-black">
          <div className="content-section">
            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <p className="section-label">{"// Root"}</p>
              <h2 className="section-title">ROOT 提权实现</h2>
            </motion.div>

            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="mt-8"
            >
              {rootSteps.map((s) => (
                <div key={s.step} className="method-step" data-step={s.step}>
                  <div className="font-heading italic text-white text-xl tracking-[-0.5px]">{s.title}</div>
                  <p className="mt-2 text-sm text-white/80 font-body font-light leading-snug max-w-3xl">{s.desc}</p>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
              className="code-block mt-10"
            >
              <pre><code>{rootCode}</code></pre>
            </motion.div>

            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
              className="mt-10"
            >
              <p className="text-xs text-white/60 font-body uppercase tracking-wider mb-4">防御绕过清单</p>
              <div className="info-grid">
                {bypassCards.map((card) => (
                  <div key={card.label} className="tech-card">
                    <div className="text-xs text-white/60 font-body uppercase tracking-wider">{card.label}</div>
                    <div className="mt-3 text-sm text-white font-body font-light leading-snug">{card.value}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- App ---------- */
    const App = () => {
      return (
        <div className="bg-black">
          <Hero />
          <Overview />
          <AttackSurface />
          <Bootloader />
          <TrustZone />
          <Root />
        </div>
      );
    };

    ReactDOM.createRoot(document.getElementById('root')).render(<App />);