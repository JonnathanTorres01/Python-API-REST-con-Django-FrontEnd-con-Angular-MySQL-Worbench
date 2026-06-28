import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AulasComponent } from './components/aulas/aulas';
import { Login } from './components/login/login';



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template:`<router-outlet></router-outlet>`
})

export class App {
  protected readonly title = signal('frontend-aulas');
}
