'use strict';

const ledger = document.querySelector('[data-demo="ledger"]');
const periods = {
  week: { amount: 12480, count: 12, bars: [31, 46, 36, 66, 52, 84, 65, 94] },
  month: { amount: 52860, count: 48, bars: [29, 63, 45, 75, 64, 88, 79, 100] },
};
const money = new Intl.NumberFormat('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

if (ledger) {
  const buttons = [...ledger.querySelectorAll('[data-period]')];
  const bars = [...ledger.querySelectorAll('.demo-bars i')];
  const render = (period) => {
    const data = periods[period];
    buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.period === period)));
    ledger.querySelector('[data-ledger-total]').textContent = `RM ${money.format(data.amount)}`;
    ledger.querySelector('[data-ledger-meta]').textContent = `${data.count} posted transactions`;
    bars.forEach((bar, index) => bar.style.setProperty('--demo-bar', `${data.bars[index]}%`));
  };
  buttons.forEach((button) => button.addEventListener('click', () => render(button.dataset.period)));
  render('week');
  ledger.hidden = false;
}

const attendance = document.querySelector('[data-demo="attendance"]');
if (attendance) {
  const member = attendance.querySelector('select');
  const checkIn = attendance.querySelector('[data-check-in]');
  const reset = attendance.querySelector('[data-reset]');
  const total = attendance.querySelector('[data-attendance-total]');
  const status = attendance.querySelector('[data-attendance-message]');
  const present = new Set(['1', '2']);
  const render = (message) => {
    const label = member.selectedOptions[0].textContent;
    checkIn.disabled = present.has(member.value);
    total.textContent = `${present.size} / ${member.options.length} present`;
    status.textContent = message || `${label} is ${checkIn.disabled ? 'already present' : 'pending'}.`;
  };
  member.addEventListener('change', () => render());
  checkIn.addEventListener('click', () => {
    if (present.has(member.value)) return;
    present.add(member.value);
    if (document.activeElement === checkIn) reset.focus();
    render(`${member.selectedOptions[0].textContent} checked in.`);
  });
  reset.addEventListener('click', () => {
    present.clear();
    present.add('1');
    present.add('2');
    member.value = '3';
    render('Demo reset. Team member 03 is pending.');
  });
  render();
  attendance.hidden = false;
}

function revealLinkedDetails() {
  const match = document.getElementById(location.hash.slice(1));
  if (match instanceof HTMLDetailsElement) match.open = true;
}
window.addEventListener('hashchange', revealLinkedDetails);
revealLinkedDetails();

document.querySelector('[data-year]').textContent = new Date().getFullYear();
