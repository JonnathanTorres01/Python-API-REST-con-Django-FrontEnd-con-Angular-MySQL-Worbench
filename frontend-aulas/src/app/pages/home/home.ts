import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

constructor(private router: Router) {}

irAulas() {
    this.router.navigate(['/aulas']);
  }

  irProfesores() {
    this.router.navigate(['/profesores']);
  }

}
