import { defineConfig } from 'vitepress'
export default defineConfig({
  title: '运维排障手册',
  description: '桌面运维实习生真实排障经验记录',
  lang: 'zh-CN',
  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400&display=swap' }]
  ],
  base: '/ops-handbook/',
  cleanUrls: true,
  ignoreDeadLinks: true,
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '故障案例库', link: '/case/' },
      { text: '巡检规范', link: '/inspection/' },
      { text: '常用工具', link: '/tools/' }
    ],
    sidebar: {
      '/case/': [{ text: '故障案例库', items: [
        { text: '总览', link: '/case/' },
        { text: '系统故障', link: '/case/system' },
        { text: '网络故障', link: '/case/network' },
        { text: '外设故障', link: '/case/device' },
        { text: '软件故障', link: '/case/software' }
      ]}]
    },
    search: { provider: 'local' },
    footer: { message: '© 2025 运维排障手册 · Powered by VitePress' },
    docFooter: { prev: '上一页', next: '下一页' },
    lastUpdatedText: '最后更新',
    outlineTitle: '本页目录',
    darkModeSwitchLabel: '主题切换'
  }
})
