import{A as e,B as t,C as n,D as r,E as i,F as a,G as o,H as s,I as c,K as l,L as u,N as d,P as f,R as p,S as m,T as h,U as g,W as _,b as v,f as y,g as b,j as x,k as S,l as C,u as w,w as T,x as E,z as D}from"./framework.Cm2t3ur1.js";var O=`aixinblog-lang`,k=g(``),A=!1;function j(e){if(A||!e)return;A=!0;let t=e.languages.map(e=>e.code),n=typeof localStorage>`u`?``:localStorage.getItem(O)??``;k.value=t.includes(n)?n:e.defaultLang;let r=e.languages.find(e=>e.code===k.value);r&&typeof document<`u`&&(document.documentElement.lang=r.lang??r.code)}function M(){let{theme:e}=b(),t=n(()=>e.value?.i18n);j(t.value);let r=n(()=>t.value?.languages??[]),i=n({get:()=>k.value,set:e=>s(e)}),a=n(()=>{let e=t.value?.defaultLang;return(r.value.find(t=>t.code===e)??r.value[0])?.texts??{}}),o=n(()=>{let e=r.value.find(e=>e.code===k.value);return{...a.value,...e?.texts??{}}});function s(e){let t=r.value.find(t=>t.code===e);t&&(k.value=t.code,typeof localStorage<`u`&&localStorage.setItem(O,t.code),typeof document<`u`&&(document.documentElement.lang=t.lang??t.code))}function c(e,t){return e.replace(/\{(\w+)\}/g,(e,n)=>String(t[n]??``))}return{texts:o,languages:r,currentLang:i,setLang:s,format:c}}var N={class:`header-nav`},P={class:`logo-switches`},F=[`href`],I=[`src`,`alt`],L={class:`logo-text`},R=[`aria-label`,`title`],ee={key:0,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.8`,"stroke-linecap":`round`},te={key:1,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.8`,"stroke-linecap":`round`,"stroke-linejoin":`round`},ne=[`title`],re={class:`sr-only`},ie=[`aria-label`,`value`],ae=[`value`],oe={class:`menu`},z=[`href`,`onClick`],B={class:`header-search`},V=[`placeholder`,`aria-label`],H=[`aria-label`,`title`],U=x({__name:`SiteHeader`,setup(e){let t=C(),i=w(),{texts:a,languages:d,currentLang:p,setLang:h}=M(),b=g(!1);f(()=>{b.value=document.documentElement.classList.contains(`dark`)});function x(){b.value=!b.value,document.documentElement.classList.toggle(`dark`,b.value),localStorage.setItem(`vitepress-theme-appearance`,b.value?`dark`:`light`)}let S=n(()=>[{text:a.value.navHome,href:`/`},{text:a.value.navArchives,href:`/archives`},{text:a.value.navCategories,href:`/categories`},{text:a.value.navTags,href:`/tags`},{text:a.value.navAbout,href:`/about`}]),D=e=>{let n=y(e);return e===`/`?t.path===n:t.path.startsWith(n)},O=e=>i.go(y(e)),k=g(``);function A(){let e=k.value.trim(),t=y(e?`/search?q=${encodeURIComponent(e)}`:`/search`);window.location.href=t}function j(e){h(e.target.value)}return(e,t)=>(c(),r(`header`,null,[T(`nav`,N,[T(`div`,P,[T(`a`,{class:`logo`,href:_(y)(`/`),onClick:t[0]||=E(e=>O(`/`),[`prevent`])},[T(`img`,{class:`logo-img`,src:_(y)(`/logo.svg`),alt:_(a).brand},null,8,I),T(`span`,L,l(_(a).brand),1)],8,F),T(`button`,{type:`button`,class:`theme-toggle group`,"aria-label":b.value?_(a).toggleToLight:_(a).toggleToDark,title:b.value?_(a).toggleToLight:_(a).toggleToDark,onClick:x},[b.value?(c(),r(`svg`,te,[...t[3]||=[T(`path`,{d:`M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z`},null,-1)]])):(c(),r(`svg`,ee,[...t[2]||=[T(`circle`,{cx:`12`,cy:`12`,r:`4`},null,-1),T(`path`,{d:`M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4`},null,-1)]]))],8,R),T(`label`,{class:`lang-switch`,title:_(a).language},[T(`span`,re,l(_(a).language),1),T(`select`,{class:`lang-select`,"aria-label":_(a).language,value:_(p),onChange:j},[(c(!0),r(m,null,u(_(d),e=>(c(),r(`option`,{key:e.code,value:e.code},l(e.label),9,ae))),128))],40,ie),t[4]||=T(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`},[T(`path`,{d:`m6 9 6 6 6-6`})],-1)],8,ne)]),T(`ul`,oe,[(c(!0),r(m,null,u(S.value,e=>(c(),r(`li`,{key:e.href},[T(`a`,{href:_(y)(e.href),class:o(D(e.href)?`active`:``),onClick:E(t=>O(e.href),[`prevent`])},l(e.text),11,z)]))),128)),T(`li`,B,[T(`form`,{class:`searchbox`,role:`search`,onSubmit:E(A,[`prevent`])},[t[6]||=T(`svg`,{class:`searchbox-icon`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"aria-hidden":`true`},[T(`circle`,{cx:`11`,cy:`11`,r:`7`}),T(`path`,{d:`m20 20-3.6-3.6`})],-1),s(T(`input`,{"onUpdate:modelValue":t[1]||=e=>k.value=e,type:`search`,placeholder:_(a).searchPlaceholder,"aria-label":_(a).searchAria},null,8,V),[[v,k.value]]),T(`button`,{type:`submit`,"aria-label":_(a).searchAria,title:_(a).searchAria},[...t[5]||=[T(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`},[T(`path`,{d:`M5 12h14M13 6l6 6-6 6`})],-1)]],8,H)],32)])])])]))}}),W={class:`footer`},G=[`aria-label`,`title`],K=x({__name:`SiteFooter`,setup(e){let{texts:t}=M(),n=new Date().getFullYear(),i=g(!0),s=()=>{i.value=window.scrollY<300};function u(){window.scrollTo({top:0,behavior:`smooth`})}return f(()=>{s(),window.addEventListener(`scroll`,s,{passive:!0})}),a(()=>window.removeEventListener(`scroll`,s)),(e,a)=>(c(),r(m,null,[T(`footer`,W,[T(`span`,null,l(_(t).copyrightPrefix)+l(_(n))+` `+l(_(t).brand),1),a[0]||=T(`span`,null,` · `,-1),T(`span`,null,l(_(t).poweredBy),1)]),T(`button`,{type:`button`,class:o([`top-link`,i.value?`hidden`:``]),"aria-label":_(t).backToTop,title:_(t).backToTop,onClick:u},[...a[1]||=[T(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`},[T(`path`,{d:`M12 19V5M5 12l7-7 7 7`})],-1)]],10,G)],64))}}),q=[{title:`VitePress 博客主题使用与服务器部署指南`,date:`2026-11-29`,path:`/posts/tools/vitepress-theme-guide`,category:`工具效率`,categorySlug:`tools`,tags:[`VitePress`],summary:`把这个 VitePress 主题用到新建项目里：目录结构、config.mts 配置、多语言维护、本地构建、Nginx 服务器部署与 GitHub Pages 部署。`,content:`
这套主题基于 VitePress 1.6 + TailwindCSS 4，支持 Shiki 双主题代码高亮、KaTeX 数学公式、文章分类/标签/归档/搜索、本地全文搜索以及配置驱动的多语言切换。下面说明如何把它迁移到一个全新的 VitePress 项目并部署到服务器。

## 一、新建项目并安装依赖

\`\`\`bash
mkdir my-blog && cd my-blog
npm init -y
npm i vue
npm i -D vitepress tailwindcss @tailwindcss/vite @mdit/plugin-katex katex gray-matter @types/node
\`\`\`

\`config.mts\` 与 \`posts-plugin.ts\` 用到了 \`process.env\` / \`node:fs\` 等 Node API，IDE 要做类型检查需要安装 \`@types/node\`，并在项目根目录准备一个最小 \`tsconfig.json\`：

\`\`\`json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "lib": ["ES2022", "DOM"],
    "types": ["node"],
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "skipLibCheck": true,
    "strict": false,
    "noEmit": true
  },
  "include": ["docs/.vitepress/**/*.ts", "docs/.vitepress/**/*.mts"]
}
\`\`\`

同时新增 \`docs/.vitepress/env.d.ts\` 让 TypeScript 认识 \`.vue\` 导入：

\`\`\`ts
/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}
\`\`\`

在 \`package.json\` 中加入脚本：

\`\`\`json
{
  "type": "module",
  "scripts": {
    "docs:dev": "vitepress dev docs",
    "docs:build": "vitepress build docs",
    "docs:preview": "vitepress preview docs"
  }
}
\`\`\`

## 二、复制主题文件

从本主题项目中复制以下目录和文件到新项目：

\`\`\`text
my-blog/
├── docs/
│   ├── .vitepress/
│   │   ├── config.mts          # 站点与主题文案配置
│   │   ├── posts-plugin.ts     # 文章索引虚拟模块
│   │   ├── theme/
│   │   │   ├── index.ts
│   │   │   ├── Layout.vue
│   │   │   ├── i18n.ts         # 多语言读取逻辑
│   │   │   ├── virtual.d.ts
│   │   │   ├── components/
│   │   │   └── styles/main.css
│   ├── public/logo.svg
│   ├── index.md
│   ├── about.md
│   ├── archives.md
│   ├── categories.md
│   ├── tags.md
│   ├── search.md
│   └── posts/                  # 按分类子目录存放文章
\`\`\`

文章目录名就是分类 slug，例如：

\`\`\`text
docs/posts/backend/*.md
docs/posts/frontend/*.md
docs/posts/tools/*.md
\`\`\`

文章 frontmatter 示例：

\`\`\`markdown
---
title: "文章标题"
date: 2026-11-29
layout: post
category: "工具效率"
tags: ["VitePress", "教程"]
description: "列表页展示的摘要"
---
\`\`\`

## 三、config.mts 配置说明

\`config.mts\` 是唯一需要维护的站点配置文件。站点标题、描述、主题可见文案、语言列表、Markdown 插件和 Vite 插件都在这里。

最小骨架：

\`\`\`ts
import { defineConfig } from 'vitepress'
import tailwindcss from '@tailwindcss/vite'
import { katex } from '@mdit/plugin-katex'
import { postsDataPlugin } from './posts-plugin'
import type { ThemeI18nConfig } from './theme/i18n'

interface BlogThemeConfig {
  i18n: ThemeI18nConfig
}

export default defineConfig<BlogThemeConfig>({
  title: 'My Blog',
  description: 'My VitePress blog',
  lang: 'zh-CN',
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    i18n: {
      defaultLang: 'zh',
      languages: [
        { code: 'zh', label: '🇨🇳 中文', lang: 'zh-CN', texts: { /* 中文文案 */ } },
        { code: 'en', label: '🇬🇧 English', lang: 'en', texts: { /* 英文文案 */ } }
      ]
    }
  },
  markdown: {
    theme: { light: 'github-light', dark: 'github-dark' },
    lineNumbers: true,
    config: (md) => md.use(katex as any)
  },
  vite: {
    plugins: [tailwindcss(), postsDataPlugin()]
  }
})
\`\`\`

> 说明：当前项目使用 VitePress 2 alpha，\`defineConfig<BlogThemeConfig>\` 可直接指定自定义主题配置类型；若用 VitePress 1.x，则改用 \`defineConfigWithTheme<BlogThemeConfig>\`。\`md.use(katex as any)\` 是为了绕开 VitePress 内置 markdown-it 类型与 \`@mdit/plugin-katex\` 所依赖的 \`@types/markdown-it\` 不是同一份声明导致的重载不匹配，运行时行为不受影响。

> 本项目还把 \`docs/.vitepress/dist\` 当作独立 Pages 仓库使用，里面有 \`.git\` 和 \`.github\` 需要保留。因此 \`vite.build.emptyOutDir\` 设为 \`false\`，并用 \`preserveDistMetaPlugin\` 在构建前把旧产物移动到系统临时目录，而不是删除，从而避开工作区的批量删除保护。普通项目不需要这段逻辑，删掉插件并恢复默认的 \`emptyOutDir\` 即可。

### 修改主题文案

主题组件中所有可见文字都从 \`themeConfig.i18n.languages[].texts\` 读取，包括：

- 顶栏标题、导航菜单、搜索占位符、主题切换按钮提示
- 多语言下拉、回到顶部、复制按钮
- 首页欢迎语、归档/分类/标签/搜索页标题、关于页标题（\`aboutTitle\`）
- 分页按钮、阅读时长、返回链接、分类描述

直接修改 \`zh\` 或 \`en\` 对应键即可，不需要改 Vue 组件。

### 新增语言

在 \`languages\` 数组中追加一项，前台下拉框会自动出现该语言：

\`\`\`ts
{
  code: 'ja',
  label: '🇯🇵 日本語',
  lang: 'ja',
  texts: {
    navHome: 'ホーム',
    navArchives: 'アーカイブ',
    navCategories: 'カテゴリー',
    navTags: 'タグ',
    navAbout: '概要',
    searchTitle: '検索'
  }
}
\`\`\`

\`texts\` 只需写要覆盖的键，未写的键会自动回退到默认语言。用户选择会保存在浏览器 \`localStorage\` 中，刷新后仍然生效。\`label\` 是下拉框里显示的文字，建议在前面加对应语言的国旗 emoji（如 \`🇺🇸 English\`）。

关于页标题若要随语言切换，在 \`docs/about.md\` 的 frontmatter 加 \`titleKey: aboutTitle\`，组件会从 \`texts.aboutTitle\` 读取；未配置 \`titleKey\` 的页面仍使用 \`title\` 原值。

## 四、本地开发与构建

\`\`\`bash
# 本地开发
npm run docs:dev

# 生产构建
npm run docs:build
\`\`\`

构建产物在：

\`\`\`text
docs/.vitepress/dist/
\`\`\`

构建后建议先本地预览确认：

\`\`\`bash
npm run docs:preview
\`\`\`

> 注意：\`vitepress preview\` 会在启动时缓存资源清单。重新执行 \`docs:build\` 后要停掉并重启 preview，否则新 hash 的 CSS/JS 会 404。

## 五、部署到服务器

### 1. 上传构建产物

\`\`\`bash
rsync -av --delete docs/.vitepress/dist/ user@server:/var/www/my-blog/dist/
\`\`\`

### 2. 配置 Nginx

创建 \`/etc/nginx/conf.d/my-blog.conf\`：

\`\`\`nginx
server {
    listen 80;
    server_name example.com;
    root /var/www/my-blog/dist;
    index index.html;

    location / {
        try_files $uri $uri.html $uri/ /index.html;
    }

    location ~* \\.(js|css|png|jpg|jpeg|gif|svg|ico|woff2?)$ {
        expires 7d;
        add_header Cache-Control "public, immutable";
    }
}
\`\`\`

检查并重载：

\`\`\`bash
sudo nginx -t
sudo systemctl reload nginx
\`\`\`

### 3. 配置 HTTPS

\`\`\`bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d example.com
\`\`\`

### 4. 发布流程

\`\`\`bash
npm run docs:build
rsync -av --delete docs/.vitepress/dist/ user@server:/var/www/my-blog/dist/
\`\`\`

前端是纯静态文件，不需要在服务器上运行 Node 进程。

## 六、部署到 GitHub Pages

GitHub Pages 只提供静态文件托管，没有服务器的 URL 重写能力，因此配置要点和 Nginx 不同。下面用官方推荐的 GitHub Actions 方案。

### 1. 设置仓库与 base

先把项目推到 GitHub 仓库。本项目已内置 \`.github/workflows/deploy.yml\`，\`config.mts\` 会从环境变量 \`GH_PAGES_BASE\` 读取 \`base\`，工作流自动按仓库名设置：

- 普通项目站点 \`https://<用户名>.github.io/<仓库名>/\` → 自动得到 \`base: '/<仓库名>/'\`。
- 仓库名是 \`<用户名>.github.io\`，或使用自定义域名部署在根路径 → 自动得到 \`base: '/'\`。
- 需要手动指定时，在仓库 **Settings → Secrets and variables → Actions → Variables** 新增 \`BASE_PATH\`（如 \`/my-blog/\` 或 \`/\`），优先级最高。
- 本主题所有站内链接都通过 \`withBase()\` 生成，设置 \`base\` 后会自动带上前缀，不需要改组件。
- 两个容易漏掉的点：\`head\` 里的静态资源路径不会自动加 base，需写成 \`\`href: \`\${base}logo.svg\` \`\`；\`router.go(...)\` 也必须传 \`withBase(path)\`，否则子路径部署时点击链接会找不到页面模块。本项目仓库 \`aixinme/aixin\` 的默认 \`base\` 已固定为 \`/aixin/\`。

如果是把本主题复用到其他项目、且不使用内置工作流，也可以在 \`config.mts\` 里直接写死：

\`\`\`ts
export default defineConfig({
  base: '/my-blog/', // 换成你的仓库名，首尾斜杠都要有
  // ...其余配置不变
})
\`\`\`

> 注意：\`cleanUrls: true\` 是导致 GitHub Pages 深链接 404 的常见原因，见下一步。

### 2. 处理 cleanUrls 与 404 回退

本主题开启了 \`cleanUrls: true\`，构建产物是 \`about.html\`、\`posts/tools/xxx.html\` 这类文件，但站内链接写成不带 \`.html\` 的 \`/about\`、\`/posts/tools/xxx\`。在 Nginx 里可以用 \`try_files $uri.html\` 重写解决，但 GitHub Pages 没有这个功能：直接访问 \`/my-blog/about\` 或刷新文章页会返回 404。

解决办法是让 404 页在浏览器端补全 \`.html\` 再跳转。**注意不要把 \`404.html\` 放进 \`docs/public/\`**——VitePress 会自动生成 \`404.html\` 并覆盖它。正确做法是在构建完成后覆盖 \`dist/404.html\`，下面的工作流已经包含这一步。

回退页的核心脚本如下（\`base\` 要和 \`config.mts\` 里的 \`base\` 对应，只是去掉末尾斜杠）：

\`\`\`html
<script>
  (function () {
    var base = '/my-blog' // 与 config.mts 的 base 一致；根路径留空字符串
    var path = location.pathname
    var rest = path.slice(base.length)
    // 根路径、静态资源、已带扩展名的请求不处理
    if (!rest || rest === '/' || /\\.[a-zA-Z0-9]+$/i.test(rest)) return
    location.replace(base + rest + '.html' + location.search + location.hash)
  })()
<\/script>
\`\`\`

这样 \`/my-blog/about\` 会跳到 \`/my-blog/about.html\`，分页与分类的 query 参数也会原样保留。

> 原理：GitHub Pages 找不到路径时会返回 \`404.html\`，脚本用 \`location.replace\` 补上 \`.html\`。VitePress 自带的客户端路由接管后续导航，所以只有首次进入或刷新深链会触发这次跳转。

### 3. 创建 GitHub Actions 工作流

在仓库根目录新建 \`.github/workflows/deploy.yml\`：

\`\`\`yaml
name: Deploy VitePress site to Pages

on:
  push:
    branches: [main, master]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

env:
  GH_PAGES_BASE: \${{ vars.BASE_PATH || (endsWith(github.event.repository.name, '.github.io') && '/' || format('/{0}/', github.event.repository.name)) }}

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
        with:
          fetch-depth: 0 # 启用 lastUpdated 时需要完整 git 历史

      - name: Setup Pages
        uses: actions/configure-pages@v5

      - name: Setup Node (source mode)
        if: hashFiles('package.json') != ''
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm

      # 兼容两种仓库：有 package.json 时从源码构建；只有 dist 产物时直接打包根目录
      - name: Build from source or stage uploaded dist
        run: |
          set -euo pipefail
          if [ -f package.json ]; then
            echo "Mode: source repository"
            npm ci
            npm run docs:build
            SITE_DIR="docs/.vitepress/dist"
          else
            echo "Mode: pre-built dist at repository root"
            SITE_DIR=".site-out"
            mkdir -p "$SITE_DIR"
            for entry in * .[!.]* ..?*; do
              [ -e "$entry" ] || continue
              case "$entry" in
                .git|.github|.site-out) continue ;;
              esac
              cp -a "$entry" "$SITE_DIR/"
            done
          fi
          echo "SITE_DIR=$SITE_DIR" >> "$GITHUB_ENV"

      - name: Add 404 fallback for cleanUrls
        run: |
          cat > "$SITE_DIR/404.html" <<'EOF'
          <!doctype html>
          <html lang="zh-CN">
          <head>
            <meta charset="utf-8" />
            <title>页面跳转中…</title>
            <script>
              (function () {
                var base = '\${{ env.GH_PAGES_BASE }}'.replace(/\\/$/, '')
                if (base === '/') base = ''
                var path = location.pathname
                var rest = path.slice(base.length)
                if (!rest || rest === '/' || /\\.[a-zA-Z0-9]+$/i.test(rest)) return
                location.replace(base + rest + '.html' + location.search + location.hash)
              })()
            <\/script>
          </head>
          <body>页面跳转中…</body>
          </html>
          EOF
          touch "$SITE_DIR/.nojekyll"

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: \${{ env.SITE_DIR }}

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
\`\`\`

要点：

- \`permissions\` 三项缺一不可，否则 Pages 部署会报权限错误。
- 工作流同时监听 \`main\` 和 \`master\`；推送到任一分支都会部署。
- 仓库里有 \`package.json\` 时走源码模式：\`npm ci\` → \`npm run docs:build\` → 上传 \`docs/.vitepress/dist\`。
- 仓库里只有构建产物（\`index.html\`、\`assets/\` 直接在仓库根目录）时走 dist 模式：自动复制到 \`.site-out/\` 并上传，跳过 Node 安装和构建，也不会把 \`.git\` / \`.github\` 传上去。
- 若仓库用了 pnpm/yarn，把源码模式里的 \`npm ci\` / \`npm run docs:build\` 换成对应命令，并把 \`cache\` 改成 \`pnpm\` / \`yarn\`。

### 4. 在仓库启用 Pages 并发布

1. 打开仓库 **Settings → Pages**。
2. **Build and deployment → Source** 选择 **GitHub Actions**。
3. 源码模式要确认 \`package-lock.json\` 已提交（\`npm ci\` 依赖它）；dist 模式不需要。
4. 推送到 \`main\` 或 \`master\`，在 **Actions** 页签可看到 \`Deploy VitePress site to Pages\` 的部署进度。
5. 完成后访问 \`https://<用户名>.github.io/<仓库名>/\`。

后续每次推送都会自动重新构建并发布。当前 \`aixinme/aixin\` 仓库默认分支是 \`master\`，且仓库里只放了 dist 产物，所以走的是 dist 模式；如果保持 **Deploy from a branch**，则直接以 \`master\` 根目录作为站点目录也能正常显示。两种模式不要混用：切到 GitHub Actions 后，后续更新以 Actions 部署的产物为准。

### 5. GitHub Pages 注意事项

- **不要开启 HTML Auto Minify**：GitHub Pages / CDN 的 HTML 压缩选项可能删掉 Vue 需要的注释，导致 hydration 不匹配报错。
- **base 两处要一致**：\`config.mts\` 的 \`base\` 和 \`404.html\` 回退脚本里的 \`base\` 必须对应同一个子路径，否则深链跳转会失败。本项目已通过同一个 \`GH_PAGES_BASE\` 注入两处，无需手改；只在使用自定义工作流时要自行核对。
- **404.html 不要放 public**：VitePress 会自动生成 \`404.html\` 覆盖 \`docs/public/404.html\`，务必在 \`docs:build\` 之后再覆盖 \`dist/404.html\`（见工作流示例）。
- **清理缓存**：改了 \`base\` 或主题配置后，若页面仍是旧版，在浏览器强制刷新（Cmd/Ctrl + Shift + R）再试。
- **自定义域名**：在 \`docs/public/CNAME\` 写入域名，把仓库变量 \`BASE_PATH\` 设为 \`/\`（工作流会把 \`config.mts\` 的 \`base\` 和 404 回退脚本都设为根路径），并在域名商配置 CNAME 解析到 \`<用户名>.github.io\`。

## 七、常见问题

**分类/标签/搜索页分页不生效？** 主题使用本地状态 + \`history.pushState\` 驱动分页，因为 VitePress 客户端路由会丢弃 URL query。直接访问 \`?page=2\` 也能正确渲染。

**部署到子路径？** 在 \`config.mts\` 中设置 \`base: '/blog/'\`。Nginx 场景下还要让 \`root\` 与子路径匹配，或用 \`alias\` 指向 dist；GitHub Pages 场景见上一节。

**GitHub Pages 上点击站内链接正常，但刷新文章页 404？** 这是 \`cleanUrls: true\` 与 GitHub Pages 无重写能力导致的，按「六、2 / 六、3」在工作流构建后覆盖 \`dist/404.html\` 即可。

**想关闭某类页面？** 删除对应的 Markdown 入口页（如 \`archives.md\`）并同步修改 \`SiteHeader.vue\` 的导航配置来源，也就是 \`config.mts\` 中的 \`nav*\` 文案对应项。
`,readingMinutes:24},{title:`Springboot 异步方法`,date:`2025-06-12`,path:`/posts/backend/springboot-async`,category:`后端开发`,categorySlug:`backend`,tags:[`Springboot`],summary:`Springboot异步方法使用教程`,content:`
## 异步调用应用场景

在SpringBoot的日常开发中，一般都是同步调用的。但实际中有很多场景非常适合使用异步来处理，如：注册新用户，送100个积分；或下单成功，发送push消息等等。

就拿注册新用户这个用例来说，为什么要异步处理？

第一个原因：容错性、健壮性，如果送积分出现异常，不能因为送积分而导致用户注册失败；

因为用户注册是主要功能，送积分是次要功能，即使送积分异常也要提示用户注册成功，然后后面在针对积分异常做补偿处理。

第二个原因：提升性能，例如注册用户花了20毫秒，送积分花费50毫秒，如果用同步的话，总耗时70毫秒，用异步的话，无需等待积分，故耗时20毫秒。

异步能解决2个问题：性能和容错性。


## 实现异步调用

Springboot3提供了\`@Async\`注解,只需要在方法上标注此注解，此方法即可实现异步调用。

也可以通过\`@EnableAsync\`注解开启异步功能，或者在配置类上添加\`@EnableAsync\`注解开启异步功能。

> \`@EnableAsync\`注解可以直接放在SpringBoot启动类上，也可以单独放在其他配置类上（二选一）


### \`@EnableAsync\`放在启动类上（二选一）

\`\`\`java
@SpringBootApplication
@EnableAsync // 开启异步支持
public class YourApplication {
    public static void main(String[] args) {
        SpringApplication.run(YourApplication.class, args);
    }
}
\`\`\`

### \`@EnableAsync\`放在配置类上（二选一）
\`\`\`java
@Configuration
@EnableAsync // 开启异步支持
public class AsyncConfig implements AsyncConfigurer {
    @Bean(name = "asyncExecutor")
    @Override
    public Executor getAsyncExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(10);          // 核心线程数
        executor.setMaxPoolSize(20);           // 最大线程数
        executor.setQueueCapacity(100);        // 队列容量
        executor.setThreadNamePrefix("Async-"); // 线程名前缀
        executor.initialize();
        return executor;
    }
}
\`\`\`
### Service中创建异步方法

在需要异步执行的方法上添加@Async注解，并指定执行器名称

\`\`\`java
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.concurrent.CompletableFuture;

@Service
public class AsyncService {

    // 无返回值的异步方法
    @Async("asyncExecutor") // 指定执行器，若不指定则使用默认执行器
    public void asyncMethodWithoutReturn() {
        System.out.println("异步方法执行，线程名：" + Thread.currentThread().getName());
        // 模拟耗时操作
        try {
            Thread.sleep(2000);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        System.out.println("异步方法执行完成");
    }

    // 有返回值的异步方法（使用CompletableFuture包装返回值）
    @Async("asyncExecutor")
    public CompletableFuture<String> asyncMethodWithReturn() {
        System.out.println("异步方法执行，线程名：" + Thread.currentThread().getName());
        try {
            Thread.sleep(2000);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        return CompletableFuture.completedFuture("异步执行结果");
    }
}
\`\`\`

### 控制器中调用异步方法

在 Controller 或其他 Service 中注入并调用异步方法：
\`\`\`java
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.concurrent.CompletableFuture;

@RestController
public class AsyncController {

    @Autowired
    private AsyncService asyncService;

    @GetMapping("/async")
    public String async() {
        // 调用无返回值的异步方法
        asyncService.asyncMethodWithoutReturn();
        return "异步方法已触发";
    }

    @GetMapping("/async-with-result")
    public String asyncWithResult() throws Exception {
        // 调用有返回值的异步方法
        CompletableFuture<String> future = asyncService.asyncMethodWithReturn();
        
        // 阻塞等待结果（实际场景中通常不直接阻塞）
        String result = future.get();
        
        // 或使用回调处理结果
        // future.thenAccept(result -> System.out.println("异步结果: " + result));
        
        return "异步结果: " + result;
    }
}
\`\`\`
### 注意事项
1. 方法限制：
    - 异步方法必须是public的。
    - 异步方法不能在同一个类中被调用（Spring 通过 AOP 代理实现异步，自调用会失效）。
2. 异常处理：
    - 无返回值的异步方法中抛出的异常无法直接捕获，建议在方法内部使用try-catch。
    - 有返回值的异步方法可通过CompletableFuture的exceptionally()或handle()处理异常。
3. 事务问题：
    - 异步方法与事务不兼容，若需事务支持，建议在异步方法内部手动管理事务。
4. 性能优化：
    - 根据业务需求调整线程池参数（核心线程数、最大线程数、队列容量）。
    - 避免创建过多异步任务导致资源耗尽。

#### 扩展：全局异常处理

可实现\`AsyncUncaughtExceptionHandler\`接口处理无返回值异步方法的异常：

\`\`\`java
import org.springframework.aop.interceptor.AsyncUncaughtExceptionHandler;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.AsyncConfigurer;

import java.lang.reflect.Method;

@Configuration
public class AsyncExceptionConfig implements AsyncConfigurer {

    @Override
    public AsyncUncaughtExceptionHandler getAsyncUncaughtExceptionHandler() {
        return (throwable, method, objects) -> {
            System.err.println("异步方法异常: " + method.getName());
            throwable.printStackTrace();
        };
    }
}
\`\`\`
`,readingMinutes:9},{title:`Validator.js使用教程`,date:`2025-05-13`,path:`/posts/frontend/validatorjs`,category:`前端开发`,categorySlug:`frontend`,tags:[`JavaScript`],summary:`前端输入框字符串验证组件`,content:"\nValidator是一个字符串验证和清理的库。\n\nhttps://github.com/validatorjs/validator.js\n\n## 仅限字符串\n\n**这个库只验证和清理字符串。**\n\n如果你不确定你的输入是否是字符串，请使用 `input + ''` 进行强制转换。传递非字符串将导致错误。\n\n## 安装与使用\n\n### 服务器端使用\n\n安装 `validator` 包：\n\n```sh\nnpm install validator\nyarn add validator\npnpm install validator\n```\n\n\n#### 不使用 ES6\n\n```javascript\nvar validator = require('validator');\n\nvalidator.isEmail('foo@bar.com'); // => true\n```\n\n\n#### 使用 ES6\n\n```javascript\nimport validator from 'validator';\n```\n\n\n或者，仅导入库的一部分：\n\n```javascript\nimport isEmail from 'validator/lib/isEmail';\n```\n\n\n#### Tree-shakeable ES 导入\n\n```javascript\nimport isEmail from 'validator/es/lib/isEmail';\n```\n\n\n### 客户端使用\n\n该库可以作为独立脚本加载，或通过 [AMD][amd] 兼容的加载器加载：\n\n```html\n<script type=\"text/javascript\" src=\"validator.min.js\"><\/script>\n<script type=\"text/javascript\">\nvalidator.isEmail('foo@bar.com'); // => true\n<\/script>\n```\n\n\n该库也可以通过 [bower][bower] 安装：\n\n```bash\n$ bower install validator-js\n```\n\n\nCDN\n\n```html\n<script src=\"https://unpkg.com/validator@latest/validator.min.js\"><\/script>\n```\n\n## 验证器\n\n以下是当前可用的验证器列表。\n\n| 验证器 | 描述 |\n| ----- | ------ |\n| **contains(str, seed [, options])** | 检查字符串是否包含指定的种子字符串。<br/><br/>`options` 是一个对象，默认值为 `{ ignoreCase: false, minOccurrences: 1 }`。<br />选项： <br/> `ignoreCase`：比较时忽略大小写，默认值为 false。<br/>`minOccurrences`：种子字符串在目标字符串中出现的最小次数，默认值为 1。 |\n| **equals(str, comparison)** | 检查字符串是否与比较值匹配。 |\n| **isAbaRouting(str)** | 检查字符串是否为美国银行账户或支票的 ABA 路由号码。 |\n| **isAfter(str [, options])** | 检查字符串是否表示一个晚于指定日期的日期。<br/><br/>`options` 是一个对象，默认值为 `{ comparisonDate: Date().toString() }`。<br/>**选项：**<br/>`comparisonDate`：用于比较的日期，默认值为 `Date().toString()`（即当前日期）。 |\n| **isAlpha(str [, locale, options])** | 检查字符串是否仅包含字母（a-zA-Z）。<br/><br/>`locale` 可以是 `['ar', 'ar-AE', 'ar-BH', 'ar-DZ', 'ar-EG', 'ar-IQ', 'ar-JO', 'ar-KW', 'ar-LB', 'ar-LY', 'ar-MA', 'ar-QA', 'ar-QM', 'ar-SA', 'ar-SD', 'ar-SY', 'ar-TN', 'ar-YE', 'bg-BG', 'bn', 'cs-CZ', 'da-DK', 'de-DE', 'el-GR', 'en-AU', 'en-GB', 'en-HK', 'en-IN', 'en-NZ', 'en-US', 'en-ZA', 'en-ZM', 'eo', 'es-ES', 'fa-IR', 'fi-FI', 'fr-CA', 'fr-FR', 'he', 'hi-IN', 'hu-HU', 'it-IT', 'kk-KZ', 'ko-KR', 'ja-JP', 'ku-IQ', 'nb-NO', 'nl-NL', 'nn-NO', 'pl-PL', 'pt-BR', 'pt-PT', 'ru-RU', 'si-LK', 'sl-SI', 'sk-SK', 'sr-RS', 'sr-RS@latin', 'sv-SE', 'th-TH', 'tr-TR', 'uk-UA']` 中的一个，默认值为 `en-US`。语言环境列表为 `validator.isAlphaLocales`。`options` 是一个可选对象，可以包含以下键：`ignore`，它可以是一个字符串或正则表达式，用于指定要忽略的字符，例如 \" -\" 表示忽略空格和连字符。 |\n| **isAlphanumeric(str [, locale, options])** | 检查字符串是否仅包含字母和数字（a-zA-Z0-9）。<br/><br/>`locale` 可以是 `['ar', 'ar-AE', 'ar-BH', 'ar-DZ', 'ar-EG', 'ar-IQ', 'ar-JO', 'ar-KW', 'ar-LB', 'ar-LY', 'ar-MA', 'ar-QA', 'ar-QM', 'ar-SA', 'ar-SD', 'ar-SY', 'ar-TN', 'ar-YE', 'bn', 'bg-BG', 'cs-CZ', 'da-DK', 'de-DE', 'el-GR', 'en-AU', 'en-GB', 'en-HK', 'en-IN', 'en-NZ', 'en-US', 'en-ZA', 'en-ZM', 'eo', 'es-ES', 'fa-IR', 'fi-FI', 'fr-CA', 'fr-FR', 'he', 'hi-IN', 'hu-HU', 'it-IT', 'kk-KZ', 'ko-KR', 'ja-JP', 'ku-IQ', 'nb-NO', 'nl-NL', 'nn-NO', 'pl-PL', 'pt-BR', 'pt-PT', 'ru-RU', 'si-LK', 'sl-SI', 'sk-SK', 'sr-RS', 'sr-RS@latin', 'sv-SE', 'th-TH', 'tr-TR', 'uk-UA']` 中的一个，默认值为 `en-US`。语言环境列表为 `validator.isAlphanumericLocales`。`options` 是一个可选对象，可以包含以下键：`ignore`，它可以是一个字符串或正则表达式，用于指定要忽略的字符，例如 \" -\" 表示忽略空格和连字符。 |\n| **isAscii(str)** | 检查字符串是否仅包含 ASCII 字符。 |\n| **isBase32(str [, options])** | 检查字符串是否为 Base32 编码。`options` 是可选的，默认值为 `{ crockford: false }`。<br/> 当 `crockford` 为 true 时，将使用 [Crockford 的 Base32 变体][Crockford Base32] 来测试给定的 Base32 编码字符串。 |\n| **isBase58(str)** | 检查字符串是否为 Base58 编码。 |\n| **isBase64(str [, options])** | 检查字符串是否为 Base64 编码。`options` 是可选的，默认值为 `{ urlSafe: false, padding: true }`。<br/> 当 `urlSafe` 为 true 时，`padding` 的默认值为 false，并会测试给定的 Base64 编码字符串是否为 [URL 安全][Base64 URL Safe] 格式。 |\n| **isBefore(str [, options])** | 检查字符串是否表示一个早于指定日期的日期。<br/><br/>`options` 是一个对象，默认值为 `{ comparisonDate: Date().toString() }`。<br/><br/>**选项：**<br/>`comparisonDate`：用于比较的日期，默认值为 `Date().toString()`（即当前日期）。 |\n| **isBIC(str)** | 检查字符串是否为 BIC（银行识别码）或 SWIFT 代码。 |\n| **isBoolean(str [, options])** | 检查字符串是否表示一个布尔值。<br/>`options` 是一个对象，默认值为 `{ loose: false }`。如果 `loose` 设置为 false，验证器将严格匹配 `['true', 'false', '0', '1']`。如果 `loose` 设置为 true，验证器还将匹配 'yes'、'no'，并且可以匹配任何大小写的有效布尔值字符串（例如：`['true', 'True', 'TRUE']`）。 |\n| **isBtcAddress(str)** | 检查字符串是否为有效的 BTC 地址。 |\n| **isByteLength(str [, options])** | 检查字符串的长度（以 UTF-8 字节为单位）是否在指定范围内。<br/><br/>`options` 是一个对象，默认值为 `{ min: 0, max: undefined }`。 |\n| **isCreditCard(str [, options])** | 检查字符串是否为信用卡号码。<br/><br/> `options` 是一个可选对象，可以包含以下键：`provider` 是一个可选键，其值应为字符串，用于定义发行信用卡的公司。有效值包括 `['amex', 'dinersclub', 'discover', 'jcb', 'mastercard', 'unionpay', 'visa']`，如果为空，则会检查任何发行商。 |\n| **isCurrency(str [, options])** | 检查字符串是否为有效的货币金额。<br/><br/>`options` 是一个对象，默认值为 `{ symbol: '$', require_symbol: false, allow_space_after_symbol: false, symbol_after_digits: false, allow_negatives: true, parens_for_negatives: false, negative_sign_before_digits: false, negative_sign_after_digits: false, allow_negative_sign_placeholder: false, thousands_separator: ',', decimal_separator: '.', allow_decimal: true, require_decimal: false, digits_after_decimal: [2], allow_space_after_digits: false }`。<br/>**注意：** 数组 `digits_after_decimal` 中填充的是允许的精确数字位数，而不是范围，例如 1 到 3 的范围应表示为 `[1, 2, 3]`。 |\n| **isDataURI(str)** | 检查字符串是否为 [数据 URI 格式][Data URI Format]。 |\n| **isDate(str [, options])** | 检查字符串是否为有效的日期，例如 `['2002-07-15', new Date()]`。<br/><br/> `options` 是一个对象，可以包含 `format`、`strictMode` 和/或 `delimiters` 这些键。<br/><br/>`format` 是一个字符串，默认值为 `YYYY/MM/DD`。<br/><br/>`strictMode` 是一个布尔值，默认值为 `false`。如果 `strictMode` 设置为 true，验证器将拒绝与 `format` 不同的字符串。<br/><br/> `delimiters` 是一个允许的日期分隔符数组，默认值为 `['/', '-']`。 |\n| **isDecimal(str [, options])** | 检查字符串是否表示一个十进制数，例如 0.1、.3、1.1、1.00003、4.0 等。<br/><br/>`options` 是一个对象，默认值为 `{force_decimal: false, decimal_digits: '1,', locale: 'en-US'}`。<br/><br/>`locale` 决定小数点分隔符，可以是 `['ar', 'ar-AE', 'ar-BH', 'ar-DZ', 'ar-EG', 'ar-IQ', 'ar-JO', 'ar-KW', 'ar-LB', 'ar-LY', 'ar-MA', 'ar-QA', 'ar-QM', 'ar-SA', 'ar-SD', 'ar-SY', 'ar-TN', 'ar-YE', 'bg-BG', 'cs-CZ', 'da-DK', 'de-DE', 'el-GR', 'en-AU', 'en-GB', 'en-HK', 'en-IN', 'en-NZ', 'en-US', 'en-ZA', 'en-ZM', 'eo', 'es-ES', 'fa', 'fa-AF', 'fa-IR', 'fr-FR', 'fr-CA', 'hu-HU', 'id-ID', 'it-IT', 'ku-IQ', 'nb-NO', 'nl-NL', 'nn-NO', 'pl-PL', 'pl-Pl', 'pt-BR', 'pt-PT', 'ru-RU', 'sl-SI', 'sr-RS', 'sr-RS@latin', 'sv-SE', 'tr-TR', 'uk-UA', 'vi-VN']` 中的一个。<br/>**注意：** `decimal_digits` 可以是像 '1,3' 这样的范围、像 '3' 这样的特定值或像 '1,' 这样的最小值。 |\n| **isDivisibleBy(str, number)** | 检查字符串表示的数字是否能被另一个数字整除。 |\n| **isEAN(str)** | 检查字符串是否为 [EAN（欧洲商品编号）][European Article Number]。 |\n| **isEmail(str [, options])** | 检查字符串是否为电子邮件地址。<br/><br/>`options` 是一个对象，默认值为 `{ allow_display_name: false, require_display_name: false, allow_utf8_local_part: true, require_tld: true, allow_ip_domain: false, allow_underscores: false, domain_specific_validation: false, blacklisted_chars: '', host_blacklist: [] }`。如果 `allow_display_name` 设置为 true，验证器还将匹配 `Display Name <email-address>` 格式。如果 `require_display_name` 设置为 true，验证器将拒绝不符合 `Display Name <email-address>` 格式的字符串。如果 `allow_utf8_local_part` 设置为 false，验证器将不允许电子邮件地址本地部分包含任何非英文字符的 UTF-8 字符。如果 `require_tld` 设置为 false，域名中没有顶级域名（TLD）的电子邮件地址也将被匹配。如果 `ignore_max_length` 设置为 true，验证器将不检查电子邮件的标准最大长度。如果 `allow_ip_domain` 设置为 true，验证器将允许主机部分使用 IP 地址。如果 `domain_specific_validation` 为 true，将启用一些额外的验证，例如禁止某些 Gmail 拒绝的语法上有效的电子邮件地址。如果 `blacklisted_chars` 接收到一个字符串，验证器将拒绝名称部分包含该字符串中任何字符的电子邮件。如果 `host_blacklist` 设置为一个字符串数组或正则表达式数组，并且电子邮件中 `@` 符号后的部分与其中定义的任何字符串匹配，则验证失败。如果 `host_whitelist` 设置为一个字符串数组或正则表达式数组，并且电子邮件中 `@` 符号后的部分与其中定义的任何字符串都不匹配，则验证失败。 |\n| **isEmpty(str [, options])** | 检查字符串的长度是否为零。<br/><br/>`options` 是一个对象，默认值为 `{ ignore_whitespace: false }`。 |\n| **isEthereumAddress(str)** | 检查字符串是否为 [以太坊][Ethereum] 地址。不验证地址校验和。 |\n| **isFloat(str [, options])** | 检查字符串是否表示一个浮点数。<br/><br/>`options` 是一个对象，可以包含 `min`、`max`、`gt` 和/或 `lt` 这些键，以验证浮点数是否在指定范围内（例如 `{ min: 7.22, max: 9.55 }`），它还可以包含 `locale` 选项。<br/><br/>`min` 和 `max` 分别相当于“大于或等于”和“小于或等于”，而 `gt` 和 `lt` 是它们的严格版本。<br/><br/>`locale` 决定小数点分隔符，可以是 `['ar', 'ar-AE', 'ar-BH', 'ar-DZ', 'ar-EG', 'ar-IQ', 'ar-JO', 'ar-KW', 'ar-LB', 'ar-LY', 'ar-MA', 'ar-QA', 'ar-QM', 'ar-SA', 'ar-SD', 'ar-SY', 'ar-TN', 'ar-YE', 'bg-BG', 'cs-CZ', 'da-DK', 'de-DE', 'en-AU', 'en-GB', 'en-HK', 'en-IN', 'en-NZ', 'en-US', 'en-ZA', 'en-ZM', 'eo', 'es-ES', 'fr-CA', 'fr-FR', 'hu-HU', 'it-IT', 'nb-NO', 'nl-NL', 'nn-NO', 'pl-PL', 'pt-BR', 'pt-PT', 'ru-RU', 'sl-SI', 'sr-RS', 'sr-RS@latin', 'sv-SE', 'tr-TR', 'uk-UA']` 中的一个。语言环境列表为 `validator.isFloatLocales`。 |\n| **isFQDN(str [, options])** | 检查字符串是否为完全限定域名（例如 domain.com）。<br/><br/>`options` 是一个对象，默认值为 `{ require_tld: true, allow_underscores: false, allow_trailing_dot: false, allow_numeric_tld: false, allow_wildcard: false, ignore_max_length: false }`。<br/><br/>`require_tld` - 如果设置为 false，验证器将不检查域名是否包含顶级域名（TLD）。<br/>`allow_underscores` - 如果设置为 true，验证器将允许域名中包含下划线。<br/>`allow_trailing_dot` - 如果设置为 true，验证器将允许域名以 `.` 字符结尾。<br/>`allow_numeric_tld` - 如果设置为 true，验证器将允许域名的顶级域名完全由数字组成。<br />`allow_wildcard` - 如果设置为 true，验证器将允许以 `*.` 开头的域名（例如 `*.example.com` 或 `*.shop.example.com`）。<br/>`ignore_max_length` - 如果设置为 true，验证器将不检查域名的标准最大长度。<br/> |\n| **isFreightContainerID(str)** | `isISO6346` 的别名，检查字符串是否为有效的 [ISO 6346](https://en.wikipedia.org/wiki/ISO_6346) 集装箱标识。 |\n| **isFullWidth(str)** | 检查字符串是否包含任何全角字符。 |\n| **isHalfWidth(str)** | 检查字符串是否包含任何半角字符。 |\n| **isHash(str, algorithm)** | 检查字符串是否为指定算法的哈希值。<br/><br/>算法可以是 `['crc32', 'crc32b', 'md4', 'md5', 'ripemd128', 'ripemd160', 'sha1', 'sha256', 'sha384', 'sha512', 'tiger128', 'tiger160', 'tiger192']` 中的一个。 |\n| **isHexadecimal(str)** | 检查字符串是否为十六进制数。 |\n| **isHexColor(str)** | 检查字符串是否为十六进制颜色值。 |\n| **isHSL(str)** | 检查字符串是否为基于 [CSS 颜色规范第 4 级][CSS Colors Level 4 Specification] 的 HSL（色相、饱和度、亮度，可选透明度）颜色值。<br/><br/>支持逗号分隔的格式。除了一些特殊情况（例如 `hsl(200grad+.1%62%/1)`）外，还支持空格分隔的格式。 |\n| **isIBAN(str, [, options])** | 检查字符串是否为 IBAN（国际银行账号）。<br/><br/>`options` 是一个对象，可以接受两个属性：`whitelist`：用于限制你希望接收数据的 IBAN 代码；`blacklist`：用于从当前列表中排除某些国家的代码。对于这两个属性，你可以使用包含以下值的数组 `['AD','AE','AL','AT','AZ','BA','BE','BG','BH','BR','BY','CH','CR','CY','CZ','DE','DK','DO','EE','EG','ES','FI','FO','FR','GB','GE','GI','GL','GR','GT','HR','HU','IE','IL','IQ','IR','IS','IT','JO','KW','KZ','LB','LC','LI','LT','LU','LV','MC','MD','ME','MK','MR','MT','MU','MZ','NL','NO','PK','PL','PS','PT','QA','RO','RS','SA','SC','SE','SI','SK','SM','SV','TL','TN','TR','UA','VA','VG','XK']`。 |\n| **isIdentityCard(str [, locale])** | 检查字符串是否为有效的身份证号码。<br/><br/>`locale` 可以是 `['LK', 'PL', 'ES', 'FI', 'IN', 'IT', 'IR', 'MZ', 'NO', 'TH', 'zh-TW', 'he-IL', 'ar-LY', 'ar-TN', 'zh-CN', 'zh-HK', 'PK']` 中的一个，或者为 `'any'`。如果使用 `'any'`，函数将检查是否与任何一个语言环境匹配。<br/><br/>默认值为 `'any'`。 |\n| **isIMEI(str [, options]))** | 检查字符串是否为有效的 [IMEI 号码][IMEI]。IMEI 号码的格式应为 `###############` 或 `##-######-######-#`。<br/><br/>`options` 是一个对象，可以包含 `allow_hyphens` 键。默认使用第一种格式。如果 `allow_hyphens` 设置为 true，验证器将验证第二种格式。 |\n| **isIn(str, values)** | 检查字符串是否在允许的值数组中。 |\n| **isInt(str [, options])** | 检查字符串是否为整数。<br/><br/>`options` 是一个对象，可以包含 `min` 和/或 `max` 键，以检查整数是否在指定范围内（例如 `{ min: 10, max: 99 }`）。`options` 还可以包含 `allow_leading_zeroes` 键，当设置为 false 时，将不允许整数带有前导零（例如 `{ allow_leading_zeroes: false }`）。最后，`options` 可以包含 `gt` 和/或 `lt` 键，这将分别强制整数大于或小于提供的值（例如 `{gt: 1, lt: 4}` 表示一个介于 1 和 4 之间的数字）。 |\n| **isIP(str [, options])** | 检查字符串是否为 IP 地址（版本 4 或 6）。<br/><br/>`options` 是一个对象，默认值为 `{ version: '' }`。<br/><br/>**选项：**<br/>`version`：定义要比较的 IP 版本。可接受的值为 `4`、`6`、`'4'`、`'6'`。 |\n| **isIPRange(str [, version])** | 检查字符串是否为 IP 范围（版本 4 或 6）。 |\n| **isISBN(str [, options])** | 检查字符串是否为 [ISBN][ISBN]。<br/><br/>`options` 是一个对象，没有默认值。<br/>**选项：**<br/>`version`：要比较的 ISBN 版本。可接受的值为 '10' 和 '13'。如果未提供，则将同时测试这两个版本。 |\n| **isISIN(str)** | 检查字符串是否为 [ISIN][ISIN]（股票/证券标识符）。 |\n| **isISO6346(str)** | 检查字符串是否为有效的 [ISO 6346](https://en.wikipedia.org/wiki/ISO_6346) 集装箱标识。 |\n| **isISO6391(str)** | 检查字符串是否为有效的 [ISO 639-1][ISO 639-1] 语言代码。 |\n| **isISO8601(str [, options])** | 检查字符串是否为有效的 [ISO 8601][ISO 8601] 日期。 <br/>`options` 是一个对象，默认值为 `{ strict: false, strictSeparator: false }`。如果 `strict` 为 true，像 `2009-02-29` 这样的无效日期字符串将被判定为无效。如果 `strictSeparator` 为 true，日期和时间之间用除 `T` 以外的字符分隔的日期字符串将被判定为无效。 |\n| **isISO15924(str)** | 检查字符串是否为有效的 [ISO 15924][ISO 15924] 官方分配的文字代码。 |\n| **isISO31661Alpha2(str)** | 检查字符串是否为有效的 [ISO 3166-1 alpha-2][ISO 3166-1 alpha-2] 官方分配的国家代码。 |\n| **isISO31661Alpha3(str)** | 检查字符串是否为有效的 [ISO 3166-1 alpha-3][ISO 3166-1 alpha-3] 官方分配的国家代码。 |\n| **isISO31661Numeric(str)** | 检查字符串是否为有效的 [ISO 3166-1 数字][ISO 3166-1 numeric] 官方分配的国家代码。 |\n| **isISO4217(str)** | 检查字符串是否为有效的 [ISO 4217][ISO 4217] 官方分配的货币代码。 |\n| **isISRC(str)** | 检查字符串是否为 [ISRC][ISRC]。 |\n| **isISSN(str [, options])** | 检查字符串是否为 [ISSN][ISSN]。<br/><br/>`options` 是一个对象，默认值为 `{ case_sensitive: false, require_hyphen: false }`。如果 `case_sensitive` 为 true，校验位为小写 `'x'` 的 ISSN 将被拒绝。 |\n| **isJSON(str [, options])** | 检查字符串是否为有效的 JSON（注意：使用 `JSON.parse`）。<br/><br/>`options` 是一个对象，默认值为 `{ allow_primitives: false }`。如果 `allow_primitives` 为 true，`'true'`、`'false'` 和 `'null'` 这些基本类型将被接受为有效的 JSON 值。 |\n| **isJWT(str)** | 检查字符串是否为有效的 JWT 令牌。 |\n| **isLatLong(str [, options])** | 检查字符串是否为有效的经纬度坐标，格式为 `lat,long` 或 `lat, long`。<br/><br/>`options` 是一个对象，默认值为 `{ checkDMS: false }`。将 `checkDMS` 设置为 `true` 可验证度分秒（DMS）格式的经纬度坐标。 |\n| **isLength(str [, options])** | 检查字符串的长度是否在指定范围内，并且如果提供了 `discreteLengths` 数组，则检查长度是否等于该数组中的任何整数。<br/><br/>`options` 是一个对象，默认值为 `{ min: 0, max: undefined, discreteLengths: undefined }`。注意：此函数会考虑代理对。 |\n| **isLicensePlate(str, locale)** | 检查字符串是否符合某个国家的车牌格式。<br/><br/>`locale` 可以是 `['cs-CZ', 'de-DE', 'de-LI', 'en-IN', 'en-SG', 'en-PK', 'es-AR', 'hu-HU', 'pt-BR', 'pt-PT', 'sq-AL', 'sv-SE']` 中的一个，或者为 `'any'`。 |\n| **isLocale(str)** | 检查字符串是否为一个语言环境。 |\n| **isLowercase(str)** | 检查字符串是否为小写。 |\n| **isLuhnNumber(str)** | 检查字符串是否通过 [Luhn 算法校验](https://en.wikipedia.org/wiki/Luhn_algorithm)。 |\n| **isMACAddress(str [, options])** | 检查字符串是否为 MAC 地址。<br/><br/>`options` 是一个对象，默认值为 `{ no_separators: false }`。如果 `no_separators` 为 true，验证器将允许没有分隔符的 MAC 地址。此外，它还允许使用连字符、空格或点，例如 '01 02 03 04 05 ab'、'01-02-03-04-05-ab' 或 '0102.0304.05ab'。选项还允许使用 `eui` 属性来指定是否需要根据 EUI-48 或 EUI-64 进行验证。`eui` 的可接受值为：48、64。 |\n| **isMagnetURI(str)** | 检查字符串是否为 [磁力链接 URI 格式][Magnet URI Format]。 |\n| **isMailtoURI(str, [, options])** | 检查字符串是否为 [Mailto URI 格式][Mailto URI Format]。<br/><br/>`options` 是一个用于验证 URI 内电子邮件地址的对象（详细信息请查看 `isEmail` 的选项）。 |\n| **isMD5(str)** | 检查字符串是否为 MD5 哈希值。<br/><br/>请注意，你也可以使用 `isHash(str, 'md5')` 函数。请记住，与其他算法（如 SHA）相比，MD5 存在一些碰撞弱点。 |\n| **isMimeType(str)** | 检查字符串是否匹配有效的 [MIME 类型][MIME Type] 格式。 |\n| **isMobilePhone(str [, locale [, options]])** | 检查字符串是否为手机号码。<br/><br/>`locale` 可以是一个语言环境数组（例如 `['sk-SK', 'sr-RS']`），或者是 `['am-Am', 'ar-AE', 'ar-BH', 'ar-DZ', 'ar-EG', 'ar-EH', 'ar-IQ', 'ar-JO', 'ar-KW', 'ar-PS', 'ar-SA', 'ar-SD', 'ar-SY', 'ar-TN', 'ar-YE', 'az-AZ', 'az-LB', 'az-LY', 'be-BY', 'bg-BG', 'bn-BD', 'bs-BA', 'ca-AD', 'cs-CZ', 'da-DK', 'de-AT', 'de-CH', 'de-DE', 'de-LU', 'dv-MV', 'dz-BT', 'el-CY', 'el-GR', 'en-AG', 'en-AI', 'en-AU', 'en-BM', 'en-BS', 'en-BW', 'en-CA', 'en-GB', 'en-GG', 'en-GH', 'en-GY', 'en-HK', 'en-IE', 'en-IN', 'en-JM', 'en-KE', 'en-KI', 'en-KN', 'en-LS', 'en-MO', 'en-MT', 'en-MU', 'en-MW', 'en-NG', 'en-NZ', 'en-PG', 'en-PH', 'en-PK', 'en-RW', 'en-SG', 'en-SL', 'en-SS', 'en-TZ', 'en-UG', 'en-US', 'en-ZA', 'en-ZM', 'en-ZW', 'es-AR', 'es-BO', 'es-CL', 'es-CO', 'es-CR', 'es-CU', 'es-DO', 'es-EC', 'es-ES', 'es-GT', 'es-HN', 'es-MX', 'es-NI', 'es-PA', 'es-PE', 'es-PY', 'es-SV', 'es-UY', 'es-VE', 'et-EE', 'fa-AF', 'fa-IR', 'fi-FI', 'fj-FJ', 'fo-FO', 'fr-BE', 'fr-BF', 'fr-BJ', 'fr-CD', 'fr-CF', 'fr-FR', 'fr-GF', 'fr-GP', 'fr-MQ', 'fr-PF', 'fr-RE', 'fr-WF', 'ga-IE', 'he-IL', 'hu-HU', 'id-ID', 'ir-IR', 'it-IT', 'it-SM', 'ja-JP', 'ka-GE', 'kk-KZ', 'kl-GL', 'ko-KR', 'ky-KG', 'lt-LT', 'mg-MG', 'mn-MN', 'mk-MK', 'ms-MY', 'my-MM', 'mz-MZ', 'nb-NO', 'ne-NP', 'nl-AW', 'nl-BE', 'nl-NL', 'nn-NO', 'pl-PL', 'pt-AO', 'pt-BR', 'pt-PT', 'ro-Md', 'ro-RO', 'ru-RU', 'si-LK', 'sk-SK', 'sl-SI', 'so-SO', 'sq-AL', 'sr-RS', 'sv-SE', 'tg-TJ', 'th-TH', 'tk-TM', 'tr-TR', 'uk-UA', 'uz-UZ', 'vi-VN', 'zh-CN', 'zh-HK', 'zh-MO', 'zh-TW']` 中的一个，或者默认值为 `'any'`。如果使用 `'any'` 或一个假值，函数将检查是否与任何一个语言环境匹配。<br/><br/>`options` 是一个可选对象，可以包含以下键：`strictMode`，如果设置为 `true`，手机号码必须带有国家代码，因此必须以 `+` 开头。语言环境列表为 `validator.isMobilePhoneLocales`。 |\n| **isMongoId(str)** | 检查字符串是否为有效的 [MongoDB 对象 ID][mongoid] 的十六进制编码表示。 |\n| **isMultibyte(str)** | 检查字符串是否包含一个或多个多字节字符。 |\n| **isNumeric(str [, options])** | 检查字符串是否仅包含数字。<br/><br/>`options` 是一个对象，默认值为 `{ no_symbols: false }`，它还可以包含 `locale` 选项。如果 `no_symbols` 为 true，验证器将拒绝包含符号（例如 `+`、`-` 或 `.`）的数字字符串。<br/><br/>`locale` 决定小数点分隔符，可以是 `['ar', 'ar-AE', 'ar-BH', 'ar-DZ', 'ar-EG', 'ar-IQ', 'ar-JO', 'ar-KW', 'ar-LB', 'ar-LY', 'ar-MA', 'ar-QA', 'ar-QM', 'ar-SA', 'ar-SD', 'ar-SY', 'ar-TN', 'ar-YE', 'bg-BG', 'cs-CZ', 'da-DK', 'de-DE', 'en-AU', 'en-GB', 'en-HK', 'en-IN', 'en-NZ', 'en-US', 'en-ZA', 'en-ZM', 'eo', 'es-ES', 'fr-FR', 'fr-CA', 'hu-HU', 'it-IT', 'nb-NO', 'nl-NL', 'nn-NO', 'pl-PL', 'pt-BR', 'pt-PT', 'ru-RU', 'sl-SI', 'sr-RS', 'sr-RS@latin', 'sv-SE', 'tr-TR', 'uk-UA']` 中的一个。 |\n| **isOctal(str)** | 检查字符串是否为有效的八进制数。 |\n| **isPassportNumber(str, countryCode)** | 检查字符串是否为有效的护照号码。<br/><br/>`countryCode` 可以是 `['AM', 'AR', 'AT', 'AU', 'AZ', 'BE', 'BG', 'BY', 'BR', 'CA', 'CH', 'CN', 'CY', 'CZ', 'DE', 'DK', 'DZ', 'EE', 'ES', 'FI', 'FR', 'GB', 'GR', 'HR', 'HU', 'IE', 'IN', 'IR', 'ID', 'IS', 'IT', 'JM', 'JP', 'KR', 'KZ', 'LI', 'LT', 'LU', 'LV', 'LY', 'MT', 'MX', 'MY', 'MZ', 'NL', 'NZ', 'PH', 'PK', 'PL', 'PT', 'RO', 'RU', 'SE', 'SL', 'SK', 'TH', 'TR', 'UA', 'US', 'ZA']` 中的一个。语言环境列表为 `validator.passportNumberLocales`。 |\n| **isPort(str)** | 检查字符串是否为有效的端口号。 |\n| **isPostalCode(str, locale)** | 检查字符串是否为邮政编码。<br/><br/>`locale` 可以是 `['AD', 'AT', 'AU', 'AZ', 'BA', 'BE', 'BG', 'BR', 'BY', 'CA', 'CH', 'CN', 'CO', 'CZ', 'DE', 'DK', 'DO', 'DZ', 'EE', 'ES', 'FI', 'FR', 'GB', 'GR', 'HR', 'HT', 'HU', 'ID', 'IE', 'IL', 'IN', 'IR', 'IS', 'IT', 'JP', 'KE', 'KR', 'LI', 'LK', 'LT', 'LU', 'LV', 'MG', 'MT', 'MX', 'MY', 'NL', 'NO', 'NP', 'NZ', 'PK', 'PL', 'PR', 'PT', 'RO', 'RU', 'SA', 'SE', 'SG', 'SI', 'SK', 'TH', 'TN', 'TW', 'UA', 'US', 'ZA', 'ZM']` 中的一个，或者为 `'any'`。如果使用 `'any'`，函数将检查是否与任何一个语言环境匹配。语言环境列表为 `validator.isPostalCodeLocales`。 |\n| **isRFC3339(str)** | 检查字符串是否为有效的 [RFC 3339][RFC 3339] 日期。 |\n| **isRgbColor(str [,options])** | 检查字符串是否为 rgb 或 rgba 颜色。<br/></br>`options` 是一个具有以下属性的对象：<br/><br/>`includePercentValues` 默认值为 `true`。如果你不想允许使用百分比设置 `rgb` 或 `rgba` 值，例如 `rgb(5%,5%,5%)` 或 `rgba(90%,90%,90%,.3)`，则将其设置为 false。<br/><br/>`allowSpaces` 默认值为 `true`，这会禁止空格。如果设置为 false，则允许颜色值之间有空格，例如 `rgb(255, 255, 255)` 甚至 `rgba(255, 128,0,0.7)`。 |\n| **isSemVer(str)** | 检查字符串是否符合语义化版本规范（SemVer）。 |\n| **isSurrogatePair(str)** | 检查字符串是否包含任何代理对字符。 |\n| **isUppercase(str)** | 检查字符串是否为大写。 |\n| **isSlug(str)** | 检查字符串是否为 slug 类型。 |\n| **isStrongPassword(str [, options])** | 检查字符串是否可以被视为强密码。允许自定义要求或评分规则。如果 `returnScore` 为 true，则函数将返回密码的整数评分，而不是布尔值。<br/>默认选项： <br/>`{ minLength: 8, minLowercase: 1, minUppercase: 1, minNumbers: 1, minSymbols: 1, returnScore: false, pointsPerUnique: 1, pointsPerRepeat: 0.5, pointsForContainingLower: 10, pointsForContainingUpper: 10, pointsForContainingNumber: 10, pointsForContainingSymbol: 10 }` |\n| **isTime(str [, options])** | 检查字符串是否为有效的时间，例如 `['23:01:59', new Date().toLocaleTimeString()]`。<br/><br/> `options` 是一个对象，可以包含 `hourFormat` 或 `mode` 这些键。<br/><br/>`hourFormat` 是一个键，默认值为 `'hour24'`。<br/><br/>`mode` 是一个键，默认值为 `'default'`。 <br/><br/>`hourFormat` 可以包含 `'hour12'` 或 `'hour24'` 这些值，`'hour24'` 将验证 24 小时制的时间，`'hour12'` 将验证 12 小时制的时间。 <br/><br/>`mode` 可以包含 `'default'`、`'withSeconds'`、`'withOptionalSeconds'` 这些值，`'default'` 将验证 `HH:MM` 格式，`'withSeconds'` 将验证 `HH:MM:SS` 格式，`'withOptionalSeconds'` 将验证 `'HH:MM'` 和 `'HH:MM:SS'` 格式。 |\n| **isTaxID(str, locale)** | 检查字符串是否为有效的税务识别号。默认语言环境为 `en-US`。<br/><br/>有关确切 TIN 支持的更多信息，请参阅 `src/lib/isTaxID.js`。<br/><br/>支持的语言环境：`[ 'bg-BG', 'cs-CZ', 'de-AT', 'de-DE', 'dk-DK', 'el-CY', 'el-GR', 'en-CA', 'en-GB', 'en-IE', 'en-US', 'es-AR', 'es-ES', 'et-EE', 'fi-FI', 'fr-BE', 'fr-CA', 'fr-FR', 'fr-LU', 'hr-HR', 'hu-HU', 'it-IT', 'lb-LU', 'lt-LT', 'lv-LV', 'mt-MT', 'nl-BE', 'nl-NL', 'pl-PL', 'pt-BR', 'pt-PT', 'ro-RO', 'sk-SK', 'sl-SI', 'sv-SE', 'uk-UA']`。 |\n| **isURL(str [, options])** | 检查字符串是否为 URL。<br/><br/>`options` 是一个对象，默认值为 `{ protocols: ['http','https','ftp'], require_tld: true, require_protocol: false, require_host: true, require_port: false, require_valid_protocol: true, allow_underscores: false, host_whitelist: false, host_blacklist: false, allow_trailing_dot: false, allow_protocol_relative_urls: false, allow_fragments: true, allow_query_components: true, disallow_auth: false, validate_length: true }`。<br/><br/>`protocols` - 可以使用此选项修改有效协议。<br/>`require_tld` - 如果设置为 false，`isURL` 将不检查 URL 的主机是否包含顶级域名。<br/>`require_protocol` - 如果设置为 true，`isURL` 将在 URL 中没有协议时返回 false。<br/>`require_host` - 如果设置为 false，`isURL` 将不检查 URL 中是否存在主机。<br/>`require_port` - 如果设置为 true，`isURL` 将检查 URL 中是否存在端口。<br/>`require_valid_protocol` - `isURL` 将检查 URL 的协议是否存在于 `protocols` 选项中。<br/>`allow_underscores` - 如果设置为 true，验证器将允许 URL 中包含下划线。<br/>`host_whitelist` - 如果设置为一个字符串数组或正则表达式数组，并且域名与其中定义的任何字符串都不匹配，则验证失败。<br/>`host_blacklist` - 如果设置为一个字符串数组或正则表达式数组，并且域名与其中定义的任何字符串匹配，则验证失败。<br/>`allow_trailing_dot` - 如果设置为 true，验证器将允许域名以 `.` 字符结尾。<br/>`allow_protocol_relative_urls` - 如果设置为 true，将允许协议相对 URL。<br/>`allow_fragments` - 如果设置为 false，`isURL` 将在 URL 中存在片段时返回 false。<br/>`allow_query_components` - 如果设置为 false，`isURL` 将在 URL 中存在查询组件时返回 false。<br/>`disallow_auth` - 如果设置为 true，验证器将在 URL 包含身份验证组件（例如 `http://username:password@example.com`）时失败。<br/>`validate_length` - 如果设置为 false，`isURL` 将跳过字符串长度验证。如果设置为 `false`，`max_allowed_length` 将被忽略。<br/>`max_allowed_length` - 如果设置，`isURL` 将不允许超过指定长度的 URL（默认值为 2084，即 IE 的最大 URL 长度）。<br/> |\n| **isULID(str)** | 检查字符串是否为 [ULID](https://github.com/ulid/spec)。 |\n| **isUUID(str [, version])** | 检查字符串是否为 RFC9562 UUID。<br/>`version` 可以是 `'1'` - `'8'`、`'nil'`、`'max'`、`'all'` 或 `'loose'` 中的一个。`'loose'` 选项将检查字符串是否为类似 UUID 的十六进制值字符串，忽略 RFC9565。 |\n| **isVariableWidth(str)** | 检查字符串是否包含全角和半角字符的混合。 |\n| **isVAT(str, countryCode)** | 检查字符串是否为 [有效的 VAT 号码][VAT Number]，前提是针对给定的符合 [ISO 3166-1 alpha-2][ISO 3166-1 alpha-2] 的国家代码有可用的验证方法。 <br/><br/>`countryCode` 可以是 `['AL', 'AR', 'AT', 'AU', 'BE', 'BG', 'BO', 'BR', 'BY', 'CA', 'CH', 'CL', 'CO', 'CR', 'CY', 'CZ', 'DE', 'DK', 'DO', 'EC', 'EE', 'EL', 'ES', 'FI', 'FR', 'GB', 'GT', 'HN', 'HR', 'HU', 'ID', 'IE', 'IL', 'IN', 'IS', 'IT', 'KZ', 'LT', 'LU', 'LV', 'MK', 'MT', 'MX', 'NG', 'NI', 'NL', 'NO', 'NZ', 'PA', 'PE', 'PH', 'PL', 'PT', 'PY', 'RO', 'RS', 'RU', 'SA', 'SE', 'SI', 'SK', 'SM', 'SV', 'TR', 'UA', 'UY', 'UZ', 'VE']` 中的一个。 |\n| **isWhitelisted(str, chars)** | 检查字符串是否仅由白名单 `chars` 中出现的字符组成。 |\n| **matches(str, pattern [, modifiers])** | 检查字符串是否与模式匹配。<br/><br/>可以使用 `matches('foo', /foo/i)` 或 `matches('foo', 'foo', 'i')`。 |\n\n## 清理器\n\n以下是当前可用的清理器列表。\n\n| 清理器 | 描述 |\n| -------- | --------- |\n| **blacklist(input, chars)** | 移除黑名单中出现的字符。这些字符会用于正则表达式，因此你需要对某些字符进行转义，例如 `blacklist(input, '\\\\[\\\\]')`。 |\n| **escape(input)** | 将 `<`、`>`、`&`、`'`、`\"`、`` ` ``、`\\` 和 `/` 替换为 HTML 实体。 |\n| **ltrim(input [, chars])** | 从输入字符串的左侧修剪字符。 |\n| **normalizeEmail(email [, options])** | 规范化电子邮件地址。（这不会验证输入是否为电子邮件，如果你想验证电子邮件，请先使用 `isEmail`）。<br/><br/>`options` 是一个具有以下键和默认值的对象：<br/><ul><li>*all_lowercase: true* - 将所有电子邮件地址的本地部分（`@` 符号之前）转换为小写。请注意，这可能会违反 RFC 5321，该标准允许提供商以区分大小写的方式处理电子邮件地址的本地部分（尽管实际上大多数 - 但不是所有 - 提供商并不区分大小写）。电子邮件地址的域名部分始终会转换为小写，因为根据 RFC 1035 它是不区分大小写的。</li><li>*gmail_lowercase: true* - 已知 Gmail 地址不区分大小写，因此即使 *all_lowercase* 设置为 false，此开关也允许将其转换为小写。请注意，当 *all_lowercase* 为 true 时，无论此设置的值如何，Gmail 地址都会转换为小写。</li><li>*gmail_remove_dots: true*: 从电子邮件地址的本地部分中移除点号，因为 Gmail 会忽略它们（例如，\"john.doe\" 和 \"johndoe\" 被视为相同）。</li><li>*gmail_remove_subaddress: true*: 通过移除“子地址”来规范化地址，子地址是 `+` 符号后面的部分（例如，\"foo+bar@gmail.com\" 变为 \"foo@gmail.com\"）。</li><li>*gmail_convert_googlemaildotcom: true*: 将域名 @googlemail.com 的地址转换为 @gmail.com，因为它们是等效的。</li><li>*outlookdotcom_lowercase: true* - 已知 Outlook.com 地址（包括 Windows Live 和 Hotmail）不区分大小写，因此即使 *all_lowercase* 设置为 false，此开关也允许将其转换为小写。请注意，当 *all_lowercase* 为 true 时，无论此设置的值如何，Outlook.com 地址都会转换为小写。</li><li>*outlookdotcom_remove_subaddress: true*: 通过移除“子地址”来规范化地址，子地址是 `+` 符号后面的部分（例如，\"foo+bar@outlook.com\" 变为 \"foo@outlook.com\"）。</li><li>*yahoo_lowercase: true* - 已知雅虎邮箱地址不区分大小写，因此即使 *all_lowercase* 设置为 false，此开关也允许将其转换为小写。请注意，当 *all_lowercase* 为 true 时，无论此设置的值如何，雅虎邮箱地址都会转换为小写。</li><li>*yahoo_remove_subaddress: true*: 通过移除“子地址”来规范化地址，子地址是 `-` 符号后面的部分（例如，\"foo-bar@yahoo.com\" 变为 \"foo@yahoo.com\"）。</li><li>*icloud_lowercase: true* - 已知 iCloud 地址（包括 MobileMe）不区分大小写，因此即使 *all_lowercase* 设置为 false，此开关也允许将其转换为小写。请注意，当 *all_lowercase* 为 true 时，无论此设置的值如何，iCloud 地址都会转换为小写。</li><li>*icloud_remove_subaddress: true*: 通过移除“子地址”来规范化地址，子地址是 `+` 符号后面的部分（例如，\"foo+bar@icloud.com\" 变为 \"foo@icloud.com\"）。</li></ul> |\n| **rtrim(input [, chars])** | 从输入字符串的右侧修剪字符。 |\n| **stripLow(input [, keep_new_lines])** | 移除数值小于 32 和 127 的字符，主要是控制字符。如果 `keep_new_lines` 为 `true`，则保留换行符（`\\n` 和 `\\r`，十六进制为 `0xA` 和 `0xD`）。在 JavaScript 中是 Unicode 安全的。 |\n| **toBoolean(input [, strict])** | 将输入字符串转换为布尔值。除了 `'0'`、`'false'` 和 `''` 之外的所有内容都返回 `true`。在严格模式下，只有 `'1'` 和 `'true'` 返回 `true`。 |\n| **toDate(input)** | 将输入字符串转换为日期，如果输入不是日期则返回 `null`。 |\n| **toFloat(input)** | 将输入字符串转换为浮点数，如果输入不是浮点数则返回 `NaN`。 |\n| **toInt(input [, radix])** | 将输入字符串转换为整数，如果输入不是整数则返回 `NaN`。 |\n| **trim(input [, chars])** | 从输入字符串的两侧修剪字符（默认是空格）。 |\n| **unescape(input)** | 将 HTML 编码的实体替换为 `<`、`>`、`&`、`'`、`\"`、`` ` ``、`\\` 和 `/`。 |\n| **whitelist(input, chars)** | 移除不在白名单中出现的字符。这些字符会用于正则表达式，因此你需要对某些字符进行转义，例如 `whitelist(input, '\\\\[\\\\]')`。 |\n",readingMinutes:58},{title:`Springboot Jwt`,date:`2025-04-30`,path:`/posts/backend/springboot-jwt`,category:`后端开发`,categorySlug:`backend`,tags:[`Springboot`],summary:`这样你就完成了Spring Boot项目中JWT的集成和使用。记得根据你的项目实际情况对代码进行适当修改和扩展。`,content:`
## 安装JWT依赖

\`\`\`xml
<dependency>
    <groupId>com.auth0</groupId>
    <artifactId>java-jwt</artifactId>
    <version>4.5.0</version>
</dependency>
\`\`\`

## 定义Jwt工具类

\`\`\`java
package com.example.demo.utils;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTVerificationException;
import com.auth0.jwt.exceptions.SignatureVerificationException;
import com.auth0.jwt.exceptions.TokenExpiredException;
import com.auth0.jwt.interfaces.DecodedJWT;
import com.auth0.jwt.interfaces.JWTVerifier;
import org.springframework.stereotype.Component;

import java.util.Collections;
import java.util.Date;
import java.util.Map;

@Component
public class JwtUtils {

    private static final String SECRET_KEY = "Pxiv0oevyL8rT3an11QKL208vYlkvAmt";
    private static final String ISSUER = "admin_service";
    private static final long EXPIRATION_TIME = 3600000;

    public static String generateToken(Map<String, Object> claims) {
        // 定义密钥
        Algorithm algorithm = Algorithm.HMAC256(SECRET_KEY);
        // 获取当前时间
        Date now = new Date();
        // 设置过期时间
        Date expiration = new Date(now.getTime() + EXPIRATION_TIME);

        // 构建JWT并添加所有自定义claim
        com.auth0.jwt.JWTCreator.Builder tokenBuilder = JWT.create()
                .withIssuer(ISSUER)
                .withIssuedAt(now)
                .withExpiresAt(expiration);

        // 遍历添加每个自定义claim
        if (claims != null && !claims.isEmpty()) {
            for (Map.Entry<String, Object> entry : claims.entrySet()) {
                String key = entry.getKey();
                Object value = entry.getValue();

                // 根据值类型选择对应的 withClaim 方法重载
                if (value instanceof String) {
                    tokenBuilder.withClaim(key, (String) value);
                } else if (value instanceof Integer) {
                    tokenBuilder.withClaim(key, (Integer) value);
                } else if (value instanceof Long) {
                    tokenBuilder.withClaim(key, (Long) value);
                } else if (value instanceof Boolean) {
                    tokenBuilder.withClaim(key, (Boolean) value);
                } else if (value instanceof Double) {
                    tokenBuilder.withClaim(key, (Double) value);
                } else if (value instanceof Float) {
                    tokenBuilder.withClaim(key, Collections.singletonList((Float) value));
                } else if (value instanceof Short) {
                    tokenBuilder.withClaim(key, Collections.singletonList((Short) value));
                } else if (value instanceof Byte) {
                    tokenBuilder.withClaim(key, Collections.singletonList((Byte) value));
                } else if (value instanceof Enum<?>) {
                    tokenBuilder.withClaim(key, (Map<String, ?>) value);
                }
            }
        }

        return tokenBuilder.sign(algorithm);
    }

    public static Object validateToken(String token) {
        try {
            Algorithm algorithm = Algorithm.HMAC256(SECRET_KEY);
            JWTVerifier verifier = JWT.require(algorithm)
                    .withIssuer(ISSUER)
                    .build();
            DecodedJWT jwt = verifier.verify(token);
            return "success";
        } catch (SignatureVerificationException e) {
            return "签名验证失败";
        } catch (TokenExpiredException e) {
            return "Token已过期";
        } catch (JWTVerificationException e) {
            return e.getLocalizedMessage();
        }
    }
}
\`\`\`

## 定义JwtInterceptor

\`\`\`java
package com.example.demo.config;

import cn.hutool.json.JSONUtil;
import com.example.demo.utils.JwtUtils;
import org.springframework.web.servlet.HandlerInterceptor;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class JwtInterceptor implements HandlerInterceptor {
    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        String token = request.getHeader("Authorization");
        if (token == null || "".equals(token)) {
            response.setCharacterEncoding("UTF-8");
            response.getWriter().write(JSONUtil.toJsonStr("未登录"));
            return false;
        }
        Object result = JwtUtils.validateToken(token);
        if ("success".equals(result)) {
            return true;
        } else {
            response.setCharacterEncoding("UTF-8");
            response.getWriter().write(JSONUtil.toJsonStr(result));
            return false;
        }
    }
}
\`\`\`

## 配置拦截器

\`\`\`java
package com.example.demo.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebAppConfig implements WebMvcConfigurer {
    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(new JwtInterceptor())
                .addPathPatterns("/**") // 拦截所有请求，可根据实际需求调整路径模式
                .excludePathPatterns("/login"); // 排除登录接口
    }
}
\`\`\`

## 使用JWT生成Token

\`\`\`java
Map<String, Object> claims = new HashMap<>();
claims.put("userId", userId);
claims.put("username", username);
// 其他自定义claim...

String token = JwtUtils.generateToken(claims);
return JSONUtil.toJsonStr(token);
\`\`\`

这样你就完成了Spring Boot项目中JWT的集成和使用。记得根据你的项目实际情况对代码进行适当修改和扩展。
`,readingMinutes:10},{title:`Springboot Response`,date:`2025-04-30`,path:`/posts/backend/springboot-response`,category:`后端开发`,categorySlug:`backend`,tags:[`Springboot`],summary:``,content:`
## 1. 创建HTTP状态码枚举

\`\`\`java
package com.example.demo.utils;

import lombok.Getter;

@Getter
public enum HttpStatusEnum {
    /**
     * 操作成功
     */
    SUCCESS(200, "操作成功"),
    /**
     * 对象创建成功
     */
    CREATED(201, "对象创建成功"),
    /**
     * 请求已经被接受
     */
    ACCEPTED(202, "请求已经被接受"),
    /**
     * 操作已经执行成功，但是没有返回数据
     */
    NO_CONTENT(204, "操作已经执行成功，但是没有返回数据"),
    /**
     * 资源已被移除
     */
    MOVED_PERM(301, "资源已被移除"),
    /**
     * 重定向
     */
    SEE_OTHER(303, "重定向"),
    /**
     * 资源没有被修改
     */
    NOT_MODIFIED(304, "资源没有被修改"),
    /**
     * 参数列表错误（缺少，格式不匹配）
     */
    BAD_REQUEST(400, "参数列表错误（缺少，格式不匹配）"),
    /**
     * 未授权
     */
    UNAUTHORIZED(401, "未授权"),
    /**
     * 访问受限，授权过期
     */
    FORBIDDEN(403, "访问受限，授权过期"),
    /**
     * 资源，服务未找到
     */
    NOT_FOUND(404, "资源，服务未找！"),
    /**
     * 不允许的http方法
     */
    BAD_METHOD(405, "不允许的http方法"),
    /**
     * 资源冲突，或者资源被锁
     */
    CONFLICT(409, "资源冲突，或者资源被锁"),
    /**
     * 不支持的数据，媒体类型
     */
    UNSUPPORTED_TYPE(415, "不支持的数据，媒体类型"),
    /**
     * 系统内部错误
     */
    ERROR(500, "系统内部错误"),
    /**
     * 接口未实现
     */
    NOT_IMPLEMENTED(501, "接口未实现"),
    /**
     * 系统警告消息
     */
    WARN(601,"系统警告消息");

    private final Integer code;
    private final String message;

    HttpStatusEnum(Integer code, String message) {


        this.code = code;
        this.message = message;
    }
}
\`\`\`

## 2. 创建通用返回类
\`\`\`java
package com.example.demo.utils;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ResponseResult<T> {

    /*状态码*/
    private Integer code;
    /*状态信息*/
    private Boolean status;
    /*返回信息*/
    private String message;
    /*返回数据*/
    private T data;

    /**
     * 全参数方法
     *
     * @param code    状态码
     * @param status  状态
     * @param message 返回信息
     * @param data    返回数据
     * @param <T>     泛型
     * @return {@link ResponseResult<T>}
     */
    private static <T> ResponseResult<T> response(Integer code, Boolean status, String message, T data) {


        ResponseResult<T> responseResult = new ResponseResult<>();
        responseResult.setCode(code);
        responseResult.setStatus(status);
        responseResult.setMessage(message);
        responseResult.setData(data);
        return responseResult;
    }

    /**
     * 全参数方法
     *
     * @param code    状态码
     * @param status  状态
     * @param message 返回信息
     * @param <T>     泛型
     * @return {@link ResponseResult<T>}
     */
    private static <T> ResponseResult<T> response(Integer code, Boolean status, String message) {


        ResponseResult<T> responseResult = new ResponseResult<>();
        responseResult.setCode(code);
        responseResult.setStatus(status);
        responseResult.setMessage(message);
        return responseResult;
    }

    /**
     * 成功返回（无参）
     *
     * @param <T> 泛型
     * @return {@link ResponseResult<T>}
     */
    public static <T> ResponseResult<T> success() {


        return response(HttpStatusEnum.SUCCESS.getCode(), true, HttpStatusEnum.SUCCESS.getMessage(), null);
    }

    /**
     * 成功返回（枚举参数）
     *
     * @param httpResponseEnum 枚举参数
     * @param <T>              泛型
     * @return {@link ResponseResult<T>}
     */
    public static <T> ResponseResult<T> success(HttpStatusEnum httpResponseEnum) {


        return response(httpResponseEnum.getCode(), true, httpResponseEnum.getMessage());
    }

    /**
     * 成功返回（状态码+返回信息）
     *
     * @param code    状态码
     * @param message 返回信息
     * @param <T>     泛型
     * @return {@link ResponseResult<T>}
     */
    public static <T> ResponseResult<T> success(Integer code, String message) {


        return response(code, true, message);
    }

    /**
     * 成功返回（返回信息 + 数据）
     *
     * @param message 返回信息
     * @param data    数据
     * @param <T>     泛型
     * @return {@link ResponseResult<T>}
     */
    public static <T> ResponseResult<T> success(String message, T data) {


        return response(HttpStatusEnum.SUCCESS.getCode(), true, message, data);
    }

    /**
     * 成功返回（状态码+返回信息+数据）
     *
     * @param code    状态码
     * @param message 返回信息
     * @param data    数据
     * @param <T>     泛型
     * @return {@link ResponseResult<T>}
     */
    public static <T> ResponseResult<T> success(Integer code, String message, T data) {


        return response(code, true, message, data);
    }

    /**
     * 成功返回（数据）
     *
     * @param data 数据
     * @param <T>  泛型
     * @return {@link ResponseResult<T>}
     */
    public static <T> ResponseResult<T> success(T data) {


        return response(HttpStatusEnum.SUCCESS.getCode(), true, HttpStatusEnum.SUCCESS.getMessage(), data);
    }

    /**
     * 成功返回（返回信息）
     *
     * @param message 返回信息
     * @param <T>  泛型
     * @return {@link ResponseResult<T>}
     */
    public static <T> ResponseResult<T> success(String message) {


        return response(HttpStatusEnum.SUCCESS.getCode(), true, message, null);
    }

    /**
     * 失败返回（无参）
     *
     * @param <T> 泛型
     * @return {@link ResponseResult<T>}
     */
    public static <T> ResponseResult<T> fail() {


        return response(HttpStatusEnum.ERROR.getCode(), false, HttpStatusEnum.ERROR.getMessage(), null);
    }

    /**
     * 失败返回（枚举）
     *
     * @param httpResponseEnum 枚举
     * @param <T>              泛型
     * @return {@link ResponseResult<T>}
     */
    public static <T> ResponseResult<T> fail(HttpStatusEnum httpResponseEnum) {


        return response(httpResponseEnum.getCode(), false, httpResponseEnum.getMessage());
    }

    /**
     * 失败返回（状态码+返回信息）
     *
     * @param code    状态码
     * @param message 返回信息
     * @param <T>     泛型
     * @return {@link ResponseResult<T>}
     */
    public static <T> ResponseResult<T> fail(Integer code, String message) {


        return response(code, false, message);
    }

    /**
     * 失败返回（返回信息+数据）
     *
     * @param message 返回信息
     * @param data    数据
     * @param <T>     泛型
     * @return {@link ResponseResult<T>}
     */
    public static <T> ResponseResult<T> fail(String message, T data) {


        return response(HttpStatusEnum.ERROR.getCode(), false, message, data);
    }

    /**
     * 失败返回（状态码+返回信息+数据）
     *
     * @param code    状态码
     * @param message 返回消息
     * @param data    数据
     * @param <T>     泛型
     * @return {@link ResponseResult<T>}
     */
    public static <T> ResponseResult<T> fail(Integer code, String message, T data) {


        return response(code, false, message, data);
    }

    /**
     * 失败返回（数据）
     *
     * @param data 数据
     * @param <T>  泛型
     * @return {@link ResponseResult<T>}
     */
    public static <T> ResponseResult<T> fail(T data) {


        return response(HttpStatusEnum.ERROR.getCode(), false, HttpStatusEnum.ERROR.getMessage(), data);
    }

    /**
     * 失败返回（返回信息）
     *
     * @param message 返回信息
     * @param <T>  泛型
     * @return {@link ResponseResult<T>}
     */
    public static <T> ResponseResult<T> fail(String message) {


        return response(HttpStatusEnum.ERROR.getCode(), false, message, null);
    }
}
\`\`\`

## 3. 使用示例
\`\`\`java
package com.example.demo.controller;
import com.example.demo.utils.ResponseResult;

@RequestMapping("")
public class Hello {
    @GetMapping("/success")
    public ResponseResult<String> success() {
        return ResponseResult.success("操作成功");
    }

    @GetMapping("/fail")
    public ResponseResult<String> fail() {
        return ResponseResult.fail(HttpStatusEnum.PARAM_ERROR);
    }
}
\`\`\`
`,readingMinutes:13},{title:`Springboot使用Sentinel实现流量控制与熔断降级`,date:`2025-04-30`,path:`/posts/backend/springboot-sentinel`,category:`后端开发`,categorySlug:`backend`,tags:[`Springboot`],summary:``,content:`
## 1、安装Sentinel

\`\`\`xml
<dependency>
    <groupId>com.alibaba.csp</groupId>
    <artifactId>sentinel-core</artifactId>
    <version>1.8.8</version>
</dependency>
\`\`\`
`,readingMinutes:1},{title:`Mysql使用JSON_CONTAINS查询JSON字段值`,date:`2025-04-25`,path:`/posts/backend/mysql-json-contains`,category:`后端开发`,categorySlug:`backend`,tags:[`Mysql`],summary:`在 MySQL 里，JSON CONTAINS 方法是可以用于多维 JSON 数据的，不过使用时要依据具体的场景与需求，采用不同的处理方式。下面为你详细介绍相关内容。 JSON CONTAINS(target, cand…`,content:`
在 MySQL 里，JSON_CONTAINS 方法是可以用于多维 JSON 数据的，不过使用时要依据具体的场景与需求，采用不同的处理方式。下面为你详细介绍相关内容。

## 基本语法

\`JSON_CONTAINS(target, candidate[, path])\`

- \`target\`：需要被检查的 JSON 文档。
- \`candidate\`：要查找的 JSON 值。
- \`path\`：可选参数，指定在 target 中进行查找的路径。

## 示例说明

#### 1、单维 JSON 数组

\`\`\`sql
-- 创建示例表
CREATE TABLE test_table (
    id INT AUTO_INCREMENT PRIMARY KEY,
    json_data JSON
);

-- 插入示例数据
INSERT INTO test_table (json_data) VALUES ('["apple", "banana", "cherry"]');

-- 查询包含 "banana" 的记录
SELECT * FROM test_table WHERE JSON_CONTAINS(json_data, '"banana"');
\`\`\`
在这个例子中，\`json_data\` 是单维 JSON 数组，\`JSON_CONTAINS\` 直接查找其中是否包含 \`"banana"\`。

#### 2、多维 JSON 数组

\`\`\`sql
-- 插入多维 JSON 数组数据
INSERT INTO test_table (json_data) VALUES ('[["apple", "banana"], ["cherry", "date"]]');

-- 查询包含 "cherry" 的记录
SELECT * FROM test_table WHERE JSON_CONTAINS(json_data, '"cherry"');
\`\`\`
这里的 \`json_data\` 是多维 JSON 数组，\`JSON_CONTAINS\` 会递归查找整个 JSON 结构，判断是否包含 \`"cherry"\`。

#### 3、JSON 对象嵌套数组

\`\`\`sql
-- 插入 JSON 对象嵌套数组的数据
INSERT INTO test_table (json_data) VALUES ('{"fruits": ["apple", "banana"], "vegetables": ["carrot", "tomato"]}');

-- 查询包含 "carrot" 的记录
SELECT * FROM test_table WHERE JSON_CONTAINS(json_data, '"carrot"', '$.vegetables');
\`\`\`
在这个例子中，\`json_data\` 是 JSON 对象嵌套数组，使用 \`path\` 参数 \`$.vegetables\` 来指定在 \`vegetables\` 数组中查找 \`"carrot"\`。

## 注意事项

- \`JSON_CONTAINS\` 查找的是完整的 JSON 值，若要进行模糊匹配，此方法并不适用。
- 对于大型的多维 JSON 数据，频繁使用 \`JSON_CONTAINS\` 可能会影响查询性能，你可以考虑对 JSON 数据进行预处理，或者使用其他更高效的索引策略。
`,readingMinutes:3},{title:`Spring boot 限流`,date:`2025-04-25`,path:`/posts/backend/springboot-rate-limiting`,category:`后端开发`,categorySlug:`backend`,tags:[`Springboot`],summary:`在 Spring Boot 3 中实现限流可以采用多种方式，下面为你介绍常见的三种： Sentinel 是阿里巴巴开源的一款流量控制组件，具备实时监控、限流、熔断等功能。 步骤 - 添加依赖：在pom.xml里添加 Se…`,content:`
在 Spring Boot 3 中实现限流可以采用多种方式，下面为你介绍常见的三种：

### 1、使用 Sentinel 实现限流
   
Sentinel 是阿里巴巴开源的一款流量控制组件，具备实时监控、限流、熔断等功能。

步骤
- 添加依赖：在pom.xml里添加 Sentinel 的依赖。
   \`\`\`xml
   <dependency>
      <groupId>com.alibaba.csp</groupId>
      <artifactId>sentinel-spring-boot-starter</artifactId>
      <version>1.8.6</version>
   </dependency>
   \`\`\`
- 配置规则：创建一个配置类来设置限流规则。
   \`\`\`java
   import com.alibaba.csp.sentinel.slots.block.RuleConstant;
   import com.alibaba.csp.sentinel.slots.block.flow.FlowRule;
   import com.alibaba.csp.sentinel.slots.block.flow.FlowRuleManager;
   import org.springframework.context.annotation.Configuration;
   
   import javax.annotation.PostConstruct;
   import java.util.ArrayList;
   import java.util.List;
   
   @Configuration
   public class SentinelConfig {
   
       @PostConstruct
       public void initFlowRules() {
           List<FlowRule> rules = new ArrayList<>();
           FlowRule rule = new FlowRule();
           rule.setResource("yourResourceName");
           rule.setCount(10); // 每秒最多允许10个请求
           rule.setGrade(RuleConstant.FLOW_GRADE_QPS);
           rule.setLimitApp("default");
           rules.add(rule);
           FlowRuleManager.loadRules(rules);
       }
   }
   \`\`\`

- 添加注解：在需要限流的方法上添加@SentinelResource注解。

   \`\`\`java
   import com.alibaba.csp.sentinel.annotation.SentinelResource;
   import org.springframework.web.bind.annotation.GetMapping;
   import org.springframework.web.bind.annotation.RestController;
   
   @RestController
   public class HelloController {
   
       @GetMapping("/hello")
       @SentinelResource(value = "yourResourceName", blockHandler = "handleBlock")
       public String hello() {
           return "Hello, World!";
       }
   
       public String handleBlock(BlockException ex) {
           return "Blocked by Sentinel: " + ex.getClass().getSimpleName();
       }
   }
   \`\`\`
### 2、使用 Resilience4j 实现限流

Resilience4j 是一个轻量级的容错库，提供了限流、熔断等功能。

步骤

- 添加依赖：在pom.xml里添加 Resilience4j 的依赖。
   \`\`\`xml
   <dependency>
   <groupId>io.github.resilience4j</groupId>
   <artifactId>resilience4j-spring-boot3</artifactId>
   <version>2.0.2</version>
   </dependency>
   \`\`\`
- 配置限流：在application.yml中进行限流配置。
   \`\`\`yaml
   resilience4j:
    ratelimiter:
      instances:
        myRateLimiter:
         limitForPeriod: 10
         limitRefreshPeriod: 1s
         timeoutDuration: 0
   \`\`\`

- 使用注解：在需要限流的方法上添加@RateLimiter注解。

    \`\`\`java
    import io.github.resilience4j.ratelimiter.annotation.RateLimiter;
    import org.springframework.web.bind.annotation.GetMapping;
    import org.springframework.web.bind.annotation.RestController;
    
    @RestController
    public class HelloController {
    
        @GetMapping("/hello")
        @RateLimiter(name = "myRateLimiter", fallbackMethod = "fallback")
        public String hello() {
            return "Hello, World!";
        }
    
        public String fallback(Exception e) {
            return "Rate limit exceeded";
        }
    }
    \`\`\`

### 3、使用 Spring Cloud Gateway 实现限流

如果你使用 Spring Cloud Gateway 作为 API 网关，它自带了限流过滤器。

步骤

- 添加依赖：在pom.xml里添加 Spring Cloud Gateway 的依赖。
   \`\`\`xml
   <dependency>
   <groupId>org.springframework.cloud</groupId>
   <artifactId>spring-cloud-starter-gateway</artifactId>
   </dependency>
    \`\`\`

- 配置限流：在application.yml中配置限流规则。
    \`\`\`yaml
    spring:
      cloud:
        gateway:
          routes:
            - id: my_route
              uri: http://example.org
              predicates:
                - Path=/api/**
              filters:
                - name: RequestRateLimiter
                  args:
                    redis-rate-limiter.replenishRate: 10
                    redis-rate-limiter.burstCapacity: 20
                    key-resolver: "#{@userKeyResolver}"
    \`\`\`

- 实现 KeyResolver：创建一个KeyResolver来确定限流的键。
    \`\`\`java
    import org.springframework.cloud.gateway.filter.ratelimit.KeyResolver;
    import org.springframework.context.annotation.Bean;
    import org.springframework.context.annotation.Configuration;
    import org.springframework.web.server.ServerWebExchange;
    import reactor.core.publisher.Mono;
    
    @Configuration
    public class RateLimiterConfig {
    
        @Bean
        public KeyResolver userKeyResolver() {
            return new KeyResolver() {
                @Override
                public Mono<String> resolve(ServerWebExchange exchange) {
                    return Mono.just(exchange.getRequest().getRemoteAddress().getAddress().getHostAddress());
                }
            };
        }
    }
    \`\`\`

以上三种方法都能在 Spring Boot 3 中实现限流，你可根据具体需求来选择合适的方案。
`,readingMinutes:9},{title:`Springboot使用Redisson分布式锁`,date:`2025-04-25`,path:`/posts/backend/springboot-redisson`,category:`后端开发`,categorySlug:`backend`,tags:[`Springboot`],summary:`在 Spring Boot 项目里，运用 Redisson 实现分布式锁来处理销售扣减库存和入库增加库存，且同时操作一个库存值，可按以下步骤完成： 在 pom.xml 文件里添加 Redisson 和 Spring Bo…`,content:`
在 Spring Boot 项目里，运用 Redisson 实现分布式锁来处理销售扣减库存和入库增加库存，且同时操作一个库存值，可按以下步骤完成：

#### 1、添加依赖

在\`pom.xml\`文件里添加 Redisson 和 Spring Boot Data Redis 的依赖：
\`\`\`xml
<dependencies>
    <!-- Redisson -->
    <dependency>
        <groupId>org.redisson</groupId>
        <artifactId>redisson-spring-boot-starter</artifactId>
        <version>3.16.2</version>
    </dependency>
    <!-- Spring Boot Data Redis -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-redis</artifactId>
    </dependency>
</dependencies>
\`\`\`

#### 2、配置 Redisson
在\`application.yml\`文件里配置 Redis：
\`\`\`yaml
spring: 
  redis: 
    host: localhost
    port: 6379
\`\`\`
#### 3、在service中使用
\`\`\`java
import org.redisson.api.RLock;
import org.redisson.api.RedissonClient;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.concurrent.TimeUnit;

@Service
public class InventoryService {

    @Autowired
    private RedissonClient redissonClient;

    // 库存键名
    private static final String INVENTORY_KEY = "product:inventory:1";

    /**
     * 销售扣减库存
     * @param quantity 扣减数量
     * @return 是否成功
     */
    public boolean deductInventory(int quantity) {
        // 获取分布式锁
        RLock lock = redissonClient.getLock(INVENTORY_KEY);
        try {
            // 尝试加锁，等待10秒，自动释放锁时间为30秒
            if (lock.tryLock(10, 30, TimeUnit.SECONDS)) {
                // 模拟从Redis获取当前库存
                Integer currentInventory = getInventoryFromRedis();
                if (currentInventory != null && currentInventory >= quantity) {
                    // 扣减库存
                    int newInventory = currentInventory - quantity;
                    // 更新Redis中的库存
                    updateInventoryInRedis(newInventory);
                    return true;
                }
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        } finally {
            // 释放锁
            if (lock.isHeldByCurrentThread()) {
                lock.unlock();
            }
        }
        return false;
    }

    /**
     * 入库增加库存
     * @param quantity 增加数量
     */
    public void addInventory(int quantity) {
        // 获取分布式锁
        RLock lock = redissonClient.getLock(INVENTORY_KEY);
        try {
            // 尝试加锁，等待10秒，自动释放锁时间为30秒
            if (lock.tryLock(10, 30, TimeUnit.SECONDS)) {
                // 模拟从Redis获取当前库存
                Integer currentInventory = getInventoryFromRedis();
                if (currentInventory != null) {
                    // 增加库存
                    int newInventory = currentInventory + quantity;
                    // 更新Redis中的库存
                    updateInventoryInRedis(newInventory);
                }
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        } finally {
            // 释放锁
            if (lock.isHeldByCurrentThread()) {
                lock.unlock();
            }
        }
    }

    /**
     * 从Redis获取当前库存
     * @return 当前库存
     */
    private Integer getInventoryFromRedis() {
        // 这里需要根据实际情况实现从Redis获取库存的逻辑
        return 100;
    }

    /**
     * 更新Redis中的库存
     * @param newInventory 新的库存数量
     */
    private void updateInventoryInRedis(int newInventory) {
        // 这里需要根据实际情况实现更新Redis库存的逻辑
    }
}
\`\`\`
代码解释
- 获取分布式锁：借助redissonClient.getLock(INVENTORY_KEY)获取分布式锁。
- 加锁操作：运用tryLock方法尝试加锁，并且设置了等待时间和自动释放锁的时间。
- 业务逻辑处理：在加锁成功之后，对库存进行扣减或者增加操作。
- 释放锁：在finally块中释放锁，以此保证锁一定会被释放。

#### 4、使用服务类

在控制器或者其他服务类中注入InventoryService并调用相应的方法：

\`\`\`java
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class InventoryController {

    @Autowired
    private InventoryService inventoryService;

    @GetMapping("/deduct")
    public String deductInventory(@RequestParam int quantity) {
        if (inventoryService.deductInventory(quantity)) {
            return "扣减库存成功";
        }
        return "扣减库存失败";
    }

    @GetMapping("/add")
    public String addInventory(@RequestParam int quantity) {
        inventoryService.addInventory(quantity);
        return "增加库存成功";
    }
}
\`\`\`
`,readingMinutes:8},{title:`Springboot上传图片`,date:`2025-04-25`,path:`/posts/backend/springboot-upload-images`,category:`后端开发`,categorySlug:`backend`,tags:[`Springboot`],summary:`在 Spring Boot 3 中，要实现限制上传图片尺寸、格式以及对图片进行裁剪压缩处理，可以按照以下步骤进行。下面是一个完整的示例代码： 1. 文件类型限制： - ALLOWED TYPES 数组定义了允许上传的图片…`,content:`
在 Spring Boot 3 中，要实现限制上传图片尺寸、格式以及对图片进行裁剪压缩处理，可以按照以下步骤进行。下面是一个完整的示例代码：

\`\`\`java
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import javax.imageio.ImageIO;
import java.awt.*;
import java.awt.image.BufferedImage;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;

@RestController
public class ImageUploadController {

    private static final String UPLOAD_DIR = "uploads";
    private static final String[] ALLOWED_TYPES = {"image/jpeg", "image/png", "image/gif"};
    private static final int MAX_WIDTH = 1920;
    private static final int MAX_HEIGHT = 1080;
    private static final int TARGET_WIDTH = 800;
    private static final int TARGET_HEIGHT = 600;

    @PostMapping("/upload")
    public ResponseEntity<String> uploadImage(@RequestParam("image") MultipartFile file) {
        if (file.isEmpty()) {
            return new ResponseEntity<>("请选择要上传的图片", HttpStatus.BAD_REQUEST);
        }

        // 检查文件类型
        String contentType = file.getContentType();
        boolean isAllowed = false;
        for (String allowedType : ALLOWED_TYPES) {
            if (allowedType.equals(contentType)) {
                isAllowed = true;
                break;
            }
        }

        if (!isAllowed) {
            return new ResponseEntity<>("不支持的文件类型，仅支持 JPEG、PNG 和 GIF 格式", HttpStatus.BAD_REQUEST);
        }

        try {
            BufferedImage image = ImageIO.read(file.getInputStream());
            int width = image.getWidth();
            int height = image.getHeight();

            // 检查图片尺寸
            if (width > MAX_WIDTH || height > MAX_HEIGHT) {
                return new ResponseEntity<>("图片尺寸过大，最大宽度为 " + MAX_WIDTH + "，最大高度为 " + MAX_HEIGHT, HttpStatus.BAD_REQUEST);
            }

            // 裁剪和压缩图片
            BufferedImage resizedImage = resizeImage(image, TARGET_WIDTH, TARGET_HEIGHT);

            // 创建上传目录（如果不存在）
            File uploadDir = new File(UPLOAD_DIR);
            if (!uploadDir.exists()) {
                uploadDir.mkdirs();
            }

            // 获取文件名
            String fileName = file.getOriginalFilename();
            Path filePath = Paths.get(UPLOAD_DIR, fileName);

            // 保存处理后的图片
            String format = contentType.split("/")[1];
            ImageIO.write(resizedImage, format, filePath.toFile());

            return new ResponseEntity<>("图片上传并处理成功", HttpStatus.OK);
        } catch (IOException e) {
            e.printStackTrace();
            return new ResponseEntity<>("图片上传失败", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    private BufferedImage resizeImage(BufferedImage originalImage, int targetWidth, int targetHeight) {
        BufferedImage resizedImage = new BufferedImage(targetWidth, targetHeight, BufferedImage.TYPE_INT_RGB);
        Graphics2D graphics2D = resizedImage.createGraphics();
        graphics2D.setRenderingHint(RenderingHints.KEY_INTERPOLATION, RenderingHints.VALUE_INTERPOLATION_BILINEAR);
        graphics2D.drawImage(originalImage, 0, 0, targetWidth, targetHeight, null);
        graphics2D.dispose();
        return resizedImage;
    }
}
\`\`\`
### 代码说明

1. 文件类型限制：
   - ALLOWED_TYPES 数组定义了允许上传的图片格式，在 uploadImage 方法中，通过 file.getContentType() 获取文件的 MIME 类型，并与 ALLOWED_TYPES 进行比较，若不匹配则返回错误信息。
2. 图片尺寸限制：
   - MAX_WIDTH 和 MAX_HEIGHT 定义了允许上传的最大图片尺寸。在 uploadImage 方法中，使用 ImageIO.read 读取图片文件为 BufferedImage 对象，然后获取其宽度和高度，若超过最大尺寸则返回错误信息。
3. 图片裁剪压缩处理：
   - TARGET_WIDTH 和 TARGET_HEIGHT 定义了处理后图片的目标尺寸。resizeImage 方法用于将原始图片按照目标尺寸进行裁剪和压缩，使用 Graphics2D 进行绘制，最后返回处理后的 BufferedImage 对象。
   - 在 uploadImage 方法中，调用 resizeImage 方法对图片进行处理，然后使用 ImageIO.write 将处理后的图片保存到指定目录。
`,readingMinutes:8},{title:`Antdv常见问题`,date:`2025-03-19`,path:`/posts/frontend/antdv`,category:`前端开发`,categorySlug:`frontend`,tags:[`Vue`],summary:`官方文档：https://antdv.com/components/form-cn 原因： 1. rules 必须加载 <a-form-item 上，不能加载 input 、 select 等组件上，否则校验不生效 2.…`,content:`
## Form 表单

官方文档：[https://antdv.com/components/form-cn](https://antdv.com/components/form-cn)

#### 问题：通过对象数据遍历表单组件，校验不生效或者校验不通过：
原因：
1. \`rules\`必须加载\`<a-form-item>\`上，不能加载\`input\`、\`select\`等组件上，否则校验不生效
2. 组件的\`v-model:value\`必须单独关联一个\`formdata\`对象中，不能直接使用原始数据对象，否则任何时候都显示校验提示，可以先将原始数据对象深拷贝到\`formdata\`对象中，然后再使用\`formdata\`对象进行校验，校验通过后再将\`formdata\`对象赋值给原始数据对象。
    - 示例：
        \`\`\`js
        // 原始表单数据对象
        const formObject = ref({
            name: {
                label: '分类名称',
                name: 'name',
                type: 'input',
                placeholder: '请输入分类名称',
                default: '默认数据',
                rules: [{ required: true, message: '请输入分类名称'}],
            },
            status: {
                label: '状态',
                name: 'status',
                type: 'select',
                placeholder: '请选择状态',
                default: 1,
                options: [
                    { label: '启用', value: 1 },
                    { label: '禁用', value: 0 },
                ],
                rules: [{ required: true, message: '请选择状态'}],
            },
        })
        // 表单数据存储对象
        const formData = ref({})
        // 原始数据对象深拷贝到表单数据存储对象中
        const dataExtract = (data) => {
            Object.keys(data).forEach(key => {
                formData.value[key] = data[key].default
            })
        }
        // 监听原始数据对象变化，将变化后的数据深拷贝到表单数据存储对象中
        watch(formObject, (val) => {
            dataExtract(val)
        }, { immediate : true})

        // 提取后的formData
        {
            name: '默认数据',
            status: 1,
        }
        \`\`\`



## Table 表格

官方文档：[https://antdv.com/components/table-cn](https://antdv.com/components/table-cn)

#### 问题：Antdv的表格中\`defaultExpandAllRows\`设置为\`true\`时，表格默认展开所有行不生效：

原因：

1. \`dataSource\`必须是数组，否则不生效，且每次数据更新时，都需要重新渲染表格
2. \`dataSource\`数组中必须有\`key\`属性，且必须是唯一的，否则不生效

解决办法：

1. table元素上先判断dataSource是否存在：\`<a-table v-if="dataSource && dataSource.length" ......>\`
2. 确保dataSource中每个对象都有唯一的key属性，如果原始中没有，则可以在table设置\`rowKey="id"\`，这个id可以换成其它唯一值的字段，或者在数据渲染前给每个对象添加key属性
3. 给table设置一个key属性，例如：\`<a-table :key="Date.now()"\`，每次数据更新时，修改这个key值，也可以设置成一个响应值，每次数据更新时，自动+1，原始数据变更后，让table重新渲染（步骤1就可以省略了）
4. 确保\`defaultExpandAllRows\`设置为true

示例：
\`<a-table :columns="columns" :data-source="dataSource" rowKey="code" :key="Date.now()" :defaultExpandAllRows="true">\`
`,readingMinutes:4},{title:`Mockjs使用教程`,date:`2025-03-14`,path:`/posts/frontend/mockjs`,category:`前端开发`,categorySlug:`frontend`,tags:[`Mock`],summary:`官方文档：https://github.com/nuysoft/Mock/wiki 输出结果： 数据模板中的每个属性由 3 部分构成：属性名、生成规则、属性值： 1. String属性 - 'name min-max':…`,content:`
## 一. 安装

\`\`\`bash
npm install mockjs
\`\`\`
官方文档：[https://github.com/nuysoft/Mock/wiki](https://github.com/nuysoft/Mock/wiki)

## 二. 使用

### 1. 基本使用
\`\`\`js
import Mock from "mockjs";

const data = Mock.mock({
  // 属性 list 的值是一个数组，其中含有 3 到 3 个元素
  'list|1-3': [{
    // 属性 id 是一个自增数，起始值为 1，每次增 1
    'id|+1': 1,
    'name': '@name'
  }]
})
// 输出结果
console.log(JSON.stringify(data, null, 4))
\`\`\`
输出结果：
\`\`\`json
{
    "list": [
        {
            "id": 1,
            "name": "王小明"
        },
        {
            "id": 2,
            "name": "王小明"
        },
        {
            "id": 3,
            "name": "王小明"
        }
    ]
}
\`\`\`

### 2. 语法规范
#### 2.1. 数据模板定义规范
数据模板中的每个属性由 3 部分构成：属性名、生成规则、属性值：
\`\`\`js
// 属性名   name
// 生成规则 rule
// 属性值   value
'name|rule': value
\`\`\`
1. String属性
- \`'name|min-max': string\`：通过重复 string 生成一个字符串，重复次数大于等于 min，小于等于 max。
- \`'name|count': string\`：通过重复 string 生成一个字符串，重复次数等于 count。

2. Number属性
- \`'name|+1': number\`：属性值自动加 1，初始值为 number。
- \`'name|min-max': number\`：生成一个大于等于 min、小于等于 max 的整数，属性值 number 只是用来确定类型。
- \`'name|min-max.dmin-dmax': number\`：生成一个浮点数，整数部分大于等于 min、小于等于 max，小数部分保留 dmin 到 dmax 位。
- \`'name|min-max.d': number\`：生成一个浮点数，整数部分大于等于 min、小于等于 max，小数部分保留 d 位。
- \`'name|d': number\`：生成一个浮点数，整数部分大于等于 0，小数部分保留 d 位。

3. Boolean属性
- \`'name|1': boolean\`：随机生成一个布尔值，值为 true 的概率是 1/2，值为 false 的概率也是 1/2。
- \`'name|min-max': boolean\`：生成一个布尔值，值为 true 的概率是 min / (min + max)，值为 false 的概率是 max / (min + max)。

4. Object属性
- \`'name|count': object\`：从属性值 object 中随机选取 count 个属性。
- \`''name|min-max': object\`：从属性值 object 中随机选取 min 到 max 个属性。

5. Array属性
- \`'name|1': array\`：从属性值 array 中随机选取 1 个元素，作为最终值。
- \`'name|+1': array\`：从属性值 array 中顺序选取 1 个元素，作为最终值。
- \`'name|min-max': array\`：通过重复属性值 array 生成一个新数组，重复次数大于等于 min，小于等于 max。
- \`'name|count': array\`：通过重复属性值 array 生成一个新数组，重复次数为 count。

6. Function属性
- \`'name': function\`：执行函数 function，取其返回值作为最终的属性值，函数的上下文为属性 'name' 所在的对象。

7. 正则表达式
- \`'name': regexp\`：根据正则表达式 regexp 反向生成可以匹配它的字符串。用于生成自定义格式的字符串。

#### 2.2. 占位符定义规范

占位符 只是在属性值字符串中占个位置，并不出现在最终的属性值中。

占位符 的格式为：

> @占位符
> 
> @占位符(参数 [, 参数])

\`\`\`js
Mock.mock({
    name: {
        first: '@first',
        middle: '@middle',
        last: '@last',
        full: '@first @middle @last'
    }
})
// 输出结果
{
    "name": {
        "first": "Charles",
        "middle": "Brenda",
        "last": "Lopez",
        "full": "Charles Brenda Lopez"
    }
}
\`\`\`

## 三. Mock.Random

Mock.Random 是一个工具类，用于生成各种随机数据。

Mock.Random 的方法在数据模板中称为『占位符』，书写格式为 @占位符(参数 [, 参数]) 。

\`\`\`js
var Random = Mock.Random
Random.email()
// => "n.clark@miller.io"
Mock.mock('@email')
// => "y.lee@lewis.org"
Mock.mock( { email: '@email' } )
// => { email: "v.lewis@hall.gov" }
\`\`\`

**方法**

Mock.Random 提供的完整方法（占位符）如下：
| Type | Method |
| --- | --- |
| Basic | boolean, natural, integer, float, character, string, range, date, time, datetime, now |
| Image | image, dataImage |
| Color | color |
| Text | paragraph, sentence, word, title, cparagraph, csentence, cword, ctitle |
| Name | first, last, name, cfirst, clast, cname |
| Web | url, domain, email, ip, tld |
| Address | area, region |
| Helper | capitalize, upper, lower, pick, shuffle |
| Miscellaneous | guid, id |

**扩展**

Mock.Random 中的方法与数据模板的 @占位符 一一对应，在需要时还可以为 Mock.Random 扩展方法，然后在数据模板中通过 @扩展方法 引用。例如：
\`\`\`js
Random.extend({
    constellation: function(date) {
        var constellations = ['白羊座', '金牛座', '双子座', '巨蟹座', '狮子座', '处女座', '天秤座', '天蝎座', '射手座', '摩羯座', '水瓶座', '双鱼座']
        return this.pick(constellations)
    }
})
Random.constellation()
// => "水瓶座"
Mock.mock('@CONSTELLATION')
// => "天蝎座"
Mock.mock({
    constellation: '@CONSTELLATION'
})
// => { constellation: "射手座" }
\`\`\`

### 1. 基本类型Basic

#### 1.1. boolean

\`Random.boolean( min?, max?, current? )\`：随机生成一个布尔值，值为 true 的概率是 min / (min + max)，值为 false 的概率是 max / (min + max)。
\`\`\`js
Mock.mock('@boolean')
// => false
\`\`\`
#### 1.2. natural

\`Random.natural( min?, max? )\`：随机生成一个大于等于 0 的整数，整数部分大于等于 min，小于等于 max。

\`\`\`js
Mock.mock('@natural')
// => 1234
\`\`\`
#### 1.3. integer

\`Random.integer( min?, max? )\`：随机生成一个整数，整数部分大于等于 min，小于等于 max。

\`\`\`js
Mock.mock('@integer')
// => 1234
\`\`\`

#### 1.4. float
\`Random.float( min?, max?, dmin?, dmax? )\`：随机生成一个浮点数，整数部分大于等于 min，小于等于 max，小数部分保留 dmin 到 dmax 位。
\`\`\`js
Mock.mock('@float')
// => 1234.1234
\`\`\`
#### 1.5. character
\`Random.character( pool? )\`：随机生成一个字符，pool 为字符池，如果传入了 'lower' 或 'upper'、'number'、'symbol'，表示从内置的字符池从选取：
\`\`\`json
{
    lower: "abcdefghijklmnopqrstuvwxyz",
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    number: "0123456789",
    symbol: "!@#$%^&*()[]"
}
\`\`\`
\`\`\`js
Mock.mock('@character')
// => "a"
\`\`\`
#### 1.6. string
\`Random.string( pool?, min?, max? )\`：随机生成一个字符串，pool 为字符池，如果传入了 'lower' 或 'upper'、'number'、'symbol'，表示从内置的字符池从选取。min、max 表示字符串的长度。
\`\`\`js
Mock.mock('@string')
// => "a"
\`\`\`

#### 1.7. range
\`Random.range( start?, stop, step? )\`：随机生成一个数组，数组元素从 start 到 stop，步长为 step。
- Random.range( stop )
- Random.range( start, stop )
- Random.range( start, stop, step )
\`\`\`js
Mock.mock('@range')
// => [1, 2, 3]
\`\`\`
### 2. 日期Date

#### 2.1. date
\`Random.date( format? )\`：随机生成一个日期，format 为日期格式，默认值为\`yyyy-MM-dd\`
\`\`\`js
Mock.mock('@date')
// => "2017-01-01"
\`\`\`

日期格式：
| 格式 | 说明 | 示例 |
| --- | --- | --- |
| yyyy | 完整的年份数字表示，4位 | 1999 或 2003 |
| yy | 年份的两位数字表示 | 99 或 03 |
| y | 年份的两位数字表示 | 99 或 03 |
| MM | 月份的数字表示，带前导零 | 01 到 12 |
| M | 月份的数字表示，不带前导零 | 1 到 12 |
| dd | 月份中的日期，2位数字，带前导零 | 01 到 31 |
| d | 月份中的日期，不带前导零 | 1 到 31 |
| HH | 24小时制的小时表示，带前导零 | 00 到 23 |
| H | 24小时制的小时表示，不带前导零 | 0 到 23 |
| hh | 12小时制的小时表示，不带前导零 | 1 到 12 |
| h | 12小时制的小时表示，带前导零 | 01 到 12 |
| mm | 分钟，带前导零 | 00 到 59 |
| m | 分钟，不带前导零 | 0 到 59 |
| ss | 秒，带前导零 | 00 到 59 |
| s | 秒，不带前导零 | 0 到 59 |
| SS | 毫秒，带前导零 | 000 到 999 |
| S | 毫秒，不带前导零 | 0 到 999 |
| A | 大写的上午和下午标识 | AM 或 PM |
| a | 小写的上午和下午标识 | am 或 pm |
| T | 自1970-1-1 00:00:00 UTC以来的毫秒数 | 759883437303 |

#### 2.2. time

\`Random.time( format? )\`：随机生成一个时间，format 为时间格式，默认值为\`HH:mm:ss\`
\`\`\`js
Random.time()
// => "00:14:47"
Random.time('A HH:mm:ss')
// => "PM 20:47:37"
Random.time('a HH:mm:ss')
// => "pm 17:40:00"
Random.time('HH:mm:ss')
// => "03:57:53"
Random.time('H:m:s')
// => "3:5:13"
\`\`\`

#### 2.3. datetime

\`Random.datetime( format? )\`：随机生成一个日期和时间，format 为日期时间格式，默认值为\`yyyy-MM-dd HH:mm:ss\`

\`\`\`js
Random.datetime()
// => "1977-11-17 03:50:15"
Random.datetime('yyyy-MM-dd A HH:mm:ss')
// => "1976-04-24 AM 03:48:25"
Random.datetime('yy-MM-dd a HH:mm:ss')
// => "73-01-18 pm 22:12:32"
Random.datetime('y-MM-dd HH:mm:ss')
// => "79-06-24 04:45:16"
Random.datetime('y-M-d H:m:s')
// => "02-4-23 2:49:40"
\`\`\`

#### 2.4. now

- Ranndom.now( unit, format )
- Ranndom.now()
- Ranndom.now( format )
- Ranndom.now( unit )

\`Random.now( format? )\`：随机生成一个当前日期和时间

- format（可选），为日期时间格式，默认值为\`yyyy-MM-dd HH:mm:ss\`
- unit（可选），表示时间单位，用于对当前日期和时间进行格式化。可选值有：year、month、week、day、hour、minute、second、week，默认不会格式化。

\`\`\`js
Random.now()
// => "2014-04-29 20:08:38 "
Random.now('day', 'yyyy-MM-dd HH:mm:ss SS')
// => "2014-04-29 00:00:00 000"
Random.now('day')
// => "2014-04-29 00:00:00 "
Random.now('yyyy-MM-dd HH:mm:ss SS')
// => "2014-04-29 20:08:38 157"

Random.now('year')
// => "2014-01-01 00:00:00"
Random.now('month')
// => "2014-04-01 00:00:00"
Random.now('week')
// => "2014-04-27 00:00:00"
Random.now('day')
// => "2014-04-29 00:00:00"
Random.now('hour')
// => "2014-04-29 20:00:00"
Random.now('minute')
// => "2014-04-29 20:08:00"
Random.now('second')
// => "2014-04-29 20:08:38"
\`\`\`

其它格式还有Image、Color、Text、Name、Web、Address、Helper、Miscellaneous。详细可以查看官方文档：

[https://github.com/nuysoft/Mock/wiki](https://github.com/nuysoft/Mock/wiki)
`,readingMinutes:15},{title:`Vue项目Axios集成Mock数据`,date:`2025-03-13`,path:`/posts/frontend/vue-axios-mock`,category:`前端开发`,categorySlug:`frontend`,tags:[`Vue`],summary:`Vue项目中axios请求中集成Mock数据`,content:`
本方案推荐使用\`axios-mock-adapter\`组件：

## 一、 安装

\`\`\`bash
npm install axios --save
npm install mockjs
npm install axios-mock-adapter --save-dev
\`\`\`
> 注意：\`axios\`和\`axios-mock-adapter\`版本要一致
> 
> axios-mock-adapter：[https://www.npmjs.com/package/axios-mock-adapter](https://www.npmjs.com/package/axios-mock-adapter)
> 
> mock：[http://mockjs.com/](http://mockjs.com/)
## 二、应用案例

- mock方法放在一个或多个文件中，比如use.js、article.js等
- 必须要实例化axios，否则会报错，实例化axios后，mock实例化时需要传入axios实例
- 导出mock方法，在业务中使用

#### 1. 创建Mock方法
获取用户信息示例：
\`\`\`js
// src/mock/index.js
import axios from 'axios'
import Mock from "mockjs";
import MockAdapter from 'axios-mock-adapter'
// 创建axios实例
const instance = axios.create();// 这一步很重要
// 创建mock实例
const mock = new MockAdapter(instance)

// 模拟GET请求（固定数据）
mock.onGet('/user').reply(200, {
  id: 1,
  username: 'admin'
})
// 模拟GET请求（随机数据）
mock.onGet('/user').reply(200, Mock.mock({
  id: '@id',
  username: '@name'
}))
// 使用axios请求mock并导出结果
export const getUser = () => {
  return instance.get('/user');
}
\`\`\`
获取文章信息示例：
\`\`\`js
// src/mock/article.js
import axios from 'axios'
import MockAdapter from 'axios-mock-adapter'
// 创建axios实例
const instance = axios.create();// 这一步很重要
// 创建mock实例
const mock = new MockAdapter(instance)
// 模拟GET请求
mock.onGet('/article').reply(200, {
  id: 1,
  title: '文章标题'
})
// 使用axios请求mock并导出结果
export const getArticle = () => {
  return instance.get('/article');
}
\`\`\`

#### 2. 业务中使用
\`\`\`js
// Use.vue
import { getUser } from '@/mock/index'
import { getArticle } from '@/mock/article'
// 调用mock方法
getUser().then(res => {
  console.log(res.data)
})
getArticle().then(res => {
  console.log(res.data)
})
\`\`\`
## 三、Axios-Mock-Adapter使用详情

#### 模拟GET请求

\`\`\`js
import axios from 'axios'
import MockAdapter from 'axios-mock-adapter'

// 创建mock实例
const mock = new MockAdapter(axios)

// 模拟GET请求
// 相应参数包括状态码和返回数据，也可以有Headers
mock.onGet('/user').reply(200, {
  id: 1,
  username: 'admin'
})

// 业务中使用
axios.get('/user').then(res => {
  console.log(res.data)
})
\`\`\`

#### 模拟POST请求

\`\`\`js
import axios from 'axios'
import MockAdapter from 'axios-mock-adapter'

// 创建mock实例
const mock = new MockAdapter(axios)
// 模拟POST请求
// 可以添加请求参数：params
// 相应参数包括状态码和返回数据，也可以有Headers
mock.onPost('/user',{params:{name:"admin"}}).reply(200, {
  id: 1,
  username: 'admin'
})

// 业务中使用
axios.post('/user',{name:"admin"}).then(res => {
  console.log(res.data)
})
\`\`\`

#### reply常用参数

\`\`\`js
mock.onGet("/users").reply(function (config) {
  // \`config\` 是axios配置，包含URL等内容
  // 返回[status，data，header]形式的数组
  return [
    200,
    {
      users: [{ id: 1, name: "John Smith" }],
    },
  ];
});

// 模拟重定向
mock.onPost("/foo").reply(function (config) {
  return axios.get("/bar");
});

// 正则
mock.onGet(/\\/users\\/\\d+/).reply(function (config) {
  // 实际ID可以从config.url中获取
  return [200, {}];
});

// 正则中添加变量
const usersUri = "/users";
const url = new RegExp(\`\${usersUri}/*\`);
mock.onGet(url).reply(200, users);

// 模拟错误
mock.onPost().reply(500);

// 链式
mock.onGet("/users").reply(200, users).onGet("/posts").reply(200, posts);

// replyOnce()
mock..onGet("/users").replyOnce(200, users); //只相应一次后，执行mock.resetHandlers()，删除请求
mock..onGet("/users")..replyOnce(500); //只相应一次后，再次请求就会返回500

// 模拟 GET, POST, PUT, DELETE, PATCH, HEAD, OPTIONS 等任何请求
mock.onAny("/foo").reply(200);

// 允许特定请求，其它返回500
mock.onGet("/foo").reply(200).onAny().reply(500);

// 允许特定st请求，其它直接通过，passThrough()
mock.onGet("/foo").reply(200).onPut("/bar", { xyz: "abc" }).reply(204).onAny().passThrough();

// 未命中的所有请求都添加passThrough()
const mock = new MockAdapter(axios,{ onNoMatch: "passthrough" })
mock.onAny("/foo").reply(200); // 未命中的会直接通过，不会返回500

// 未命中的所有请求都添加异常
const mock = new MockAdapter(axios,{ onNoMatch: "throwException" })

// 模拟请求参数数据
mock.onPut("/product", { id: 4, name: "foo" }).reply(204);
\`\`\`

#### 补充说明

\`\`\`js
// 请求时传递参数
mock.onPost('/user',{params:{name:"admin"}}).reply(200, {
  id: 1,
  username: 'admin'
})

// 全部请求延迟相应
const mock = new MockAdapter(axios, { delayResponse: 2000 })

// 单个延迟响应
mock.onGet('/user').delay(2000).reply(200, {})

// 恢复原始行为
mock.restore()
//reset与restore的不同之处在于restore完全删除了axios实例中的mocking，而reset只删除了所有通过onGet、onPost等添加的mock处理程序，但保留了mocking。
// 重置所有请求
mock.reset()

// 重置已注册的请求
mock.resetHandlers()
// 重置已注册请求和历史
mock.resetHistory()

// 模拟网络错误
mock.onGet('/user').networkError()

// 模拟一次错误
mock.onGet('/user').networkErrorOnce()

// 模拟网络超时
mock.onGet("/users").timeout();

// 模拟一次超时
mock.onGet("/users").timeoutOnce();
\`\`\`
`,readingMinutes:10},{title:`Springboot：Lombok`,date:`2025-03-12`,path:`/posts/backend/springboot-lombok`,category:`后端开发`,categorySlug:`backend`,tags:[`Springboot`],summary:`Springboot集成Lombok，简化代码`,content:`
## 简介
Lombok 是一个 Java 库，它可以自动插入编辑器和构建工具中，简化 Java 代码的编写。
Lombok 提供了一系列注解，用于自动生成 getter、setter、构造函数、toString 方法等，从而减少了代码量，提高了代码的可读性和可维护性。

## 安装
\`\`\`xml
<dependency>
    <groupId>org.projectlombok</groupId>
    <artifactId>lombok</artifactId>
    <version>1.18.28</version>
</dependency>
\`\`\`
## 常用注解
| 注解名 | 作用 |
| --- | --- |
| @Data | 自动生成 getter、setter、toString、equals、hashCode 方法 |
| @Getter | 自动生成 getter 方法 |
| @Setter | 自动生成 setter 方法 |
| @ToString | 自动生成 toString 方法 |
| @EqualsAndHashCode | 自动生成 equals 和 hashCode 方法 |
| @NoArgsConstructor | 自动生成无参构造函数 |
| @AllArgsConstructor | 自动生成全参构造函数 |

## 全部注解

#### @Data
@Data注解是一个非常强大的综合注解，它等价于同时使用@ToString、@EqualsAndHashCode、@Getter、@Setter和@RequiredArgsConstructor。使用@Data可以大大简化代码，减少样板代码的编写。
\`\`\`java
import lombok.Data;
@Data
public class Person {
    private String name;
    private int age;
}
\`\`\`
#### @Getter和@Setter

**1. 放置位置的灵活性**

放在类上边：为所有属性生成getter和setter方法
\`\`\`java
@Getter
@Setter
public class Person {
    private String name;
    private int age;
}
\`\`\`
放在属性上边：为该属性生成getter和setter方法
\`\`\`java
public class Person {
    @Getter
    @Setter
    private String name;
    private int age;
}
\`\`\`
**2. 控制生成的方法的行为**
@Getter(lazy=true)：延迟加载，只有在第一次调用getter方法时才会生成getter方法，通常用于性能优化，避免在对象创建时进行不必要的初始化操作。
\`\`\`java
public class Person {
    @Getter(lazy=true)
    private final String name = "John";
}
\`\`\`
@Setter(AccessLevel.PROTECTED)：设置setter方法的访问级别为protected
\`\`\`java
public class Person {
    @Setter(AccessLevel.PROTECTED)
    private String name;
}
\`\`\`
AccessLevel的可选值包括：

- PUBLIC：生成public方法（默认值）。
- PACKAGE：生成无访问修饰符的方法（即包级私有）。
- PROTECTED：生成protected方法。
- PRIVATE：生成private方法。
- MODULE：仅限模块内使用（与PACKAGE类似）。
- NONE：不生成对应的方法，适合排除某些字段。

@Getter(onMethod=@_(@JsonIgnore))：在生成的getter方法上添加注解@JsonIgnore，用于忽略序列化。
\`\`\`java
public class Person {
    @Getter(onMethod=@_(@JsonIgnore))
    private String name; 
}
\`\`\`
@Setter(onParam=@_(@NonNull))：在生成的setter方法的参数上添加注解@NonNull，用于校验参数非空。
\`\`\`java
public class Person {
    @Setter(onParam=@_(@NonNull))
    private String name;
}
\`\`\`

#### @ToString

@ToString(exclude="name")：排除name属性，不生成对应的getter方法。
\`\`\`java
@ToString(exclude="name")
public class Person {
    private String name;
    private int age;
}
\`\`\`
@ToString(of="name")：只包含name属性，只生成对应的getter方法。
\`\`\`java
@ToString(of="name")
public class Person {
    private String name;
    private int age;
}
\`\`\`
@ToString(includeFieldNames=true)：包含属性名，生成的toString方法中包含属性名。如果设置为false，则只打印字段值。
\`\`\`java
@ToString(includeFieldNames=true)
public class Person {
    private String name;
    private int age;
}
\`\`\`
@ToString(callSuper=true)：调用父类的toString方法。
\`\`\`java
@ToString(callSuper=true)
public class Student extends Person {
    private String school;
}
\`\`\`
@ToString(doNotUseGetters=true)：默认情况下，生成的toString方法会尽可能使用getter方法获取字段值。如果字段没有getter方法，则直接访问字段。可以通过设置doNotUseGetters = true关闭这个功能。
\`\`\`java
@ToString(doNotUseGetters=true)
public class Person {
    private String name;
    private int age;
}
\`\`\`
@ToString(onlyExplicitlyIncluded=true)：开启后，将只为字段或getter方法上添加了@ToString.Include注解的属性生成toString方法，类似于“白名单”模式。
\`\`\`java
@ToString(onlyExplicitlyIncluded=true)
public class Person {
    @ToString.Include
    private String name;
    private int age;
}
\`\`\`
#### @EqualsAndHashCode

@EqualsAndHashCode 注解用于自动生成equals和hashCode方法。

\`\`\`java
@EqualsAndHashCode
public class Person {
    private String name;
    private int age;
}
\`\`\`
@EqualsAndHashCode(exclude="name")：排除某些字段，使其不被包含在equals和hashCode方法中。
\`\`\`java
@EqualsAndHashCode(exclude="name")
public class Person {
    private String name;
    private int age;
}
\`\`\`
@EqualsAndHashCode(of="name")：指定哪些字段需要包含在equals和hashCode方法中。默认情况下，所有 非静态字段 都会被包含。
\`\`\`java
@EqualsAndHashCode(of="name")
public class Person {
    private String name;
    private int age;
}
\`\`\`
@EqualsAndHashCode(callSuper=true)：调用父类的equals和hashCode方法。默认值为false。
\`\`\`java
@EqualsAndHashCode(callSuper=true)
public class Student extends Person {
    private String school;
}
\`\`\`
@EqualsAndHashCode(doNotUseGetters=true)：默认情况下，生成的equals和hashCode方法会尽可能使用getter方法获取字段值。如果字段没有getter方法，则直接访问字段。可以通过设置doNotUseGetters = true关闭这个功能。
\`\`\`java
@EqualsAndHashCode(doNotUseGetters=true)
public class Person {
    private String name;
    private int age;
}
\`\`\`
#### 生成构造函数

#### @NoArgsConstructor：

注解用于生成一个无参构造函数。默认情况下，如果类中存在final类型的字段，Lombok不会生成无参构造函数，因为final字段必须在构造函数中初始化。不过，可以通过force属性强制生成无参构造函数，此时Lombok会将所有字段初始化为默认值（例如，int类型初始化为0，String类型初始化为null）。

\`\`\`java
@NoArgsConstructor
// @NoArgsConstructor(force = true)
public class Person {
    private String name;
    private int age;
}
\`\`\`
#### @AllArgsConstructor：

注解用于生成一个包含所有字段的构造函数。此外，还可以通过staticName属性将构造函数转换为静态工厂方法，让代码更加优雅。

\`\`\`java
@AllArgsConstructor
public class Person {
    private String name;
    private int age;
}
\`\`\`
\`\`\`java
@AllArgsConstructor(staticName = "with")
public class Account {
    private String name;
    private int age;
    private int id;
}
// 生成代码：
public class Account {
    private String name;
    private int age;
    private int id;

    public Account(String name, int age, int id) {
        this.name = name;
        this.age = age;
        this.id = id;
    }

    public static Account with(String name, int age, int id) {
        return new Account(name, age, id);
    }
}
// 调用：
Account account = Account.with("小明", 18, 1);
\`\`\`
#### @RequiredArgsConstructor：
注解用于生成一个构造函数，该构造函数包含所有final字段和标记为@NonNull的字段。这非常适合在需要确保某些字段在创建对象时必须被初始化的场景中使用。
\`\`\`java
@RequiredArgsConstructor
public class Person {
    @NonNull
    private String name;
    private final int age;
    private String address; // 非final字段和非NonNll，不会被包含在构造函数中
}
\`\`\`
#### @Builder：生成一个带有Builder模式的构造函数
\`\`\`java
@Builder
public class Person {
    private String name;
    private int age;
}

// 试用Builder模式创建对象：
Person person = Person.builder()
        .name("John")
        .age(25)
        .build();
\`\`\`
builderMethodName：设置生成的builder方法的名称。默认为builder。
\`\`\`java
@Builder(builderMethodName = "create")
public class Person {
    private String name;
    private int age;
}
// 试用Builder模式创建对象：
Person person = Person.create()
       .name("John")
       .age(25)
       .build();
\`\`\`
buildMethodName：设置生成的build方法的名称。默认为build。
\`\`\`java
@Builder(buildMethodName = "createPerson")
public class Person {
    private String name;
    private int age;
}
// 试用Builder模式创建对象：
Person person = Person.builder()
      .name("John")
      .age(25)
      .createPerson();
\`\`\`
toBuilder：设置是否生成toBuilder方法，用来修改某个字段。默认为false。
\`\`\`java
@Builder(toBuilder = true)
public class Person {
    private String name;
    private int age;
}
// 试用Builder模式创建对象：
Person person = Person.builder()
     .name("John")
     .age(25)
     .build();
// 调用toBuilder方法：
Person newPerson = person.toBuilder()
    .age(30)
    .build();
\`\`\` 
setterPrefix：设置生成的setter方法的前缀。默认为set。
\`\`\`java
@Builder(setterPrefix = "set")
public class Person {
    private String name;
    private int age;
}
// 试用Builder模式创建对象：
Person person = Person.builder()
    .setName("John")
    .setAge(25)
    .build();
\`\`\`

#### val和var：类型推断

\`\`\`java
import java.util.ArrayList;
import java.util.HashMap;
import lombok.val;

public class ValExample {
  public String example() {
    val example = new ArrayList<String>();
    example.add("Hello, World!");
    val foo = example.get(0);
    return foo.toLowerCase();
  }
  
  public void example2() {
    val map = new HashMap<Integer, String>();
    map.put(0, "zero");
    map.put(5, "five");
    for (val entry : map.entrySet()) {
      System.out.printf("%d: %s\\n", entry.getKey(), entry.getValue());
    }
  }
}
\`\`\`

var：用于局部变量的类型推断，变量可以被重新赋值。
\`\`\`java
var list = new ArrayList<String>();
list = new LinkedList<String>(); // 可以重新赋值
\`\`\`
val：用于局部变量的类型推断，变量不可被重新赋值，类似于final。
\`\`\`java
val list = new ArrayList<String>();
// list = new LinkedList<String>(); // 错误：不能重新赋值
\`\`\`

#### @NotNull：非空检查
\`\`\`java
import lombok.NonNull;
public class NotNullExample {
  public void example(@NonNull String name) {
    System.out.println("Hello, " + name + "!");
  }
}
\`\`\`

#### @Cleanup：自动关闭资源
\`\`\`java
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import lombok.Cleanup;
public class CleanupExample {
  public void copyFile(String src, String dest) throws IOException {
    @Cleanup FileInputStream in = new FileInputStream(src);
    @Cleanup FileOutputStream out = new FileOutputStream(dest);
    byte[] buffer = new byte[1024];
    int length;
    while ((length = in.read(buffer)) != -1) {
      out.write(buffer, 0, length);
    } 
  } 
}
\`\`\`
对比原生写法：
\`\`\`java

import java.io.*;

public class CleanupExample {
  public static void main(String[] args) throws IOException {
    InputStream in = new FileInputStream(args[0]);
    try {
      OutputStream out = new FileOutputStream(args[1]);
      try {
        byte[] b = new byte[10000];
        while (true) {
          int r = in.read(b);
          if (r == -1) break;
          out.write(b, 0, r);
        }
      } finally {
        if (out != null) {
          out.close();
        }
      }
    } finally {
      if (in != null) {
        in.close();
      }
    }
  }
}
\`\`\`
#### @SneakyThrows：自动抛出异常
\`\`\`java
import lombok.SneakyThrows;

@SneakyThrows
public static void main(String[] args) {
    @Cleanup InputStream inputStream = new FileInputStream("test.txt");
    byte[] bytes = inputStream.readAllBytes();
    System.out.println(new String(bytes));
}
\`\`\`
对比原生写法：
\`\`\`java
public static void main(String[] args) throws IOException {
    @Cleanup InputStream inputStream = new FileInputStream("test.txt");
    byte[] bytes = inputStream.readAllBytes();
    System.out.println(new String(bytes));
}
\`\`\`

#### @Value
@Value注解是一个非常强大的注解，它可以自动生成一个不可变类，即所有字段都是final的，并且提供了getter方法，但没有setter方法。
\`\`\`java
@Value
public class Person {
    private String name;
    private int age;
}
\`\`\`
#### @Synchronized
在多线程编程中，同步是一个重要的问题，@Synchronized注解用于生成一个同步方法，即使用synchronized关键字修饰方法。
\`\`\`java
@Synchronized
public void increment() {
    count++;
}
@Synchronized("lock")
public void decrement() {
    count--;
}

private final Object lock = new Object();
\`\`\`
- @Synchronized注解只能用于方法。
- 如果需要更复杂的同步逻辑，建议使用java.util.concurrent包中的工具类。

#### @Locked
@Locked注解用于生成一个同步块，即使用synchronized关键字修饰代码块。
\`\`\`java
@Locked("lock")
public void increment() {
    synchronized (lock) {
        count++;
    }
}

private int value = 0;

@Locked.Read
public int getValue() {
return value;
}

@Locked.Write
public void setValue(int newValue) {
value = newValue;
}
\`\`\`

#### @With
@With注解用于生成一个带有指定字段的拷贝方法。
\`\`\`java
@With
public class Person {
    private String name;
    private int age;
}

// 生成代码：
public class Person {
    private String name;
    private int age;
    public Person withName(String name) {
        return new Person(name, this.age);
    }
    public Person withAge(int age) {
        return new Person(this.name, age);
    }
}
\`\`\`

#### @Log 和 @Slf4j

Lombok提供了多种日志注解，如@Log、@Slf4j等注解用于生成一个日志对象，即使用java.util.logging.Logger或java.util.logging.Level类记录日志。
\`\`\`java
@Log
//@Slf4j
public class Person {
    public void sayHello() {
        log.info("Hello, world!");
    }
}
\`\`\`

#### @Accessors

@Accessors注解用于控制生成的getter和setter方法的行为。

chain：设置是否生成链式调用。默认为false。
\`\`\`java
@Accessors(chain = true) // 启用链式调用
public class Person {
    private String name;
    private int age;
}
// 生成代码：   
public class Person {
    private String name;
    private int age;
    public Person setName(String name) {
        this.name = name;
        return this;
    }
    public Person setAge(int age) {
        this.age = age;
        return this;
    }
}
// 使用链式调用：
Person person = new Person().setName("John").setAge(25);
\`\`\`

fluent：设置是否生成fluent风格的getter和setter方法。默认为false。访问器方法将直接以字段名命名，而不是使用get或set前缀。
\`\`\`java
@Accessors(fluent = true)
public class Person {
    private String name;
    private int age;
}
// 生成代码：
public class Person {
    private String name;
    private int age;
    public String getName() {
        return name;
    }
    public Person setName(String name) {
        this.name = name;
        return this;
    }
    public int getAge() {
        return age;
    }
    public Person setAge(int age) {
      
    }
}
// 使用fluent风格的调用：
Person person = new Person().name("John").age(25);
\`\`\`
prefix：设置生成的getter和setter方法的前缀。默认为空字符串。
\`\`\`java
@Accessors(prefix = "m")
public class Person {
    private String name;
    private int age;
}
// 生成代码：
public class Person {
    private String name;
    private int age;
    public String mName() {
        return name;
    }
    public Person mName(String name) {
        this.name = name;
        return this;
    }
    public int mAge() {
        return age;
    }
    public Person mAge(int age) {
        this.age = age;
        return this;
    }
}
// 使用fluent风格的调用：
Person person = new Person().mName("John").mAge(25);
\`\`\`
makeFinal：设置是否生成final字段的getter方法。默认为false。如果设置为true，则生成的getter和setter方法将被标记为final，从而防止子类覆盖这些方法。
\`\`\`java
@Accessors(makeFinal = true)
public class Person {
    private String name;
    private int age;
}
// 生成代码：
public class Person {
    private final String name;
    private final int age;
    public String getName() {
        return name;
    }
    public int getAge() {
        return age;
    }
}
// 使用fluent风格的调用：
Person person = new Person().name("John").age(25);
\`\`\`
官网：[https://projectlombok.org/](https://projectlombok.org/)

参考：[https://juejin.cn/post/7470102625956413467](https://juejin.cn/post/7470102625956413467)
`,readingMinutes:27},{title:`Springboot：输出嵌套数据`,date:`2025-03-11`,path:`/posts/backend/springboot-nested-data`,category:`后端开发`,categorySlug:`backend`,tags:[`Springboot`],summary:`Springboot将查询结果，按照parent或者child的关系，输出嵌套数据`,content:`
## 实体类
\`\`\`java
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Entity
@TableName("t_article")
public class Article {
    private Long id;
    private String title;
    private String content;
    private Long parentId;
}
\`\`\`

## DTO类
\`\`\`java
@Data
public class ArticleDTO {
    private Long id;
    private String title;
    private String content;
    private List<ArticleDTO> children;//这是重点
}
\`\`\`

## Service类
\`\`\`java
public interface ArticleService {
    List<ArticleDTO> getArticleList();
}
\`\`\`
## ServiceImpl类
\`\`\`java
@Service
public class ArticleServiceImpl implements ArticleService {
    @Autowired
    private ArticleMapper articleMapper;
    @Override
    public List<ArticleDTO> getArticleList() {
        // 查询所有文章
        List<Article> articles = ArticleRepository.searchQuery();
        Map<String, ArticleResDto> articleMap = new HashMap<>();
        List<ArticleResDto> rootArticles = new ArrayList<>();
        
        // 遍历所有文章，将其转换为ArticleResDto对象，并存储在articleMap中
        // 这一步很重要，否则下一步for循环可能无法找到父节点导致数据丢失
        for (Article article : articles) {
            ArticleResDto articleResDto = new ArticleResDto();
            //将文章属性复制到文章DTO对象中对应属性中（两边属性字段必须相同，不相同的可以单独通过set方法赋值）
            BeanUtils.copyProperties(article, articleResDto);
            articleMap.put(article.getCode(), articleResDto);
        }
        // 遍历所有文章，将其转换为ArticleResDto对象，并存储在rootArticles中
        for (Article article : articles) {
            // 从articleMap中获取对应的ArticleResDto对象
            ArticleResDto articleResDto = articleMap.get(article.getCode());
            // 如果该文章的parent为0，则将其作为根节点存储在rootArticles中
            if (article.getParent().equals("0")) {
                rootArticles.add(articleResDto);
            } else {
                // 如果该文章的parent不为0，则将其作为子节点存储在对应的父节点的children中
                ArticleResDto parentarticle = articleMap.get(article.getParent());
                if (parentarticle != null) {
                    // 如果父节点的children为null，则创建一个新的List对象
                    if (parentarticle.getChildren() == null) {
                        parentarticle.setChildren(new ArrayList<>());
                    }
                    parentarticle.getChildren().add(articleResDto);
                }
            }
        }
        return rootArticles;
    }
    // 返回顶级文章列表
    /**
     * 输出结果：
     * [
     *     {
     *         "id": 1,
     *         "title": "文章1",
     *         "content": "文章1的内容",
     *         "children": [
     *             {
     *                 "id": 2,
     *                 "title": "文章2",
     *                 "content": "文章2的内容",
     *                 "children": []
     *             }
     *         ]
     *     }
     * ]
     */
    return articleDTOs;
}
\`\`\`

> BeanUtils.copyProperties(article, articleDTO);将文章属性复制到文章DTO对象中对应属性中
>
> - BeanUtils.copyProperties 不会复制静态字段、final 字段以及没有 getter/setter 方法的字段。
> - 如果需要排除某些属性不进行复制，可以使用 BeanUtils.copyProperties 的第三个参数指定要忽略的属性名数组。
> 
> 当然也可以使用geter/setter方法进行复制，比如：articleDTO.setName(article.getName());逐个复制每个属性
>
`,readingMinutes:5},{title:`Spring Data JPA`,date:`2025-03-10`,path:`/posts/backend/spring-data-jpa`,category:`后端开发`,categorySlug:`backend`,tags:[`Springboot`],summary:`Springboot集成SpringDataJPA`,content:`
## 第一步：

maven中添加JPA依赖

\`\`\`xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>
\`\`\`
## 第二步（可选）：

安装IDEA插件 JPA Buddy，可以自动生成Entity实体类和Repository仓库接口


## 第三步：

创建数据表，比如：
\`\`\`sql
CREATE TABLE \`user\` (
  \`id\` int(11) NOT NULL AUTO_INCREMENT,
  \`name\` varchar(255) DEFAULT NULL,
  \`password\` varchar(255) DEFAULT NULL,
  \`age\` int(11) DEFAULT NULL,
  \`created_time\` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (\`id\`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4;
\`\`\`

## 第四步：

创建数据表对应实体类

项目下边创建entity软件包（文件夹）

方法1（推荐）：通过JPA Buddy插件创建，在entity上右键→新建→来自数据库的JPA实体，下边选择对应的数据表和字段，点击确认，就可以自动在entity下边创建对应的实体类了

方法2：手动创建

注解说明：
> @Data 注解为 lombok 注解，会自动为该类添加 getter/setter 方法。
> @Entity 和 @Table 注解都是 JDK 1.5 以后引入的元数据注解，遵循 JPA 规范中定义的查询语言 JPQL，类似 SQL 语法，适用于 Java 类。
> @Entity 表明该类是一个实体类，默认使用 ORM 规则，即类名为数据库表名，类中的字段名为数据库表中的字段名。
> @Table 注解是非必选项，它的优先级高于 @Entity 注解，比如说 @Entity(name="user") 和 @Table(name="users") 同时存在的话，对应的表名为 users。
> @Id 表名该字段为主键字段，当声明了 @Entity 注解，@Id 就必须也得声明。

示例：
\`\`\`java
@Data
@Entity
@Table(name = "user")
public class User {
    @Id
    @Column(name = "id", nullable = false)
    private Integer id;

    @Column(name = "name", nullable = false, length = 10)
    private String name;

    @Column(name = "password", nullable = false, length = 10)
    private String password;

    @Column(name = "age", nullable = false)
    private Integer age;

    // 省略 getter/setter
}
\`\`\`
> 说明：如果数据库中有创建日期，已经设置了CURRENT_TIMESTAMP，则在程序中无需任何操作，实体类也不增加，如果增加了需要注意Data()方法获取的时间必须转化为本地时间

**特殊需求说明：**
如果想让自增ID拼接前缀生成新的字段，比如：
\`\`\`java
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id", nullable = false)
    private Integer id;

    @Column(name = "code", nullable = false, length = 10)
    private String code;

    @PrePersist
    public void prePersist() {
        this.code = "user_" + id;
    }
}
\`\`\`
> @GeneratedValue(strategy = GenerationType.IDENTITY) 注解表示该字段为自增ID，@PrePersist 注解表示在保存实体之前执行该方法，将 code 字段的值设置为 user_id，其中 id 为自增ID。

## 第五步：
创建仓库接口

创建仓库（Repository），现在项目下边创建repository软件包，然后创建对应表的仓库

方法1（推荐）：通过JPA Buddy插件创建，在repository软件包上右键→新建→新建Spring Data仓库，实体类选择刚才创建好的实体类，名称为表名首字母大写加Repository，父项默认即可，标准API规范可选，软件包默认刚才创建好的repository软件包，然后点击确认

放法2：手动创建

示例：
\`\`\`java
public interface UserRepository extends JpaRepository<User, Integer> {
    //这里可以定义非系统的查询方法，比如
    User findByName(String name);
}
\`\`\`

## 第六步：

创建服务类接口

路径：项目/service/表名首字母大写加Service，新建为接口interface，然后创建对应的查询方法，比如：
\`\`\`java
public interface UserService {
    User findById(Integer id);//查询单个
    List<User> findAll();//查询全部
    User save(User user);//保存或更新
    void delete(Integer id);//删除
}
\`\`\`
2、创建服务类接口实现类

路径：项目/service/impl/表名首字母大写加ServiceImpl，新建为类class，并implements上边的服务接口，比如：
\`\`\`java
@Service //注解为Service
public class UserServiceImpl implements UserService{
    @Resource
    private UserRepository userRepository;//映射仓库
    
    //重写服务接口的方法，并具体实现

    @Override
    public User findById(Integer id) {
        return userRepository.getById(id);
    }

    @Override
    public List<User> findAll() {
        return userRepository.findAll();
    }

    @Override
    public User save(User user) {
        /*查重 findByName方法必须现在userRepository中定义*/
        Object existUser = userRepository.findByName(user.getName());
        if (existUser != null) {
            throw new RuntimeException("名称不能重复！");
        }
        /*生成uid*/
        user.setUid(UUID.randomUUID().toString());
        /*格式校验，需要用到hutool的Validator方法，比如：
        Validator.isMobile(account.getPhone())*/
        /*保存*/
        return userRepository.save(user);
    }

    @Override
    public void delete(Integer id) {
        //系统默认的deleteById方法是硬删除
        userRepository.deleteById(id);
        //如果想要软删除，则需要在数据表中新建一个表示删除状态的字段
        //跟其他字段一样即可，如果想软删除，则直接用更新方法更新该字段即可
    }
}
\`\`\`
> @Service 注解用在服务层，和 @Component 注解作用类似（通用注解），Spring Boot 会自动扫描该类注解注解的类，并把它们假如到 Spring 容器中。
>@Resource 和 @Autowired 注解都是用来自动装配对象的，可以用在字段上，也可以用在 setter 方法上。@Autowired 是 Spring 提供的注解，@Resource 是 Java 提供的注解，也就是说，如果项目没有使用 Spring 框架而是 JFinal 框架，@Resource 注解也是支持的。另外，@Resource 是 byName 自动装配，@Autowired 是 byType 自动装配，当有两个类型完全一样的对象时，@Autowired 就会出错了。

## 第七步：

创建控制器，项目/controller/表名首字母大写加Controller，创建类文件
示例：
\`\`\`java
//类前注解
@RestController
@RequestMapping("user")
public class UserController {
  //类中
    @Resource
    private UserService userService;//映射接口
    //具体接口
    @GetMapping("/")
    public List<User> findAll() {
        return userService.findAll();
    }
}
\`\`\`

## 第八步：

启动项目，浏览器访问接口，即可完成数据交互

前端请求： [http://localhost:8080/user/](http://localhost:8080/user/)，就可以看到全部查询信息

## 查询参数：

\`\`\`java
@GetMapping("/")
public List<User> findAll(@RequestParam("name") String name) {
    return userService.findByName(name);
}
\`\`\`
Repository中@Query注解查询

\`\`\`java
public interface UserRepository extends JpaRepository<User, Long> {
    // User是实体类
  @Query("select u from User u where u.emailAddress = ?1")
  User findByEmailAddress(String emailAddress);
}

// 或者
public interface UserRepository extends JpaRepository<User, Long> {
    @Query("select u from User u where u.emailAddress =:emailAddress")
    User findByEmailAddress(@Param("emailAddress") String emailAddress);
}
// 或者使用@NativeQuery注解使用原生查询
public interface UserRepository extends JpaRepository<User, Long> {
  @NativeQuery(value = "SELECT * FROM USERS WHERE EMAIL_ADDRESS = ?1")
  User findByEmailAddress(String emailAddress);
}

// 模糊查询
public interface UserRepository extends JpaRepository<User, Long> {
  @Query("select u from User u where u.name like %?1%")
  List<User> findByNameLike(String name);
}
// 搜索条件可能为空
// name: 名称,如果为空则查询全部，不为空则模糊查询，不能直接输入%name%程序无法解析，需要使用concat函数拼接
// status: 状态,如果为空则查询全部，不为空则查询指定状态
// 如果某个字段为空，使用is null比=null更加安全
// 如果某个字段名称与系统关键词冲突，使用反引号包裹字段名称，如：\`order\`
@NativeQuery(value = "select * from user where company=:company and (:name is null or name like concat('%',:name,'%')) and (:status is null or status = :status) and deleted_time is null order by \`order\` ASC")
List<GoodsCategory> searchQuery(
        @Param("company") String company,
        @Param("name") String name,
        @Param("status") Integer status
);

// 补充说明：
// 如果参数中是@Param("name") String name，则在@Query注解中使用:name
// 如果参数中是String name，则在@Query注解中使用?1
\`\`\`
简单连表查询
\`\`\`java
// repository
@NativeQuery(value = "select g.*,c.name as category_name from goods g left join goods_category c on g.category = c.code  " +
            "where (:name is null or g.name like concat('%',:name,'%')) and (:category is null or c.code=:category) and  " +
            "g.deleted_time is null order by g.created_time DESC")
    List<Map<String, Object>> searchQuery(
            @Param("name") String name,
            @Param("category") String category,
    );
// dto
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor()
public class GoodsResDto {
    private String code;
    private String name;
    private String category;
    private String category_name;//连表查询出来的字段
    private String unit;
    //...
}
// service
// 查询
List<Map<String, Object>> goodsAll = goodsRepository.searchQuery(name, category);
// 转换为dto
List<GoodsResDto> resDto = new ArrayList<>();
for (Map<String, Object> goods : goodsAll) {
    GoodsResDto goodsResDto = new GoodsResDto();
    goodsResDto.setCode((String) goods.get("code"));
    goodsResDto.setName((String) goods.get("name"));
    goodsResDto.setCategory((String) goods.get("category"));
    goodsResDto.setCategory_name((String) goods.get("category_name"));
    goodsResDto.setUnit((String) goods.get("unit"));
    //...
    resDto.add(goodsResDto);
}
return resDto;
\`\`\`

## Spring Data JPA 基础知识

### 1、查询方法命名规则
| 关键词 | 示例 | JPQL 代码片段 |
| --- | --- | --- |
| \`Distinct\`去重查询，支持多列 | \`findDistinctByLastnameAndFirstname\` | \`select distinct … where x.lastname = ?1 and x.firstname = ?2\` |
| \`And\` | \`findByLastnameAndFirstname\` | \`… where x.lastname = ?1 and x.firstname = ?2\` |
| \`Or\` | \`findByLastnameOrFirstname\` | \`… where x.lastname = ?1 or x.firstname = ?2\` |
| \`Is\`, \`Equals\` | \`findByFirstname\`,\`findByFirstnameIs\`,\`findByFirstnameEquals\` | \`… where x.firstname = ?1\` |
| \`Between\` | \`findByStartDateBetween\` | \`… where x.startDate between ?1 and ?2\` |
| \`LessThan\` | \`findByAgeLessThan\` | \`… where x.age < ?1\` |
| \`LessThanEqual\` | \`findByAgeLessThanEqual\` | \`… where x.age <= ?1\` |
| \`GreaterThan\` | \`findByAgeGreaterThan\` | \`… where x.age > ?1\` |
| \`GreaterThanEqual\` | \`findByAgeGreaterThanEqual\` | \`… where x.age >= ?1\` |
| \`After\`日期更近 | \`findByStartDateAfter\` | \`… where x.startDate > ?1\` |
| \`Before\`日期更远 | \`findByStartDateBefore\` | \`… where x.startDate < ?1\` |
| \`IsNull\`, \`Null\` | \`findByAge(Is)Null\` | \`… where x.age is null\` |
| \`IsNotNull\`, \`NotNull\` | \`findByAge(Is)NotNull\` | \`… where x.age is not null\` |
| \`Like\` | \`findByFirstnameLike\` | \`… where x.firstname like ?1\` |
| \`NotLike\` | \`findByFirstnameNotLike\` | \`… where x.firstname not like ?1\` |
| \`StartingWith\`以什么开头 | \`findByFirstnameStartingWith\` | \`… where x.firstname like ?1\` (需要配合\`%\`使用) |
| \`EndingWith\`以什么结尾 | \`findByFirstnameEndingWith\` | \`… where x.firstname like ?1\` (需要配合\`%\`使用) |
| \`Containing\`包含 | \`findByFirstnameContaining\` | \`… where x.firstname like ?1\` (需要配合\`%\`使用) |
| \`OrderBy\` | \`findByAgeOrderByLastnameDesc\` | \`… where x.age = ?1 order by x.lastname desc\` |
| \`Not\` | \`findByLastnameNot\` | \`… where x.lastname <> ?1\` |
| \`In\` | \`findByAgeIn(Collection<Age> ages)\` | \`… where x.age in ?1\` |
| \`NotIn\` | \`findByAgeNotIn(Collection<Age> ages)\` | \`… where x.age not in ?1\` |
| \`True\` | \`findByActiveTrue()\` | \`… where x.active = true\` |
| \`False\` | \`findByActiveFalse()\` | \`… where x.active = false\` |
| \`IgnoreCase\`忽略带大小写 | \`findByFirstnameIgnoreCase\` | \`… where UPPER(x.firstname) = UPPER(?1)\`讲请求参数和表格参数都转化成大写格式进行对比 |

Like和Containing的区别：
> Like和Containing都是用于模糊查询的，但是它们的查询方式不同。
> Like是使用\`%\`来匹配任意字符的，比如\`findByFirstnameLike\`，\`%\`可以匹配任意字符，比如\`%a%\`可以匹配\`a\`、\`ab\`、\`abc\`、\`abcd\`等等。
> Containing是使用\`*\`来匹配任意字符的，比如\`findByFirstnameContaining\`，\`*\`可以匹配任意字符，比如\`*a*\`可以匹配\`a\`、\`ab\`、\`abc\`、\`abcd\`等等。
> 所以，如果需要精确匹配，可以使用\`=\`，如果需要模糊匹配，可以使用\`Like\`或者\`Containing\`。
#### 2、分页查询
\`\`\`java
@GetMapping("/page")
public Page<User> findAll(@RequestParam(defaultValue = "0") Integer page,
                          @RequestParam(defaultValue = "10") Integer size) {
    Pageable pageable = PageRequest.of(page, size);
    return userService.findAll(pageable);
}
\`\`\`
> 注意：\`@RequestParam\`注解是用来接收请求参数的，\`defaultValue\`属性是用来设置默认值的，如果请求参数中没有该参数，则使用默认值。

#### 3、排序查询
\`\`\`java
@GetMapping("/sort")
public List<User> findAll(@RequestParam(defaultValue = "id") String sort,
                          @RequestParam(defaultValue = "asc") String order) {
    Sort.Direction direction = Sort.Direction.ASC;
    if (order.equals("desc")) {
        direction = Sort.Direction.DESC;
    }
    Sort sort1 = Sort.by(direction, sort);
    return userService.findAll(sort1);
}
\`\`\`
> 注意：\`@RequestParam\`注解是用来接收请求参数的，\`defaultValue\`属性是用来设置默认值的，如果请求参数中没有该参数，则使用默认值。

#### 4、自定义查询
\`\`\`java
@GetMapping("/custom")
public List<User> findAll(@RequestParam(defaultValue = "id") String sort,
                          @RequestParam(defaultValue = "asc") String order) {
    Sort.Direction direction = Sort.Direction.ASC;
    if (order.equals("desc")) {
        direction = Sort.Direction.DESC;
    }
    Sort sort1 = Sort.by(direction, sort);
    return userService.findAll(sort1);
}
\`\`\`
> 注意：\`@RequestParam\`注解是用来接收请求参数的，\`defaultValue\`属性是用来设置默认值的，如果请求参数中没有该参数，则使用默认值。

#### 5、删除
\`\`\`java
@DeleteMapping("/{id}")
public void delete(@PathVariable Integer id) {
    userService.delete(id);
}
\`\`\`
> 注意：\`@PathVariable\`注解是用来接收路径参数的，\`id\`是路径参数的名称，如果请求路径为\`/user/1\`，则\`id\`的值为\`1\`。

#### 6、修改
\`\`\`java
@PutMapping("/{id}")
public User update(@PathVariable Integer id, @RequestBody User user) {
    return userService.update(id, user);
}
\`\`\`
> 注意：\`@PathVariable\`注解是用来接收路径参数的，\`id\`是路径参数的名称，如果请求路径为\`/user/1\`，则\`id\`的值为\`1\`。\`@RequestBody\`注解是用来接收请求体的，\`user\`是请求体中的数据，会自动映射到\`User\`对象中。

#### 7、添加
\`\`\`java
@PostMapping("/")
public User add(@RequestBody User user) {
    return userService.add(user);
}
\`\`\`
> 注意：\`@RequestBody\`注解是用来接收请求体的，\`user\`是请求体中的数据，会自动映射到\`User\`对象中。

#### 8、查询
\`\`\`java
@GetMapping("/{id}")
public User findById(@PathVariable Integer id) {
    return userService.findById(id);
}
\`\`\`
> 注意：\`@PathVariable\`注解是用来接收路径参数的，\`id\`是路径参数的名称，如果请求路径为\`/user/1\`，则\`id\`的值为\`1\`。

#### 9、查询所有
\`\`\`java
@GetMapping("/")
public List<User> findAll() {
    return userService.findAll();
}
\`\`\`
#### 10、查询总数
\`\`\`java
@GetMapping("/count")
public Long count() {
    return userService.count();
}
\`\`\`
#### 11、查询是否存在
\`\`\`java
@GetMapping("/exists/{id}")
public Boolean exists(@PathVariable Integer id) {
    return userService.exists(id);
}
\`\`\`
#### 12、查询是否不存在
\`\`\`java
@GetMapping("/not-exists/{id}")
public Boolean notExists(@PathVariable Integer id) {
    return userService.notExists(id);
}
\`\`\`
#### 13、查询第一个
\`\`\`java
@GetMapping("/first")
public User findFirst() {
    return userService.findFirst();
}
\`\`\`
#### 14、查询最后一个
\`\`\`java
@GetMapping("/last")
public User findLast() {
    return userService.findLast();
}
\`\`\`
#### 15、查询前N个
\`\`\`java
@GetMapping("/top/{n}")
public List<User> findTop(@PathVariable Integer n) {
    return userService.findTop(n);
}
\`\`\`
#### 16、查询后N个
\`\`\`java
@GetMapping("/bottom/{n}")
public List<User> findBottom(@PathVariable Integer n) {
    return userService.findBottom(n);
}
\`\`\`
#### 17、查询前N个并排序
\`\`\`java
@GetMapping("/top/{n}/{sort}")
public List<User> findTop(@PathVariable Integer n, @PathVariable String sort) {
    return userService.findTop(n, sort);
}
\`\`\`
#### 18、查询后N个并排序
\`\`\`java
@GetMapping("/bottom/{n}/{sort}")
public List<User> findBottom(@PathVariable Integer n, @PathVariable String sort) {
    return userService.findBottom(n, sort);
}
\`\`\`
#### 19、查询前N个并排序并分页
\`\`\`java
@GetMapping("/top/{n}/{sort}/{page}/{size}")
public List<User> findTop(@PathVariable Integer n, @PathVariable String sort,
                          @PathVariable Integer page, @PathVariable Integer size) {
    return userService.findTop(n, sort, page, size);
}
\`\`\`
#### 20、查询后N个并排序并分页
\`\`\`java
@GetMapping("/bottom/{n}/{sort}/{page}/{size}")
public List<User> findBottom(@PathVariable Integer n, @PathVariable String sort,
                             @PathVariable Integer page, @PathVariable Integer size) {
    return userService.findBottom(n, sort, page, size);
}
\`\`\`
#### 21、查询前N个并排序并分页并忽略大小写
\`\`\`java
@GetMapping("/top/{n}/{sort}/{page}/{size}/{ignoreCase}")
public List<User> findTop(@PathVariable Integer n, @PathVariable String sort,
                          @PathVariable Integer page, @PathVariable Integer size,
                          @PathVariable Boolean ignoreCase) {
    return userService.findTop(n, sort, page, size, ignoreCase);
}   
\`\`\`
#### 22、查询后N个并排序并分页并忽略大小写
\`\`\`java
@GetMapping("/bottom/{n}/{sort}/{page}/{size}/{ignoreCase}")
public List<User> findBottom(@PathVariable Integer n, @PathVariable String sort,
                             @PathVariable Integer page, @PathVariable Integer size,
                             @PathVariable Boolean ignoreCase) {
    return userService.findBottom(n, sort, page, size, ignoreCase);
}
\`\`\`
#### 23、查询前N个并排序并分页并忽略大小写并忽略空格
\`\`\`java
@GetMapping("/top/{n}/{sort}/{page}/{size}/{ignoreCase}/{ignoreWhitespace}")
public List<User> findTop(@PathVariable Integer n, @PathVariable String sort,
                          @PathVariable Integer page, @PathVariable Integer size,
                          @PathVariable Boolean ignoreCase,
                          @PathVariable Boolean ignoreWhitespace) {
    return userService.findTop(n, sort, page, size, ignoreCase, ignoreWhitespace);
}
\`\`\`
#### 24、查询后N个并排序并分页并忽略大小写并忽略空格
\`\`\`java
@GetMapping("/bottom/{n}/{sort}/{page}/{size}/{ignoreCase}/{ignoreWhitespace}")
public List<User> findBottom(@PathVariable Integer n, @PathVariable String sort,
                             @PathVariable Integer page, @PathVariable Integer size,
                             @PathVariable Boolean ignoreCase,
                             @PathVariable Boolean ignoreWhitespace) {
    return userService.findBottom(n, sort, page, size, ignoreCase, ignoreWhitespace);
}
\`\`\`
#### 25、查询前N个并排序并分页并忽略大小写并忽略空格并忽略空值
\`\`\`java
@GetMapping("/top/{n}/{sort}/{page}/{size}/{ignoreCase}/{ignoreWhitespace}/{ignoreNull}")
public List<User> findTop(@PathVariable Integer n, @PathVariable String sort,
                          @PathVariable Integer page, @PathVariable Integer size,
                          @PathVariable Boolean ignoreCase,
                          @PathVariable Boolean ignoreWhitespace,
                          @PathVariable Boolean ignoreNull) {
    return userService.findTop(n, sort, page, size, ignoreCase, ignoreWhitespace, ignoreNull);
}
\`\`\`
#### 26、查询后N个并排序并分页并忽略大小写并忽略空格并忽略空值
\`\`\`java
@GetMapping("/bottom/{n}/{sort}/{page}/{size}/{ignoreCase}/{ignoreWhitespace}/{ignoreNull}")
public List<User> findBottom(@PathVariable Integer n, @PathVariable String sort,
                             @PathVariable Integer page, @PathVariable Integer size,
                             @PathVariable Boolean ignoreCase,
                             @PathVariable Boolean ignoreWhitespace,
                             @PathVariable Boolean ignoreNull) {
    return userService.findBottom(n, sort, page, size, ignoreCase, ignoreWhitespace, ignoreNull);
}
\`\`\`
#### 27、查询前N个并排序并分页并忽略大小写并忽略空格并忽略空值并忽略排序
\`\`\`java
@GetMapping("/top/{n}/{sort}/{page}/{size}/{ignoreCase}/{ignoreWhitespace}/{ignoreNull}/{ignoreSort}")
public List<User> findTop(@PathVariable Integer n, @PathVariable String sort,
                          @PathVariable Integer page, @PathVariable Integer size,
                          @PathVariable Boolean ignoreCase,
                          @PathVariable Boolean ignoreWhitespace,
                          @PathVariable Boolean ignoreNull,
                          @PathVariable Boolean ignoreSort) {
    return userService.findTop(n, sort, page, size, ignoreCase, ignoreWhitespace, ignoreNull, ignoreSort);
}
\`\`\`
#### 28、查询后N个并排序并分页并忽略大小写并忽略空格并忽略空值并忽略排序
\`\`\`java
@GetMapping("/bottom/{n}/{sort}/{page}/{size}/{ignoreCase}/{ignoreWhitespace}/{ignoreNull}/{ignoreSort}")
public List<User> findBottom(@PathVariable Integer n, @PathVariable String sort,
                             @PathVariable Integer page, @PathVariable Integer size,
                             @PathVariable Boolean ignoreCase,
                             @PathVariable Boolean ignoreWhitespace,
                             @PathVariable Boolean ignoreNull,
                             @PathVariable Boolean ignoreSort) {
    return userService.findBottom(n, sort, page, size, ignoreCase, ignoreWhitespace, ignoreNull, ignoreSort);
}
\`\`\`
#### 29、查询前N个并排序并分页并忽略大小写并忽略空格并忽略空值并忽略排序并忽略分页
\`\`\`java
@GetMapping("/top/{n}/{sort}/{page}/{size}/{ignoreCase}/{ignoreWhitespace}/{ignoreNull}/{ignoreSort}/{ignorePage}")
public List<User> findTop(@PathVariable Integer n, @PathVariable String sort,
                          @PathVariable Integer page, @PathVariable Integer size,
                          @PathVariable Boolean ignoreCase,
                          @PathVariable Boolean ignoreWhitespace,
                          @PathVariable Boolean ignoreNull,
                          @PathVariable Boolean ignoreSort,
                          @PathVariable Boolean ignorePage) {
    return userService.findTop(n, sort, page, size, ignoreCase, ignoreWhitespace, ignoreNull, ignoreSort, ignorePage);
}
\`\`\`
#### 30、查询后N个并排序并分页并忽略大小写并忽略空格并忽略空值并忽略排序并忽略分页
\`\`\`java
@GetMapping("/bottom/{n}/{sort}/{page}/{size}/{ignoreCase}/{ignoreWhitespace}/{ignoreNull}/{ignoreSort}/{ignorePage}")
public List<User> findBottom(@PathVariable Integer n, @PathVariable String sort,
                             @PathVariable Integer page, @PathVariable Integer size,
                             @PathVariable Boolean ignoreCase,
                             @PathVariable Boolean ignoreWhitespace,
                             @PathVariable Boolean ignoreNull,
                             @PathVariable Boolean ignoreSort,
                             @PathVariable Boolean ignorePage) {
    return userService.findBottom(n, sort, page, size, ignoreCase, ignoreWhitespace, ignoreNull, ignoreSort, ignorePage);
}
\`\`\`
#### 31、查询前N个并排序并分页并忽略大小写并忽略空格并忽略空值并忽略排序并忽略分页并忽略总数
\`\`\`java
@GetMapping("/top/{n}/{sort}/{page}/{size}/{ignoreCase}/{ignoreWhitespace}/{ignoreNull}/{ignoreSort}/{ignorePage}/{ignoreCount}")
public List<User> findTop(@PathVariable Integer n, @PathVariable String sort,
                          @PathVariable Integer page, @PathVariable Integer size,
                          @PathVariable Boolean ignoreCase,
                          @PathVariable Boolean ignoreWhitespace,
                          @PathVariable Boolean ignoreNull,
                          @PathVariable Boolean ignoreSort,
                          @PathVariable Boolean ignorePage,
                          @PathVariable Boolean ignoreCount) {
    return userService.findTop(n, sort, page, size, ignoreCase, ignoreWhitespace, ignoreNull, ignoreSort, ignorePage, ignoreCount);
}
\`\`\`
#### 32、查询后N个并排序并分页并忽略大小写并忽略空格并忽略空值并忽略排序并忽略分页并忽略总数
\`\`\`java
@GetMapping("/bottom/{n}/{sort}/{page}/{size}/{ignoreCase}/{ignoreWhitespace}/{ignoreNull}/{ignoreSort}/{ignorePage}/{ignoreCount}")

public List<User> findBottom(@PathVariable Integer n, @PathVariable String sort,
                             @PathVariable Integer page, @PathVariable Integer size,
                             @PathVariable Boolean ignoreCase,
                             @PathVariable Boolean ignoreWhitespace,
                             @PathVariable Boolean ignoreNull,
                             @PathVariable Boolean ignoreSort,
                             @PathVariable Boolean ignorePage,
                             @PathVariable Boolean ignoreCount) {
    return userService.findBottom(n, sort, page, size, ignoreCase, ignoreWhitespace, ignoreNull, ignoreSort, ignorePage, ignoreCount);
}
\`\`\`
#### 33、查询前N个并排序并分页并忽略大小写并忽略空格并忽略空值并忽略排序并忽略分页并忽略总数并忽略是否存在
\`\`\`java
@GetMapping("/top/{n}/{sort}/{page}/{size}/{ignoreCase}/{ignoreWhitespace}/{ignoreNull}/{ignoreSort}/{ignorePage}/{ignoreCount}/{ignoreExists}")    
public List<User> findTop(@PathVariable Integer n, @PathVariable String sort,
                          @PathVariable Integer page, @PathVariable Integer size,
                          @PathVariable Boolean ignoreCase,
                          @PathVariable Boolean ignoreWhitespace,
                          @PathVariable Boolean ignoreNull,
                          @PathVariable Boolean ignoreSort,
                          @PathVariable Boolean ignorePage,
                          @PathVariable Boolean ignoreCount,
                          @PathVariable Boolean ignoreExists) {
    return userService.findTop(n, sort, page, size, ignoreCase, ignoreWhitespace, ignoreNull, ignoreSort, ignorePage, ignoreCount, ignoreExists);       
}
\`\`\`



## 联表查询

> 可以使用OneToOne、OneToMany、ManyToOne、ManyToMany、SelfReference注解来实现联表查询。也可以zhi使用@Query注解来实现联表查询。

#### 1、一对一查询
\`\`\`java
public interface UserRepository extends JpaRepository<User, Long> {
  @Query("select u from User u join fetch u.address a where a.city =?1")
  List<User> findByAddressCity(String city);
}
\`\`\`
#### 2、一对多查询
\`\`\`java
public interface UserRepository extends JpaRepository<User, Long> {
  @Query("select u from User u join fetch u.orders o where o.status =?1")
  List<User> findByOrdersStatus(String status);
}
\`\`\`
#### 3、多对多查询
\`\`\`java
public interface UserRepository extends JpaRepository<User, Long> {
  @Query("select u from User u join fetch u.roles r where r.name =?1")
  List<User> findByRolesName(String name);
}
\`\`\`
#### 4、自关联查询
\`\`\`java
public interface UserRepository extends JpaRepository<User, Long> {
  @Query("select u from User u join fetch u.spouse s where s.name =?1")
  List<User> findBySpouseName(String name);
}
\`\`\`
#### 5、子查询
\`\`\`java
public interface UserRepository extends JpaRepository<User, Long> {
  @Query("select u from User u where u.age > (select avg(a.age) from User a)")
  List<User> findByAgeGreaterThanAverageAge();
}
\`\`\`
#### 6、分页查询
\`\`\`java
public interface UserRepository extends JpaRepository<User, Long> {
  Page<User> findByAgeGreaterThan(int age, Pageable pageable);
}
\`\`\`
#### 7、排序查询
\`\`\`java
public interface UserRepository extends JpaRepository<User, Long> {
  List<User> findByAgeGreaterThan(int age, Sort sort);
}
\`\`\`
#### 8、投影查询
\`\`\`java
public interface UserRepository extends JpaRepository<User, Long> {
  List<UserProjection> findByAgeGreaterThan(int age);
}
\`\`\`
#### 9、聚合查询
\`\`\`java
public interface UserRepository extends JpaRepository<User, Long> {
  int countByAgeGreaterThan(int age);
}
\`\`\`
#### 10、分组查询
\`\`\`java
public interface UserRepository extends JpaRepository<User, Long> {
  List<User> findByAgeGreaterThan(int age, GroupBy groupBy); 
}
\`\`\`
#### 11、条件查询
\`\`\`java
public interface UserRepository extends JpaRepository<User, Long> {
  List<User> findByAgeGreaterThan(int age, Specification<User> specification);
}
\`\`\`
#### 12、动态查询
\`\`\`java
public interface UserRepository extends JpaRepository<User, Long> {
  List<User> findByAgeGreaterThan(int age, Query query);
}
\`\`\`
#### 13、批量查询
\`\`\`java
public interface UserRepository extends JpaRepository<User, Long> {
  List<User> findAllById(List<Long> ids);
}
\`\`\`
#### 14、批量更新
\`\`\`java
public interface UserRepository extends JpaRepository<User, Long> {
  int updateAgeById(int age, Long id);
}
\`\`\`
#### 15、批量删除
\`\`\`java
public interface UserRepository extends JpaRepository<User, Long> {
  int deleteByIdIn(List<Long> ids);
}
\`\`\`
#### 16、批量插入
\`\`\`java
public interface UserRepository extends JpaRepository<User, Long> {
  List<User> saveAll(List<User> users);
}
\`\`\`






Spring Data JPA 联表查询：
[https://www.doubao.com/thread/w39bf797ac48dc45d](https://www.doubao.com/thread/w39bf797ac48dc45d)
`,readingMinutes:52},{title:`SQL基础知识`,date:`2025-03-08`,path:`/posts/backend/basic-knowledge-of-sql`,category:`后端开发`,categorySlug:`backend`,tags:[`SQL`],summary:`SQL基础知识整理`,content:`
## 1. 数据类型

**整数类型**

- TINYINT：非常小的整数，通常占用 1 个字节。在 MySQL 中，有符号的范围是 -128 到 127，无符号的范围是 0 到 255。常用于存储状态码等数据量较小的整数。
\`\`\`sql
-- 在 MySQL 中创建一个包含 TINYINT 类型列的表
CREATE TABLE example_table (
    status TINYINT
);
\`\`\`

- SMALLINT：小整数，一般占用 2 个字节。有符号范围是 -32768 到 32767，无符号范围是 0 到 65535。
- INT（INTEGER）：常用的整数类型，占用 4 个字节。有符号范围是 -2147483648 到 2147483647，无符号范围是 0 到 4294967295。适用于存储用户 ID、数量等。
- BIGINT：大整数，占用 8 个字节，可存储非常大的整数。

**浮点类型**
- FLOAT：单精度浮点数，占用 4 个字节，可提供大约 7 位的小数精度。
\`\`\`sql
-- 在 MySQL 中创建包含 FLOAT 类型列的表
CREATE TABLE product (
    price FLOAT
);
\`\`\`
- DOUBLE：双精度浮点数，占用 8 个字节，提供大约 15 位的小数精度。精度比 FLOAT 更高。

**日期和时间类型**

- DATE：用于存储日期，格式通常为 \`YYYY-MM-DD\`。
\`\`\`sql
-- 在 MySQL 中创建包含 DATE 类型列的表
CREATE TABLE event (
    event_date DATE
);
\`\`\`
- TIME：用于存储时间，格式为 HH:MM:SS。
- DATETIME：用于存储日期和时间，格式为 \`YYYY-MM-DD HH:MM:SS\`，范围从 1000 - 01 - 01 00:00:00 到 9999 - 12 - 31 23:59:59。
- TIMESTAMP：也用于存储日期和时间，但范围比 DATETIME 小，从 1970 - 01 - 01 00:00:01 UTC 到 2038 - 01 - 19 03:14:07 UTC。它会根据时区进行调整，并且在更新记录时可以自动更新时间戳。

**字符串类型**

- CHAR：固定长度的字符串，最多可以存储 255 个字符。如果存储的字符串长度小于指定的长度，会用空格填充。
\`\`\`sql
-- 在 MySQL 中创建包含 CHAR 类型列的表
CREATE TABLE users (
    gender CHAR(1)
);
\`\`\`
- VARCHAR：可变长度的字符串，最多可以存储 65535 个字符（具体取决于字符集和数据库配置）。只占用实际存储字符串所需的空间。
- TEXT：用于存储大量的文本数据，如文章内容等。在 MySQL 中，有不同的 TEXT 类型，如 TINYTEXT、TEXT、MEDIUMTEXT 和 LONGTEXT，存储容量依次增大。

**二进制类型**

- BINARY：固定长度的二进制字符串，与 CHAR 类似，只是存储的是二进制数据。
- VARBINARY：可变长度的二进制字符串，与 VARCHAR 类似。
- BLOB：用于存储大量的二进制数据，如图像、音频、视频等。同样在 MySQL 中有 TINYBLOB、BLOB、MEDIUMBLOB 和 LONGBLOB 等不同类型。

**其他类型**

- DECIMAL：用于存储精确的十进制数，通常用于存储货币或其他需要精确计算的数值。第一个参数表示总位数，第二个参数表示小数位数。
\`\`\`sql
-- 在 MySQL 中创建包含 DECIMAL 类型列的表
CREATE TABLE prices (
    price DECIMAL(10, 2)
);
\`\`\`
- BIT：用于存储位字段，通常用于存储布尔值或标志位。
\`\`\`sql
-- 在 MySQL 中创建包含 BIT 类型列的表
CREATE TABLE permissions (
    flags BIT(4)
);
\`\`\`
- BOOLEAN（BOOL）：用于存储布尔值，通常只有两个可能的值：TRUE 或 FALSE。在 MySQL 中，实际上是用 TINYINT (1) 来实现的，0 表示 FALSE，1 表示 TRUE。
\`\`\`sql
-- 在 MySQL 中创建包含 BOOLEAN 类型列的表
CREATE TABLE settings (
    is_active BOOLEAN
);
\`\`\`
- ENUM：枚举类型，用于存储一组预定义的值。
\`\`\`sql
-- 在 MySQL 中创建包含 ENUM 类型列的表
CREATE TABLE products (
    color ENUM('Red', 'Green', 'Blue')
);
\`\`\`
- SET：集合类型，用于存储一组预定义的值。
\`\`\`sql
-- 在 MySQL 中创建包含 SET 类型列的表
CREATE TABLE user_roles (
    roles SET('Admin', 'Moderator', 'User')
);
\`\`\`
- JSON：用于存储 JSON 格式的数据。
\`\`\`sql
-- 在 MySQL 中创建包含 JSON 类型列的表
CREATE TABLE user_data (
    preferences JSON
);
\`\`\`
- GEOMETRY：用于存储地理空间数据，如点、线、多边形等。
**注意事项**

- 选择合适的数据类型：根据实际需求选择合适的数据类型，以节省存储空间和提高性能。
- 避免使用 NULL 值：如果某个列可以为空，应该使用 NULL 值来表示。
- 考虑数据的一致性：在使用日期和时间类型时，确保数据的一致性，避免存储不一致的日期和时间。 

## 2. 索引

索引是一种数据结构，用于加速数据库查询操作。它可以提高查询性能，特别是在大型数据库中。索引可以在表的一列或多列上创建，用于加速对这些列的查询。

索引的类型包括：

- 主键索引（Primary Key Index）：在表的主键列上创建的索引，用于唯一标识表中的每一行。
- 唯一索引（Unique Index）：在表的一列或多列上创建的索引，用于确保这些列的值是唯一的。
- 普通索引（Normal Index）：在表的一列或多列上创建的索引，用于加速查询操作。
- 全文索引（Full-Text Index）：用于在文本字段上进行全文搜索的索引。
`,readingMinutes:6},{title:`Springboot：Redis`,date:`2025-03-06`,path:`/posts/backend/springboot-redis`,category:`后端开发`,categorySlug:`backend`,tags:[`Springboot`],summary:`Springboot集成Redis`,content:`
## 摘要

Redis 主要支持以下几种数据类型：
- string（字符串）: 基本的数据存储单元，可以存储字符串、整数或者浮点数。
- hash（哈希）:一个键值对集合，可以存储多个字段。
- list（列表）:一个简单的列表，可以存储一系列的字符串元素。
- set（集合）:一个无序集合，可以存储不重复的字符串元素。
- zset(sorted set：有序集合): 类似于集合，但是每个元素都有一个分数（score）与之关联。
- 位图（Bitmaps）：基于字符串类型，可以对每个位进行操作。
- 超日志（HyperLogLogs）：用于基数统计，可以估算集合中的唯一元素数量。
- 地理空间（Geospatial）：用于存储地理位置信息。
- 发布/订阅（Pub/Sub）：一种消息通信模式，允许客户端订阅消息通道，并接收发布到该通道的消息。
- 流（Streams）：用于消息队列和日志存储，支持消息的持久化和时间排序。
- 模块（Modules）：Redis 支持动态加载模块，可以扩展 Redis 的功能。

#### String（字符串）
string 类型是二进制安全的。意思是 redis 的 string 可以包含任何数据，比如jpg图片或者序列化的对象。string 类型是 Redis 最基本的数据类型，string 类型的值最大能存储 512MB。
|key|value|
|---|---|
|name|"zhangsan"|
|ege|"15"|

常用命令：
- SET key value：设置键的值，重复设置会覆盖原来的值。
- GET key：获取键的值。
- INCR key：将键的值加 1。
- DECR key：将键的值减 1。
- APPEND key value：将值追加到键的值之后。

#### Hash（哈希）
hash 类型是一个键值对集合，是一个 string 类型的 field 和 value 的映射表，hash 特别适合用于存储对象。比如存储用户的 id、姓名、年龄、性别等信息。文章的 id、标题、内容、作者等信息等。每个哈希最多可以存储 2^32 - 1 个键值对。

|key|field|value|
|---|---|---|
|user1|name|"zhangsan"|
||ege|"15"|

常用命令：
- HSET key field value：设置哈希表中字段的值。
- HGET key field：获取哈希表中字段的值。
- HGETALL key：获取哈希表中所有字段和值。
- HDEL key field：删除哈希表中的字段。

#### List（列表）
list 类型是一个有序的字符串集合，每个元素都有一个索引。Redis 列表是简单的字符串列表，按照插入顺序排序。你可以添加一个元素到列表的头部（左边）或者尾部（右边）。列表最多可以存储 2^32 - 1 个元素。

|key|value|
|---|---|
|name|"zhangsan"|
| |"lisi"|

常用命令：
- LPUSH key value：将值插入到列表的头部。
- RPUSH key value：将值插入到列表的尾部。
- LPOP key：移除并返回列表的头部元素。
- RPOP key：移除并返回列表的尾部元素。
- LRANGE key start stop：返回列表中指定范围内的元素。

#### Set（无序集合）
set 类型是一个无序的字符串集合，每个元素都是唯一的。

|key|member|
|---|---|
|name|"zhangsan"|
| |"lisi"|

常用命令：
- SADD key member：将成员添加到集合中。
- SREM key member：将成员从集合中移除。
- SISMEMBER key member：判断成员是否在集合中。
- SMEMBERS key：返回集合中的所有成员。

#### ZSet（有序集合）
zset 类型是一个有序的字符串集合，每个元素都有一个分数（score）与之关联。

|key|member|score|
|---|---|---|
|name|"zhangsan"|1|
| |"lisi"|2|

常用命令：
- ZADD key score member：将成员添加到有序集合中，并关联一个分数。
- ZREM key member：将成员从有序集合中移除。
- ZSCORE key member：获取成员的分数。
- ZRANGE key start stop：返回有序集合中指定范围内的元素。
## 1. 继承Redis
\`\`\`xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-redis</artifactId>
</dependency>
<!--redis序列化和反序列化-->
<dependency>
    <groupId>com.fasterxml.jackson.core</groupId>
    <artifactId>jackson-databind</artifactId>
</dependency>
\`\`\`
## 2. 配置文件
\`\`\`yaml
spring:
  redis:
    host: localhost
    port: 6379
    database: 0
    password: 
\`\`\`

## 3. 配置RedisTemplate

为了更方便地操作 Redis，你可以配置 RedisTemplate，并设置合适的序列化器。

创建配置文件：RedisConfig
\`\`\`java
package com.example.demo.config;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.serializer.GenericJackson2JsonRedisSerializer;
import org.springframework.data.redis.serializer.StringRedisSerializer;

@Configuration
public class RedisConfig {

    @Bean
    public RedisTemplate<String, Object> redisTemplate(RedisConnectionFactory redisConnectionFactory) {
        RedisTemplate<String, Object> redisTemplate = new RedisTemplate<>();
        redisTemplate.setConnectionFactory(redisConnectionFactory);

        // 设置键的序列化器
        StringRedisSerializer stringRedisSerializer = new StringRedisSerializer();
        redisTemplate.setKeySerializer(stringRedisSerializer);
        redisTemplate.setHashKeySerializer(stringRedisSerializer);

        // 设置值的序列化器，可以直接将Object保存到RedisString中，并从RedisString中查询后返回Object
        GenericJackson2JsonRedisSerializer jsonRedisSerializer = new GenericJackson2JsonRedisSerializer(new ObjectMapper());
        redisTemplate.setValueSerializer(jsonRedisSerializer);
        redisTemplate.setHashValueSerializer(jsonRedisSerializer);

        redisTemplate.afterPropertiesSet();
        return redisTemplate;
    }
}
\`\`\`
## 4. 使用RedisTemplate操作Redis
现在你可以在你的服务中注入 RedisTemplate，并使用它来操作 Redis。

**RedisStringService.java**
\`\`\`java
package com.example.demo.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.concurrent.TimeUnit;

@Service
public class RedisStringService {

    @Autowired
    private RedisTemplate<String, Object> redisTemplate; // 值的类型可以是String，也可以是Object类型，因为我们已经配置了GenericJackson2JsonRedisSerializer作为序列化器。这样你就可以存储任何Java对象到Redis中，并且能够自动进行JSON的

    /**
     * 存储String值到Redis
     * @param key 键
     * @param object 值（可以是对象，redisTemplate自动序列化存储和反序列化返回）
     */
    public void setStringValue(String key, Object object) {
        redisTemplate.opsForValue().set(key, object);
    }
    /**
     * 设置String类型值，支持设置过期时间
     *
     * @param key     键
     * @param object   值
     * @param timeout 过期时间，如果小于等于0，则不设置过期时间
     * @param unit 时间单位，如果为null，默认为秒
     */
    public void setStringValue(String key, Object object, long timeout, TimeUnit unit) {
        // 当过期时间小于等于0时，不设置过期时间
        if (timeout <= 0) {
            redisTemplate.opsForValue().set(key, object);
        }
        // 如果时间单位为null，默认设置为秒
        if (unit == null) {
            unit = TimeUnit.SECONDS;
        }
        // 设置键值对，并指定过期时间
        redisTemplate.opsForValue().set(key, object, timeout, unit);
    }
    /**
     * 根据键获取字符串值
     *
     * @param key 键，用于标识存储在Redis中的值
     * @return 与键关联的字符串值，如果键不存在则返回null
     */
    public Object getStringValue(String key) {
        return redisTemplate.opsForValue().get(key);
    }

    /**
     * 删除指定的字符串值
     * 通过调用RedisTemplate的delete方法来删除给定键对应的字符串值
     * 主要用于在Redis中移除不再需要的字符串类型数据
     *
     * @param key Redis中的键，用于定位要删除的字符串值
     */
    public void deleteStringValue(String key) {
        redisTemplate.delete(key);
    }

}
\`\`\`

也可以配置多种类型

\`\`\`java
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.Set;
import java.util.concurrent.TimeUnit;

@Service
public class RedisService {

    @Autowired
    private RedisTemplate<String, String> redisTemplate;

    // String类型
    public void setStringValue(String key, String value, long timeout, TimeUnit timeUnit) {
        if (timeout <= 0) {
            redisTemplate.opsForValue().set(key, value);
        }
        if (timeUnit == null) {
            timeUnit = TimeUnit.SECONDS;
        }
        redisTemplate.opsForValue().set(key, value, timeout, timeUnit);
    }
    public String getStringValue(String key) {
        return redisTemplate.opsForValue().get(key);
    }

    // Hash类型
    public void setHashValue(String key, String hashKey, String value) {
        redisTemplate.opsForHash().put(key, hashKey, value);
    }
    public String getHashValue(String key, String hashKey) {
        return (String) redisTemplate.opsForHash().get(key, hashKey);
    }

    // List类型
    public void addToList(String key, String value) {
        redisTemplate.opsForList().rightPush(key, value);
    }
    public String getFromList(String key, long index) {
        return (String) redisTemplate.opsForList().index(key, index);
    }

    // Set类型
    public void addToSet(String key, String value) {
        redisTemplate.opsForSet().add(key, value);
    }
    public Set<String> getFromSet(String key) {
        return redisTemplate.opsForSet().members(key);
    }

    // ZSet类型(有序)
    public void addToZSet(String key, String value, double score) {
        redisTemplate.opsForZSet().add(key, value, score);
    }
    public Set<String> getRangeFromZSet(String key, long start, long end) {
        return redisTemplate.opsForZSet().range(key, start, end);
    }
}
\`\`\`
**RedisHashService.java**
\`\`\`java
package com.example.demo.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.HashOperations;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class RedisHashService {

    @Autowired
    private RedisTemplate<String, String> redisTemplate;

    /**
     * 向Hash中添加一个字段和值
     * @param hashKey  Hash的键
     * @param field    字段名
     * @param value    字段值
     */
    public void putHashValue(String hashKey, String field, String value) {
        HashOperations<String, String, String> hashOps = redisTemplate.opsForHash();
        hashOps.put(hashKey, field, value);
    }
    /**
     * 从Hash中获取一个字段的值
     * @param hashKey  Hash的键
     * @param field    字段名
     * @return         字段值
     */
    public String getHashValue(String hashKey, String field) {
        HashOperations<String, String, String> hashOps = redisTemplate.opsForHash();
        return hashOps.get(hashKey, field);
    }

    /**
     * 向Hash中添加多个字段和值
     * @param hashKey  Hash的键
     * @param map      包含多个字段和值的Map
     */
    public void putAllHashValues(String hashKey, Map<String, String> map) {
        HashOperations<String, String, String> hashOps = redisTemplate.opsForHash();
        hashOps.putAll(hashKey, map);
    }
    /**
     * 获取Hash中的所有字段和值
     * @param hashKey  Hash的键
     * @return         包含所有字段和值的Map
     */
    public Map<String, String> getAllHashValues(String hashKey) {
        HashOperations<String, String, String> hashOps = redisTemplate.opsForHash();
        return hashOps.entries(hashKey);
    }

    /**
     * 删除Hash中的一个或多个字段
     * @param hashKey  Hash的键
     * @param fields   要删除的字段名数组
     */
    public void deleteHashFields(String hashKey, String... fields) {
        HashOperations<String, String, String> hashOps = redisTemplate.opsForHash();
        hashOps.delete(hashKey, (Object[]) fields);
    }

}
\`\`\`
**RedisListService.java**
\`\`\`java
package com.example.demo.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.ListOperations;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RedisListService {

    @Autowired
    private RedisTemplate<String, String> redisTemplate;

    /**
     * 从列表左侧插入一个值
     * @param key 列表的键
     * @param value 要插入的值
     * @return 插入后列表的长度
     */
    public Long leftPush(String key, String value) {
        ListOperations<String, String> listOps = redisTemplate.opsForList();
        return listOps.leftPush(key, value);
    }

    /**
     * 从列表右侧插入一个值
     * @param key 列表的键
     * @param value 要插入的值
     * @return 插入后列表的长度
     */
    public Long rightPush(String key, String value) {
        ListOperations<String, String> listOps = redisTemplate.opsForList();
        return listOps.rightPush(key, value);
    }

    /**
     * 从列表左侧移除并返回一个值
     * @param key 列表的键
     * @return 移除的值
     */
    public String leftPop(String key) {
        ListOperations<String, String> listOps = redisTemplate.opsForList();
        return listOps.leftPop(key);
    }

    /**
     * 从列表右侧移除并返回一个值
     * @param key 列表的键
     * @return 移除的值
     */
    public String rightPop(String key) {
        ListOperations<String, String> listOps = redisTemplate.opsForList();
        return listOps.rightPop(key);
    }

    /**
     * 获取列表指定范围内的元素
     * @param key 列表的键
     * @param start 起始索引
     * @param end 结束索引
     * @return 指定范围内的元素列表
     */
    public List<String> range(String key, long start, long end) {
        ListOperations<String, String> listOps = redisTemplate.opsForList();
        return listOps.range(key, start, end);
    }

    /**
     * 获取列表的长度
     * @param key 列表的键
     * @return 列表的长度
     */
    public Long size(String key) {
        ListOperations<String, String> listOps = redisTemplate.opsForList();
        return listOps.size(key);
    }

}
\`\`\`
**RedisSetService.java**
\`\`\`java
package com.example.demo.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.SetOperations;
import org.springframework.stereotype.Service;

import java.util.Set;

@Service
public class RedisSetService {

    @Autowired
    private RedisTemplate<String, String> redisTemplate;

    /**
     * 向Set中添加一个或多个元素
     * @param key  Set的键
     * @param values 要添加的元素
     * @return 添加成功的元素数量
     */
    public Long add(String key, String... values) {
        SetOperations<String, String> setOps = redisTemplate.opsForSet();
        return setOps.add(key, values);
    }

    /**
     * 获取Set中的所有元素
     * @param key  Set的键
     * @return Set中的所有元素
     */
    public Set<String> members(String key) {
        SetOperations<String, String> setOps = redisTemplate.opsForSet();
        return setOps.members(key);
    }

    /**
     * 检查元素是否存在于Set中
     * @param key  Set的键
     * @param value 要检查的元素
     * @return 如果元素存在返回true，否则返回false
     */
    public Boolean isMember(String key, String value) {
        SetOperations<String, String> setOps = redisTemplate.opsForSet();
        return setOps.isMember(key, value);
    }

    /**
     * 从Set中移除一个或多个元素
     * @param key  Set的键
     * @param values 要移除的元素
     * @return 移除成功的元素数量
     */
    public Long remove(String key, String... values) {
        SetOperations<String, String> setOps = redisTemplate.opsForSet();
        return setOps.remove(key, (Object[]) values);
    }

    /**
     * 获取Set的元素数量
     * @param key  Set的键
     * @return Set的元素数量
     */
    public Long size(String key) {
        SetOperations<String, String> setOps = redisTemplate.opsForSet();
        return setOps.size(key);
    }

}
\`\`\`
**RedisZSetService.java**
\`\`\`java
package com.example.demo.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.ZSetOperations;
import org.springframework.stereotype.Service;

import java.util.Set;

@Service
public class RedisZSetService {

    @Autowired
    private RedisTemplate<String, String> redisTemplate;

    /**
     * 向ZSet中添加一个元素及其分数
     * @param key  ZSet的键
     * @param value 要添加的元素
     * @param score 元素的分数
     * @return 如果元素是新添加的返回true，否则返回false
     */
    public Boolean add(String key, String value, double score) {
        ZSetOperations<String, String> zSetOps = redisTemplate.opsForZSet();
        return zSetOps.add(key, value, score);
    }

    /**
     * 获取ZSet中指定排名范围内的元素
     * @param key  ZSet的键
     * @param start 起始排名
     * @param end 结束排名
     * @return 指定排名范围内的元素
     */
    public Set<String> range(String key, long start, long end) {
        ZSetOperations<String, String> zSetOps = redisTemplate.opsForZSet();
        return zSetOps.range(key, start, end);
    }

    /**
     * 获取ZSet中指定分数范围内的元素
     * @param key  ZSet的键
     * @param min 最小分数
     * @param max 最大分数
     * @return 指定分数范围内的元素
     */
    public Set<String> rangeByScore(String key, double min, double max) {
        ZSetOperations<String, String> zSetOps = redisTemplate.opsForZSet();
        return zSetOps.rangeByScore(key, min, max);
    }

    /**
     * 从ZSet中移除一个或多个元素
     * @param key  ZSet的键
     * @param values 要移除的元素
     * @return 移除成功的元素数量
     */
    public Long remove(String key, String... values) {
        ZSetOperations<String, String> zSetOps = redisTemplate.opsForZSet();
        return zSetOps.remove(key, (Object[]) values);
    }

    /**
     * 获取ZSet的元素数量
     * @param key  ZSet的键
     * @return ZSet的元素数量
     */
    public Long zCard(String key) {
        ZSetOperations<String, String> zSetOps = redisTemplate.opsForZSet();
        return zSetOps.zCard(key);
    }

}
\`\`\`

## 5.使用Redis
\`\`\`java
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/redis")
public class RedisController {

    @Autowired
    private RedisStringService redisStringService;

    @PostMapping("/set")
    public String setValue(@RequestParam String key, @RequestParam String value) {
        redisStringService.setValue(key, value);
        return "Value set successfully";
    }

    @GetMapping("/get")
    public Object getValue(@RequestParam String key) {
        return redisStringService.getValue(key);
    }

    @DeleteMapping("/delete")
    public String deleteValue(@RequestParam String key) {
        boolean result = redisStringService.deleteValue(key);
        if (result) {
            return "Value deleted successfully";
        } else {
            return "Failed to delete value";
        }
    }
}
\`\`\`
## 6. 运行并测试

启动 Spring Boot 项目，你可以使用工具（如 Postman）来测试 Redis 操作：

- 存储数据：发送 POST 请求到 http://localhost:8080/redis/set?key=testKey&value=testValue。
- 获取数据：发送 GET 请求到 http://localhost:8080/redis/get?key=testKey。
- 删除数据：发送 DELETE 请求到 http://localhost:8080/redis/delete?key=testKey。

## 7、应用场景

- 场景一：缓存数据，Redis 可以用作缓存层，存储经常访问的数据，以提高系统的性能和响应速度。
- 场景二：分布式锁，Redis 提供了分布式锁的实现，可以用于在分布式系统中实现互斥访问。
- 场景三：消息队列，Redis 提供了发布/订阅功能，可以用于构建消息队列系统。
- 场景四：计数器，Redis 提供了原子操作，可以用于实现计数器功能。

## 8、注意事项
- 注意数据一致性，Redis 是一个内存数据库，数据可能会丢失，如果需要保证数据的一致性，需要使用其他的持久化方式。
- 注意数据的过期时间，Redis 提供了过期时间的设置，可以用于控制数据的生命周期。
- 注意数据的序列化方式，Redis 支持多种序列化方式，可以根据实际需求选择合适的序列化方式。

## 9、特殊场景分析

**多维对象数据**

> 比如用户信息，包含用户 ID、用户名、密码、邮箱等信息，还有地址信息，包含省份、城市、街道等信息，还有订单信息，包含订单 ID、订单金额、订单状态等信息。

- 使用 Redis 的 Hash 类型存储多维对象数据，将二级信息按照address.city格式存储。适用于对象属性较少且访问频率较高的情况，方便对单个属性进行读写操作。
- 使用 JSON 序列化存储为 String，使用 Jackson 序列化工具。适用于对象结构复杂、嵌套层级深的情况，简单易用，但读写时需要进行序列化和反序列化操作，可能会影响性能。
- 结合使用多种数据结构：适用于对象不同部分有不同的访问模式和操作需求的情况，可以根据实际情况灵活选择数据结构。

Redis基础教程：[https://www.runoob.com/redis/redis-tutorial.html](https://www.runoob.com/redis/redis-tutorial.html)
`,readingMinutes:35},{title:`Springboot：项目配置`,date:`2025-03-05`,path:`/posts/backend/springboot-config`,category:`后端开发`,categorySlug:`backend`,tags:[`Springboot`],summary:`Springboot项目配置,Maven配置,热部署等`,content:`
## 1、配置Maven

#### 安装Maven
因为IDE自带的不太好用，加载比较慢，需要先将maven安装到本地，然后配置到IDE中。

下载地址：
https://maven.apache.org/download.cgi

下载Binary zip archive到本地，解压到本地就可以用了

本地目录比如：D:\\Development\\Java\\apache-maven-3.9.8

#### 修改Maven仓库国内镜像
打开 maven 的配置文件（ windows 机器一般在 maven 安装目录的 conf/settings.xml ）

https://developer.aliyun.com/mvn/guide
在conf/settings.xml的<mirrors></mirrors>标签中添加 mirror 子节点:
\`\`\`xml
<mirror>
  <id>aliyunmaven</id>
  <mirrorOf>*</mirrorOf>
  <name>阿里云公共仓库</name>
  <url>https://maven.aliyun.com/repository/public</url>
</mirror>
\`\`\`
找到localRepository说明内容，下边增加一行
\`\`\`xml
<localRepository>D:\\Development\\Java\\maven-repository</localRepository>
\`\`\`
#### 修改系统环境变量
PATH中添加maven的bin目录

例如：D:\\Development\\Java\\apache-maven-3.9.8\\bin

可以在命令中查看版本：mvn -v

#### 修改IDEA配置

当前项目配置：打开IDEA，文件→设置→构建执行部署→构建工具→Maven
- Maven主路径：修改为Maven的安装路径，比如：D:\\Development\\Java\\apache-maven-3.9.8
- 用户设置文件：修改为主路径下的setting文件，比如：D:\\Development\\Java\\apache-maven-3.9.8\\conf\\settings.xml
- 本地仓库：系统默认会根据setting读取对应的localRepository地址，如果没有读取则需要手动修改

为保证新建项目时，IDEA自动识别Maven配置
打开IDEA，文件→新建项目设置→为新项目设置→构建执行部署→构建工具→Maven

## 2、配置热部署

安装spring-boot-devtools依赖工具
\`\`\`xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-devtools</artifactId>
  <scope>runtime</scope>
  <optional>true</optional>
</dependency>
\`\`\`
打开IDEA：

文件→设置→构建执行部署→编译器→自动编译
- 勾选\`Build project automatically\`（自动构建项目）

文件→新建项目设置→为新项目设置→构建执行部署→编译器→自动编译
- 勾选\`Build project automatically\`（自动构建项目）

文件→设置→高级设置→编译器
- 勾选\`compiler.automake.allow.when.app.running\`（即使开发的应用程序档期啊你正在运行，也允许自动make启动）
`,readingMinutes:4},{title:`Springboot：过滤器`,date:`2025-03-05`,path:`/posts/backend/springboot-filter`,category:`后端开发`,categorySlug:`backend`,tags:[`Springboot`],summary:`Springboot的过滤器Filter，可以在请求前后做一些处理，比如权限校验等`,content:`
## 1、权限过滤器

项目中创建PermissionFilter类
\`\`\`java
package com.example.demo.config;

import jakarta.servlet.*;
import jakarta.servlet.annotation.WebFilter;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;

// 权限过滤器
@WebFilter(urlPatterns = "/*")
public class PermissionFilter implements Filter {

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain) throws IOException, ServletException {
        // 将 ServletRequest 和 ServletResponse 转换为 HttpServletRequest 和 HttpServletResponse
        // 这样可以使用 HTTP 协议特有的方法
        HttpServletRequest httpRequest = (HttpServletRequest) request;
        HttpServletResponse httpResponse = (HttpServletResponse) response;

        // 模拟从请求中获取用户角色
        // 这里假设用户角色已经在会话中，并用于后续的权限检查
        String userRole = (String) httpRequest.getSession().getAttribute("userRole");

        // 模拟需要 ADMIN 角色才能访问的路径
        // 如果请求的路径以 "/admin/" 开头，检查用户角色是否为 ADMIN
        // 如果不是 ADMIN 角色，返回 403 错误，表示用户没有访问权限
        if (httpRequest.getRequestURI().startsWith("/admin/")) {
            if (!"ADMIN".equals(userRole)) {
                httpResponse.sendError(HttpServletResponse.SC_FORBIDDEN, "You don't have permission to access this resource.");
                return;
            }
        }

        // 如果用户有权限或者请求的资源不需要权限，继续执行链中的下一个过滤器或目标资源
        chain.doFilter(request, response);
    }
}

\`\`\`
`,readingMinutes:3},{title:`Springboot：HelloWorld`,date:`2025-03-05`,path:`/posts/backend/springboot-helloworld`,category:`后端开发`,categorySlug:`backend`,tags:[`Springboot`],summary:`- 生成器：选择Spring Initializr - 名称自定义，位置选择合适的位置，语言选择 Java ，类型选择 Maven ，组、工作、包按需填写 - JDK选择17以上，建议21（需要先安装），Java选择JD…`,content:`
## 1、创建Springboot项目
### 使用IDEA创建Springboot项目:
- 生成器：选择Spring Initializr
- 名称自定义，位置选择合适的位置，语言选择\`Java\`，类型选择\`Maven\`，组、工作、包按需填写
- JDK选择17以上，建议21（需要先安装），Java选择JDK对应的版本，打包选择\`Jar\`
- 点击下一步
选择Spring Web，点击Next，填写项目名称和路径，点击Next，选择Java版本，点击Next，选择依赖，点击Next，选择项目结构，点击Next，点击Finish。

### 选择依赖：
- Spring Web：用于构建Web应用程序（必选）
- Spring Boot DevTools：用于开发时的自动重启（可选）
- Lombok：用于简化Java代码（可选）
- Spring Boot Starter Test：用于测试Spring Boot应用程序（可选）
- 点击创建
## 2、启动项目

等Maven安装完全部依赖后，就可以启动项目了（建议先查看项目配置方法，将Maven仓库切换到阿里云镜像）

打开项目中src/main/java/com/example/demo目录下的DemoApplication.java文件，点击class左侧的绿色箭头，就可以启动项目了，也可以使用快捷键\`Shift+F10\`启动项目，或者点击IDEA上方的绿色箭头启动项目。

打开浏览器：http://localhost:8080/ 看到如下结果，说明项目创建成功。
\`\`\`
Whitelabel Error Page
This application has no explicit mapping for /error, so you are seeing this as a fallback.

Thu Aug 08 12:08:16 CST 2024
There was an unexpected error (type=Not Found, status=404).
\`\`\`
## 3、创建Controller
在项目目录下，创建controller目录，创建HelloController.java文件，代码如下：
\`\`\`java
package com.example.demo.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloWorldController {
    @GetMapping("/hello")
    public String hello() {
        return "Hello World!";
    }
}
\`\`\`

打开浏览器：http://localhost:8080/hello 就可以看到：\`Hello World!\`
`,readingMinutes:3},{title:`Springboot：拦截器`,date:`2025-03-05`,path:`/posts/backend/springboot-interceptor`,category:`后端开发`,categorySlug:`backend`,tags:[`Springboot`],summary:`Springboot的拦截器Interceptor，主要用户Cors跨域处理,权限校验等`,content:`
在请求被处理前，执行一些公共逻辑，例如检查用户是否认证、是否有权限访问受保护的资源、日志记录等；
可以在请求被处理前，对请求的数据进行预处理，还可以对返回的结果进行统一处理。

## 1、Cors跨域处理
在项目中创建config文件包，然后创建WebConfig类，代码如下：
\`\`\`java
package com.example.demo.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    /**
     * 添加跨域资源共享（CORS）映射配置
     * 该方法用于配置允许从哪些域对资源进行跨域请求
     *
     * @param registry CorsRegistry对象，用于注册CORS映射
     */
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        // 配置跨域请求的映射路径，"/**"表示匹配所有路径
        registry.addMapping("/**")
                // 配置允许跨域请求的源，此处为本地开发环境地址
                .allowedOrigins("http://localhost:5173")
                // 允许在请求中携带凭证（如Cookies）
                .allowCredentials(true)
                // 配置允许的请求头，"*"表示允许所有请求头
                .allowedHeaders("*")
                // 配置允许的HTTP方法，此处允许GET、POST和DELETE请求
                .allowedMethods("GET", "POST", "DELETE");
    }
}
\`\`\`

## 2、登录校验
#### 1、创建拦截器
定义一个类并实现HandlerInterceptor接口。

可以根据需求实现接口中的三个方法：preHandle（在请求处理之前调用）、postHandle（在请求处理之后，但在视图渲染之前调用）和afterCompletion（在整个请求结束之后调用）

项目config文件下创建LoginInterceptor类，代码如下：
\`\`\`java
package com.example.demo.config;

import cn.dev33.satoken.stp.StpUtil;
import cn.hutool.core.util.StrUtil;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

@Slf4j
@Component
public class LoginInterceptor implements HandlerInterceptor {
    /**
     * 在请求处理之前进行预处理
     *
     * @param request 	HttpServletRequest对象，包含请求相关的信息
     * @param response 	HttpServletResponse对象，用于响应请求
     * @param handler 	处理请求的处理器对象
     * @return boolean  返回true表示继续执行下一个拦截器或处理器，返回false表示中断请求处理
     * @throws Exception 如果预处理过程中发生异常，则抛出异常
     */
    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        // 获取请求的URI并记录，以便于后续的日志审计或调试
        String requestURI = request.getRequestURI();
        log.info("请求的URI：{}",requestURI);

        // 获取请求头中的Authorization信息，用于验证用户身份
        String authorization = request.getHeader("authorization");
        log.info("请求的Authorization：{}",authorization);

        // 如果Authorization信息不为空，进一步验证用户身份
        if (authorization != null) {
            // 使用sa-token工具类，通过Authorization信息获取用户ID
            String userId = (String) StpUtil.getLoginIdByToken(authorization);
            log.info("用户ID：{}",userId);

            // 使用hutool工具类，验证用户ID是否为空，如果为空则抛出异常，表示用户未登录
            if (StrUtil.isBlank(userId)){
                throw new RuntimeException("用户未登录！");
            }
            // 将用户ID存入请求属性中，以便于后续的处理器可以使用
            request.setAttribute("userId",userId);
        } else {
            // 如果Authorization信息为空，记录日志并返回false，中断请求处理
            log.info("Token获取失败！");
            return false;
        }

        // 返回true，表示预处理完成，继续执行下一个拦截器或处理器
        return true;
    }
}
\`\`\`
#### 2、将拦截器添加到配置文件中
编辑config文件下的WebConfig类，代码如下：
\`\`\`java
package com.example.demo.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.util.List;


@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Autowired
    private LoginInterceptor loginInterceptor;
    /**
     * 配置拦截器
     *
     * 该方法用于向应用程序添加拦截器，以在请求处理之前或之后执行特定逻辑
     * 它特别指定了不需要拦截的路径，通常是登录和验证码相关的路径，以允许未登录的用户访问这些资源
     *
     * @param registry InterceptorRegistry的实例，用于注册拦截器
     */
    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        // 定义不需要拦截的路径列表，包括系统用户登录、普通用户登录和验证码相关路径
        List<String> excludePathList = List.of(
                "/system/user/login",
                "/user/login",
                "/captcha/**"
        );
        // 向registry中添加登录拦截器，应用于所有路径，但排除上述定义的路径
        registry.addInterceptor(loginInterceptor)
                .addPathPatterns("/**").excludePathPatterns(excludePathList);
    }
}
\`\`\`

## 3、权限校验

#### 1、创建拦截器

项目config文件下创建PermissionInterceptor类，代码如下：
\`\`\`java
package com.example.demo.config;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

@Slf4j
@Component
public class PermissionInterceptor implements HandlerInterceptor {
    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {

        // 场景1：按角色校验：模拟从请求中获取用户角色
        String userRole = (String) request.getSession().getAttribute("userRole");

        // 模拟需要 ADMIN 角色才能访问的路径
        if (request.getRequestURI().startsWith("/admin/")) {
            if (!"ADMIN".equals(userRole)) {
                response.sendError(HttpServletResponse.SC_FORBIDDEN, "You don't have permission to access this resource.");
                return false;
            }
        }

        // 场景2：按接口权限校验：首次查询菜单权限时，将对应菜单关联的接口权限保存到redis中，后续直接从redis查询接口权限即可。


        


        return true;
    }
}

\`\`\`
#### 2、将拦截器添加到配置文件中
\`\`\`java
package com.example.demo.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import java.util.List;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Autowired
    private PermissionInterceptor permissionInterceptor;

    /**
     * 配置拦截器
     *
     * 该方法用于向应用程序添加拦截器，以在请求处理之前或之后执行特定逻辑
     *
     * @param registry InterceptorRegistry的实例，用于注册拦截器
     */
    @Override
    public void addInterceptors(InterceptorRegistry registry) {

        // 可以添加多个拦截器registry.addInterceptor(拦截器).addPathPatterns("/**");

        // 向registry中添加权限拦截器，对所有路径进行拦截
        registry.addInterceptor(permissionInterceptor).addPathPatterns("/**");
    }
}

\`\`\`
`,readingMinutes:13},{title:`正则表达式教程`,date:`2022-12-19`,path:`/posts/frontend/regexp-tutorial`,category:`前端开发`,categorySlug:`frontend`,tags:[`正则表达式`],summary:`符号 意思 --- --- ? 0个或1个 + 1个或多个 \\ 0个或多个 . 除换行符\\n之外的任何单字符 ^ 开始符，在方括号内容使用是取反的意思 $ 结束符 () 子表达式，匹配整体：123 [] 子表达式，逐个匹…`,content:`
#### 匹配符
|符号|意思|
|---|---|
|?|0个或1个|
|+|1个或多个|
|\\*|0个或多个|
|.|除换行符\\n之外的任何单字符|
|^|开始符，在方括号内容使用是取反的意思|
|$|结束符|
|()|子表达式，匹配整体：123|
|[]|子表达式，逐个匹配：1、2、3|
|\\ |转义字符|
|{}|限定表达式|
|{n,m}|满足条件且长度为n~m的字符串，{n}匹配n次，{n,}匹配至少n次|
|[^abc]|取反，匹配除了a、b、c之外的其它内容|
|[a-z]|区间，匹配a~z的所有字母，还有[0-9]、[A-Z]等|
|.|匹配除了换行之外的所有字符，等同于[^\\n\\r]|
|\\| |多个选择一个|
|[\\s\\S]|匹配所有但不包括换行，\\s所有空白符，等价于[\\f\\n\\r\\t\\v]。\\S所有非空白符，等价于[^\\f\\n\\r\\t\\v]。|
|\\w|匹配字母、数字、下划线。等价于 [A-Za-z0-9_] |
|\\f|换页符，等价于\\x0c和\\cL|
|\\n|换行符，等价于\\x0a和\\cJ|
|\\r|回车符，等价于\\x0d和\\cM|
|\\t|制表符，等价于\\x09和\\cI|
|\\v|垂直制表符，等价于\\x0b和\\cK|

#### 修饰符
|修饰符|含义|
|--|--|
|g|	global - 全局匹配 |
|i|	ignore - 不区分大小写|
|m|multi line - 多行匹配，尤其是有^和$边界符时|
|s|特殊字符圆点 . 中包含换行符 \\n|
|u|Unicode,匹配Unicode字符|

#### 不同语言

|语言|.|[]|^|$|\\(\\)|\\{\\}|?|+|\\||()|
|--|--|--|--|--|--|--|--|--|--|--|
|javascript|√|√|√|√|√||√|√|√|√|
|php|√|√|√|√|√||||||
|python|√|√|√|√|√|√|√|√|√|√|
|java|√|√|√|√|√|√|√|√|√|√|


#### PHP处理emoji

1、emoji保存到数据库中：将emoji的Unicode以json格式存在数据库中
\`\`\`
$emoji_matched = preg_match_all('/./u', $content, $emoji_matches);//以Unicode格式匹配所有字符
if ($emoji_matched) {
    foreach ($emoji_matches[0] as $e) {
        if (strlen($e) >= 4) {//字符长度>=4是为emoji
            $content = str_replace($e, json_encode($e), $content);
        }
    }
}
\`\`\`
2、从数据库中读取后回显为emoji
\`\`\`
$content = htmlspecialchars_decode($post['post_content']);
$matched = preg_match_all('/("\\\\\\u).+?(")/', $content, $matches, PREG_SET_ORDER);
if ($matched) {
    foreach ($matches as $m) {
        $content = str_replace($m[0], json_decode($m[0]), $content);

    }
}
\`\`\`

#### Javascript匹配emoji
\`\`\`javascript
// Match almost all emoji
const str = "Hello 😃 😄";
const regexExp = /(\\u00a9|\\u00ae|[\\u2000-\\u3300]|\\ud83c[\\ud000-\\udfff]|\\ud83d[\\ud000-\\udfff]|\\ud83e[\\ud000-\\udfff])/gi;
regexExp.test(str);// true
\`\`\`
`,readingMinutes:4},{title:`项目管理三要素`,date:`2022-10-28`,path:`/posts/career/three-elements-of-project-management`,category:`职场思考`,categorySlug:`career`,tags:[`项目管理`],summary:`项目管理的三要素分别是: - 时间 - 成本 - 质量 项目启动时三要素维持的是一个等边三角形，随着项目的推进这个三角形的夹角肯定会变形，因为每一个要素的变化都会影响其他两个元素，导致夹角的变化。 做为项目经理的职责就是…`,content:`
项目管理的三要素分别是:

- 时间
- 成本
- 质量

项目启动时三要素维持的是一个等边三角形，随着项目的推进这个三角形的夹角肯定会变形，因为每一个要素的变化都会影响其他两个元素，导致夹角的变化。

做为项目经理的职责就是掌控这个三角形维持着一个合理的角度。在一个项目中，客户往往关心的是质量；而老板掌控着资源，也就是决定着成本；只有时间才是项目经理唯一可以完全掌控的要素。

三个要素互相制约，找准一个平衡点，才能让三者平衡。很多时候，由于外在和内在的压力，取舍是免不了的。要做好取舍分析，项目经理要懂得六件事：

1. 要很清楚地了解项目冲突的基本原因；
1. 重新确认项目的目的；
1. 了解项目现处的环境及目前状况；
1. 寻求可行的其它方法；
1. 选择最佳的其他方法；
1. 重新策划项目计划。
`,readingMinutes:1},{title:`胜任力模型`,date:`2022-07-13`,path:`/posts/career/opportunity-model`,category:`职场思考`,categorySlug:`career`,tags:[`职场`,`胜任力`],summary:`1. Ownership(主人翁精神) 1. Proactive(主动积极) 1. Passion(工作热情) 1. Optimism(乐观自信) 1. Result-Driven(结果导向) 1. Thoughtful…`,content:`
#### 职场优秀素质：

1. Ownership(主人翁精神)
1. Proactive(主动积极)
1. Passion(工作热情)
1. Optimism(乐观自信)
1. Result-Driven(结果导向)
1. Thoughtful(思维缜密)
1. Sense of Urgency(紧迫感)
1. Negotiator(谈判专家)
1. Inspiring(煽动力)
1. Taste(个人品位)
1. Yes, I Can(我能)

#### 顶级素质
- Negotiator(谈判专家)
- Inspiring(煽动力)
- Taste(个人品位)

#### 领先素质
- Result-Driven(结果导向)
- Thoughtful(思维缜密)
- Sense of Urgency(紧迫感)
- Yes, I Can(我能)

#### 底层素质
- Ownership(主人翁精神)
- Proactive(主动积极)
- Passion(工作热情)
`,readingMinutes:1},{title:`JavaScript常用校验方法`,date:`2021-11-15`,path:`/posts/frontend/javascript-validation-method`,category:`前端开发`,categorySlug:`frontend`,tags:[`JavaScript`],summary:``,content:`
\`\`\`javascript
// 是否为空
vernull = function(value){
　　if(value.trim(value).length == 0){
　　　　return false;
　　}else{
　　　　return true;
　　}
}
// 身份证校验
veridc = function(value){
　　var ext = /(^\\d{15}&)|(^\\d{18})|(^\\d{17}(\\d|X|x)$)/;
　　return ext.test(value);
}

 
// 英文校验
veren = function(value){
　　var ext = /(^[a-zA-Z]+$)/;
　　return ext.test(value);
}

 
// 数字校验
vernum = function(value){
　　var ext = /^[0-9]*$/;
　　return ext.test(value);
}

 // 小数校验
verdou = function(value){
　　var ext = /^[0-9]+(.[0-9]{1,3})?$/;
　　return ext.test(value);
}

 
// 邮箱校验
vermail = function(value){
　　var ext = /^([a-zA-Z0-9_-])+@([a-zA-Z0-9_-])+((\\.[a-zA-Z0-9_-]{2,3}){1,2})$/;
　　return ext.test(value);
}

 
// 手机号校验
vermob =function(value){
　　var ext = /^1[3456789][0-9]{9}$/;
　　return ext.test(value);
}
\`\`\`
`,readingMinutes:2},{title:`Axure高级教程`,date:`2021-08-06`,path:`/posts/tools/axure-advanced-tutorial`,category:`工具效率`,categorySlug:`tools`,tags:[`Axure`],summary:`在axure交互设计时，函数可以用在条件公式和需要赋值的地方，其基本语法是用双方括号包含，变量值和函数用英文句号连接。 例如：[[LVAR. Width]] 表示变量LVAR的宽度，[[This. Width]] 当前元…`,content:`
在axure交互设计时，函数可以用在条件公式和需要赋值的地方，其基本语法是用双方括号包含，变量值和函数用英文句号连接。
> 例如：[[LVAR. Width]] 表示变量LVAR的宽度，[[This. Width]] 当前元件的宽度
### 一、元件函数
|   名称   | 用途                                                   |
| :------: | :----------------------------------------------------- |
|   This   | 获取当前元件对象。当前元件是指当前添加交互动作的元件   |
|  Target  | 获取目标元件对象。目标元件是指当前交互动作控制的元件。 |
|    x     | 获取元件对象的X轴坐标值。                              |
|    y     | 获取元件对象的Y轴坐标值。                              |
|  width   | 获取元件对象的宽度值                                   |
| scrollX  | 获取元件对象的水平滚动距离（当前仅限动态面板）         |
| scrollY  | 获取元件对象的垂直滚动距离（当前仅限动态面板）         |
|   text   | 获取元件对象的文本文字                                 |
|   name   | 获取元件对象的自定义名称。                             |
|   top    | 获取元件对象的上边界坐标值。                           |
|   left   | 获取元件对象的左边界坐标值。                           |
|  right   | 获取元件对象的右边界坐标值。                           |
|  bottom  | 获取元件对象的下边界坐标值。                           |
| opacity  | 获取元件对象的不透明比例。                             |
| rotation | 获取元件对象的旋转角度。                               |

### 二、鼠标指针函数
---
|   名称   | 用途                                                   |
| :------: | :----------------------------------------------------- |
|	Cursor.x	|	鼠标指针在页面中位置的X轴坐标。	|
|	Cursor.y	|	鼠标指针在页面中位置的Y轴坐标。	|
|	DragX	|	鼠标指针沿X轴拖动元件时的瞬间(0.01秒)拖动距离。	|
|	DragY	|	鼠标指针沿Y轴拖动元件时的瞬间(0.01秒)拖动距离。	|
|	TotalDragX	|	鼠标指针拖动元件从开始到结束的X轴移动距离。	|
|	TotalDragY	|	鼠标指针拖动元件从开始到结束的Y轴移动距离。	|
|	DragTime	|	鼠标指针拖动元件从开始到结束的总时长。	|

### 三、窗口函数
---
|   名称   | 用途                                                   |
| :------: | :----------------------------------------------------- |
|	Window.width	|	打开原型页面的浏览器当前宽度。	|
|	Window.height	|	打开原型页面的浏览器当前高度。	|
|	Window.scrollX	|	浏览器中页面水平滚动的距离。	|
|	Window.scrollY	|	浏览器中页面垂直滚动的距离。	|

### 四、页面函数
---
|   名称   | 用途                                                   |
| :------: | :----------------------------------------------------- |
|	PageName	|	获取当前页面的名称。	|

### 五、数字函数
---
|   名称   | 用途                                                   |
| :------: | :----------------------------------------------------- |
|toExponential(decimalPoints)		|	用途：值转换为指数计数法。<br/>参数：decimalPoints为保留小数的位数。	|
|toFixed(decimalPoints)		| 用途：将一个数字转为保留指定位数的小数，小数位数超出指定位数时进行四舍五入。<br/>参数：decimalPoints为保留小数的位数。 |
|toPrecision(length)		| 用途：把数字格式化为指定的长度。<br/>参数：length为格式化后的数字长度，小数点不计入长度。 |

### 六、数学函数
---
|   名称   | 用途                                                   |
| :------: | :----------------------------------------------------- |
|	Math.abs(x)	|	计算参数数值的绝对值。 参数：x为数值。	|
|	Math.acos(x)	|	获取一个数值的反余弦弧度值，其范围是 0~ pi 。 参数：x为数值，范围在 -1~1 之间。	|
|	Math.asin(x)	|	获取一个数值的反正弦值。 参数：x为数值，范围在 -1~1 之间。	|
|	Math.atan(x)	|	获取一个数值的反正切值。 参数：x为数值。	|
|	Math.atan2(y,x)	|	获取某一点(x,y)的角度值。 参数：“x,y”为点的坐标数值。	|
|	Math.ceil(x)	|	向上取整函数，获取大于或者等于指定数值的最小整数。 参数：x为数值	|
|	Math.cos(x)	|	余弦函数。 参数：x为弧度数值。	|
|	Math.exp(x)	|	指数函数，计算以e为底的指数。 参数：x为数值。	|
|	Math.floor(x)	|	向下取整函数，获取小于或者等于指定数值的最大整数。 参数：x为数值。	|
|	Math.log(x)	|	对数函数，计算以e为底的对数值。 参数：x为数值。	|
|	Math.max(x,y)	|	获取参数中的最大值。 参数：“x,y”表示多个数值，而非2个数值。	|
|	Math.min(x,y)	|	获取参数中的最小值。 参数：“x,y”表示多个数值，而非2个数值。	|
|	Math.pow(x,y)	|	幂函数，计算x的y次幂。 参数：x不能为负数且y为小数，或者x为0且y小于等于0。	|
|	Math.random()	|	随机数函数，返回一个0~1之间的随机数。 示例：获取10-15之间的随机小数，计算公式为Math.random()*5+10。	|
|	Math.sin(x)	|	正弦函数。 参数：x为弧度数值。	|
|	Math.sqrt(x)	|	平方根函数。 参数：x为数值。	|
|	Math.tan(x)	|	正切函数。 参数：x为弧度数值。	|

### 七、时间函数
---
|   名称   | 用途                                                   |
| :------: | :----------------------------------------------------- |
|	Now	|	获取当前计算机系统日期对象。	|
|	GenDate	|	获取原型生成日期对象。	|
|	getDate()	|	获取日期对象“日期”部分数值(1 ~ 31)。	|
|	getDay()	|	获取日期对象“星期”部分的数值(0 ~ 6)。	|
|	getDayOfWeek()	|	获取日期对象“星期”部分的英文名称。	|
|	getFullYear()	|	获取日期对象“年份”部分四位数值。	|
|	getHours()	|	获取日期对象“小时”部分数值(0 ~ 23)。	|
|	getMilliseconds()	|	获取日期对象的毫秒数(0 ~ 999)。	|
|	getMinutes()	|	获取日期对象“分钟”部分数值(0 ~59)。	|
|	getMonth()	|	获取日期对象“月份”部分的数值(1 ~ 12)。	|
|	getMonthName()	|	获取日期对象“月份”部分的英文名称。	|
|	getSeconds()	|	获取日期对象“秒数”部分数值(0 ~59)。	|
|	getTime()	|	获取当前日期对象中的时间值。该时间值表示从1970年1月1日00:00:00开始，到当前日期对象时，所经过的毫秒数，以格林威治时间为准。	|
|	getTimezoneOffset()	|	获取世界标准时间(UTC)与当前主机时间之间的分钟差值。	|
|	getUTCDate()	|	使用世界标准时间获取当前日期对象“日期”部分数值(1 ~ 31)。	|
|	getUTCDay()	|	使用世界标准时间获取当前日期对象“星期”部分的数值(0 ~ 6)。	|
|	getUTCFullYear()	|	使用世界标准时间获取当前日期对象“年份”部分四位数值。	|
|	getUTCHours()	|	使用世界标准时间获取当前日期对象“小时”部分数值(0 ~ 23)	|
|	getUTCMilliseconds()	|	使用世界标准时间获取当前日期对象的毫秒数(0 ~ 999)。	|
|	getUTCMinutes()	|	使用世界标准时间获取当前日期对象“分钟”部分数值(0 ~59)。	|
|	getUTCMonth()	|	使用世界标准时间获取当前日期对象“月份”部分的数值(1 ~ 12)。	|
|	getUTCSeconds()	|	使用世界标准时间获取当前日期对象“秒数”部分数值(0 ~59)。	|
|	Date.parse(datestring)	|	用于分析一个包含日期的字符串，并返回该日期与1970年1月1日00:00:00之间相差的毫秒数 参数：datestring为日期格式的字符串，格式为：yyyy/mm/dd hh:mm:ss。	|
|	toDateString()	|	以字符串的形式获取一个日期。	|
|	toISOString()	|	获取当前日期对象的IOS格式的日期字串，格式：YYYY-MM-DDTHH:mm:ss.sssZ。	|
|	toJSON()	|	获取当前日期对象的JSON格式的日期字串，格式： YYYY-MM-DDTHH:mm:ss.sssZ。	|
|	toLocaleDateString()	|	以字符串的形式获取本地化当前日期对象。并且只包含“年月日”部分的短日期信息。	|
|	toLocaleTimeString()	|	以字符串的形式获取本地化当前日期对象。并且只包含“时分秒”部分的短日期信息。	|
|	toUTCString()	|	以字符串的形式获取相对于当前日期对象的世界标准时间。	|
|	Date.UTC(year,month,day,hour,min,sec,millisec)	|	获取相对于1970 年 1 月 1 日 00:00:00的世界标准时间，与指定日期对象之间相差的毫秒数。 参数：组成指定日期对象的年、月、日、时、分、秒以及毫秒的数值。	|
|	valueOf()	|	获取当前日期对象的原始值。	|
|	addYears(years)	|	将指定的年份数加到当前日期对象上，获取一个新的日期对象。 参数：years为整数数值，正负均可。	|
|	addMonths(months)	|	将指定的月份数加到当前日期对象上，获取一个新的日期对象。 参数：months为整数数值，正负均可。	|
|	addDays(days)	|	将指定的天数加到当前日期对象上，获取一个新的日期对象。 参数：days为整数数值，正负均可。	|
|	addHours(hours)	|	将指定的小时数加到当前日期对象上，获取一个新的日期对象。 参数：hours为整数数值，正负均可。	|
|	addMinutes(minutes)	|	将指定的分钟数加到当前日期对象上，获取一个新的日期对象。 参数：minutes为整数数值，正负均可。	|
|	addSeconds(seconds)	|	将指定的秒数加到当前日期对象上，获取一个新的日期对象。 参数：seconds为整数数值，正负均可。	|
|	addMilliseconds(ms)	|	将指定的毫秒数加到当前日期对象上，获取一个新的日期对象。 参数：ms为整数数值，正负均可。	|
|	Year	|	获取系统日期对象“年份”部分的四位数值。	|
|	Month	|	获取系统日期对象“月份”部分数值(1 ~ 12)。	|
|	Day	|	获取系统日期对象“日期”部分数值(1 ~ 31)。	|
|	Hours	|	获取系统日期对象“小时”部分数值(0 ~ 23)。	|
|	Minutes	|	获取系统日期对象“分钟”部分数值(0 ~ 59)。	|
|	Seconds	|	获取系统日期对象“秒数”部分数值(0 ~ 59)。	|

### 八、字符串函数
---
|   名称   | 用途                                                   |
| :------: | :----------------------------------------------------- |
|	length	|	获取当前文本对象的长度，即字符个数；1个汉字的长度按1计算。	|
|	charAt(index)	|	获取当前文本对象中指定位置的字符； 参数：index为大于等于0的整数。	|
|	charCodeAt(index)	|	获取当前文本对象中指定位置字符的Unicode编码（中文编码段19968 ~ 40622）；字符起始位置从0开始。 参数：index为大于等于0的整数。	|
|	concat(‘string’)	|	将当前文本对象与另一个字符串组合。 参数：string为组合在后方的字符串。	|
|	indexOf(‘searchValue’,start)	|	从左至右获取查询字符串在当前文本对象中首次出现的位置。未查询到时返回值为-1。 参数：searchValue为查询的字符串；start为查询的起始位置。该参数可省略，官方未给出此参数，经测试可用。	|
|	lastIndexOf(‘searchvalue’,start)	|	从右至左获取查询字符串在当前文本对象中首次出现的位置。未查询到时返回值为-1。 参数：searchValue为查询的字符串；start为查询的起始位置。该参数可省略，官方未给出此参数，经测试可用。	|
|	replace(‘searchvalue’,’newvalue’)	|	用新的字符串替换当前文本对象中指定的字符串。 参数：searchvalue为被替换的字符串；newvalue为新文本对象或字符串。	|
|	slice(start,end)	|	从当前文本对象中截取从指定起始位置开始到终止位置之前的字符串。 参数：start为被截取部分的起始位置，该数值可为负数；end为被截取部分的终止位置，该数值可为负数。该参数可省略，省略该参数则由起始位置截取至文本对象结尾。	|
|	split(‘separator’,limit)	|	将当前文本对象中与分隔字符相同的字符转为“,”，形成多组字符串，并返回从左开始的指定组数。 参数：separator为分隔字符，分隔字符可以为空，为空时将分隔每个字符为一组；limit为返回组数的数值，该参数可以省略，省略该参数则返回所有字符串组。	|
|	substr(start,length)	|	从当前文本对象中指定起始位置开始截取一定长度的字符串。 参数：start为被截取部分的起始位置；length为被截取部分的长度，该参数可省略，省略该参数则由起始位置截取至文本对象结尾。	|
|	substring(from,to)	|	从当前文本对象中截取从指定位置到另一指定位置区间的字符串。右侧位置不截取。 参数：from为指定区间的起始位置；to为指定区间的终止位置，该参数可省略，省略该参数则由起始位置截取至文本对象结尾。	|
|	toLowerCase()	|	将文本对象中所有的大写字母转换为小写字母。	|
|	toUpperCase()	|	将当前文本对象中所有的小写字母转换为大写字母。	|
|	trim()	|	去除当前文本对象两端的空格。	|
|	toString()	|	将一个逻辑值转换为字符串。	|

### 九、中继器函数
---
|   名称   | 用途                                                   |
| :------: | :----------------------------------------------------- |
|	Repeater	|	中继器的对象。Item.Repeater即为Item所在的中继器对象。	|
|	visibleItemCount	|	中继器项目列表中可见项的数量。比如：项目列表共有15项，分页显示为每页6项。当项目列表在第1、2页时，可见项数量为6；当项目列表在第3页时，可见项数量为3。	|
|	itemCount	|	获取中继器项目列表的总数量，或者叫加载项数量。默认情况下项目列表的总数量会与中继器数据集中的数据行数量一致，但是，如果进行了筛选，项目列表的总数量则是筛选后的数量，这个数量不受分页影响。	|
|	dataCount	|	获取中继器数据集中数据行的总数量。	|
|	pageCount	|	获取中继器分页的总数量，即能够获取分页后共有多少页。	|
|	pageIndex	|	获取中继器项目列表当前显示内容的页码。	|
|	Item	|	获取数据集一行数据的集合，即数据行的对象。	|
|	TargetItem	|	目标数据行的对象。	|
|	Item.列名	|	获取数据行中指定列的值。	|
|	index	|	获取数据行的索引编号，编号起始为1，由上至下每行递增1。	|
|	isFirst	|	判断数据行是否为第1行；如果是第1行，返回值为“True”，否则为“False”。	|
|	isLast	|	判断数据行是否为最末行；如果是最末行，返回值为“True”，否则为“False”。	|
|	isEven	|	判断数据行是否为偶数行；如果是偶数行，返回值为“True”，否则为“False”。	|
|	isOdd	|	判断数据行是否为奇数行；如果是奇数行，返回值为“True”，否则为“False”。	|
|	isMarked	|	判断数据行是否为被标记；如果被标记，返回值为“True”，否则为“False”。	|
|	isVisible	|	判断数据行是否为可见行；如果是可见行，返回值为“True”，否则为“False”。	|
`,readingMinutes:17},{title:`财会常用知识点`,date:`2020-01-17`,path:`/posts/finance/finance-accounting`,category:`财经量化`,categorySlug:`finance`,tags:[`财会知识`],summary:`借贷记账法下，所有账户的结构都是左方为借方，右方为贷方，但借方、贷方反映会计要素数量变化的增减性质则是不固定的。不同性质的账户，借贷方所登记的内容不同，下面分别说明各类账户的结构。 有借必有贷，借贷必相等 1. 资产类账…`,content:`
## 借贷记账法

借贷记账法下，所有账户的结构都是左方为借方，右方为贷方，但借方、贷方反映会计要素数量变化的增减性质则是不固定的。不同性质的账户，借贷方所登记的内容不同，下面分别说明各类账户的结构。

**有借必有贷，借贷必相等**

1. 资产类账户的结构
在资产类账户中，它的借方记录资产的增加额，贷方记录资产的减少额。在同一会计期间（年、月），借方记录的合计数额称作本期借方发生额，贷方记录的合计数称作本期贷方发生额，在每一会计期间的期末将借贷方发生额相比较，其差额称作期末余额。资产类账户的期末余额一般在借方。

    资产类账户的期末余额可根据下列公式计算：
    \`\`\`期末余额（借方）= 期初余额 + 本期借方发生额 - 本期贷方发生额\`\`\`

2. 负债类账户和所有者权益类账户的结构
负债及所有者权益类账户的结构与资产类账户正好相反，其贷方记录负债及所有者权益的增加额；借方记录负债及所有者权益的减少额，期末余额一般应在贷方。

    负债类账户和所有者权益类账户的期末余额可根据下列公式计算：
    \`\`\`期末余额（贷方）= 期初余额 + 本期贷方发生额 - 本期借方发生额\`\`\`

3. 成本费用类账户的结构
成本类账户的结构与资产类账户的结构基本相同，账户的借方记录费用成本的增加额，账户的贷方记录费用成本转入抵销收益类账户（减少）的数额，由于借方记录的费用成本的增加额一般都要通过贷方转出，所以账户通常没有余额。如果有余额，也表现为借方余额。

4. 收益类账户的结构
收益类账户的结构则与负债类账户和所有者权益类账户的结构基本相同，收入的增加额记入账户的贷方，收入转出（减少额）则应记入账户的借方，由于贷方记录的收入增加额一般要通过借方转出，所以账户通常也没有期末余额。如果有余额，同样也表现为贷方余额。
`,readingMinutes:2},{title:`ATR：均幅指标`,date:`2019-12-27`,path:`/posts/finance/average-true-range`,category:`财经量化`,categorySlug:`finance`,tags:[`量化交易`],summary:`Average True Range 取一定时间周期内的股价波动幅度的移动平均值，通常使用14天。 由于惊恐抛售所驱使的价格的剧烈下跌，这一指标在市场底部通常可以达到一个较高的价值。这一指标对于长期持续边幅移动的时段是非…`,content:`
Average True Range
取一定时间周期内的股价波动幅度的移动平均值，通常使用14天。

由于惊恐抛售所驱使的价格的剧烈下跌，这一指标在市场底部通常可以达到一个较高的价值。这一指标对于长期持续边幅移动的时段是非常典型的，这一情况通常发生在市场的顶部，或者是在价格巩固期间。平均波幅通道技术指标依据同样的原则，可以被解释成为其他一些易变指数。根据这个指标来进行预测的原则可以表达为：该指标价值越高，趋势改变的可能性就越高；该指标的价值越低，趋势的移动性就越弱。

> t：当日tody；
> p：上一个节点previous
> n：时间单元unit；
> Ci：第i日的收盘价close；
> Hi：第i日的最高价height；
> Li：第i日的最低价low。

$$
TR = Max[(H-L),Abs(H-C_p),Abs(L-C_p)]
$$
> Max 取最大值
> Abs 取绝对值absolute

$$
ATR = \\Big( \\frac{1}{n}\\Big) \\sum^{(n)}_{(i=1)} TR_i
$$

波动性较高的股票具有较高的ATR，而波动性较低的股票具有较低的ATR。
它的创建是为了使交易者可以通过简单的计算来更准确地衡量资产的每日波动性。该指标未指示价格方向；相反，它主要用于衡量由缺口引起的波动并限制上下波动
ATR的使用通常用作退出方法，无论如何做出进入决定

可以使用ATR方法来确定头寸规模，从而说明单个交易者自己接受风险的意愿以及基础市场的波动性

#### ATR使用范围

1、利用ATR资金配比
通过ATR指标的具体数值我们可以看到一些基本的信息,从中分别具体货币的波动情况,这样就可以调整资金的配比.并且每种产品的价格都在不断的波动中,所以可以根据具体的ATR指标的参数来调整交易的计划

2、利用ATR选择入场点位
短期ATR一般大于长期的ATR,我们可以通过短期和长期的波动性的差值,并根据相应的价格方向入场,同时在趋势比较稳定的时候平仓出局.

3、利用ATR止损
著名的海龟法则中,海龟交易法则按照价格高于初始价格0.5ATR进行加仓操作,按照价格低于建仓价2ATR进行止损操作.
`,readingMinutes:2},{title:`BackTrader学习笔记`,date:`2019-12-23`,path:`/posts/finance/backtrader`,category:`财经量化`,categorySlug:`finance`,tags:[`量化交易`],summary:`BackTrader是开源免费的量化交易策略回测系统， 运行流程： 1. 引入backtrader 2. 加载和注入数据Feed（cerebro.adddata） 3. 执行：cerebro.run() 4. 可视化结果…`,content:`
## 一、BackTrader介绍
BackTrader是开源免费的量化交易策略回测系统，
运行流程：
1. 引入backtrader
2. 加载和注入数据Feed（cerebro.adddata）
3. 执行：cerebro.run()
4. 可视化结果：cerebro.plot()

## 二、安装BackTrader
#### 1、安装环境要求：
- Python 2.7
- Python 3.2 / 3.3/ 3.4 / 3.5
- pypy/pypy3
- Matplotlib> = 1.4.1（如果需要绘图的话需要配置）

####  2、兼容Python2.x/3.x
\`\`\`python
from __future__ import (absolute_import, division, print_function,unicode_literals)
\`\`\`

#### 3.1、通过pip安装:
\`pip install backtrader\`

如果想同时安装matplotlib：
\`pip install backtrader[plotting]\`

#### 3.2、通过源安装
https://github.com/mementum/backtrader
python安装源文件，自己搜索

#### 3.3、通过pycharm安装
新建项目 -> Files -> Settings -> Project 项目名称 -> Project Interpreter -> 右侧加号，搜索\`backtrader\` Install Package即可

## 三、backtrader用法
#### 1、使用前说明
常用数据名称：
开盘价，最高价，最低价，收盘价，成交量，持仓量

数据索引方式：
当前值：[0]
前一个值：[-1]
前2个值：[-2]
……
> 说明：所有的数字都是历史值，所以只能往后推

##### 1、基本功能
\`\`\`python
from __future__ import (absolute_import, division, print_function,unicode_literals) 
#让python2兼容python3，python3环境下可以不用写

#引入backtrader
import backtrader as bt

if __name__ == '__main__':
    cerebro = bt.Cerebro()
    cerebro.broker.setcash(100.0) #可以自定义金额

    print('Starting Portfolio Value: %.2f' % cerebro.broker.getvalue())

    cerebro.run()

    print('Final Portfolio Value: %.2f' % cerebro.broker.getvalue())
\`\`\`
执行结果：
> Starting Portfolio Value: 100.00
> 
> Final Portfolio Value: 100.00

##### 2、添加数据

> 说明：
> \`os.path.dirname\` 当前文件的绝对路劲目录（不包含文件名）
> \`__file__\` 当前文件绝对路劲+文件名
> \`os.path.abspath(path)\` 输出绝对路劲、当前目录、上级目录等（反斜杠）
> \`sys.argv[0]\` 当前文件绝对路劲+文件名（本地目录，正斜杠，用的时候需要转化成反斜杠）
> \`\`\`\`
> print(sys.argv[0]) #输出：D:/python/futures/macd.py
> print(os.path.abspath(sys.argv[0])) #输出：D:\\python\\futures\\macd.py
> print(os.path.dirname(os.path.abspath(sys.argv[0]))) #输出：D:\\python\\futures
> \`\`\`\`

代码：
\`\`\`python
import datetime  # For datetime objects
import os.path  # To manage paths
import sys  # To find out the script name (in argv[0])

# Import the backtrader platform
import backtrader as bt

if __name__ == '__main__':
    # Create a cerebro entity
    cerebro = bt.Cerebro()

    # Datas are in a subfolder of the samples. Need to find where the script is
    # because it could have been called from anywhere
    modpath = os.path.dirname(os.path.abspath(sys.argv[0]))
    datapath = os.path.join(modpath, '../../datas/orcl-1995-2014.txt')

    # Create a Data Feed
    data = bt.feeds.YahooFinanceCSVData(
        dataname=datapath,
        # Do not pass values before this date
        fromdate=datetime.datetime(2000, 1, 1),
        # Do not pass values after this date
        todate=datetime.datetime(2000, 12, 31),
        reverse=False)

    # Add the Data Feed to Cerebro
    cerebro.adddata(data)

    # Set our desired cash start
    cerebro.broker.setcash(100000.0)

    # Print out the starting conditions
    print('Starting Portfolio Value: %.2f' % cerebro.broker.getvalue())

    # Run over everything
    cerebro.run()

    # Print out the final result
    print('Final Portfolio Value: %.2f' % cerebro.broker.getvalue())
\`\`\`
运行结果：
> Starting Portfolio Value: 1000000.00
> 
> Final Portfolio Value: 1000000.00
`,readingMinutes:6},{title:`常用平均数`,date:`2019-12-20`,path:`/posts/finance/average`,category:`财经量化`,categorySlug:`finance`,tags:[`量化交易`],summary:`一组数据的所有数据之和除以数据个数，反映数据集中的趋势 n数连续乘积，然后开n次方根 每一个数值取倒数，然后将所有倒数求平均，然后将得到的平均数取到数 如果是一个含有重复数据的数组n，所有数的合除以所有数重复出现的总次数…`,content:`
#### 算数平均数

一组数据的所有数据之和除以数据个数，反映数据集中的趋势
$$
A_n = \\frac{a_1+a_2+a_3+\\cdots+a_n}{n}
$$

#### 几何平均数

n数连续乘积，然后开n次方根
$$
G_n = \\sqrt[n]{a_1 \\times a_2 \\times a_3 \\times \\cdots \\times a_n}
$$

#### 调和平均数（数学，非统计）

每一个数值取倒数，然后将所有倒数求平均，然后将得到的平均数取到数
$$
H_n = \\frac{n}{\\frac{1}{a_1} + \\frac{1}{a_2} \\frac{1}{a_3} + \\cdots + \\frac{1}{a_n}}
$$

#### 加权平均数

如果是一个含有重复数据的数组n，所有数的合除以所有数重复出现的总次数，
数字$x_n$出现的次数是$f_n$
$$
n = f_1 + f_2 + f_3 + \\cdots + f_n
$$
$$
\\overline{X} = \\frac{x_1 \\times f_1 + x_2 \\times f_2 + x_3 \\times f_3 + \\cdots + x_n \\times f_n}{n}
$$

#### 平方平均数

n个数据先单个平方，再整体平均，最后再开平方
$$
M_n = \\sqrt{\\frac{a^2_1+a^2_2+a^2_3+ \\cdots +a^2_n}{n}}
$$
#### 指数平均数(EXPMA,简称EMA)

对序列 $\\{x_n\\}$ 定义其截至第 n 项的周期为N 的指数移动平均 $EMA_N(x_n)$ 为
$$
EMA_N(x_n) = \\frac{2}{N + 1} \\sum^{\\infty}_{k=0} \\bigg(\\frac{N - 1}{N + 1}\\bigg)^k x_n-k
$$

#### 中位数

$X_1,X_2,X_3,\\cdots,X_n$ 是总体样本，然后按照从小到大排序：
$$X_{(1)},X_{(2)},X_{(3)}\\cdots,X_{(n)}$$

n为奇数时：$m_{0.5} = X_{\\frac{n+1}{2}}$

n为偶数时：$m_{0.5}= \\frac{X_{(n/2)}+X_{(n/2+1)}}{2}$
`,readingMinutes:2},{title:`MACD 平滑异同移动平均指标`,date:`2019-12-20`,path:`/posts/finance/macd`,category:`财经量化`,categorySlug:`finance`,tags:[`量化交易`],summary:`MACD(Moving Average Convergence Divergence),是根据均线的构造原理，对股票价格的收盘价进行平滑处理，求出算术平均值以后再进行计算，是一种趋向类指标。 MACD指标是运用快速（短期…`,content:`
#### MACD原理介绍
 MACD(Moving Average Convergence Divergence),是根据均线的构造原理，对股票价格的收盘价进行平滑处理，求出算术平均值以后再进行计算，是一种趋向类指标。

MACD指标是运用快速（短期）和慢速（长期）移动平均线及其聚合与分离的征兆，加以双重平滑运算。而根据移动平均线原理发展出来的MACD，一则去除了移动平均线频繁发出假信号的缺陷，二则保留了移动平均线的效果，因此，MACD指标具有均线趋势性、稳重性、安定性等特点，是用来研判买卖股票的时机，预测股票价格涨跌的技术分析指标 。

MACD指标主要是通过EMA、DIF和DEA（或叫MACD、DEM）这三值之间关系的研判，DIF和DEA连接起来的移动平均线的研判以及DIF减去DEM值而绘制成的柱状图（BAR）的研判等来分析判断行情，预测股价中短期趋势的主要的股市技术分析指标。其中，DIF是核心，DEA是辅助。DIF是快速平滑移动平均线（EMA1）和慢速平滑移动平均线（EMA2）的差。BAR柱状图在股市技术软件上是用红柱和绿柱的收缩来研判行情。
价格数据：收盘价close
EMA：指数移动平均线
DIF（差离值） = EMA12日线 - EMA26日线
EMA9：是“信号线”，又称DEA
DIF线与EMA9日线比较，DIF穿越到EMA9上方是买入或做多信号，DIF穿越到EMA9的下方为卖出或做空信号，
DIF值越大，上涨趋势越大，DIF值越小，下跌趋势越大

柱状图：(DIF-DEA)*2

解释方法：交叉、散度、快速上升/下降



RSI相对强度指标（振荡器），范围是0到100，超过70时，是为超买或高估，可能引发趋势翻转或价格回调，小于30时，视为超卖或低估。

#### MACD计算方式


DMA:平行线差指标
`,readingMinutes:2},{title:`MA/SMA/EMA`,date:`2019-12-20`,path:`/posts/finance/moving-average`,category:`财经量化`,categorySlug:`finance`,tags:[`量化交易`],summary:`可以过滤随机价格波动中的噪音来帮助平滑价格走势，基于过去的价格，因此时趋势跟踪。包括简单移动平均线(SMA)和指数移动平均线(EMA)，常见应用为确定趋势方向并确定支撑位和阻力位 - 简单移动平均线(SMA)： A:n期…`,content:`
#### MA(Moving Average):移动平均线

可以过滤随机价格波动中的噪音来帮助平滑价格走势，基于过去的价格，因此时趋势跟踪。包括简单移动平均线(SMA)和指数移动平均线(EMA)，常见应用为确定趋势方向并确定支撑位和阻力位

- 简单移动平均线(SMA)：
$$SMA = \\frac{A_1 + A_2 + \\cdots + A_n}{n}$$
A:n期的平均值
n：周期数

- 指数移动平均线(EMA):
  $$EMA_t = [V_t \\times \\big(\\frac{s}{1+d}\\big)] + EMA_y \\times [1 - \\big(\\frac{s}{1+d}\\big)]$$

$EMA_t$：当天或当期的EMA
$V_t$：当天或当期的价格值
$EMA_y$：昨天或上期的EMA
s:平滑度
d:天数或期数

要计算EMA，线要计算SMA，然后再计算平滑度s
平滑度的计算公式：$s = \\frac{2}{N+1}$（N 为选定天数）




EMA:指数移动平均（考虑了当天收盘价），快EMA（短时期，通常用12周期），慢EMA（长时期，通常用26周期）
`,readingMinutes:1},{title:`量化交易相关名词解释`,date:`2019-12-17`,path:`/posts/finance/quantitative-trading-learning`,category:`财经量化`,categorySlug:`finance`,tags:[`量化交易`],summary:`英文：The Kelly Criterion 在概率论中，凯利公式（也称 “凯利方程式”）是一个在期望净收益为正的独立重复赌局中，使本金的长期增长率最大化的投注策略。该公式于 1956 年由约翰·拉里·凯利（John L…`,content:`
# 一、凯利公式
英文：The Kelly Criterion

> 在概率论中，凯利公式（也称 “凯利方程式”）是一个在期望净收益为正的独立重复赌局中，使本金的长期增长率最大化的投注策略。该公式于 1956 年由约翰·拉里·凯利（John Larry Kelly）在《贝尔系统技术期刊》中发表，可以用来计算每次游戏中应投注的资金比例。若赌局的期望净收益为零或为负，凯利公式给出的结论是不赌为赢。

**公式：**
$$
f^* = \\frac {bp-q}{b} = \\frac {p(b+1)-1}{b}
$$

> $f^*$ = 应投注的资本比值
> p = 获胜的概率
> q = 失败的概率
> b = 赔率

例子：有一个简单2赔1的赌局，扔硬币下注，硬币为正面则得2元，如果为反面则输掉1元，你的总资产为100元，每一次的押注都可投入任意金额。你会怎么赌呢？

硬币抛出正反面的概率都是50%，所以p、q获胜失败的概率都为0.5，而赔率＝期望盈利÷可能亏损=2元盈利÷1元亏损，赔率就是2，我们要求的答案是f，也就是(bp - q) ÷ b = (2 * 50% - 50%) ÷ 2 = 25%。**拿出资金的25%来进行下注，才能使赌局收益最大化**。

真正应该关心的是长期累积的收入，对于累积的收益来说，最后的结果只和输赢的局数有关，而和输赢的顺序无关。所以凯利公式推出了一个最佳的投入仓位比，来最大化长期的累积收益：
$$
bet = edge / odds
$$
> 最佳仓位bet = 预期获益 / 获益回报
> edge：赢面
> odds：赔率

$$
edge = bp - q
$$
> 赢面 = 获胜的概率*赔率 - 失败的概率

小明现在有100元的起始资金，他现在将要投硬币4次，每一次他投出硬币为正面的时候，将获得6倍资金回报(1陪5)，当他投出硬币为反面，陪光。请问小明要如何分配每次下注资金，才能最大化他4次投币之后的收益呢？
> edge = 0.5 * 5 - 0.5 = 2
> odds = 5
> 最佳仓位bet = 2/5 = 40%

根据凯利公式计算，我们可以建立起这样一个正反面的概率各为50%，edge = 0.5*5-0.5 = 2, odds为5，最佳仓位为40%，可以看到最终在16个可能出现的结果中(4次投掷)，12.96和8100出现1次，64.8和1620出现4次，324出现6次，16次结果的收益为324。凯利公式的目的正是最大化这些结果的收益。


参考：https://www.gfedu.cn/aqf/content_23580.shtml

# 二、CTA策略

商品交易顾问(CommodityTrading Advisor)
CTA是一种获取绝对收益的资产管理方式或投资策略。初始定义来自美国商品期货交易委员会(CFTC)制定的商品交易法案，是指通过为客户提供期货期权方面的交易建议或者直接通过受管理的期货账户参与实际交易来获得收益的机构或个人。传统意义上的CTA 基金的投资品种仅限于商品期货，但随着近年来全球期货市场的发展，CTA 基金逐渐将其投资领域扩展到包括利率期货、股指期货、外汇期货在内的几乎所有期货品种。CTA与其他资产或者策略种类的相关性较低，所以一直在资产配置或交易策略中占据重要的一席之地。

CTA分类
- **日间低频趋势策略**
    - 均线突破策略
    - 布林通道策略
    - 海龟交易法则
    - Aberration策略
- **日内高频趋势策略**
    - R-breaker
    - Dual-thrust
    - ART定破
    - 形态识别，机器学习等
- **套利策略**
    - 期现套利
    - 跨期套利
    - 跨品种套利
    - 跨市场套利
    
  
  参考：https://www.gfedu.cn/aqf/content_23580.shtml
`,readingMinutes:4},{title:`静态博客Hugo安装及使用教程`,date:`2019-01-05`,path:`/posts/tools/how-to-hugo`,category:`工具效率`,categorySlug:`tools`,tags:[`Hugo`,`静态博客`],summary:`常用命令： Github Pages：发布网站内容，必须包含文件 CNAME ，内容为网站域名（不要https）：aixin.me 最新版下载地址：https://github.com/gohugoio/hugo/rel…`,content:`
常用命令：

\`\`\`bash
// 创建文章
hugo new post/name.md

// 本地运行
hugo server --ignoreCache --watch

// 发布网站
hugo --baseURL=https://aixin.me/
\`\`\`
> Github Pages：发布网站内容，必须包含文件\`CNAME\`，内容为网站域名（不要https）：aixin.me

## 一、安装

#### 1、下载

最新版下载地址：[https://github.com/gohugoio/hugo/releases](https://github.com/gohugoio/hugo/releases)

下载 Windows-64bit.zip

#### 2、新建本地目录

> D:\\Hugo\\bin
> 
> D:\\Hugo\\Sites

盘符和目录都可以自定义，但bin和Sites要固定

将下载的安装包里面的hugo.exe解压到D:\\Hugo\\bin下面

#### 3、配置环境

我的电脑→右键→高级→环境变量→系统变量→Path，增加\`D:\\Hugo\\bin\`

> 也可以命令执行：\`set PATH=%PATH%;D:\\Hugo\\bin\`

#### 4、安装完成

验证

\`\`\`
hugo version //查看版本
hugo help //帮助文档
\`\`\`

> 能正常输出即安装成功，如果输出错误，则需要重启电脑后再试

## 二、新建网站

在D:\\Hugo\\Sites下面打开cmd，或其他命令工具

\`\`\`
hugo new site simple.com
\`\`\`

> 新建simple.com 网站名自定义

> 回车创建成功！
> 
> 然后在D:\\Hugo\\Sites下面就会新建一个simple文件夹

## 三、内容管理

#### 1、目录说明

> archetypes/ 创建页面的原型文件，比如标题时间等，可以自定义
> 
> content/ markdown原文件存储目录
> 
> layouts/ 样式自定义时需要
> 
> static/ 静态文件
> 
> themes/ 主题会安装在这儿
> 
> config.toml 配置文件

#### 2、创建页面

在网站目录下面执行命令

\`\`\`
hugo new about.md
\`\`\`

> 自动在当前网站下的content目录下生成about.md文件

#### 3、创建文章

\`\`\`
hugo new post/hello-world.md
\`\`\`

自动在content/post下面生成hello-world.md文件

新生成的文件自动会有三个字段(这儿的模板可以在archetypes里面的文件修改)：
archetypes/default.md

\`\`\`
---
title: "{{ replace .Name "-" " " | title }}"
date: {{ .Date }}
draft: false
tags: []
description: ""
---
\`\`\`

#### 4、安装主题

在官方主题库中找到喜欢主题，按照教程安装，[https://themes.gohugo.io/](https://themes.gohugo.io/)

推荐主题：[https://themes.gohugo.io/hugo-papermod/](https://themes.gohugo.io/hugo-papermod/)

主题配置：

config.yml

\`\`\`
baseURL: "https://aixin.me"
title: Aixin.me
pagination:
  pagerSize: 10
ignoreLogs:
  - 'warning-goldmark-raw-html'
theme: PaperMod
enableRobotsTXT: true #生成robots.txt
enableEmoji: true
buildDrafts: false # 生成草稿
buildFuture: false
buildExpired: false

minify: # 压缩文件
  disableXML: true
  minifyOutput: true

outputs:
  home:
    - HTML
    - RSS
    - JSON # necessary for search

params:
  env: production # to enable google analytics, opengraph, twitter-cards and schema.
  title: Aixin.me
  description: "With love in your heart, you will meet your better self!"
  keywords: [Blog, aixin, love]
  author: #作者信息
  DateFormat: "2006-01-02"
  defaultTheme: auto # dark, light
  disableThemeToggle: false

  ShowReadingTime: true # 显示阅读时间
  ShowPostNavLinks: true
  ShowBreadCrumbs: true # 显示面包屑导航
  ShowPostDate: true
  ShowCodeCopyButtons: true
  ShowWordCount: true # 显示文章字数
  ShowRssButtonInSectionTermList: true
  UseHugoToc: true
  disableSpecial1stPost: false
  disableScrollToTop: false
  comments: false
  hidemeta: false
  hideSummary: false
  showtoc: false
  tocopen: false
  math: true #先配置好math然后在这儿开启

  assets:
    # disableHLJS: true # to disable highlight.js
    # disableFingerprinting: true
    favicon: "/favicon.ico"
    favicon16x16: "<link / abs url>"
    favicon32x32: "<link / abs url>"
    apple_touch_icon: "<link / abs url>"
    safari_pinned_tab: "<link / abs url>"

  label:
    text: "Aixin.me"
    #icon: "/images/logo.png"
    iconHeight: 35

  # home-info mode
  homeInfoParams:
    Title: Welcome to Aixin.me ❤️
    Content: >
      1. 提升胜任力，首先是动物本能，指的是生物天生具有的、未经思考的行为反应。

      1. 接着是自我反省，即对自己的行为、思想进行反思和审视。

      1. 情绪控制意味着能够管理和调节自己的情绪。知行合一表示认知和行动的统一。

      1. 专注与无私强调专注于某件事情并且不自私。利他是为他人利益考虑和行动。

      1. 最后，启蒙与觉醒指的是在思想和认知上达到更高的境界，获得新的领悟和成长。

  cover:
    hidden: flase # hide everywhere but not in structured data
    hiddenInList: flase # hide on list pages and home
    hiddenInSingle: flase # hide on single page

  # for search
  # https://fusejs.io/api/options.html
  fuseOpts:
    isCaseSensitive: false
    shouldSort: true
    location: 0
    distance: 1000
    threshold: 0.4
    minMatchCharLength: 0
    keys: ["title", "permalink", "summary", "content"]
menu:
  main:
    - identifier: about
      name: About
      url: /about/
      weight: 10
    - identifier: archives
      name: Archives
      url: /archives/
      weight: 10
    - identifier: tags
      name: Tags
      url: /tags/
      weight: 20
    - identifier: search
      name: Search
      url: /search/
      weight: 30
# Read: https://github.com/adityatelange/hugo-PaperMod/wiki/FAQs#using-hugos-syntax-highlighter-chroma
pygmentsUseClasses: true
markup:
  highlight:
    codeFences: true # 是否使用代码块
    noClasses: true # 不使用类名
    guessSyntax: true # 是否自动检测语言
    lineNos: true # 行号
    style: github # https://gohugo.io/quick-reference/syntax-highlighting-styles/
\`\`\`

修改主题：

\`\`\`text
// /assets/css/common/post-entry.css
.first-entry {
    min-height: 120px;//首页欢迎内容高度
}


// themes\\hugo-PaperMod\\assets\\css\\core\\reset.css
body{
  font-size: 15px;// 修改字体大小
}
table {
    word-break: break-word;// 修改表格内容换行
}

// 底部版权
// /layouts/partials/footer.html

// 修改代码高亮
//themes\\PaperMod\\assets\\css\\core\\theme-vars.css
:root {
    --code-block-bg: rgb(255, 255, 255);//更新
}
// themes\\PaperMod\\assets\\css\\common\\post-single.css
// .post-content blockquote下新增
.post-content .highlight{
    border: 1px solid rgba(0, 0, 0, 0.1);
}
// 修改
.post-content pre code {
    /* color: rgb(102, 102, 102); */
}
// 打开[]{http://xyproto.github.io/splash/docs/}，找打对应的主题，比如github，打开主题预览页面，右键查看源代码，复制style标签中的内容，替换\`themes\\PaperMod\\assets\\css\\includes\\chroma-styles.css\`中的内容
// 也可以再找一个黑暗主题，将对应style内容添加到并放在：
@media (prefers-color-scheme: dark) {
  //这儿
}
\`\`\`

支持数学公式

\`\`\`text
// https://adityatelange.github.io/hugo-PaperMod/posts/math-typesetting/

// 第一步：创建文件
主题/layouts/partials/math.html
// 粘贴以下内容
// https://katex.org/docs/autorender.html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.10/dist/katex.min.css" integrity="sha384-wcIxkf4k558AjM3Yz3BBFQUbk/zgIYC2R0QpeeYb+TwlBVMrlgLqwRjRtGZiK7ww" crossorigin="anonymous">
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.10/dist/katex.min.js" integrity="sha384-hIoBPJpTUs74ddyc4bFZSM1TVlQDA60VBbJS0oA934VSz82sBx1X7kSx2ATBDIyd" crossorigin="anonymous"><\/script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.10/dist/contrib/auto-render.min.js" integrity="sha384-43gviWU0YVjaDtb/GhzOouOXtZMP/7XUzwPTstBeZFe/+rCMvRwr4yROQP43s0Xk" crossorigin="anonymous"><\/script>
<script>
    document.addEventListener("DOMContentLoaded", function() {
        renderMathInElement(document.body, {
          // customised options
          // • auto-render specific keys, e.g.:
          delimiters: [
              {left: '$$', right: '$$', display: true},
              {left: '$', right: '$', display: false},
              {left: '\\\\(', right: '\\\\)', display: false},
              {left: '\\\\[', right: '\\\\]', display: true}
          ],
          // • rendering keys, e.g.:
          throwOnError : false
        });
    });
<\/script>
// 第二步：打开主题/layouts/partials/extend_head.html，并添加以下代码
{{ if or .Params.math .Site.Params.math }}
{{ partial "math.html" . }}
{{ end }}

// 第三步：打开主题/config.yml，并添加以下代码
params:
    math: true #开启
// 以上是全局模式，也可以在文章中单独开启，math: true
\`\`\`

#### 5、本地运行

网站根目录执行：

\`\`\`
hugo server
// 忽略缓存，并实时监控
hugo server --ignoreCache --watch

// 禁用缓存
hugo server --disableFastRender
\`\`\`

> 最后，必须将文章的draft: true改成draft: false才可以在网站上显示出来



推荐使用webstom加插件hugo-integration

## 四、发布网站

网站根目录执行：

\`\`\`
hugo --baseURL=https://blog.aixin.me/
\`\`\`

然后就会将博客发布到public目录下面

将pubic目录下的文件发布到git上即可

> https://simple.com 是目标网址，也可以是simple.github.io
> 
> --baseURL是将config文件里面的baseURL修改为生产环境的地址

以上全部完毕，只写了基本的用法，更详细的教程请查看官方教程，也可以使用\`hugo help\`命令查看帮助文档
`,readingMinutes:15}],se={class:`main`},ce={class:`first-entry home-info`},le={class:`entry-header`},ue={class:`entry-content`},de={class:`entry-header`},fe={class:`entry-content`},pe={class:`entry-footer`},me=[`datetime`],he={key:0},ge=[`href`,`aria-label`,`onClick`],_e={class:`pagination`},J=10,ve=x({__name:`HomeView`,setup(e){let o=C(),s=w(),{texts:d,format:p}=M(),h=g(1);function v(){if(typeof window>`u`)return;let e=Number(new URLSearchParams(window.location.search).get(`page`)??1);h.value=Number.isFinite(e)&&e>0?Math.floor(e):1}let b=n(()=>Math.max(1,Math.ceil(q.length/J))),x=n(()=>q.slice((h.value-1)*J,h.value*J));function S(e){h.value=e,window.history.pushState({},``,`${window.location.pathname}?page=${e}`),window.scrollTo({top:0,behavior:`smooth`})}return f(()=>{v(),window.addEventListener(`popstate`,v)}),a(()=>window.removeEventListener(`popstate`,v)),t(()=>o.path,v),(e,t)=>(c(),r(`div`,se,[T(`section`,ce,[T(`header`,le,[T(`h1`,null,l(_(d).homeTitle),1)]),T(`div`,ue,[T(`p`,null,l(_(d).homeIntro),1)])]),T(`section`,null,[(c(!0),r(m,null,u(x.value,e=>(c(),r(`article`,{key:e.path,class:`post-entry`},[T(`header`,de,[T(`h2`,null,l(e.title),1)]),T(`div`,fe,l(e.summary),1),T(`footer`,pe,[T(`time`,{datetime:e.date},l(e.date),9,me),T(`span`,null,` · `+l(_(p)(_(d).minutesRead,{count:e.readingMinutes})),1),e.category?(c(),r(`span`,he,` · `+l(e.category),1)):i(``,!0),(c(!0),r(m,null,u(e.tags.slice(0,2),e=>(c(),r(`span`,{key:e},` · #`+l(e),1))),128))]),T(`a`,{class:`entry-link`,href:_(y)(e.path),"aria-label":e.title,onClick:E(t=>_(s).go(_(y)(e.path)),[`prevent`])},null,8,ge)]))),128))]),T(`nav`,_e,[h.value>1?(c(),r(`a`,{key:0,href:`#`,onClick:t[0]||=E(e=>S(h.value-1),[`prevent`])},l(_(d).prevPage),1)):i(``,!0),h.value<b.value?(c(),r(`a`,{key:1,class:`next`,href:`#`,onClick:t[1]||=E(e=>S(h.value+1),[`prevent`])},l(_(d).nextPage),1)):i(``,!0)])]))}}),ye={class:`main`},be={class:`post-header`},xe={class:`breadcrumbs`},Se=[`href`],Ce=[`href`],we={class:`post-title`},Te={class:`post-meta`},Ee=[`datetime`],De=[`href`],Oe=[`href`,`onClick`],ke={class:`content-card rounded-2xl border shadow-sm`},Ae={class:`paginav`},je=[`href`],Me={class:`title`},Ne=[`href`],Pe={class:`title`},Fe=x({__name:`PostView`,setup(a){let{page:o,frontmatter:s}=b(),h=C(),g=w(),{texts:v,format:x,currentLang:S}=M(),D=n(()=>{let e=o.value.relativePath.replace(/\.md$/,``);return q.find(t=>t.path===`/`+e)}),O=n(()=>String(s.value.title??D.value?.title??``)),k=n(()=>D.value?.date??String(s.value.date??``).slice(0,10)),A=n(()=>D.value?.readingMinutes??1),j=n(()=>D.value?.category??String(s.value.category??``)),N=n(()=>D.value?.tags??[]),P=n(()=>D.value?q.findIndex(e=>e.path===D.value.path):-1),F=n(()=>P.value>0?q[P.value-1]:void 0),I=n(()=>P.value>=0&&P.value<q.length-1?q[P.value+1]:void 0);function L(){document.querySelectorAll(`.post-content .copy`).forEach(e=>{e.dataset.wired||(e.dataset.wired=`true`,e.addEventListener(`click`,async()=>{let t=e.closest(`.vp-adaptive-theme`)?.querySelector(`code`)?.textContent??``;try{await navigator.clipboard.writeText(t),e.textContent=v.value.copied}catch{e.textContent=v.value.copyFailed}window.setTimeout(()=>{e.textContent=v.value.copy},1600)})),e.dataset.copied||(e.textContent=v.value.copy)})}return f(L),t([()=>h.path,S],()=>d(L)),(t,n)=>{let a=p(`Content`);return c(),r(`article`,ye,[T(`header`,be,[T(`nav`,xe,[T(`a`,{href:_(y)(`/`),onClick:n[0]||=E(e=>_(g).go(_(y)(`/`)),[`prevent`])},l(_(v).breadcrumbHome),9,Se),n[5]||=T(`span`,null,`>`,-1),T(`a`,{href:_(y)(`/categories`),onClick:n[1]||=E(e=>_(g).go(_(y)(`/categories`)),[`prevent`])},l(j.value||_(v).fallbackCategory),9,Ce),n[6]||=T(`span`,null,`>`,-1)]),T(`h1`,we,l(O.value),1),T(`div`,Te,[T(`time`,{datetime:k.value},l(k.value),9,Ee),T(`span`,null,` · `+l(_(x)(_(v).minutesRead,{count:A.value})),1),j.value?(c(),r(m,{key:0},[n[7]||=T(`span`,null,` · `,-1),T(`a`,{href:_(y)(`/categories`),onClick:n[2]||=E(e=>_(g).go(_(y)(`/categories`)),[`prevent`])},l(j.value),9,De)],64)):i(``,!0),(c(!0),r(m,null,u(N.value,e=>(c(),r(m,{key:e},[n[8]||=T(`span`,null,` · `,-1),T(`a`,{href:_(y)(`/tags?tag=${encodeURIComponent(e)}`),onClick:E(t=>_(g).go(_(y)(`/tags?tag=${encodeURIComponent(e)}`)),[`prevent`])},`#`+l(e),9,Oe)],64))),128))])]),T(`div`,ke,[e(a,{class:`post-content md-content`})]),T(`nav`,Ae,[F.value?(c(),r(`a`,{key:0,class:`prev`,href:_(y)(F.value.path),onClick:n[3]||=E(e=>_(g).go(_(y)(F.value.path)),[`prevent`])},[T(`span`,Me,l(_(v).newer),1),T(`span`,null,l(F.value.title),1)],8,je)):i(``,!0),I.value?(c(),r(`a`,{key:1,class:`next`,href:_(y)(I.value.path),onClick:n[4]||=E(e=>_(g).go(_(y)(I.value.path)),[`prevent`])},[T(`span`,Pe,l(_(v).older),1),T(`span`,null,l(I.value.title),1)],8,Ne)):i(``,!0)])])}}}),Ie={class:`main`},Le={class:`page-header`},Re={class:`archive-posts`},ze={class:`archive-month-header`},Be={class:`archive-count`},Ve=[`href`,`onClick`],He={class:`archive-meta`},Ue=x({__name:`ArchivesView`,setup(e){let t=w(),{texts:i,format:a}=M(),o=n(()=>{let e=new Map;for(let t of q){let n=t.date.slice(0,4),r=t.date.slice(5,7).replace(/^0/,``),i=e.get(n)??new Map,a=i.get(r)??[];a.push(t),i.set(r,a),e.set(n,i)}return[...e.entries()].sort(([e],[t])=>t.localeCompare(e)).map(([e,t])=>({year:e,months:[...t.entries()].sort(([e],[t])=>Number(t)-Number(e)).map(([e,t])=>({month:e,posts:t}))}))});return(e,n)=>(c(),r(`div`,Ie,[T(`header`,Le,[T(`h1`,null,l(_(i).archivesTitle),1)]),T(`div`,Re,[(c(!0),r(m,null,u(o.value,e=>(c(),r(`section`,{key:e.year,class:`archive-year`},[T(`h2`,null,l(e.year),1),(c(!0),r(m,null,u(e.months,e=>(c(),r(`div`,{key:e.month,class:`archive-month`},[T(`div`,ze,[S(l(_(a)(_(i).monthUnit,{month:e.month}))+` `,1),T(`span`,Be,l(_(a)(_(i).postsUnit,{count:e.posts.length})),1)]),T(`div`,null,[(c(!0),r(m,null,u(e.posts,e=>(c(),r(`div`,{key:e.path,class:`archive-entry`},[T(`a`,{class:`archive-entry-title`,href:_(y)(e.path),onClick:E(n=>_(t).go(_(y)(e.path)),[`prevent`])},l(e.title),9,Ve),T(`div`,He,l(e.date)+` · `+l(e.category),1)]))),128))])]))),128))]))),128))])]))}}),We={class:`main terms-page`},Ge={class:`page-header`},Ke={class:`terms-stats`},qe={class:`term-cloud`},Je=[`href`,`onClick`],Ye={class:`chip-name`},Xe={class:`chip-count`},Ze={class:`terms-back`},Qe={class:`entry-header`},$e={class:`entry-content`},et={class:`entry-footer`},tt=[`datetime`],nt={key:0},rt=[`href`,`aria-label`,`onClick`],it={key:0,class:`terms-empty`},at={class:`pagination`},Y=10,ot=x({__name:`TagsView`,setup(e){let o=w(),s=C(),{texts:d,format:p}=M(),h=g(``),v=g(1),b=n(()=>{let e=new Map;for(let t of q)for(let n of t.tags)e.set(n,(e.get(n)??0)+1);return[...e.entries()].map(([e,t])=>({name:e,count:t})).sort((e,t)=>t.count-e.count||e.name.localeCompare(t.name))}),x=n(()=>h.value?q.filter(e=>e.tags.includes(h.value)):[]),D=n(()=>Math.max(1,Math.ceil(x.value.length/Y))),O=n(()=>Math.min(v.value,D.value)),k=n(()=>x.value.slice((O.value-1)*Y,O.value*Y));function A(){if(typeof window>`u`)return;let e=new URLSearchParams(window.location.search);h.value=e.get(`tag`)??``;let t=Number(e.get(`page`)??1);v.value=Number.isFinite(t)&&t>0?Math.floor(t):1}function j(e){h.value=e,v.value=1;let t=new URLSearchParams;e&&t.set(`tag`,e);let n=t.toString();window.history.pushState({},``,`${window.location.pathname}${n?`?${n}`:``}`),window.scrollTo({top:0,behavior:`smooth`})}function N(e){v.value=e;let t=new URLSearchParams;h.value&&t.set(`tag`,h.value),e>1&&t.set(`page`,String(e));let n=t.toString();window.history.pushState({},``,`${window.location.pathname}${n?`?${n}`:``}`),window.scrollTo({top:0,behavior:`smooth`})}return f(()=>{A(),window.addEventListener(`popstate`,A)}),a(()=>window.removeEventListener(`popstate`,A)),t(()=>s.path,A),(e,t)=>(c(),r(`div`,We,[T(`header`,Ge,[T(`h1`,null,l(h.value?_(p)(_(d).tagResultTitle,{tag:h.value}):_(d).tagsTitle),1)]),h.value?(c(),r(m,{key:1},[T(`p`,Ze,[T(`a`,{href:`#`,onClick:t[0]||=E(e=>j(``),[`prevent`])},l(_(d).tagsBack),1)]),(c(!0),r(m,null,u(k.value,e=>(c(),r(`article`,{key:e.path,class:`post-entry`},[T(`header`,Qe,[T(`h2`,null,l(e.title),1)]),T(`div`,$e,l(e.summary),1),T(`footer`,et,[T(`time`,{datetime:e.date},l(e.date),9,tt),T(`span`,null,` · `+l(_(p)(_(d).minutesRead,{count:e.readingMinutes})),1),e.category?(c(),r(`span`,nt,` · `+l(e.category),1)):i(``,!0)]),T(`a`,{class:`entry-link`,href:_(y)(e.path),"aria-label":e.title,onClick:E(t=>_(o).go(_(y)(e.path)),[`prevent`])},null,8,rt)]))),128)),x.value.length?i(``,!0):(c(),r(`p`,it,l(_(d).tagsEmpty),1)),T(`nav`,at,[O.value>1?(c(),r(`a`,{key:0,href:`#`,onClick:t[1]||=E(e=>N(O.value-1),[`prevent`])},l(_(d).prevPage),1)):i(``,!0),O.value<D.value?(c(),r(`a`,{key:1,class:`next`,href:`#`,onClick:t[2]||=E(e=>N(O.value+1),[`prevent`])},l(_(d).nextPage),1)):i(``,!0)])],64)):(c(),r(m,{key:0},[T(`p`,Ke,[S(l(_(p)(_(d).tagCountUnit,{count:b.value.length}))+` `,1),t[3]||=T(`span`,{class:`stats-sep`},`|`,-1),S(` `+l(_(p)(_(d).postCountUnit,{count:_(q).length})),1)]),T(`ul`,qe,[(c(!0),r(m,null,u(b.value,e=>(c(),r(`li`,{key:e.name},[T(`a`,{href:_(y)(`/tags?tag=${encodeURIComponent(e.name)}`),onClick:E(t=>j(e.name),[`prevent`])},[T(`span`,Ye,`# `+l(e.name),1),T(`span`,Xe,l(e.count),1)],8,Je)]))),128))])],64))]))}}),st={class:`main terms-page`},ct={class:`page-header`},lt={key:0,class:`term-list`},ut={class:`term-index`},dt=[`href`,`onClick`],ft={class:`term-name`},pt={class:`term-desc`},mt={class:`term-count`},ht={class:`terms-back`},gt={class:`entry-header`},_t={class:`entry-content`},vt={class:`entry-footer`},yt=[`datetime`],bt=[`href`,`aria-label`,`onClick`],xt={class:`pagination`},X=10,St=x({__name:`CategoriesView`,setup(e){let o=w(),s=C(),{texts:d,format:p}=M(),h=g(``),v=g(1),b=n(()=>({backend:d.value.categoryBackend,frontend:d.value.categoryFrontend,finance:d.value.categoryFinance,tools:d.value.categoryTools,career:d.value.categoryCareer})),x=n(()=>{let e=new Map;for(let t of q){let n=e.get(t.categorySlug)??{name:t.category,slug:t.categorySlug,desc:b.value[t.categorySlug]??d.value.categoryFallbackDesc,posts:[]};n.posts.push(t),e.set(t.categorySlug,n)}return[...e.values()].sort((e,t)=>t.posts.length-e.posts.length||e.name.localeCompare(t.name))}),S=n(()=>x.value.find(e=>e.slug===h.value)),D=n(()=>S.value?.posts??[]),O=n(()=>Math.max(1,Math.ceil(D.value.length/X))),k=n(()=>Math.min(v.value,O.value)),A=n(()=>D.value.slice((k.value-1)*X,k.value*X));function j(){if(typeof window>`u`)return;let e=new URLSearchParams(window.location.search);h.value=e.get(`cat`)??``;let t=Number(e.get(`page`)??1);v.value=Number.isFinite(t)&&t>0?Math.floor(t):1}function N(e){h.value=e,v.value=1;let t=new URLSearchParams;e&&t.set(`cat`,e);let n=t.toString();window.history.pushState({},``,`${window.location.pathname}${n?`?${n}`:``}`),window.scrollTo({top:0,behavior:`smooth`})}function P(e){v.value=e;let t=new URLSearchParams;h.value&&t.set(`cat`,h.value),e>1&&t.set(`page`,String(e));let n=t.toString();window.history.pushState({},``,`${window.location.pathname}${n?`?${n}`:``}`),window.scrollTo({top:0,behavior:`smooth`})}return f(()=>{j(),window.addEventListener(`popstate`,j)}),a(()=>window.removeEventListener(`popstate`,j)),t(()=>s.path,j),(e,t)=>(c(),r(`div`,st,[T(`header`,ct,[T(`h1`,null,l(S.value?_(p)(_(d).categoryResultTitle,{name:S.value.name}):_(d).categoriesTitle),1)]),S.value?(c(),r(m,{key:1},[T(`p`,ht,[T(`a`,{href:`#`,onClick:t[0]||=E(e=>N(``),[`prevent`])},l(_(d).categoriesBack),1)]),(c(!0),r(m,null,u(A.value,e=>(c(),r(`article`,{key:e.path,class:`post-entry`},[T(`header`,gt,[T(`h2`,null,l(e.title),1)]),T(`div`,_t,l(e.summary),1),T(`footer`,vt,[T(`time`,{datetime:e.date},l(e.date),9,yt),T(`span`,null,` · `+l(_(p)(_(d).minutesRead,{count:e.readingMinutes})),1),(c(!0),r(m,null,u(e.tags.slice(0,2),e=>(c(),r(`span`,{key:e},` · #`+l(e),1))),128))]),T(`a`,{class:`entry-link`,href:_(y)(e.path),"aria-label":e.title,onClick:E(t=>_(o).go(_(y)(e.path)),[`prevent`])},null,8,bt)]))),128)),T(`nav`,xt,[k.value>1?(c(),r(`a`,{key:0,href:`#`,onClick:t[1]||=E(e=>P(k.value-1),[`prevent`])},l(_(d).prevPage),1)):i(``,!0),k.value<O.value?(c(),r(`a`,{key:1,class:`next`,href:`#`,onClick:t[2]||=E(e=>P(k.value+1),[`prevent`])},l(_(d).nextPage),1)):i(``,!0)])],64)):(c(),r(`ul`,lt,[(c(!0),r(m,null,u(x.value,(e,t)=>(c(),r(`li`,{key:e.slug},[T(`span`,ut,l(String(t+1).padStart(2,`0`)),1),T(`a`,{href:_(y)(`/categories?cat=${encodeURIComponent(e.slug)}`),onClick:E(t=>N(e.slug),[`prevent`])},[T(`span`,ft,l(e.name),1),T(`span`,pt,l(e.desc),1)],8,dt),T(`span`,mt,l(_(p)(_(d).postsUnit,{count:e.posts.length})),1)]))),128))]))]))}}),Ct={class:`main`},wt={class:`page-header`},Tt=[`placeholder`,`aria-label`],Et=[`aria-label`,`title`],Dt={class:`search-hint`},Ot={class:`entry-header`},kt={class:`entry-content`},At={class:`entry-footer`},jt=[`datetime`],Mt={key:0},Nt=[`href`,`aria-label`,`onClick`],Pt={key:0,class:`search-empty`},Z={class:`pagination`},Q=10,Ft=x({__name:`SearchView`,setup(e){let o=w(),d=C(),{texts:p,format:h}=M(),b=g(typeof window>`u`?``:new URLSearchParams(window.location.search).get(`q`)??``),x=g(null),S=g(1),D=n(()=>b.value.trim().toLowerCase()),O=n(()=>{if(!D.value)return q;let e=D.value.split(/\s+/).filter(Boolean);return q.filter(t=>{let n=[t.title,t.summary,t.category,...t.tags,t.content].join(` `).toLowerCase();return e.every(e=>n.includes(e))})}),k=n(()=>Math.max(1,Math.ceil(O.value.length/Q))),A=n(()=>Math.min(S.value,k.value)),j=n(()=>O.value.slice((A.value-1)*Q,A.value*Q));function N(){if(typeof window>`u`)return;let e=new URLSearchParams(window.location.search);b.value=e.get(`q`)??``;let t=Number(e.get(`page`)??1);S.value=Number.isFinite(t)&&t>0?Math.floor(t):1}function P(){S.value=1;let e=new URLSearchParams,t=b.value.trim();t&&e.set(`q`,t);let n=e.toString();window.history.pushState({},``,`${window.location.pathname}${n?`?${n}`:``}`),window.scrollTo({top:0,behavior:`smooth`})}function F(e){S.value=e;let t=new URLSearchParams,n=b.value.trim();n&&t.set(`q`,n),e>1&&t.set(`page`,String(e));let r=t.toString();window.history.pushState({},``,`${window.location.pathname}${r?`?${r}`:``}`),window.scrollTo({top:0,behavior:`smooth`})}let I=e=>{let t=e.target,n=t&&[`INPUT`,`TEXTAREA`].includes(t.tagName);e.key===`/`&&!n&&(e.preventDefault(),x.value?.focus()),e.key===`Escape`&&x.value?.blur()};return f(()=>{N(),window.addEventListener(`keydown`,I),window.addEventListener(`popstate`,N),x.value?.focus()}),a(()=>{window.removeEventListener(`keydown`,I),window.removeEventListener(`popstate`,N)}),t(()=>d.path,N),(e,t)=>(c(),r(`div`,Ct,[T(`header`,wt,[T(`h1`,null,l(_(p).searchTitle),1)]),T(`form`,{class:`searchbox searchbox--page`,role:`search`,onSubmit:E(P,[`prevent`])},[t[4]||=T(`svg`,{class:`searchbox-icon`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"aria-hidden":`true`},[T(`circle`,{cx:`11`,cy:`11`,r:`7`}),T(`path`,{d:`m20 20-3.6-3.6`})],-1),s(T(`input`,{ref_key:`input`,ref:x,"onUpdate:modelValue":t[0]||=e=>b.value=e,type:`search`,placeholder:_(p).searchPlaceholder,"aria-label":_(p).searchAria},null,8,Tt),[[v,b.value]]),T(`button`,{type:`submit`,"aria-label":_(p).searchAria,title:_(p).searchAria},[...t[3]||=[T(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":`2`,"stroke-linecap":`round`,"stroke-linejoin":`round`},[T(`path`,{d:`M5 12h14M13 6l6 6-6 6`})],-1)]],8,Et)],32),T(`p`,Dt,l(D.value?_(h)(_(p).searchResultCount,{count:O.value.length}):_(h)(_(p).searchHint,{count:_(q).length})),1),(c(!0),r(m,null,u(j.value,e=>(c(),r(`article`,{key:e.path,class:`post-entry`},[T(`header`,Ot,[T(`h2`,null,l(e.title),1)]),T(`div`,kt,l(e.summary),1),T(`footer`,At,[T(`time`,{datetime:e.date},l(e.date),9,jt),T(`span`,null,` · `+l(_(h)(_(p).minutesRead,{count:e.readingMinutes})),1),e.category?(c(),r(`span`,Mt,` · `+l(e.category),1)):i(``,!0)]),T(`a`,{class:`entry-link`,href:_(y)(e.path),"aria-label":e.title,onClick:E(t=>_(o).go(_(y)(e.path)),[`prevent`])},null,8,Nt)]))),128)),O.value.length?i(``,!0):(c(),r(`p`,Pt,l(_(p).searchEmpty),1)),T(`nav`,Z,[A.value>1?(c(),r(`a`,{key:0,href:`#`,onClick:t[1]||=E(e=>F(A.value-1),[`prevent`])},l(_(p).prevPage),1)):i(``,!0),A.value<k.value?(c(),r(`a`,{key:1,class:`next`,href:`#`,onClick:t[2]||=E(e=>F(A.value+1),[`prevent`])},l(_(p).nextPage),1)):i(``,!0)])]))}}),It={class:`main`},Lt={key:0,class:`page-header`},Rt={class:`content-card rounded-2xl border shadow-sm`},$=x({__name:`PageView`,setup(t){let{frontmatter:a}=b(),{texts:o}=M(),s=n(()=>{let e=a.value.titleKey;return e&&e in o.value?o.value[e]:a.value.title});return(t,n)=>{let a=p(`Content`);return c(),r(`div`,It,[s.value?(c(),r(`header`,Lt,[T(`h1`,null,l(s.value),1)])):i(``,!0),T(`div`,Rt,[e(a,{class:`post-content md-content`})])])}}}),zt={class:`vp-body`},Bt={Layout:x({__name:`Layout`,setup(i){let{frontmatter:a,page:o}=b(),s={home:ve,post:Fe,archives:Ue,tags:ot,categories:St,search:Ft,page:$},l=n(()=>{let e=a.value.layout,t=o.value.relativePath.startsWith(`posts/`)?`post`:`page`;return s[e??t]??$}),u=n(()=>[`home`,`archives`,`tags`,`categories`,`search`].includes(String(a.value.layout??``)));function d(){typeof document<`u`&&document.body.classList.toggle(`list`,u.value)}return f(d),t(u,d),(t,n)=>(c(),r(`div`,zt,[e(U),T(`main`,null,[(c(),h(D(l.value)))]),e(K)]))}})};export{Bt as t};