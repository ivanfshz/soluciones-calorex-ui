import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type UserRole = 'ADMIN' | 'STAFF' | 'USER';

export interface AuthUser {
   user: string;
   lookAndFeel?: string;
   redirectTo?: string;
   roles?: { authority: string }[];
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private userSubject = new BehaviorSubject<AuthUser | null>(null);
  user$ = this.userSubject.asObservable();

  setUser(user: AuthUser) {
      this.userSubject.next(user);
  }

  logout() {
    this.userSubject.next(null);
  }
}
