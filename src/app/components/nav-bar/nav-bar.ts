import { Component } from '@angular/core';
import { AuthModalService } from '../../services/auth-modal.service';

@Component({
  selector: 'app-nav-bar',
  imports: [],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {
  loggedIn = false;

  constructor(private authModal: AuthModalService) {}

  showLogin() {
    this.authModal.openLogin();
  }

  showSignup() {
    this.authModal.openSignup();
  }
}

