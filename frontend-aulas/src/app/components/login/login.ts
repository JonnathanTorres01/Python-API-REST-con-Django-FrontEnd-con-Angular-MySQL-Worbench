import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html'
})
export class Login {

  username = '';
  password = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {

    // 🔥 PRUEBA FORZADA (NO usa inputs)
    const user = "admin";
    const pass = "1234";

    console.log("ENVIANDO:", user, pass);

    this.auth.login(user, pass)
      .subscribe({
        next: (res: any) => {
          console.log("RESPUESTA COMPLETA:", res);
          console.log("TOKEN:", res.token);

          if (res.token) {
            localStorage.setItem('token', res.token);

            alert("LOGIN OK");
 
            this.router.navigate(['/home']);


          } else {
            alert("NO LLEGÓ TOKEN");
          }
        },
        error: (err) => {
      console.log("ERROR COMPLETO:", err);
      console.log("STATUS:", err.status);
      console.log("ERROR BODY:", err.error);

      alert("ERROR LOGIN");
        }
      });
  }
}