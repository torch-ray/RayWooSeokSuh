import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPostsByLang, entrySlug, postUrl } from '../lib/posts';

export async function GET(context: APIContext) {
  const posts = await getPostsByLang('en');

  return rss({
    title: 'Ray Suh',
    description: 'Writing on iOS, AI, CS, and the things I am figuring out along the way.',
    site: context.site ?? 'https://ray-woo-seok-suh.vercel.app',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.subtitle ?? '',
      pubDate: post.data.date,
      link: postUrl('en', entrySlug(post)),
      categories: [post.data.category],
    })),
  });
}
