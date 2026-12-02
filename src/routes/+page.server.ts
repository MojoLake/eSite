import { getAllPosts, isHiddenPost, isSpanishPost } from '$lib/server/posts';
import { getAllProjects } from '$lib/server/projects';

export const load = () => {
  const posts = getAllPosts().filter((post) => !isHiddenPost(post));
  return {
    posts,
    selectedPosts: posts.filter((post) => post.selected && !isSpanishPost(post)),
    projects: getAllProjects()
  };
};
