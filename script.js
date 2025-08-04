function submitForm() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  fetch('/process', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email })
  })
  .then(res => res.json())
  .then(data => {
    document.getElementById("result").innerText = data.message;
  })
  .catch(err => console.error('Error:', err));
}

document.addEventListener('DOMContentLoaded', () => {

  // table checkbox select all
  const masterCheckbox = document.querySelector('thead input[type="checkbox"]');
  const rowCheckboxes = document.querySelectorAll('tbody input[type="checkbox"]');
  if (masterCheckbox) {
    masterCheckbox.addEventListener('change', () => {
      rowCheckboxes.forEach(cb => cb.checked = masterCheckbox.checked);
    });
  }

  // filter buttons active state
  document.querySelectorAll('.filter-option').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.filter-option').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });

  document.documentElement.classList.add('dark');
  document.body.classList.add('dark');
  localStorage.setItem('theme', 'dark');
  updateElementsForTheme('dark');
});

function updateElementsForTheme(theme) {

  // main
  const main = document.querySelector('main');
  if (main) {
    main.classList.remove('bg-white');
    main.classList.add('bg-dark-400');
  }

  // sidebar
  const sidebar = document.getElementById('sidebar');
  if (sidebar) {
    sidebar.classList.remove('bg-gray-100', 'border-gray-200');
    sidebar.classList.add('bg-dark-500', 'border-gray-800');
  }
  // stats cards
  document.querySelectorAll('.stats-card').forEach(card => {
    card.classList.remove('bg-white', 'border-gray-200');
    card.classList.add('bg-dark-300', 'border-gray-800');
  });

  // data containers/cards
  document.querySelectorAll('.bg-dark-300, .card, .bg-card').forEach(el => {
    el.classList.remove('bg-white', 'border-gray-200');
    el.classList.add('bg-dark-300', 'border-gray-800');
  });

  // text colors
  document.querySelectorAll('.text-gray-900').forEach(el => {
    if (!el.classList.contains('no-theme-switch') && !el.closest('.bg-white')) {
      el.classList.remove('text-gray-900');
      el.classList.add('text-white');
    }
  });
  document.querySelectorAll('.text-gray-700').forEach(el => {
    el.classList.remove('text-gray-700');
    el.classList.add('text-gray-300');
  });
  document.querySelectorAll('.text-gray-600').forEach(el => {
    el.classList.remove('text-gray-600');
    el.classList.add('text-gray-400');
  });

  // selected menu items always black text
  document.querySelectorAll('.bg-white').forEach(el => {
    el.classList.remove('text-white', 'text-gray-300', 'text-gray-400');
    el.classList.add('text-black');
  });

  // mobile menu button
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  if (mobileMenuBtn) {
    mobileMenuBtn.classList.remove('bg-black', 'text-white', 'hover:bg-gray-800');
    mobileMenuBtn.classList.add('bg-white', 'text-black', 'hover:bg-gray-200');
  }
}
