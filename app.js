import { AuthService } from './authService.js';

const auth = new AuthService();

const form = document.getElementById("loginForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  const mensaje = document.getElementById("mensaje");

  if (auth.login(user, pass)) {
    window.location.href = "dashboard.html";
  } else {
    mensaje.textContent = "Credenciales incorrectas";
  }
});