// Navigation and view management

const views = document.querySelectorAll('.view');

function showView(id) {
  views.forEach(v => v.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

document.addEventListener('DOMContentLoaded', () => {
  const navButtons = document.querySelectorAll('header nav button');
  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.id.replace('btn-', '') + '-section';
      showView(target);
    });
  });

  document.getElementById('btn-back').addEventListener('click', () => {
    showView('browse-section');
  });
});
