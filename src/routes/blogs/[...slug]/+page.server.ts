import type { PageServerLoad } from './$types';
import { error } from '@sveltejs/kit';
import { getPost } from '$lib/server/posts';

export const load: PageServerLoad = async ({ params }) => {
  if (!params.slug) {
    error(404, 'Post not found');
  }
  const post = await getPost(params.slug);
  if (!post) {
    error(404, 'Post not found');
  }
  return {
    slug: params.slug,
    title: post.post_meta.title,
    date: post.post_meta.date,
    summary: post.post_meta.summary,
  };
};
