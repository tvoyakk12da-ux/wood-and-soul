'use strict';
document.querySelectorAll('[data-menu-toggle]').forEach(button => {
  button.addEventListener('click', () => {
    const nav = document.querySelector('.nav');
    if (nav) nav.classList.toggle('open');
  });
});
const filterBar = document.querySelector('.filter-row');
if (filterBar) {
  const filterButtons = filterBar.querySelectorAll('button[data-filter]');
  const serviceRows = document.querySelectorAll('.service-list .service-row[data-cat]');
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      serviceRows.forEach(row => {
        row.hidden = filter !== 'all' && row.dataset.cat !== filter;
      });
    });
  });
  filterButtons.forEach(button => button.setAttribute('aria-pressed', String(button.classList.contains('active'))));
}
