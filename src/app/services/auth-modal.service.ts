import { Injectable, signal } from '@angular/core';

export type AuthModalType = 'login' | 'signup' | null;

@Injectable({ providedIn: 'root' })
export class AuthModalService {
  private _current = signal<AuthModalType>(null);

  // expose read-only signal
  readonly current = this._current.asReadonly();

  openLogin() {
    this._current.set('login');
  }

  openSignup() {
    this._current.set('signup');
  }

  close() {
    this._current.set(null);
  }
} 
