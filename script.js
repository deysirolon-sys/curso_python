// Curso Python 11° - script compartido

// Toggle sidebar en mobile
function toggleSidebar() {
  const sidebar = document.querySelector('.sidebar');
  if (sidebar) sidebar.classList.toggle('open');
}

// Cerrar sidebar al hacer clic fuera (mobile)
document.addEventListener('click', (e) => {
  const sidebar = document.querySelector('.sidebar');
  const burger = document.querySelector('.burger');
  if (!sidebar || !sidebar.classList.contains('open')) return;
  if (sidebar.contains(e.target) || burger?.contains(e.target)) return;
  sidebar.classList.remove('open');
});

// Marcar el link activo según la URL
document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.sidebar-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path) link.classList.add('active');
  });
});

// Switch de niveles (página ejercicios)
function switchLevel(level) {
  document.querySelectorAll('.level-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.level-panel').forEach(p => p.classList.remove('active'));
  document.querySelector(`.level-tab[data-level="${level}"]`)?.classList.add('active');
  document.querySelector(`.level-panel[data-panel="${level}"]`)?.classList.add('active');
}
