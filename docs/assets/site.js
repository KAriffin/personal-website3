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
  const scan = attendance.querySelector('[data-scan]');
  const session = attendance.querySelector('[data-scan-session]');
  const confirm = attendance.querySelector('[data-check-in]');
  const reset = attendance.querySelector('[data-reset]');
  const total = attendance.querySelector('[data-attendance-total]');
  const status = attendance.querySelector('[data-attendance-message]');
  const initialMessage = 'Simulate a project QR scan to get started.';
  const present = new Set(['1', '2']);
  const render = (message) => {
    const label = member.selectedOptions[0].textContent;
    const onSite = present.has(member.value);
    confirm.textContent = onSite ? 'Check out' : 'Check in';
    total.textContent = `${present.size} / ${member.options.length} on site`;
    status.textContent = message || (session.hidden ? initialMessage : `${label} is ${onSite ? 'on site' : 'not on site'}.`);
  };
  scan.addEventListener('click', () => {
    session.hidden = false;
    render();
    member.focus();
  });
  member.addEventListener('change', () => render());
  confirm.addEventListener('click', () => {
    if (session.hidden) return;
    const onSite = present.delete(member.value);
    if (!onSite) present.add(member.value);
    session.hidden = true;
    scan.focus();
    render(`${member.selectedOptions[0].textContent} checked ${onSite ? 'out' : 'in'}. Scan again for another action.`);
  });
  reset.addEventListener('click', () => {
    present.clear();
    present.add('1');
    present.add('2');
    member.value = '3';
    session.hidden = true;
    render(`Demo reset. ${initialMessage}`);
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
