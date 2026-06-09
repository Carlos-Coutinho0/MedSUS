document.addEventListener('DOMContentLoaded', function () {
  const tabButtons = document.querySelectorAll('.tab-button');
  const tabPanels = document.querySelectorAll('.tab-panel');

  if (tabButtons.length) {
    tabButtons.forEach(button => {
      button.addEventListener('click', () => {
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabPanels.forEach(panel => panel.classList.add('hidden'));

        button.classList.add('active');
        const target = document.getElementById(button.dataset.tab);
        if (target) target.classList.remove('hidden');
      });
    });
  }

  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    const loginEmail = document.getElementById('loginEmail');
    const loginPassword = document.getElementById('loginPassword');
    const loginError = document.getElementById('loginError');

    const validEmail = 'usuario@medsus.com';
    const validPassword = 'senha123';

    loginForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const email = loginEmail.value.trim();
      const password = loginPassword.value.trim();

      if (email === validEmail && password === validPassword) {
        loginError.style.display = 'none';
        window.location.href = 'perfil.html';
      } else {
        loginError.style.display = 'block';
      }
    });
  }
});
