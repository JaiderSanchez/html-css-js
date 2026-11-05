document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const toRegisterBtn = document.getElementById('to-register');
  const toLoginBtn = document.getElementById('to-login');
  const togglePassIcons = document.querySelectorAll('.toggle-pass');

  // Alternar hacia el formulario de Registro
  toRegisterBtn.addEventListener('click', (e) => {
    e.preventDefault();
    loginForm.classList.remove('active');
    setTimeout(() => {
      registerForm.classList.add('active');
    }, 200);
  });

  // Alternar hacia el formulario de Login
  toLoginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    registerForm.classList.remove('active');
    setTimeout(() => {
      loginForm.classList.add('active');
    }, 200);
  });

  // Alternar visibilidad de contraseña (mostrar / ocultar)
  togglePassIcons.forEach(icon => {
    icon.addEventListener('click', () => {
      const targetId = icon.getAttribute('data-target');
      const input = document.getElementById(targetId);

      if (input.type === 'password') {
        input.type = 'text';
        icon.classList.replace('bx-hide', 'bx-show');
      } else {
        input.type = 'password';
        icon.classList.replace('bx-show', 'bx-hide');
      }
    });
  });
});
