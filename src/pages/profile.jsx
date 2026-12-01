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
            <Navbar current="profile.html" />

            <div className="flex-1 flex flex-col items-center justify-center pt-24 px-4 text-center">
              {/* Badge */}
              <motion.div
                initial={fadeUp.initial}
                animate={fadeUp.animate}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.4 }}
                className="liquid-glass rounded-full inline-flex items-center gap-2"
              >
                <span className="bg-white text-black px-3 py-1 text-xs font-semibold rounded-full">About</span>
                <span className="text-sm text-white/90 pr-3 font-body">About Me · 个人简介</span>
              </motion.div>

              {/* Headline */}
              <BlurText
                text="麦克斯韦妖"
                className="hero-title font-heading italic text-white leading-[0.8] max-w-2xl text-6xl md:text-7xl lg:text-[5.5rem] tracking-[-4px] mt-6"
              />

              {/* Subheading */}
              <motion.p
                initial={fadeUp.initial}
                animate={fadeUp.animate}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.8 }}
                className="mt-4 text-sm md:text-base text-white max-w-2xl font-body font-light leading-tight"
              >
                在熵增的宇宙中寻找信息的秩序 —— AI 研究者 / 安全分析师 / 硬件极客
              </motion.p>
            </div>

            <motion.div
              initial={fadeUp.initial}
              animate={fadeUp.animate}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 1.1 }}
              className="flex flex-col items-center gap-4 pb-8 px-4"
            >
              <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body">
                在代码、漏洞与硬件的交界处持续探索
              </div>
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- Section 1: Identity ---------- */
    const identityCards = [
      { label: '角色', value: 'AI 研究者' },
      { label: '领域', value: '网络安全' },
      { label: '方向', value: '硬件漏洞' },
      { label: '理念', value: '在混沌中提炼秩序' },
    ];

    const Identity = () => {
      return (
        <section className="content-section">
          <motion.div
            initial={fadeUp.initial}
            whileInView={fadeUp.animate}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <p className="section-label">{"// Identity"}</p>
            <h2 className="section-title">麦克斯韦妖</h2>
            <p className="text-sm md:text-base text-white/90 font-body font-light leading-relaxed max-w-3xl">
              "麦克斯韦妖"之名源自詹姆斯·克拉克·麦克斯韦在 1867 年提出的思想实验 —— 一个假想的智能存在，能筛选快慢分子、逆转熵增，在热力学的边界上守护秩序。作为极客，我同样在代码与漏洞的混沌中寻找秩序与规律，从噪声中重构结构，从缺陷中提炼认知。
            </p>
          </motion.div>

          <div className="info-grid mt-10">
            {identityCards.map((item, i) => (
              <motion.div
                key={item.label}
                className="tech-card"
                initial={fadeUp.initial}
                whileInView={fadeUp.animate}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 * i }}
              >
                <div className="text-xs text-white/70 font-body uppercase tracking-wider">{item.label}</div>
                <div className="mt-3 font-heading italic text-white text-2xl md:text-3xl tracking-[-1px] leading-none">
                  {item.value}
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      );
    };

    /* ---------- Section 2: Research ---------- */
    const researchCards = [
      {
        title: '深度学习',
        tags: ['Diffusion', 'Transformer', 'DiT', 'U-Net'],
        body: '研究生成式 AI 核心架构，从去噪扩散概率模型到 Diffusion Transformer 的演进。',
      },
      {
        title: '网络安全',
        tags: ['EternalBlue', 'Spectre', 'Meltdown', 'CVE'],
        body: '剖析经典漏洞与硬件级攻击，从 SMBv1 协议缺陷到 CPU 推测执行侧信道。',
      },
      {
        title: '硬件安全',
        tags: ['Snapdragon', 'ROOT', 'TrustZone', 'Glitching'],
        body: '探索移动平台硬件漏洞利用与提权，从物理漏斗到安全世界突破。',
      },
    ];

    const Research = () => {
      return (
        <section className="content-section">
          <motion.div
            initial={fadeUp.initial}
            whileInView={fadeUp.animate}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <p className="section-label">{"// Research"}</p>
            <h2 className="section-title">研究方向</h2>
          </motion.div>

          <div className="info-grid mt-10">
            {researchCards.map((card, i) => (
              <motion.div
                key={card.title}
                className="tech-card flex flex-col"
                initial={fadeUp.initial}
                whileInView={fadeUp.animate}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 * i }}
              >
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {card.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
                <div className="flex-1"></div>
                <h3 className="font-heading italic text-white text-3xl md:text-4xl tracking-[-1px] leading-none">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm text-white/90 font-body font-light leading-snug">{card.body}</p>
              </motion.div>
            ))}
          </div>
        </section>
      );
    };

    /* ---------- Section 3: Skills ---------- */
    const skillCards = [
      { category: 'AI/ML', skills: ['PyTorch', 'Diffusion Models', 'Transformer', '训练优化'] },
      { category: '安全分析', skills: ['漏洞分析', '逆向工程', 'PoC 开发', '缓解方案'] },
      { category: '硬件', skills: ['故障注入', 'JTAG', '侧信道', 'TrustZone'] },
      { category: '系统', skills: ['Linux 内核', 'Android', 'ARM 架构'] },
      { category: '编程', skills: ['Python', 'C/C++', '汇编', 'Shell'] },
      { category: '工具', skills: ['GDB', 'Ghidra', 'Radare2', 'QEMU'] },
    ];

    const Skills = () => {
      return (
        <section className="content-section">
          <motion.div
            initial={fadeUp.initial}
            whileInView={fadeUp.animate}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <p className="section-label">{"// Skills"}</p>
            <h2 className="section-title">技能矩阵</h2>
          </motion.div>

          <div className="info-grid mt-10">
            {skillCards.map((card, i) => (
              <motion.div
                key={card.category}
                className="tech-card"
                initial={fadeUp.initial}
                whileInView={fadeUp.animate}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.08 * i }}
              >
                <h3 className="font-heading italic text-white text-2xl md:text-3xl tracking-[-1px] leading-none">
                  {card.category}
                </h3>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {card.skills.map((s) => (
                    <span key={s} className="tag">{s}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      );
    };

    /* ---------- Section 4: Journey ---------- */
    const journeyItems = [
      '深入研究 Diffusion 模型与 Transformer 架构',
      '分析永恒之蓝（EternalBlue）漏洞利用链',
      '研究 Spectre 幽灵指令注入侧信道攻击',
      '剖析 Meltdown 熔断指令与 KPTI 缓解',
      '探索骁龙 8 Gen5 物理漏斗 ROOT 提权',
    ];

    const Journey = () => {
      return (
        <section className="content-section">
          <motion.div
            initial={fadeUp.initial}
            whileInView={fadeUp.animate}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <p className="section-label">{"// Journey"}</p>
            <h2 className="section-title">研究历程</h2>
          </motion.div>

          <motion.div
            className="timeline"
            initial={fadeUp.initial}
            whileInView={fadeUp.animate}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
          >
            {journeyItems.map((item, i) => (
              <div key={i} className="timeline-item">
                <div className="text-xs text-white/60 font-body tracking-wider mb-1">STEP {String(i + 1).padStart(2, '0')}</div>
                <div className="text-base md:text-lg text-white font-body font-light leading-snug">{item}</div>
              </div>
            ))}
          </motion.div>
        </section>
      );
    };

    /* ---------- Section 5: Philosophy ---------- */
    const principleCards = [
      { label: '深入底层', value: '从数学原理到硅片实现' },
      { label: '系统思维', value: '软件/硬件/协议全栈分析' },
      { label: '攻防兼备', value: '理解攻击才能构建防御' },
      { label: '持续探索', value: '技术演进永无止境' },
    ];

    const Philosophy = () => {
      return (
        <section className="content-section">
          <motion.div
            initial={fadeUp.initial}
            whileInView={fadeUp.animate}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <p className="section-label">{"// Philosophy"}</p>
            <h2 className="section-title">极客理念</h2>
          </motion.div>

          <motion.div
            className="formula"
            initial={fadeUp.initial}
            whileInView={fadeUp.animate}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
          >
            " 正如麦克斯韦妖守护着热力学第二定律的边界，我在代码与硬件的边界上寻找那些被遗忘的漏洞与可能性。每一个漏洞都是系统的不完美，而理解这些不完美，正是通向更深层次秩序的钥匙。 "
          </motion.div>

          <div className="info-grid mt-6">
            {principleCards.map((item, i) => (
              <motion.div
                key={item.label}
                className="tech-card"
                initial={fadeUp.initial}
                whileInView={fadeUp.animate}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 * i }}
              >
                <div className="text-xs text-white/70 font-body uppercase tracking-wider">{item.label}</div>
                <div className="mt-3 text-base text-white font-body font-light leading-snug">{item.value}</div>
              </motion.div>
            ))}
          </div>
        </section>
      );
    };

    /* ---------- App ---------- */
    const App = () => {
      return (
        <div className="bg-black">
          <Hero />
          <Identity />
          <Research />
          <Skills />
          <Journey />
          <Philosophy />
        </div>
      );
    };

    ReactDOM.createRoot(document.getElementById('root')).render(<App />);