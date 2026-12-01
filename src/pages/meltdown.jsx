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
            src="load_source/videos/capabilities-bg-1400.mp4"
            poster="load_source/videos/capabilities-bg-1400.jpg"
            className="absolute inset-0 w-full h-full object-cover z-0"
          />

          <div className="relative z-10 flex flex-col min-h-screen">
            <Navbar current="meltdown.html" />

            <div className="hero-stack flex-1 flex flex-col items-center justify-center pt-24 px-4 text-center">
              {/* Badge */}
              <motion.div
                initial={fadeUp.initial}
                animate={fadeUp.animate}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.4 }}
              >
                <span className="vuln-badge">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-400"></span>
                  Hardware Vulnerability
                </span>
              </motion.div>

              {/* Headline */}
              <BlurText
                text="熔断指令 Meltdown"
                className="hero-title font-heading italic text-white leading-[0.8] max-w-3xl text-6xl md:text-7xl lg:text-[5.5rem] tracking-[-4px] mt-6"
              />

              {/* Subheading */}
              <motion.p
                initial={fadeUp.initial}
                animate={fadeUp.animate}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.8 }}
                className="hero-sub mt-4 text-sm md:text-base text-white max-w-2xl font-body font-light leading-tight"
              >
                <span className="cve-id mr-2">CVE-2017-5754</span>
                乱序执行打破内存隔离，读取任意内核内存
              </motion.p>
            </div>
          </div>
        </section>
      );
    };

    /* ---------- Section: 漏洞概述 ---------- */
    const overviewCards = [
      { label: 'CVE ID', value: 'CVE-2017-5754' },
      { label: '漏洞类型', value: '特权提升 / 内存越界读取' },
      { label: '根因', value: 'CPU 乱序执行 + 权限检查延迟' },
      { label: '主要影响', value: 'Intel CPU（AMD 基本不受影响）' },
      { label: '披露时间', value: '2018年1月' },
      { label: '攻击效果', value: '读取内核内存任意地址' },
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
              <h2 className="section-title">熔断漏洞概述</h2>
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

    /* ---------- Section: 乱序执行原理 ---------- */
    const OutOfOrder = () => {
      const meltdownCode = `; x0 = 非法内核地址，val = 泄露的字节值
mov al, byte [x0]          ; 1. 乱序执行读取内核内存
shl al, 12                 ; 2. 左移12位作为索引
mov ebx, [array + rax]     ; 3. 访问探测数组（留下缓存痕迹）
; 虽然步骤1最终会触发异常，但步骤3的缓存副作用已留下`;

      return (
        <section className="relative w-full bg-black">
          <div className="content-section">
            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <p className="section-label">{"// Out-of-Order"}</p>
              <h2 className="section-title">乱序执行与权限检查</h2>
            </motion.div>

            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="mt-8 space-y-6"
            >
              <p className="text-sm md:text-base text-white/85 font-body font-light leading-relaxed max-w-3xl">
                现代 CPU 为提升吞吐量采用<strong className="text-white">乱序执行</strong>机制：指令在资源就绪后即开始执行，
                而非严格按程序顺序。这意味着一条访问内核内存的指令，会在权限检查完成之前就先发出内存读取请求。
              </p>
              <p className="text-sm md:text-base text-white/85 font-body font-light leading-relaxed max-w-3xl">
                权限检查通常需要数十个周期才能完成，而数据从 L1 缓存返回仅需数个周期。当权限检查失败并触发异常时，
                CPU 会丢弃乱序执行的结果，但<strong className="text-white">这些指令引发的缓存副作用并不会被回滚</strong>——
                这正是 Meltdown 攻击的物理基础。
              </p>

              <div className="code-block mt-6">
                <pre><code>{meltdownCode}</code></pre>
              </div>

              <div className="formula">
                异常触发时间 &gt; 缓存副作用产生时间
              </div>

              <p className="text-sm text-white/70 font-body font-light leading-relaxed max-w-3xl">
                关键点：攻击者无需直接获取被读取的值，而是通过后续的<strong className="text-white">侧信道分析</strong>，
                从探测数组的访问延迟中重建出乱序执行阶段读取的字节。
              </p>
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- Section: 与 Spectre 的区别 ---------- */
    const compareCards = [
      { label: '根因', meltdown: '乱序执行', spectre: '推测执行（分支预测）' },
      { label: '攻击目标', meltdown: '任意内核地址', spectre: '受分支预测限制' },
      { label: '利用难度', meltdown: '较低', spectre: '较高' },
      { label: '影响范围', meltdown: 'Intel 为主', spectre: '几乎所有现代 CPU' },
      { label: '缓解方式', meltdown: 'KPTI', spectre: 'Retpoline / LFENCE' },
    ];

    const Comparison = () => {
      return (
        <section className="relative w-full bg-black">
          <div className="content-section">
            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <p className="section-label">{"// Comparison"}</p>
              <h2 className="section-title">Meltdown vs Spectre</h2>
            </motion.div>

            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="info-grid mt-8"
            >
              {compareCards.map((card) => (
                <div key={card.label} className="tech-card">
                  <div className="text-xs text-white/60 font-body uppercase tracking-wider">{card.label}</div>
                  <div className="mt-4 space-y-2">
                    <div className="flex items-start gap-2">
                      <span className="cve-id text-[10px] mt-0.5">M</span>
                      <span className="text-sm text-white font-body font-light leading-snug">{card.meltdown}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="cve-id text-[10px] mt-0.5">S</span>
                      <span className="text-sm text-white/80 font-body font-light leading-snug">{card.spectre}</span>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- Section: PoC 攻击流程 ---------- */
    const Exploit = () => {
      const steps = [
        { step: '1', title: '设置信号处理函数', desc: '注册 SIGSEGV 处理函数，用于在非法内存访问触发异常后恢复执行流，避免进程崩溃。' },
        { step: '2', title: 'Flush 探测数组缓存', desc: '使用 clflush 指令将探测数组所有缓存行逐出，确保后续 Reload 阶段的访问延迟可度量。' },
        { step: '3', title: '执行乱序读取序列', desc: '触发非法内核地址读取，乱序执行阶段访问探测数组并留下缓存痕迹，随后异常被信号处理函数捕获。' },
        { step: '4', title: '信号处理恢复执行', desc: 'siglongjmp 或 setjmp/longjmp 跳转回主流程，绕过异常点继续执行。' },
        { step: '5', title: 'Reload 探测数组', desc: '遍历探测数组测量访问时间，命中缓存的行访问显著更快，由此推断泄露字节的值。' },
        { step: '6', title: '逐字节重建内核数据', desc: '对每个目标地址重复上述 Flush+Reload 流程，逐字节拼接出内核内存内容。' },
      ];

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

      return (
        <section className="relative w-full bg-black">
          <div className="content-section">
            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <p className="section-label">{"// Exploit"}</p>
              <h2 className="section-title">攻击流程详解</h2>
            </motion.div>

            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="mt-8"
            >
              {steps.map((s) => (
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
              <pre><code>{frCode}</code></pre>
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- Section: KPTI 缓解 ---------- */
    const mitigationCards = [
      { label: 'KPTI 补丁', value: 'Linux 4.15 引入内核页表隔离，用户态/内核态分立页表' },
      { label: 'KAISER', value: '德国 Gruss 团队早期方案，KPTI 的前身' },
      { label: '硬件微码更新', value: 'CPU 厂商通过微码修复乱序执行权限检查时序' },
      { label: 'LFENCE 屏障', value: '在敏感路径插入 LFENCE 阻断乱序执行越界' },
    ];

    const KPTI = () => {
      return (
        <section className="relative w-full bg-black">
          <div className="content-section">
            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <p className="section-label">{"// KPTI"}</p>
              <h2 className="section-title">内核页表隔离 KPTI</h2>
            </motion.div>

            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="mt-8 space-y-6"
            >
              <p className="text-sm md:text-base text-white/85 font-body font-light leading-relaxed max-w-3xl">
                <strong className="text-white">KPTI（Kernel Page Table Isolation）</strong>是 Meltdown 的核心软件缓解方案。
                其原理是让用户态与内核态使用<strong className="text-white">两套不同的页表</strong>：用户态运行时仅映射极少量的
                内核入口 trampoline，而不映射内核主体地址空间。
              </p>
              <p className="text-sm md:text-base text-white/85 font-body font-light leading-relaxed max-w-3xl">
                这样即使乱序执行尝试访问内核地址，由于用户态页表中根本不存在对应映射，CPU 只会得到一个“不存在”的结果，
                不会产生可被侧信道观测的缓存副作用。<strong className="text-white">从根源上切断了 Meltdown 的利用路径</strong>。
              </p>
              <p className="text-sm md:text-base text-white/85 font-body font-light leading-relaxed max-w-3xl">
                代价是每次系统调用、中断、异常进出内核都需要切换页表，带来额外 TLB flush 开销。
                <strong className="text-white">PCID（Process-Context Identifier）</strong>机制允许多个页表上下文共存于 TLB，
                可显著降低切换成本，是 KPTI 性能优化的关键。
              </p>

              <div className="info-grid mt-8">
                {mitigationCards.map((card) => (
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
          <OutOfOrder />
          <Comparison />
          <Exploit />
          <KPTI />
        </div>
      );
    };

    ReactDOM.createRoot(document.getElementById('root')).render(<App />);