(() => {
  const posts = [...document.querySelectorAll('.publication-item')];
  if (!posts.length) return;
  const buttons = [...document.querySelectorAll('[data-filter-type]')];
  const year = document.getElementById('publication-year');
  const none = document.getElementById('no-results');
  let type = 'all';

  function update() {
    let shown = 0;
    posts.forEach((post) => {
      const visible = (type === 'all' || post.dataset.publicationType === type)
        && (year.value === 'all' || post.dataset.publicationYear === year.value);
      post.hidden = !visible;
      if (visible) shown += 1;
    });
    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.filterType === type));
    });
    none.hidden = shown !== 0;
  }
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      type = button.dataset.filterType;
      update();
    });
  });
  year.addEventListener('change', update);
})();
