'use strict';

const { helper, generator } = hexo.extend;

function directory(value = '') {
  const name = value.replace(/^\/+|\/+$/g, '');
  return name ? `${name}/` : '/';
}

helper.register('quad_home_path', function () {
  return directory(this.config.index_generator?.path || '');
});

helper.register('quad_archive_path', function () {
  return this.site.posts.length && generator.get('archive') ? directory(this.config.archive_dir) : '';
});

helper.register('quad_url', function (target) {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|[?#])/i.test(target)) return target;
  // Hexo's relative_link mode expects paths relative to the site root.
  const [, path, suffix] = /^([^?#]*)(.*)$/.exec(target);
  const href = this.url_for(path.replace(/^\//, '')) || './';
  return href + suffix;
});

helper.register('quad_title', function () {
  const { page } = this;
  if (this.is_category()) return `${this.__('quadimension.category')} · ${page.category}`;
  if (this.is_tag()) return `${this.__('quadimension.tag')} · ${page.tag}`;
  if (this.is_archive()) {
    const period = [page.year, page.month, page.day].filter(Boolean).map(part => String(part).padStart(2, '0'));
    const title = this.theme.archive_title || this.__('quadimension.archive');
    return [title, period.join('/')].filter(Boolean).join(' · ');
  }
  if (this.is_home()) return page.current > 1 ? this.__('quadimension.page_number', page.current) : '';
  return page.title || this.__('quadimension.untitled');
});

helper.register('quad_cover', function (post) {
  const cover = typeof post.cover === 'string' ? post.cover.trim() : '';
  if (!cover.startsWith('./')) return cover;
  const asset = hexo.model('PostAsset').findOne({ post: post._id, slug: cover.slice(2) });
  return asset?.path || '';
});

const previewEntities = {
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&apos;': "'", '&nbsp;': ' '
};

helper.register('quad_excerpt', function (post) {
  const excerpt = post.description || this.strip_html(post.excerpt || post.content)
    .replace(/&(?:amp|lt|gt|quot|#39|apos|nbsp);/g, entity => previewEntities[entity]);
  return this.truncate(String(excerpt).replace(/\s+/g, ' ').trim(), { length: 116, omission: '…' });
});

// The standard index generator emits no route on an empty site with pagination enabled.
generator.register('quadimension_empty_index', function ({ posts }) {
  const index = this.config.index_generator;
  if (posts.length || !index?.per_page || !generator.get('index')) return;
  return {
    path: index.path || '',
    layout: index.layout || ['index', 'archive'],
    data: { __index: true, current: 1, posts }
  };
});
