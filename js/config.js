/* ---------- 配置：Tailwind / 导航项 / 资源路径 ---------- */

// Tailwind 配置（从 index.html 提取）
window.tailwindConfig = {
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Instrument Serif"', 'serif'],
        body: ['Barlow', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '9999px',
      },
    },
  },
};

// 导航项列表（8个内容页面 + 首页）
window.navItems = [
  { label: '首页', href: 'index.html' },
  { label: '软件作品', href: 'software.html' },
  { label: 'Diffusion & Transformer', href: 'diffusion-transformer.html' },
  { label: '永恒之蓝', href: 'eternal-blue.html' },
  { label: '幽灵指令注入', href: 'ghost-injection.html' },
  { label: '熔断指令', href: 'meltdown.html' },
  { label: '骁龙ROOT', href: 'snapdragon-root.html' },
  { label: '个人简介', href: 'profile.html' },
  { label: '打字练习', href: 'typewriter/' },
  { label: '联系我', href: 'contact.html' },
];

// 本地资源路径配置（假设所有 HTML 页面都在项目根目录）
window.libPath = 'load_source/lib/';
window.videoPath = 'load_source/videos/';

// 将 Tailwind 配置应用到 tailwind 全局对象（需在 tailwindcss.js 加载后执行）
if (typeof tailwind !== 'undefined') {
  tailwind.config = window.tailwindConfig;
}
