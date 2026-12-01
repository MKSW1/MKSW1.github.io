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

    // 滚动入场动画变体
    const inView = (delay = 0) => ({
      initial: fadeUp.initial,
      whileInView: fadeUp.animate,
      viewport: { once: true, margin: '-80px' },
      transition: { duration: 0.7, ease: 'easeOut', delay },
    });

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
            <Navbar current="diffusion-transformer.html" />

            <div className="flex-1 flex flex-col items-center justify-center pt-24 px-4 text-center">
              {/* Badge */}
              <motion.div
                initial={fadeUp.initial}
                animate={fadeUp.animate}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.4 }}
                className="liquid-glass rounded-full inline-flex items-center gap-2"
              >
                <span className="bg-white text-black px-3 py-1 text-xs font-semibold rounded-full">AI Research</span>
                <span className="text-sm text-white/90 pr-3 font-body">深度学习 · 生成式模型</span>
              </motion.div>

              {/* Headline */}
              <BlurText
                text="Diffusion × Transformer"
                className="hero-title font-heading italic text-white leading-[0.8] max-w-3xl text-6xl md:text-7xl lg:text-[5.5rem] tracking-[-4px] mt-6"
              />

              {/* Subheading */}
              <motion.p
                initial={fadeUp.initial}
                animate={fadeUp.animate}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.8 }}
                className="mt-4 text-sm md:text-base text-white max-w-2xl font-body font-light leading-tight"
              >
                从去噪扩散概率模型到 Diffusion Transformer —— 探索生成式 AI 的数学之美与架构演进
              </motion.p>

              {/* Tags */}
              <motion.div
                initial={fadeUp.initial}
                animate={fadeUp.animate}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 1.1 }}
                className="flex flex-wrap items-center justify-center gap-2 mt-8"
              >
                {['DDPM', 'U-Net', 'Self-Attention', 'DiT', 'AdaLN', 'CFG'].map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </motion.div>
            </div>
          </div>
        </section>
      );
    };

    /* ---------- Section 1: 扩散模型原理 ---------- */
    const DiffusionSection = () => {
      const scheduleData = [
        { name: '线性调度', desc: 'β_t 从 1e-4 线性增长至 0.02，实现简单但末端信噪比下降过快', tag: 'Linear' },
        { name: '余弦调度', desc: '通过余弦函数控制 α̅_t 曲线，使信噪比衰减更平滑，提升生成质量', tag: 'Cosine' },
      ];

      return (
        <section className="relative w-full bg-black">
          <div className="content-section">
            <motion.div {...inView(0)}>
              <p className="section-label">{"// Diffusion Model"}</p>
              <h2 className="section-title">去噪扩散概率模型</h2>
              <p className="text-white/70 font-body font-light leading-relaxed max-w-2xl">
                扩散模型通过两个马尔可夫链过程工作：前向过程逐步向数据添加高斯噪声，反向过程则学习从噪声中恢复原始数据。这一对称结构蕴含着热力学第二定律的深刻类比。
              </p>
            </motion.div>

            {/* 前向过程 */}
            <motion.div {...inView(0.1)} className="mt-12">
              <h3 className="font-heading italic text-white text-2xl mb-3">前向过程 · 加噪</h3>
              <p className="text-white/70 font-body font-light text-sm leading-relaxed mb-2">
                给定初始数据 x_0，前向过程按预定义的方差调度 {`{β_t}`} 逐步添加高斯噪声，t 步后的样本可由闭合解直接给出：
              </p>
              <div className="formula">
                x_t = √(α̅_t) · x_0 + √(1 - α̅_t) · ε ,  ε ~ N(0, I)
              </div>
              <div className="code-block">
                <pre>{`def forward_diffusion(x_0, t, noise):
    """前向扩散：直接采样 x_t（无需逐步迭代）"""
    alpha_bar = compute_alpha_bar(t)        # α̅_t = ∏_{s=1}^{t} (1 - β_s)
    return sqrt(alpha_bar) * x_0 + sqrt(1 - alpha_bar) * noise`}</pre>
              </div>
            </motion.div>

            {/* 反向过程 */}
            <motion.div {...inView(0.1)} className="mt-12">
              <h3 className="font-heading italic text-white text-2xl mb-3">反向过程 · 去噪</h3>
              <p className="text-white/70 font-body font-light text-sm leading-relaxed mb-2">
                反向过程学习参数化转移核 p_θ(x_{'{t-1}'} | x_t)，用以从纯高斯噪声 x_T 出发逐步还原 x_0。当 β_t 足够小时，反向扩散同样可用高斯分布近似：
              </p>
              <div className="formula">
                p_θ(x_{'{t-1}'} | x_t) = N( μ_θ(x_t, t), Σ_θ(x_t, t) )
              </div>
            </motion.div>

            {/* 调度算法对比 */}
            <motion.div {...inView(0.1)} className="mt-12">
              <h3 className="font-heading italic text-white text-2xl mb-4">噪声调度对比</h3>
              <div className="info-grid">
                {scheduleData.map((s) => (
                  <div key={s.name} className="tech-card">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-heading italic text-white text-xl">{s.name}</h4>
                      <span className="tag">{s.tag}</span>
                    </div>
                    <p className="text-white/70 font-body font-light text-sm leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- Section 2: U-Net 架构 ---------- */
    const UNetSection = () => {
      const cards = [
        { title: '编码器', subtitle: 'Encoder · 下采样', body: '通过卷积下采样逐步提取多尺度特征，将空间分辨率减半的同时扩展通道维度，构建深层语义表示。', tags: ['Conv', 'Downsample'] },
        { title: '解码器', subtitle: 'Decoder · 上采样', body: '对称地通过转置卷积或插值上采样恢复空间分辨率，逐层重建图像细节，最终输出预测的噪声场。', tags: ['Upsample', 'Reconstruct'] },
        { title: '跳跃连接', subtitle: 'Skip Connection', body: '将编码器各层特征直接拼接到解码器对应层，保留高分辨率细节信息，是 U-Net 名称与性能的来源。', tags: ['Concat', 'Detail'] },
        { title: '时间嵌入', subtitle: 'Time Embedding', body: '将扩散步 t 通过 Sinusoidal Embedding 注入网络，使同一模型可区分并处理不同噪声等级的输入。', tags: ['Sinusoidal', 't'] },
        { title: '自注意力', subtitle: 'Self-Attention', body: '在中低分辨率层引入自注意力模块，建模长距离像素依赖，提升全局一致性，但带来 O(n²) 复杂度。', tags: ['QKV', 'Global'] },
        { title: '空间注意力', subtitle: 'Spatial Attention', body: '结合通道与空间维度的注意力机制，聚焦关键区域，增强生成质量与对条件的响应能力。', tags: ['CBAM', 'Focus'] },
      ];

      return (
        <section className="relative w-full bg-black">
          <div className="content-section">
            <motion.div {...inView(0)}>
              <p className="section-label">{"// Architecture"}</p>
              <h2 className="section-title">U-Net 去噪网络</h2>
              <p className="text-white/70 font-body font-light leading-relaxed max-w-2xl">
                U-Net 是 DDPM 的事实标准去噪骨干。其对称的编码-解码结构与跳跃连接，使其在保留细节的同时建模多尺度特征，每一步预测给定噪声等级下的噪声残差。
              </p>
            </motion.div>

            <div className="info-grid mt-12">
              {cards.map((c, i) => (
                <motion.div
                  key={c.title}
                  {...inView(0.05 * i)}
                  className="tech-card"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-heading italic text-white text-xl">{c.title}</h4>
                      <p className="text-white/50 font-body text-xs mt-1">{c.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-white/70 font-body font-light text-sm leading-relaxed mb-3">{c.body}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {c.tags.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      );
    };

    /* ---------- Section 3: Transformer 深入 ---------- */
    const TransformerSection = () => {
      const peData = [
        { name: '正弦编码', desc: '使用不同频率的 sin/cos 函数编码位置，允许模型外推到更长序列，是 Transformer 的经典方案。', tag: 'Sinusoidal' },
        { name: 'RoPE 旋转编码', desc: '通过旋转矩阵将位置信息融入 Q/K，支持相对位置建模与长度外推，广泛用于 LLaMA 等现代大模型。', tag: 'RoPE' },
        { name: 'ALiBi 偏置', desc: '在注意力分数上添加与距离成正比的线性偏置，无需显式位置嵌入，具备良好的长度外推性。', tag: 'ALiBi' },
      ];

      return (
        <section className="relative w-full bg-black">
          <div className="content-section">
            <motion.div {...inView(0)}>
              <p className="section-label">{"// Transformer"}</p>
              <h2 className="section-title">自注意力机制</h2>
              <p className="text-white/70 font-body font-light leading-relaxed max-w-2xl">
                Transformer 摒弃了循环结构，完全依赖注意力机制建模序列依赖。其核心是 Scaled Dot-Product Attention，通过 Q、K、V 三个线性投影实现内容寻址与信息聚合。
              </p>
            </motion.div>

            {/* 注意力公式 */}
            <motion.div {...inView(0.1)} className="mt-12">
              <h3 className="font-heading italic text-white text-2xl mb-3">缩放点积注意力</h3>
              <p className="text-white/70 font-body font-light text-sm leading-relaxed mb-2">
                输入经三个线性层投影为 Q、K、V，注意力权重由 Q 与 K 的点积经 softmax 归一化得到，再与 V 加权求和：
              </p>
              <div className="formula">
                Attention(Q, K, V) = softmax( QKᵀ / √d_k ) · V
              </div>
              <div className="code-block">
                <pre>{`def scaled_dot_product_attention(Q, K, V):
    # Q, K, V: (batch, heads, seq, d_k)
    d_k = K.shape[-1]
    scores = torch.matmul(Q, K.transpose(-2, -1)) / math.sqrt(d_k)
    attn = F.softmax(scores, dim=-1)        # (batch, heads, seq_q, seq_k)
    return torch.matmul(attn, V)            # (batch, heads, seq_q, d_k)`}</pre>
              </div>
            </motion.div>

            {/* 多头注意力 */}
            <motion.div {...inView(0.1)} className="mt-12">
              <h3 className="font-heading italic text-white text-2xl mb-3">多头注意力</h3>
              <p className="text-white/70 font-body font-light text-sm leading-relaxed mb-2">
                将 Q、K、V 拆分为 h 个头并行计算，每个头可关注不同的语义子空间，最后拼接并线性投影回原维度：
              </p>
              <div className="formula">
                MultiHead(Q,K,V) = Concat(head_1, ..., head_h) · W_O
              </div>
            </motion.div>

            {/* 位置编码 */}
            <motion.div {...inView(0.1)} className="mt-12">
              <h3 className="font-heading italic text-white text-2xl mb-4">位置编码方案</h3>
              <div className="info-grid">
                {peData.map((p) => (
                  <div key={p.name} className="tech-card">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-heading italic text-white text-xl">{p.name}</h4>
                      <span className="tag">{p.tag}</span>
                    </div>
                    <p className="text-white/70 font-body font-light text-sm leading-relaxed">{p.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- Section 4: Diffusion Transformer ---------- */
    const DiTSection = () => {
      const compareData = [
        { dim: '骨干结构', unet: '卷积 U-Net', dit: 'Transformer Block' },
        { dim: '输入表示', unet: '像素特征图', dit: 'Patch Token 序列' },
        { dim: '条件注入', unet: '时间嵌入 + 拼接', dit: 'AdaLN 自适应归一化' },
        { dim: '归纳偏置', unet: '强（平移不变性）', dit: '弱（更通用）' },
        { dim: '可扩展性', unet: '受架构约束', dit: '随参数线性扩展' },
        { dim: '代表模型', unet: 'DDPM / Stable Diffusion', dit: 'DiT / Sora / SD3' },
      ];

      const ditFeatures = [
        { title: 'Patch 化输入', body: '将图像切分为固定大小的 Patch 并线性投影为 Token 序列，使卷积归纳偏置被彻底移除，让 Transformer 得以统一处理图像与视频。', tags: ['Patchify', 'Token'] },
        { title: 'AdaLN 条件注入', body: '通过自适应层归一化将时间步 t 与类别条件 c 调制到每个 Block 的缩放和平移参数，实现高效的条件控制。', tags: ['AdaLN', 'Modulation'] },
        { title: '缩放规律', body: 'DiT-XL/2 在 ImageNet 上展现出清晰的幂律缩放：模型越大、计算越多，FID 越低，验证了 Transformer 的可扩展性优势。', tags: ['Scaling', 'FID'] },
      ];

      return (
        <section className="relative w-full bg-black">
          <div className="content-section">
            <motion.div {...inView(0)}>
              <p className="section-label">{"// DiT"}</p>
              <h2 className="section-title">Diffusion Transformer</h2>
              <p className="text-white/70 font-body font-light leading-relaxed max-w-2xl">
                DiT 以纯 Transformer 替代 U-Net 作为扩散去噪骨干，借助 Patch 化与 AdaLN 实现条件注入，并展现出随模型规模持续改善的缩放规律，成为 Sora、Stable Diffusion 3 等新一代生成模型的基础。
              </p>
            </motion.div>

            {/* DiT 核心特性 */}
            <div className="info-grid mt-12">
              {ditFeatures.map((f, i) => (
                <motion.div key={f.title} {...inView(0.05 * i)} className="tech-card">
                  <h4 className="font-heading italic text-white text-xl mb-3">{f.title}</h4>
                  <p className="text-white/70 font-body font-light text-sm leading-relaxed mb-3">{f.body}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {f.tags.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* AdaLN 公式 */}
            <motion.div {...inView(0.1)} className="mt-12">
              <h3 className="font-heading italic text-white text-2xl mb-3">AdaLN-Zero 调制</h3>
              <p className="text-white/70 font-body font-light text-sm leading-relaxed mb-2">
                由 MLP 从条件向量 c = [t, class] 回归出六组调制参数，对每个 Block 的归一化与残差路径进行逐通道仿射变换：
              </p>
              <div className="formula">
                x = (1 + γ₁) · LN(x) + β₁ ;  out = α₂ · x + α₃ · Attention(...)
              </div>
            </motion.div>

            {/* DiT vs U-Net 对比 */}
            <motion.div {...inView(0.1)} className="mt-12">
              <h3 className="font-heading italic text-white text-2xl mb-4">DiT vs U-Net 对比</h3>
              <div className="info-grid">
                {compareData.map((r) => (
                  <div key={r.dim} className="tech-card">
                    <p className="section-label mb-2" style={{ margin: 0 }}>{r.dim}</p>
                    <div className="flex flex-col gap-2 mt-2">
                      <div className="flex items-center gap-2">
                        <span className="tag">U-Net</span>
                        <span className="text-white/80 font-body text-sm font-light">{r.unet}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="tag">DiT</span>
                        <span className="text-white font-body text-sm">{r.dit}</span>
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

    /* ---------- Section 5: 训练与采样 ---------- */
    const TrainingSection = () => {
      const steps = [
        {
          title: '采样噪声与时间步',
          desc: '从训练集采样 x_0，从 {' + '1, ..., T' + '} 均匀采样 t，从 N(0, I) 采样噪声 ε。',
        },
        {
          title: '前向加噪',
          desc: '利用闭合解 x_t = √(α̅_t) x_0 + √(1-α̅_t) ε 直接得到带噪样本，无需逐步迭代。',
        },
        {
          title: '预测噪声',
          desc: '将 (x_t, t) 输入网络 ε_θ，预测该时间步所加噪声 ε_θ(x_t, t)。',
        },
        {
          title: '计算损失',
          desc: '以简化 MSE 损失 L_simple 监督预测噪声与真实噪声的差异，反向传播更新 θ。',
        },
      ];

      const sampleData = [
        { name: 'DDPM', desc: '标准反向扩散，需 ~1000 步逐步去噪，每步随机性来自方差项，质量高但速度慢。', tag: 'Stochastic' },
        { name: 'DDIM', desc: '确定性非马尔可夫采样，可在 10–50 步内生成高质量样本，支持插值与编辑。', tag: 'Deterministic' },
        { name: 'CFG', desc: 'Classifier-free Guidance：在条件与无条件预测间外推，显著提升样本质量与条件一致性。', tag: 'Guidance' },
      ];

      return (
        <section className="relative w-full bg-black">
          <div className="content-section">
            <motion.div {...inView(0)}>
              <p className="section-label">{"// Training"}</p>
              <h2 className="section-title">训练目标与采样策略</h2>
              <p className="text-white/70 font-body font-light leading-relaxed max-w-2xl">
                DDPM 的训练无需复杂的变分下界，Ho et al. (2020) 提出的简化目标将去噪过程转化为纯噪声回归问题，配合高效的采样策略，让扩散模型既稳定又高质量。
              </p>
            </motion.div>

            {/* 简化训练目标 */}
            <motion.div {...inView(0.1)} className="mt-12">
              <h3 className="font-heading italic text-white text-2xl mb-3">简化训练目标</h3>
              <p className="text-white/70 font-body font-light text-sm leading-relaxed mb-2">
                略去 KL 项的加权系数，直接对预测噪声与真实噪声做均方误差回归，训练更稳定、生成质量更优：
              </p>
              <div className="formula">
                L_simple = E_{'{x_0, t, ε}'} [ ‖ ε - ε_θ( x_t, t ) ‖² ]
              </div>
            </motion.div>

            {/* 训练步骤 */}
            <motion.div {...inView(0.1)} className="mt-12">
              <h3 className="font-heading italic text-white text-2xl mb-4">训练流程</h3>
              <div>
                {steps.map((s, i) => (
                  <div key={s.title} className="method-step" data-step={i + 1}>
                    <h4 className="font-heading italic text-white text-xl">{s.title}</h4>
                    <p className="text-white/70 font-body font-light text-sm leading-relaxed mt-1">{s.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* 采样策略 */}
            <motion.div {...inView(0.1)} className="mt-12">
              <h3 className="font-heading italic text-white text-2xl mb-4">采样策略对比</h3>
              <div className="info-grid">
                {sampleData.map((s) => (
                  <div key={s.name} className="tech-card">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-heading italic text-white text-xl">{s.name}</h4>
                      <span className="tag">{s.tag}</span>
                    </div>
                    <p className="text-white/70 font-body font-light text-sm leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* CFG 公式 */}
            <motion.div {...inView(0.1)} className="mt-12">
              <h3 className="font-heading italic text-white text-2xl mb-3">Classifier-free Guidance</h3>
              <p className="text-white/70 font-body font-light text-sm leading-relaxed mb-2">
                以权重 w 在条件预测与无条件预测之间做线性外推，w 越大样本越贴合条件但多样性下降：
              </p>
              <div className="formula">
                ε̂ = (1 + w) · ε_θ(x_t, t, c) - w · ε_θ(x_t, t, ∅)
              </div>
            </motion.div>
          </div>
        </section>
      );
    };

    /* ---------- Footer ---------- */
    const Footer = () => (
      <footer className="relative w-full bg-black border-t border-white/10">
        <div className="max-w-5xl mx-auto px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="liquid-glass rounded-full w-10 h-10 flex items-center justify-center">
              <span className="font-heading italic text-white text-xl leading-none">a</span>
            </div>
            <span className="font-heading italic text-white text-lg">麦克斯韦妖</span>
          </div>
          <p className="text-white/50 font-body text-xs font-light">
            Diffusion × Transformer · 在噪声中提炼秩序
          </p>
          <a href="index.html" className="flex items-center gap-1 text-sm font-medium text-white font-body">
            返回首页
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </footer>
    );

    /* ---------- App ---------- */
    const App = () => (
      <div className="bg-black">
        <Hero />
        <DiffusionSection />
        <UNetSection />
        <TransformerSection />
        <DiTSection />
        <TrainingSection />
        <Footer />
      </div>
    );

    ReactDOM.createRoot(document.getElementById('root')).render(<App />);