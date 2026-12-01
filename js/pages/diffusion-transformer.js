/* generated from src/pages/diffusion-transformer.jsx — do not edit */
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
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
const inView = (delay = 0) => ({
  initial: fadeUp.initial,
  whileInView: fadeUp.animate,
  viewport: {
    once: true,
    margin: '-80px'
  },
  transition: {
    duration: 0.7,
    ease: 'easeOut',
    delay
  }
});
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
    current: "diffusion-transformer.html"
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
  }, "AI Research"), React.createElement("span", {
    className: "text-sm text-white/90 pr-3 font-body"
  }, "\u6DF1\u5EA6\u5B66\u4E60 \xB7 \u751F\u6210\u5F0F\u6A21\u578B")), React.createElement(BlurText, {
    text: "Diffusion \xD7 Transformer",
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
  }, "\u4ECE\u53BB\u566A\u6269\u6563\u6982\u7387\u6A21\u578B\u5230 Diffusion Transformer \u2014\u2014 \u63A2\u7D22\u751F\u6210\u5F0F AI \u7684\u6570\u5B66\u4E4B\u7F8E\u4E0E\u67B6\u6784\u6F14\u8FDB"), React.createElement(motion.div, {
    initial: fadeUp.initial,
    animate: fadeUp.animate,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
      delay: 1.1
    },
    className: "flex flex-wrap items-center justify-center gap-2 mt-8"
  }, ['DDPM', 'U-Net', 'Self-Attention', 'DiT', 'AdaLN', 'CFG'].map(t => React.createElement("span", {
    key: t,
    className: "tag"
  }, t))))));
};
const DiffusionSection = () => {
  const scheduleData = [{
    name: '线性调度',
    desc: 'β_t 从 1e-4 线性增长至 0.02，实现简单但末端信噪比下降过快',
    tag: 'Linear'
  }, {
    name: '余弦调度',
    desc: '通过余弦函数控制 α̅_t 曲线，使信噪比衰减更平滑，提升生成质量',
    tag: 'Cosine'
  }];
  return React.createElement("section", {
    className: "relative w-full bg-black"
  }, React.createElement("div", {
    className: "content-section"
  }, React.createElement(motion.div, inView(0), React.createElement("p", {
    className: "section-label"
  }, "// Diffusion Model"), React.createElement("h2", {
    className: "section-title"
  }, "\u53BB\u566A\u6269\u6563\u6982\u7387\u6A21\u578B"), React.createElement("p", {
    className: "text-white/70 font-body font-light leading-relaxed max-w-2xl"
  }, "\u6269\u6563\u6A21\u578B\u901A\u8FC7\u4E24\u4E2A\u9A6C\u5C14\u53EF\u592B\u94FE\u8FC7\u7A0B\u5DE5\u4F5C\uFF1A\u524D\u5411\u8FC7\u7A0B\u9010\u6B65\u5411\u6570\u636E\u6DFB\u52A0\u9AD8\u65AF\u566A\u58F0\uFF0C\u53CD\u5411\u8FC7\u7A0B\u5219\u5B66\u4E60\u4ECE\u566A\u58F0\u4E2D\u6062\u590D\u539F\u59CB\u6570\u636E\u3002\u8FD9\u4E00\u5BF9\u79F0\u7ED3\u6784\u8574\u542B\u7740\u70ED\u529B\u5B66\u7B2C\u4E8C\u5B9A\u5F8B\u7684\u6DF1\u523B\u7C7B\u6BD4\u3002")), React.createElement(motion.div, _extends({}, inView(0.1), {
    className: "mt-12"
  }), React.createElement("h3", {
    className: "font-heading italic text-white text-2xl mb-3"
  }, "\u524D\u5411\u8FC7\u7A0B \xB7 \u52A0\u566A"), React.createElement("p", {
    className: "text-white/70 font-body font-light text-sm leading-relaxed mb-2"
  }, "\u7ED9\u5B9A\u521D\u59CB\u6570\u636E x_0\uFF0C\u524D\u5411\u8FC7\u7A0B\u6309\u9884\u5B9A\u4E49\u7684\u65B9\u5DEE\u8C03\u5EA6 ", `{β_t}`, " \u9010\u6B65\u6DFB\u52A0\u9AD8\u65AF\u566A\u58F0\uFF0Ct \u6B65\u540E\u7684\u6837\u672C\u53EF\u7531\u95ED\u5408\u89E3\u76F4\u63A5\u7ED9\u51FA\uFF1A"), React.createElement("div", {
    className: "formula"
  }, "x_t = \u221A(\u03B1\u0305_t) \xB7 x_0 + \u221A(1 - \u03B1\u0305_t) \xB7 \u03B5 ,  \u03B5 ~ N(0, I)"), React.createElement("div", {
    className: "code-block"
  }, React.createElement("pre", null, `def forward_diffusion(x_0, t, noise):
    """前向扩散：直接采样 x_t（无需逐步迭代）"""
    alpha_bar = compute_alpha_bar(t)        # α̅_t = ∏_{s=1}^{t} (1 - β_s)
    return sqrt(alpha_bar) * x_0 + sqrt(1 - alpha_bar) * noise`))), React.createElement(motion.div, _extends({}, inView(0.1), {
    className: "mt-12"
  }), React.createElement("h3", {
    className: "font-heading italic text-white text-2xl mb-3"
  }, "\u53CD\u5411\u8FC7\u7A0B \xB7 \u53BB\u566A"), React.createElement("p", {
    className: "text-white/70 font-body font-light text-sm leading-relaxed mb-2"
  }, "\u53CD\u5411\u8FC7\u7A0B\u5B66\u4E60\u53C2\u6570\u5316\u8F6C\u79FB\u6838 p_\u03B8(x_", '{t-1}', " | x_t)\uFF0C\u7528\u4EE5\u4ECE\u7EAF\u9AD8\u65AF\u566A\u58F0 x_T \u51FA\u53D1\u9010\u6B65\u8FD8\u539F x_0\u3002\u5F53 \u03B2_t \u8DB3\u591F\u5C0F\u65F6\uFF0C\u53CD\u5411\u6269\u6563\u540C\u6837\u53EF\u7528\u9AD8\u65AF\u5206\u5E03\u8FD1\u4F3C\uFF1A"), React.createElement("div", {
    className: "formula"
  }, "p_\u03B8(x_", '{t-1}', " | x_t) = N( \u03BC_\u03B8(x_t, t), \u03A3_\u03B8(x_t, t) )")), React.createElement(motion.div, _extends({}, inView(0.1), {
    className: "mt-12"
  }), React.createElement("h3", {
    className: "font-heading italic text-white text-2xl mb-4"
  }, "\u566A\u58F0\u8C03\u5EA6\u5BF9\u6BD4"), React.createElement("div", {
    className: "info-grid"
  }, scheduleData.map(s => React.createElement("div", {
    key: s.name,
    className: "tech-card"
  }, React.createElement("div", {
    className: "flex items-center justify-between mb-3"
  }, React.createElement("h4", {
    className: "font-heading italic text-white text-xl"
  }, s.name), React.createElement("span", {
    className: "tag"
  }, s.tag)), React.createElement("p", {
    className: "text-white/70 font-body font-light text-sm leading-relaxed"
  }, s.desc)))))));
};
const UNetSection = () => {
  const cards = [{
    title: '编码器',
    subtitle: 'Encoder · 下采样',
    body: '通过卷积下采样逐步提取多尺度特征，将空间分辨率减半的同时扩展通道维度，构建深层语义表示。',
    tags: ['Conv', 'Downsample']
  }, {
    title: '解码器',
    subtitle: 'Decoder · 上采样',
    body: '对称地通过转置卷积或插值上采样恢复空间分辨率，逐层重建图像细节，最终输出预测的噪声场。',
    tags: ['Upsample', 'Reconstruct']
  }, {
    title: '跳跃连接',
    subtitle: 'Skip Connection',
    body: '将编码器各层特征直接拼接到解码器对应层，保留高分辨率细节信息，是 U-Net 名称与性能的来源。',
    tags: ['Concat', 'Detail']
  }, {
    title: '时间嵌入',
    subtitle: 'Time Embedding',
    body: '将扩散步 t 通过 Sinusoidal Embedding 注入网络，使同一模型可区分并处理不同噪声等级的输入。',
    tags: ['Sinusoidal', 't']
  }, {
    title: '自注意力',
    subtitle: 'Self-Attention',
    body: '在中低分辨率层引入自注意力模块，建模长距离像素依赖，提升全局一致性，但带来 O(n²) 复杂度。',
    tags: ['QKV', 'Global']
  }, {
    title: '空间注意力',
    subtitle: 'Spatial Attention',
    body: '结合通道与空间维度的注意力机制，聚焦关键区域，增强生成质量与对条件的响应能力。',
    tags: ['CBAM', 'Focus']
  }];
  return React.createElement("section", {
    className: "relative w-full bg-black"
  }, React.createElement("div", {
    className: "content-section"
  }, React.createElement(motion.div, inView(0), React.createElement("p", {
    className: "section-label"
  }, "// Architecture"), React.createElement("h2", {
    className: "section-title"
  }, "U-Net \u53BB\u566A\u7F51\u7EDC"), React.createElement("p", {
    className: "text-white/70 font-body font-light leading-relaxed max-w-2xl"
  }, "U-Net \u662F DDPM \u7684\u4E8B\u5B9E\u6807\u51C6\u53BB\u566A\u9AA8\u5E72\u3002\u5176\u5BF9\u79F0\u7684\u7F16\u7801-\u89E3\u7801\u7ED3\u6784\u4E0E\u8DF3\u8DC3\u8FDE\u63A5\uFF0C\u4F7F\u5176\u5728\u4FDD\u7559\u7EC6\u8282\u7684\u540C\u65F6\u5EFA\u6A21\u591A\u5C3A\u5EA6\u7279\u5F81\uFF0C\u6BCF\u4E00\u6B65\u9884\u6D4B\u7ED9\u5B9A\u566A\u58F0\u7B49\u7EA7\u4E0B\u7684\u566A\u58F0\u6B8B\u5DEE\u3002")), React.createElement("div", {
    className: "info-grid mt-12"
  }, cards.map((c, i) => React.createElement(motion.div, _extends({
    key: c.title
  }, inView(0.05 * i), {
    className: "tech-card"
  }), React.createElement("div", {
    className: "flex items-start justify-between mb-3"
  }, React.createElement("div", null, React.createElement("h4", {
    className: "font-heading italic text-white text-xl"
  }, c.title), React.createElement("p", {
    className: "text-white/50 font-body text-xs mt-1"
  }, c.subtitle))), React.createElement("p", {
    className: "text-white/70 font-body font-light text-sm leading-relaxed mb-3"
  }, c.body), React.createElement("div", {
    className: "flex flex-wrap gap-1.5"
  }, c.tags.map(t => React.createElement("span", {
    key: t,
    className: "tag"
  }, t))))))));
};
const TransformerSection = () => {
  const peData = [{
    name: '正弦编码',
    desc: '使用不同频率的 sin/cos 函数编码位置，允许模型外推到更长序列，是 Transformer 的经典方案。',
    tag: 'Sinusoidal'
  }, {
    name: 'RoPE 旋转编码',
    desc: '通过旋转矩阵将位置信息融入 Q/K，支持相对位置建模与长度外推，广泛用于 LLaMA 等现代大模型。',
    tag: 'RoPE'
  }, {
    name: 'ALiBi 偏置',
    desc: '在注意力分数上添加与距离成正比的线性偏置，无需显式位置嵌入，具备良好的长度外推性。',
    tag: 'ALiBi'
  }];
  return React.createElement("section", {
    className: "relative w-full bg-black"
  }, React.createElement("div", {
    className: "content-section"
  }, React.createElement(motion.div, inView(0), React.createElement("p", {
    className: "section-label"
  }, "// Transformer"), React.createElement("h2", {
    className: "section-title"
  }, "\u81EA\u6CE8\u610F\u529B\u673A\u5236"), React.createElement("p", {
    className: "text-white/70 font-body font-light leading-relaxed max-w-2xl"
  }, "Transformer \u6452\u5F03\u4E86\u5FAA\u73AF\u7ED3\u6784\uFF0C\u5B8C\u5168\u4F9D\u8D56\u6CE8\u610F\u529B\u673A\u5236\u5EFA\u6A21\u5E8F\u5217\u4F9D\u8D56\u3002\u5176\u6838\u5FC3\u662F Scaled Dot-Product Attention\uFF0C\u901A\u8FC7 Q\u3001K\u3001V \u4E09\u4E2A\u7EBF\u6027\u6295\u5F71\u5B9E\u73B0\u5185\u5BB9\u5BFB\u5740\u4E0E\u4FE1\u606F\u805A\u5408\u3002")), React.createElement(motion.div, _extends({}, inView(0.1), {
    className: "mt-12"
  }), React.createElement("h3", {
    className: "font-heading italic text-white text-2xl mb-3"
  }, "\u7F29\u653E\u70B9\u79EF\u6CE8\u610F\u529B"), React.createElement("p", {
    className: "text-white/70 font-body font-light text-sm leading-relaxed mb-2"
  }, "\u8F93\u5165\u7ECF\u4E09\u4E2A\u7EBF\u6027\u5C42\u6295\u5F71\u4E3A Q\u3001K\u3001V\uFF0C\u6CE8\u610F\u529B\u6743\u91CD\u7531 Q \u4E0E K \u7684\u70B9\u79EF\u7ECF softmax \u5F52\u4E00\u5316\u5F97\u5230\uFF0C\u518D\u4E0E V \u52A0\u6743\u6C42\u548C\uFF1A"), React.createElement("div", {
    className: "formula"
  }, "Attention(Q, K, V) = softmax( QK\u1D40 / \u221Ad_k ) \xB7 V"), React.createElement("div", {
    className: "code-block"
  }, React.createElement("pre", null, `def scaled_dot_product_attention(Q, K, V):
    # Q, K, V: (batch, heads, seq, d_k)
    d_k = K.shape[-1]
    scores = torch.matmul(Q, K.transpose(-2, -1)) / math.sqrt(d_k)
    attn = F.softmax(scores, dim=-1)        # (batch, heads, seq_q, seq_k)
    return torch.matmul(attn, V)            # (batch, heads, seq_q, d_k)`))), React.createElement(motion.div, _extends({}, inView(0.1), {
    className: "mt-12"
  }), React.createElement("h3", {
    className: "font-heading italic text-white text-2xl mb-3"
  }, "\u591A\u5934\u6CE8\u610F\u529B"), React.createElement("p", {
    className: "text-white/70 font-body font-light text-sm leading-relaxed mb-2"
  }, "\u5C06 Q\u3001K\u3001V \u62C6\u5206\u4E3A h \u4E2A\u5934\u5E76\u884C\u8BA1\u7B97\uFF0C\u6BCF\u4E2A\u5934\u53EF\u5173\u6CE8\u4E0D\u540C\u7684\u8BED\u4E49\u5B50\u7A7A\u95F4\uFF0C\u6700\u540E\u62FC\u63A5\u5E76\u7EBF\u6027\u6295\u5F71\u56DE\u539F\u7EF4\u5EA6\uFF1A"), React.createElement("div", {
    className: "formula"
  }, "MultiHead(Q,K,V) = Concat(head_1, ..., head_h) \xB7 W_O")), React.createElement(motion.div, _extends({}, inView(0.1), {
    className: "mt-12"
  }), React.createElement("h3", {
    className: "font-heading italic text-white text-2xl mb-4"
  }, "\u4F4D\u7F6E\u7F16\u7801\u65B9\u6848"), React.createElement("div", {
    className: "info-grid"
  }, peData.map(p => React.createElement("div", {
    key: p.name,
    className: "tech-card"
  }, React.createElement("div", {
    className: "flex items-center justify-between mb-3"
  }, React.createElement("h4", {
    className: "font-heading italic text-white text-xl"
  }, p.name), React.createElement("span", {
    className: "tag"
  }, p.tag)), React.createElement("p", {
    className: "text-white/70 font-body font-light text-sm leading-relaxed"
  }, p.desc)))))));
};
const DiTSection = () => {
  const compareData = [{
    dim: '骨干结构',
    unet: '卷积 U-Net',
    dit: 'Transformer Block'
  }, {
    dim: '输入表示',
    unet: '像素特征图',
    dit: 'Patch Token 序列'
  }, {
    dim: '条件注入',
    unet: '时间嵌入 + 拼接',
    dit: 'AdaLN 自适应归一化'
  }, {
    dim: '归纳偏置',
    unet: '强（平移不变性）',
    dit: '弱（更通用）'
  }, {
    dim: '可扩展性',
    unet: '受架构约束',
    dit: '随参数线性扩展'
  }, {
    dim: '代表模型',
    unet: 'DDPM / Stable Diffusion',
    dit: 'DiT / Sora / SD3'
  }];
  const ditFeatures = [{
    title: 'Patch 化输入',
    body: '将图像切分为固定大小的 Patch 并线性投影为 Token 序列，使卷积归纳偏置被彻底移除，让 Transformer 得以统一处理图像与视频。',
    tags: ['Patchify', 'Token']
  }, {
    title: 'AdaLN 条件注入',
    body: '通过自适应层归一化将时间步 t 与类别条件 c 调制到每个 Block 的缩放和平移参数，实现高效的条件控制。',
    tags: ['AdaLN', 'Modulation']
  }, {
    title: '缩放规律',
    body: 'DiT-XL/2 在 ImageNet 上展现出清晰的幂律缩放：模型越大、计算越多，FID 越低，验证了 Transformer 的可扩展性优势。',
    tags: ['Scaling', 'FID']
  }];
  return React.createElement("section", {
    className: "relative w-full bg-black"
  }, React.createElement("div", {
    className: "content-section"
  }, React.createElement(motion.div, inView(0), React.createElement("p", {
    className: "section-label"
  }, "// DiT"), React.createElement("h2", {
    className: "section-title"
  }, "Diffusion Transformer"), React.createElement("p", {
    className: "text-white/70 font-body font-light leading-relaxed max-w-2xl"
  }, "DiT \u4EE5\u7EAF Transformer \u66FF\u4EE3 U-Net \u4F5C\u4E3A\u6269\u6563\u53BB\u566A\u9AA8\u5E72\uFF0C\u501F\u52A9 Patch \u5316\u4E0E AdaLN \u5B9E\u73B0\u6761\u4EF6\u6CE8\u5165\uFF0C\u5E76\u5C55\u73B0\u51FA\u968F\u6A21\u578B\u89C4\u6A21\u6301\u7EED\u6539\u5584\u7684\u7F29\u653E\u89C4\u5F8B\uFF0C\u6210\u4E3A Sora\u3001Stable Diffusion 3 \u7B49\u65B0\u4E00\u4EE3\u751F\u6210\u6A21\u578B\u7684\u57FA\u7840\u3002")), React.createElement("div", {
    className: "info-grid mt-12"
  }, ditFeatures.map((f, i) => React.createElement(motion.div, _extends({
    key: f.title
  }, inView(0.05 * i), {
    className: "tech-card"
  }), React.createElement("h4", {
    className: "font-heading italic text-white text-xl mb-3"
  }, f.title), React.createElement("p", {
    className: "text-white/70 font-body font-light text-sm leading-relaxed mb-3"
  }, f.body), React.createElement("div", {
    className: "flex flex-wrap gap-1.5"
  }, f.tags.map(t => React.createElement("span", {
    key: t,
    className: "tag"
  }, t)))))), React.createElement(motion.div, _extends({}, inView(0.1), {
    className: "mt-12"
  }), React.createElement("h3", {
    className: "font-heading italic text-white text-2xl mb-3"
  }, "AdaLN-Zero \u8C03\u5236"), React.createElement("p", {
    className: "text-white/70 font-body font-light text-sm leading-relaxed mb-2"
  }, "\u7531 MLP \u4ECE\u6761\u4EF6\u5411\u91CF c = [t, class] \u56DE\u5F52\u51FA\u516D\u7EC4\u8C03\u5236\u53C2\u6570\uFF0C\u5BF9\u6BCF\u4E2A Block \u7684\u5F52\u4E00\u5316\u4E0E\u6B8B\u5DEE\u8DEF\u5F84\u8FDB\u884C\u9010\u901A\u9053\u4EFF\u5C04\u53D8\u6362\uFF1A"), React.createElement("div", {
    className: "formula"
  }, "x = (1 + \u03B3\u2081) \xB7 LN(x) + \u03B2\u2081 ;  out = \u03B1\u2082 \xB7 x + \u03B1\u2083 \xB7 Attention(...)")), React.createElement(motion.div, _extends({}, inView(0.1), {
    className: "mt-12"
  }), React.createElement("h3", {
    className: "font-heading italic text-white text-2xl mb-4"
  }, "DiT vs U-Net \u5BF9\u6BD4"), React.createElement("div", {
    className: "info-grid"
  }, compareData.map(r => React.createElement("div", {
    key: r.dim,
    className: "tech-card"
  }, React.createElement("p", {
    className: "section-label mb-2",
    style: {
      margin: 0
    }
  }, r.dim), React.createElement("div", {
    className: "flex flex-col gap-2 mt-2"
  }, React.createElement("div", {
    className: "flex items-center gap-2"
  }, React.createElement("span", {
    className: "tag"
  }, "U-Net"), React.createElement("span", {
    className: "text-white/80 font-body text-sm font-light"
  }, r.unet)), React.createElement("div", {
    className: "flex items-center gap-2"
  }, React.createElement("span", {
    className: "tag"
  }, "DiT"), React.createElement("span", {
    className: "text-white font-body text-sm"
  }, r.dit)))))))));
};
const TrainingSection = () => {
  const steps = [{
    title: '采样噪声与时间步',
    desc: '从训练集采样 x_0，从 {' + '1, ..., T' + '} 均匀采样 t，从 N(0, I) 采样噪声 ε。'
  }, {
    title: '前向加噪',
    desc: '利用闭合解 x_t = √(α̅_t) x_0 + √(1-α̅_t) ε 直接得到带噪样本，无需逐步迭代。'
  }, {
    title: '预测噪声',
    desc: '将 (x_t, t) 输入网络 ε_θ，预测该时间步所加噪声 ε_θ(x_t, t)。'
  }, {
    title: '计算损失',
    desc: '以简化 MSE 损失 L_simple 监督预测噪声与真实噪声的差异，反向传播更新 θ。'
  }];
  const sampleData = [{
    name: 'DDPM',
    desc: '标准反向扩散，需 ~1000 步逐步去噪，每步随机性来自方差项，质量高但速度慢。',
    tag: 'Stochastic'
  }, {
    name: 'DDIM',
    desc: '确定性非马尔可夫采样，可在 10–50 步内生成高质量样本，支持插值与编辑。',
    tag: 'Deterministic'
  }, {
    name: 'CFG',
    desc: 'Classifier-free Guidance：在条件与无条件预测间外推，显著提升样本质量与条件一致性。',
    tag: 'Guidance'
  }];
  return React.createElement("section", {
    className: "relative w-full bg-black"
  }, React.createElement("div", {
    className: "content-section"
  }, React.createElement(motion.div, inView(0), React.createElement("p", {
    className: "section-label"
  }, "// Training"), React.createElement("h2", {
    className: "section-title"
  }, "\u8BAD\u7EC3\u76EE\u6807\u4E0E\u91C7\u6837\u7B56\u7565"), React.createElement("p", {
    className: "text-white/70 font-body font-light leading-relaxed max-w-2xl"
  }, "DDPM \u7684\u8BAD\u7EC3\u65E0\u9700\u590D\u6742\u7684\u53D8\u5206\u4E0B\u754C\uFF0CHo et al. (2020) \u63D0\u51FA\u7684\u7B80\u5316\u76EE\u6807\u5C06\u53BB\u566A\u8FC7\u7A0B\u8F6C\u5316\u4E3A\u7EAF\u566A\u58F0\u56DE\u5F52\u95EE\u9898\uFF0C\u914D\u5408\u9AD8\u6548\u7684\u91C7\u6837\u7B56\u7565\uFF0C\u8BA9\u6269\u6563\u6A21\u578B\u65E2\u7A33\u5B9A\u53C8\u9AD8\u8D28\u91CF\u3002")), React.createElement(motion.div, _extends({}, inView(0.1), {
    className: "mt-12"
  }), React.createElement("h3", {
    className: "font-heading italic text-white text-2xl mb-3"
  }, "\u7B80\u5316\u8BAD\u7EC3\u76EE\u6807"), React.createElement("p", {
    className: "text-white/70 font-body font-light text-sm leading-relaxed mb-2"
  }, "\u7565\u53BB KL \u9879\u7684\u52A0\u6743\u7CFB\u6570\uFF0C\u76F4\u63A5\u5BF9\u9884\u6D4B\u566A\u58F0\u4E0E\u771F\u5B9E\u566A\u58F0\u505A\u5747\u65B9\u8BEF\u5DEE\u56DE\u5F52\uFF0C\u8BAD\u7EC3\u66F4\u7A33\u5B9A\u3001\u751F\u6210\u8D28\u91CF\u66F4\u4F18\uFF1A"), React.createElement("div", {
    className: "formula"
  }, "L_simple = E_", '{x_0, t, ε}', " [ \u2016 \u03B5 - \u03B5_\u03B8( x_t, t ) \u2016\xB2 ]")), React.createElement(motion.div, _extends({}, inView(0.1), {
    className: "mt-12"
  }), React.createElement("h3", {
    className: "font-heading italic text-white text-2xl mb-4"
  }, "\u8BAD\u7EC3\u6D41\u7A0B"), React.createElement("div", null, steps.map((s, i) => React.createElement("div", {
    key: s.title,
    className: "method-step",
    "data-step": i + 1
  }, React.createElement("h4", {
    className: "font-heading italic text-white text-xl"
  }, s.title), React.createElement("p", {
    className: "text-white/70 font-body font-light text-sm leading-relaxed mt-1"
  }, s.desc))))), React.createElement(motion.div, _extends({}, inView(0.1), {
    className: "mt-12"
  }), React.createElement("h3", {
    className: "font-heading italic text-white text-2xl mb-4"
  }, "\u91C7\u6837\u7B56\u7565\u5BF9\u6BD4"), React.createElement("div", {
    className: "info-grid"
  }, sampleData.map(s => React.createElement("div", {
    key: s.name,
    className: "tech-card"
  }, React.createElement("div", {
    className: "flex items-center justify-between mb-3"
  }, React.createElement("h4", {
    className: "font-heading italic text-white text-xl"
  }, s.name), React.createElement("span", {
    className: "tag"
  }, s.tag)), React.createElement("p", {
    className: "text-white/70 font-body font-light text-sm leading-relaxed"
  }, s.desc))))), React.createElement(motion.div, _extends({}, inView(0.1), {
    className: "mt-12"
  }), React.createElement("h3", {
    className: "font-heading italic text-white text-2xl mb-3"
  }, "Classifier-free Guidance"), React.createElement("p", {
    className: "text-white/70 font-body font-light text-sm leading-relaxed mb-2"
  }, "\u4EE5\u6743\u91CD w \u5728\u6761\u4EF6\u9884\u6D4B\u4E0E\u65E0\u6761\u4EF6\u9884\u6D4B\u4E4B\u95F4\u505A\u7EBF\u6027\u5916\u63A8\uFF0Cw \u8D8A\u5927\u6837\u672C\u8D8A\u8D34\u5408\u6761\u4EF6\u4F46\u591A\u6837\u6027\u4E0B\u964D\uFF1A"), React.createElement("div", {
    className: "formula"
  }, "\u03B5\u0302 = (1 + w) \xB7 \u03B5_\u03B8(x_t, t, c) - w \xB7 \u03B5_\u03B8(x_t, t, \u2205)"))));
};
const Footer = () => React.createElement("footer", {
  className: "relative w-full bg-black border-t border-white/10"
}, React.createElement("div", {
  className: "max-w-5xl mx-auto px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-4"
}, React.createElement("div", {
  className: "flex items-center gap-3"
}, React.createElement("div", {
  className: "liquid-glass rounded-full w-10 h-10 flex items-center justify-center"
}, React.createElement("span", {
  className: "font-heading italic text-white text-xl leading-none"
}, "a")), React.createElement("span", {
  className: "font-heading italic text-white text-lg"
}, "\u9EA6\u514B\u65AF\u97E6\u5996")), React.createElement("p", {
  className: "text-white/50 font-body text-xs font-light"
}, "Diffusion \xD7 Transformer \xB7 \u5728\u566A\u58F0\u4E2D\u63D0\u70BC\u79E9\u5E8F"), React.createElement("a", {
  href: "index.html",
  className: "flex items-center gap-1 text-sm font-medium text-white font-body"
}, "\u8FD4\u56DE\u9996\u9875", React.createElement(ArrowUpRight, {
  className: "h-4 w-4"
}))));
const App = () => React.createElement("div", {
  className: "bg-black"
}, React.createElement(Hero, null), React.createElement(DiffusionSection, null), React.createElement(UNetSection, null), React.createElement(TransformerSection, null), React.createElement(DiTSection, null), React.createElement(TrainingSection, null), React.createElement(Footer, null));
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App, null));
