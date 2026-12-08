(() => {
  const section = document.getElementById('publications');
  const filters = section.querySelector('.pub-filters');
  const status = section.querySelector('[data-pub-filter-status]');
  const buttons = [...filters.querySelectorAll('[data-pub-filter]')];
  const cards = [...section.querySelectorAll('[data-publication-topics]')];

  function matchesFilter(card, filter) {
    if (filter === 'all') return true;
    if (filter === 'highlights') return card.hasAttribute('data-publication-highlight');
    return card.dataset.publicationTopics.split(' ').includes(filter);
  }

  filters.addEventListener('click', (event) => {
    const button = event.target.closest('[data-pub-filter]');
    if (!button) return;

    const filter = button.dataset.pubFilter;
    let visible = 0;

    for (const card of cards) {
      const matches = matchesFilter(card, filter);
      card.hidden = !matches;
      if (matches) visible += 1;
    }

    for (const option of buttons) {
      option.setAttribute('aria-pressed', option === button);
    }
    status.textContent = `${visible} ${visible === 1 ? 'publication' : 'publications'} shown.`;
  });

  filters.hidden = false;
})();
