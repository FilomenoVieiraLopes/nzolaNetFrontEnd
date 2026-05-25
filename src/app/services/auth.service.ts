import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of, delay } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private router = inject(Router);
  private tokenKey = 'nzolanet_session_token';

  constructor() { }

  login(email: string, password: string): Observable<{ success: boolean; token: string }> {
    // Mock login behavior
    const fakeToken = 'mock_jwt_token_' + Math.random().toString(36).substr(2);
    localStorage.setItem(this.tokenKey, fakeToken);
    
    return of({ success: true, token: fakeToken }).pipe(delay(800));
  }

  register(data: any): Observable<{ success: boolean; token: string }> {
    // Mock register behavior
    const fakeToken = 'mock_jwt_token_' + Math.random().toString(36).substr(2);
    localStorage.setItem(this.tokenKey, fakeToken);
    
    return of({ success: true, token: fakeToken }).pipe(delay(800));
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    this.router.navigate(['/']);
  }

  isAuthenticated(): boolean {
    // Check if token exists in localStorage
    return !!localStorage.getItem(this.tokenKey);
  }
}
