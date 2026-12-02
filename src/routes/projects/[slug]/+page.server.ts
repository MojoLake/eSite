import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { getProject } from '$lib/server/projects';

export const load: PageServerLoad = async ({ params }) => {
  const post = await getProject(params.slug);
  if (!post) {
    error(404, 'Project not found');
  }

  return {
    slug: params.slug,
    title: post.project_meta.title,
    summary: post.project_meta.summary ?? '',
  }
}
