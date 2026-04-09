import { Usuario } from './user.js';

export class AuthService {
  constructor() {
    this.usuarios = [
      new Usuario("admin", "1234"),
      new Usuario("alexis", "abcd")
    ];
  }

  login(username, password) {
    return this.usuarios.some(
      u => u.username === username && u.password === password
    );
  }
}