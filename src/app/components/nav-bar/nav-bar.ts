import { Component } from '@angular/core';
import { AuthModalService } from '../../services/auth-modal.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-nav-bar',
  imports: [RouterLink],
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

