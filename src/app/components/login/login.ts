import { Component } from '@angular/core';
import { AuthModalService } from '../../services/auth-modal.service';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(private authModalService: AuthModalService) { }

  goToSignup() {
    this.authModalService.openSignup();
  }
}
