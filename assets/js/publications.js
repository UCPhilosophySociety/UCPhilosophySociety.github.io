(() => {
  const records = Array.from(document.querySelectorAll('.publication-item[data-publication-type]'));
  const buttons = Array.from(document.querySelectorAll('[data-filter-type]'));
  const months = Array.from(document.querySelectorAll('[data-month-filter]'));
  const status = document.getElementById('archive-status');
  const none = document.getElementById('no-results');
  if (!records.length) {
    if (status) status.textContent = 'No public archive records yet.';
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const allowed = new Set(buttons.map(button => button.dataset.filterType));
  let type = params.get('type') || 'all';
  // Old shared links to recap/minutes now open the consolidated Events filter.
  if (type === 'minutes' || type === 'recap') type = 'event';
  let month = params.get('month') || 'all';
  if (!allowed.has(type)) type = 'all';
  if (!months.some(select => Array.from(select.options).some(option => option.value === month))) month = 'all';

  function render() {
    let count = 0;
    records.forEach(record => {
      const matches = (type === 'all' || record.dataset.publicationType === type)
        && (month === 'all' || record.dataset.publicationMonth === month);
      record.hidden = !matches;
      if (matches) count++;
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filterType === type)));
    months.forEach(select => { select.value = month; });
    if (none) none.hidden = count !== 0;
    if (status) status.textContent = count + ' record' + (count === 1 ? '' : 's') + ' shown.';
    const query = new URLSearchParams();
    if (type !== 'all') query.set('type', type);
    if (month !== 'all') query.set('month', month);
    const suffix = query.toString();
    window.history.replaceState(null, '', window.location.pathname + (suffix ? '?' + suffix : '') + window.location.hash);
  }

  buttons.forEach(button => button.addEventListener('click', () => {
    type = button.dataset.filterType;
    render();
  }));
  months.forEach(select => select.addEventListener('change', () => {
    month = select.value;
    render();
  }));
  render();
})();
