document.addEventListener('DOMContentLoaded', function () {
  // Dashboard sidebar active link toggle
  const sidebarLinks = document.querySelectorAll('.sidebar .nav-link');

  sidebarLinks.forEach(link => {
    link.addEventListener('click', function () {
      sidebarLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Handle logout or other dashboard specific interactions
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (confirm('Are you sure you want to logout?')) {
        window.location.href = 'login.html';
      }
    });
  }
});

