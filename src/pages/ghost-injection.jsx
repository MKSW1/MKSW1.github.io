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
            <Navbar current="ghost-injection.html" />

            <div className="flex-1 flex flex-col items-center justify-center pt-24 px-4 text-center">
              {/* Badge */}
              <motion.div
                initial={fadeUp.initial}
                animate={fadeUp.animate}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.4 }}
              >
                <span className="vuln-badge">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                  Hardware Vulnerability
                </span>
              </motion.div>

              {/* Headline */}
              <BlurText
                text="幽灵指令注入 Spectre"
                className="hero-title font-heading italic text-white leading-[0.8] max-w-3xl text-6xl md:text-7xl lg:text-[5.5rem] tracking-[-4px] mt-6"
              />

              {/* Subheading */}
              <motion.p
                initial={fadeUp.initial}
                animate={fadeUp.animate}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.8 }}
                className="mt-4 text-sm md:text-base text-white/90 max-w-2xl font-body font-light leading-tight"
              >
                <span className="cve-id mr-2">CVE-2017-5753</span>
                推测执行与分支预测的侧信道攻击
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={fadeUp.initial}
                animate={fadeUp.animate}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 1.1 }}
                className="flex items-center gap-6 mt-8"
              >
                <a href="#overview" className="liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-medium text-white flex items-center gap-2 font-body">
                  深入分析
                  <ArrowUpRight className="h-5 w-5" />
                </a>
                <a href="#mitigation" className="flex items-center gap-2 text-sm font-medium text-white/80 font-body">
                  查看缓解措施
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={fadeUp.initial}
              animate={fadeUp.animate}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 1.3 }}
              className="flex flex-col items-center gap-4 pb-8 px-4"
            >
              <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body">
                在硅基的推测路径上，读取本不该被看见的数据
              </div>
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- 概览数据 ---------- */
    const overviewItems = [
      { label: 'CVE ID', value: 'CVE-2017-5753', mono: true },
      { label: '漏洞类型', value: '侧信道攻击（硬件级）' },
      { label: '根因', value: 'CPU 推测执行 + 分支预测' },
      { label: '影响范围', value: '几乎所有现代 CPU（Intel / AMD / ARM）' },
      { label: '披露时间', value: '2018 年 1 月' },
      { label: '攻击面', value: '用户态 → 内核态数据泄露' },
    ];

    /* ---------- Section 1: 漏洞概述 ---------- */
    const Overview = () => {
      return (
        <section id="overview" className="bg-black">
          <div className="content-section">
            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <p className="section-label">{"// Overview"}</p>
              <h2 className="section-title">幽灵漏洞概述</h2>
              <p className="text-sm md:text-base text-white/70 font-body font-light leading-relaxed max-w-3xl mb-10">
                Spectre 是一类基于硬件实现缺陷的侧信道漏洞家族。它利用现代 CPU 为追求性能而采用的「推测执行」机制，
                诱使处理器在分支预测错误的情况下仍执行本不该执行的代码路径，再通过缓存侧信道把机密数据"侧漏"出来。
                它打破了进程隔离与特权隔离的根本假设，影响范围横跨桌面、服务器与移动平台。
              </p>

              <div className="info-grid">
                {overviewItems.map((item) => (
                  <div key={item.label} className="tech-card">
                    <div className="text-xs text-white/60 font-body uppercase tracking-wider mb-3">
                      {item.label}
                    </div>
                    <div
                      className={
                        'text-white text-lg ' +
                        (item.mono
                          ? 'font-mono'
                          : 'font-heading italic tracking-[-0.5px]')
                      }
                    >
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- Section 2: 推测执行原理 ---------- */
    const speculationCode =
`if (x < array_size) {
    // 分支预测器可能"猜对"并推测执行
    val = array2[array1[x] * 512];
}`;

    const Speculation = () => {
      return (
        <section className="bg-black">
          <div className="content-section">
            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <p className="section-label">{"// Speculation"}</p>
              <h2 className="section-title">分支预测与推测执行</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="tech-card">
                  <h3 className="text-white font-heading italic text-2xl mb-3 tracking-[-0.5px]">CPU 流水线与分支预测器</h3>
                  <p className="text-sm text-white/75 font-body font-light leading-relaxed">
                    现代处理器采用深度流水线，遇到条件分支时若停下来等待结果会损失数十个时钟周期。
                    分支预测器（Branch Predictor）通过历史模式猜测分支走向，让流水线继续填充实指令。
                  </p>
                </div>
                <div className="tech-card">
                  <h3 className="text-white font-heading italic text-2xl mb-3 tracking-[-0.5px]">推测执行：先执行再验证</h3>
                  <p className="text-sm text-white/75 font-body font-light leading-relaxed">
                    在预测方向上，CPU 会先「推测执行」后续指令并把结果暂存于微架构状态（如 Cache）。
                    一旦发现预测错误，架构状态会被回滚，但缓存的痕迹不会随之撤销——这正是幽灵的入口。
                  </p>
                </div>
              </div>

              <div className="tech-card mt-6">
                <h3 className="text-white font-heading italic text-2xl mb-3 tracking-[-0.5px]">推测执行窗口</h3>
                <p className="text-sm text-white/75 font-body font-light leading-relaxed mb-4">
                  从分支预测到结果回滚之间的时间窗口，是攻击者可利用的「推测执行窗口」。
                  越界的读取会发生在窗口内，对应的缓存行则会被加载进 L1，为侧信道留下可被探测的痕迹：
                </p>
                <div className="code-block">
                  <pre>{speculationCode}</pre>
                </div>
              </div>

              <div className="tech-card mt-6">
                <h3 className="text-white font-heading italic text-2xl mb-3 tracking-[-0.5px]">分支预测命中率</h3>
                <p className="text-sm text-white/75 font-body font-light leading-relaxed mb-2">
                  现代分支预测器在典型工作负载上的命中率极高，攻击者通过反复训练可让其几乎「必然猜对」，
                  从而稳定触发推测执行并放大侧信道信号：
                </p>
                <div className="formula">
                  P<sub>predict</sub> = N<sub>hit</sub> / (N<sub>hit</sub> + N<sub>miss</sub>) &nbsp;≈&nbsp; 95%~99%
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- Section 3: 侧信道攻击 ---------- */
    const flushReloadCode =
`// Flush 阶段：把目标缓存行逐出
clflush(&array2[i * 512]);
// 等待推测执行完成
// Reload 阶段：测量访问时间
time1 = rdtsc();
access(array2[i * 512]);
time2 = rdtsc();
if (time2 - time1 < THRESHOLD) {
    // 缓存命中 → 推测执行访问了此地址
}`;

    const attackSteps = [
      { title: '训练分支预测器', desc: '反复以合法输入调用同一分支，让预测器建立「分支会执行」的预期。' },
      { title: '触发越界推测执行', desc: '传入越界索引，预测器仍沿旧路径推测执行，读取本不该访问的机密数据。' },
      { title: '通过缓存留下痕迹', desc: '推测执行的内存访问把对应缓存行载入 L1，构成可被探测的微架构状态。' },
      { title: 'Flush+Reload 重建数据', desc: '逐出后重新加载探测数组，依据访问时间差反推出被读取的字节值。' },
    ];

    const SideChannel = () => {
      return (
        <section className="bg-black">
          <div className="content-section">
            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <p className="section-label">{"// Side Channel"}</p>
              <h2 className="section-title">Cache 侧信道攻击</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="tech-card">
                  <h3 className="text-white font-heading italic text-2xl mb-3 tracking-[-0.5px]">Flush+Reload 技术</h3>
                  <p className="text-sm text-white/75 font-body font-light leading-relaxed">
                    Flush+Reload 是一种共享内存下的高精度缓存侧信道：先用 <span className="cve-id">clflush</span> 把目标行逐出，
                    等待受害者执行，再重新加载并测量访问耗时。若命中说明该行已被受害者加载进缓存。
                  </p>
                </div>
                <div className="tech-card">
                  <h3 className="text-white font-heading italic text-2xl mb-3 tracking-[-0.5px]">时间差测量：命中 vs 未命中</h3>
                  <p className="text-sm text-white/75 font-body font-light leading-relaxed">
                    缓存命中通常在数十个时钟周期内返回，而未命中需访问主存可达数百周期。
                    借助 <span className="cve-id">rdtsc</span> 读取时间戳计数器，攻击者可以清楚区分两种状态并重建机密字节。
                  </p>
                </div>
              </div>

              <div className="code-block mt-6">
                <pre>{flushReloadCode}</pre>
              </div>

              <div className="timeline mt-8">
                {attackSteps.map((step) => (
                  <div className="timeline-item" key={step.title}>
                    <div className="text-white font-heading italic text-xl tracking-[-0.5px]">{step.title}</div>
                    <div className="text-sm text-white/70 font-body font-light mt-1 leading-relaxed">{step.desc}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- Section 4: PoC 分析 ---------- */
    const pocCode =
`// 1. 训练分支预测器：用合法索引反复触发同一分支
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

    const pocSteps = [
      { title: '训练分支预测器', desc: '以大量合法输入反复执行同一分支，使预测器「信任」该分支会被执行，建立稳定的预测路径。' },
      { title: '构造越界访问', desc: '利用推测执行读取内核或越界数据：传入恶意偏移，使 array1[x] 越界指向机密内存区域。' },
      { title: '通过缓存侧信道传递数据', desc: '推测执行的内存访问把 array2[secret * 512] 这一缓存行载入 L1，把数据值"编码"进缓存位置。' },
      { title: '重建泄露的机密数据', desc: '对探测数组逐行 Flush+Reload，找出命中行，其索引即为被读取字节的具体数值。' },
    ];

    const PoC = () => {
      return (
        <section id="poc" className="bg-black">
          <div className="content-section">
            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <p className="section-label">{"// PoC"}</p>
              <h2 className="section-title">概念验证分析</h2>
              <p className="text-sm md:text-base text-white/70 font-body font-light leading-relaxed max-w-3xl mb-8">
                下面是一个典型 Spectre V1（Bounds Check Bypass）PoC 的完整攻击流程。
                它把一次「本不该发生」的越界读取，转化为可被观察的缓存侧信道信号，最终逐字节重建机密数据。
              </p>

              <div className="tech-card">
                {pocSteps.map((step, idx) => (
                  <div className="method-step" data-step={idx + 1} key={step.title}>
                    <div className="text-white font-heading italic text-2xl tracking-[-0.5px]">{step.title}</div>
                    <div className="text-sm text-white/75 font-body font-light mt-2 leading-relaxed">{step.desc}</div>
                  </div>
                ))}
              </div>

              <div className="code-block mt-6">
                <pre>{pocCode}</pre>
              </div>
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- Section 5: 缓解措施 ---------- */
    const mitigations = [
      { title: 'Retpoline', sub: '推测执行屏障', desc: '用间接分支跳转的替代实现，阻止推测执行沿错误目标前进，主要缓解 Spectre V2。' },
      { title: 'LFENCE 指令插入', sub: '序列化屏障', desc: '在边界检查后插入 LFENCE，强制处理器在确认条件前不进行推测执行，缓解 V1 越界访问。' },
      { title: 'KPTI', sub: '内核页表隔离', desc: '将内核页表与用户态完全隔离，消除用户态推测执行访问内核内存的路径。' },
      { title: '浏览器计时器精度降低', sub: '削弱侧信道', desc: '降低 performance.now / SharedArrayBuffer 等计时精度，使缓存时间差难以被测量。' },
      { title: '硬件微码更新', sub: 'CPU Microcode', desc: '厂商通过微码更新提供新的推测执行控制接口与间接分支限制机制（IBRS / IBPB / STIBP）。' },
      { title: 'Speculative Store Bypass 禁用', sub: 'SSBD', desc: '禁用「推测存储器旁路」，避免依赖旧值的推测加载被攻击者利用（Spectre V4）。' },
    ];

    const Mitigation = () => {
      return (
        <section id="mitigation" className="bg-black">
          <div className="content-section">
            <motion.div
              initial={fadeUp.initial}
              whileInView={fadeUp.animate}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <p className="section-label">{"// Mitigation"}</p>
              <h2 className="section-title">缓解与防御</h2>
              <p className="text-sm md:text-base text-white/70 font-body font-light leading-relaxed max-w-3xl mb-10">
                由于 Spectre 根植于硬件微架构，无法通过单一补丁彻底消除。当前的防御体系在编译器、操作系统、
                浏览器与硬件微码多个层面协同布防，以缩小推测执行窗口、削弱侧信道可观测性。
              </p>

              <div className="info-grid">
                {mitigations.map((m) => (
                  <div className="tech-card" key={m.title}>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="vuln-badge">Mitigation</span>
                    </div>
                    <div className="text-white font-heading italic text-2xl tracking-[-0.5px]">{m.title}</div>
                    <div className="text-xs text-white/60 font-body mt-1 mb-3">{m.sub}</div>
                    <div className="text-sm text-white/75 font-body font-light leading-relaxed">{m.desc}</div>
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
          <Speculation />
          <SideChannel />
          <PoC />
          <Mitigation />
        </div>
      );
    };

    ReactDOM.createRoot(document.getElementById('root')).render(<App />);