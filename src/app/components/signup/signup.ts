import { Component } from '@angular/core';
import { AuthModalService } from '../../services/auth-modal.service';

@Component({
  selector: 'app-signup',
  imports: [],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  constructor(private authModalService: AuthModalService) {}

  openLogin() {
    this.authModalService.openLogin();
  }
}
