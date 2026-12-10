# Hexo Theme Quadimension

把[星尘官网的 2018 年存档](https://web.archive.org/web/20181017062604/http://quad-stardust.com/)移植成可独立使用的 Hexo 主题。首页沿用深色底、双语导航、大图轮播、带星标和心形分隔线的精选栏，以及左图右列表的动态栏。主题自带星空配图，可用自己的 Logo 和图片替换。

## 安装与预览

1. 把此目录的内容复制到 Hexo 站点的 `themes/quadimension/`，使 `layout/` 和主题 `_config.yml` 直接位于该目录下。
2. 在 **Hexo 站点根目录**的 `_config.yml` 设置主题。站名、简介和作者继续使用站点自己的 `title`、`subtitle`、`description` 与 `author`。

   ```yaml
   theme: quadimension
   language: zh-CN
   ```

3. 在站点根目录运行：

   ```sh
   npm install hexo-renderer-ejs
   npx hexo clean
   npx hexo generate
   npx hexo server
   ```

   标准 Hexo 站点通常已包含 `hexo-renderer-ejs`、`hexo-server` 和首页／归档／分类／标签生成器。如果精简站点缺少相应插件，安装 `hexo-generator-index`、`hexo-generator-archive`、`hexo-generator-category`、`hexo-generator-tag` 或 `hexo-server` 即可。

## 主题设置

推荐在**站点根目录**新建 `_config.quadimension.yml` 覆盖默认值。配图可放在站点的 `source/images/`，例如 `source/images/banner.jpg` 对应 `/images/banner.jpg`。启用 Hexo 子目录部署时，主题会按站点路径生成链接。也可以填写完整的 `https://` 图片或链接地址。

```yaml
logo: /images/logo.svg       # 留空则显示星标和站名
favicon: /images/favicon.svg
inner_banner: false          # 也可填图片路径，替换各内页顶部横图

menu:
  - label: 首页
    caption: Index
    route: index
  - label: 动态
    caption: News
    route: index
    fragment: news
  - label: 归档
    caption: Archive
    route: archive
  - label: 关于
    caption: About
    url: /about/             # 先用 npx hexo new page about 创建页面

home:
  interval: 6500             # 毫秒；0 时只手动切换
  slides:
    - image: /images/banner.jpg
      alt: 夜空中的行星       # 纯图或图片中已有文案时，可用 alt 描述内容
      title: 我的博客         # title、subtitle、label 和 url 都可省略
      subtitle: 创作与日常
      url: /about/
  featured:
    title: 精选
    caption: Featured
    limit: 3                 # 0 隐藏精选栏
    more_url: null           # 可填入已有栏目或页面的链接，如 /portfolio/
  news:
    title: 动态
    caption: News

footer:
  text: 我的博客
  links:
    - label: 关于
      url: /about/
```

- `home.slides: null` 使用内置配图，`home.slides: []` 隐藏轮播。推荐使用原站同款比例 **1920 × 550** 的横幅；只填 `image` 和 `alt` 即可展示已有文案的整张图。
- 导航和页脚允许自定义链接；`caption` 为可选的第二行。`route: index` 和 `route: archive` 跟随 Hexo 的首页和归档路径；`fragment: featured` 或 `fragment: news` 可跳转到对应的首页分区。
- 动态栏使用 Hexo 首页文章数据及分页。精选栏显示 `featured: true` 的文章；没有标记时显示最新发布的文章。分类和标签使用 Hexo 的标准生成器与列表布局。

如果把主题用于产品目录，可在主题配置中设置 `archive_title: 产品目录`、`show_archive_categories: true`、`show_post_dates: false` 和 `show_post_navigation: false`。归档地址仍由 Hexo 站点的 `archive_dir` 决定。

## 文章封面和摘要

```yaml
---
title: 夜空观测笔记
date: 2026-01-01 20:00:00
featured: true
cover: /images/observatory.jpg
cover_alt: 夜空下的观测站
description: 记录一次冬夜观测。
categories: [观测]
tags: [星空, 手记]
---
```

`cover` 可省略。启用站点的 `post_asset_folder: true` 后，`cover: ./photo.jpg` 可引用文章资源夹中的图片。列表摘要优先使用 `description`，其次使用 `<!-- more -->` 前的内容；未提供摘要时从正文截取。

**设计参考：** 2018-10-15 的星尘官方网站快照。内置 SVG 横幅和封面为主题配图。
