const buttons = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-seminar]');
const status = document.querySelector('#filter-status');
buttons.forEach(button => button.addEventListener('click', () => {
  const tag = button.dataset.filter;
  buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  let visible = 0;
  cards.forEach(card => {
    card.hidden = tag !== 'All' && !JSON.parse(card.dataset.tags).includes(tag);
    if (!card.hidden) visible++;
  });
  status.textContent = visible ? `${visible} ${visible === 1 ? 'entry' : 'entries'} shown.` : 'No seminars recorded with this tag yet.';
}));
