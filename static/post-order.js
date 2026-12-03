const button = document.getElementById('post-order');
const list = document.querySelector('#chronological-posts ul');

// Cycle: newest first -> oldest first -> random order -> newest first
const modes = ['newest', 'oldest', 'random'];
const labels = {
  newest: 'newest first',
  oldest: 'oldest first',
  random: 'random order'
};
const nextMode = (mode) => modes[(modes.indexOf(mode) + 1) % modes.length];

const shuffle = (items) => {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
};

if (button && list) {
  // The server-rendered order is newest first; keep it as the reference order.
  const newestFirst = Array.from(list.children);
  let mode = 'newest';
  button.disabled = false;

  button.addEventListener('click', () => {
    mode = nextMode(mode);

    const ordered = mode === 'oldest'
      ? [...newestFirst].reverse()
      : mode === 'random'
        ? shuffle([...newestFirst])
        : newestFirst;

    list.replaceChildren(...ordered);
    button.textContent = labels[mode];
    button.setAttribute('aria-label', `Show ${labels[nextMode(mode)]}`);
  });
}
