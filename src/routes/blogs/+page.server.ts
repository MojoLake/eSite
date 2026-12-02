import { getAllPosts, hasTag, isHiddenPost, isSpanishPost } from '$lib/server/posts';

export const load = () => {
  const posts = getAllPosts().filter((post) => !isHiddenPost(post));
  const headings = [
    'Computers', 'Philosophy & everyday life', 'People', 'Health',
    'Spanish writing', 'Song translations'
  ];
  const groups = new Map(headings.map((heading) => [heading, [] as typeof posts]));

  for (const post of posts) {
    const category = isSpanishPost(post)
      ? (post.kind === 'song-translation' || hasTag(post, 'song-translation')
        ? 'Song translations' : 'Spanish writing')
      : post.category ?? 'Other writing';
    if (!groups.has(category)) groups.set(category, []);
    groups.get(category)!.push(post);
  }

  return {
    categories: [...groups].filter(([, posts]) => posts.length).map(([title, posts]) => ({ title, posts }))
  };
};
