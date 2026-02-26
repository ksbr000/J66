import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from './components/login/login';
import { Signup } from './components/signup/signup';
import { NavBar } from './components/nav-bar/nav-bar';
import { AuthModalService, AuthModalType } from './services/auth-modal.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Login, Signup, NavBar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor(public authModal: AuthModalService) {}

  // helpers used in template
  get loginCard(): boolean {
    return this.authModal.current() === 'login';
  }

  get signUpCard(): boolean {
    return this.authModal.current() === 'signup';
  }

  closeModal() {
    this.authModal.close();
  }
}

