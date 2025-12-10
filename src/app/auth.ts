import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  // mark user as logged in
  login(): void {
    localStorage.setItem('logged', 'true');
  }

  // log out user
  logout(): void {
    localStorage.removeItem('logged');
  }

  // check login status
  isLoggedIn(): boolean {
    return localStorage.getItem('logged') === 'true';
  }
}
