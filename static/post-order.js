const button = document.getElementById('post-order');
const list = document.querySelector('#chronological-posts ul');

if (button && list) {
  let newestFirst = true;
  button.disabled = false;
  button.addEventListener('click', () => {
    list.append(...Array.from(list.children).reverse());
    newestFirst = !newestFirst;
    button.textContent = newestFirst ? 'newest first' : 'oldest first';
    button.setAttribute('aria-label', newestFirst ? 'Show oldest posts first' : 'Show newest posts first');
  });
}
