import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { AuthService, AuthUser  } from '../services/auth.service';
import { LOOK_AND_FEEL } from '../shared/constants';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    MatCardModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  loginForm = new FormGroup({
    username: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required),
  });

  errorMessage: string = '';
  user: AuthUser | null = null;
  themeClass = 'red';

   constructor(
     private http: HttpClient,
     private router: Router,
     private authService: AuthService
   ) {}

  ngOnInit() {
        this.authService.user$.subscribe(user => {
          console.log('Usuario en header:', user);
          this.user = user;
          this.themeClass = user?.lookAndFeel ?? this.themeClass;
          console.log('tema en header:', this.themeClass);
        });
      }
  onSubmit() {
    if (this.loginForm.valid) {

      console.log('Login values:', this.loginForm.value);

      if(this.loginForm.value.username != null 
         && this.loginForm.value.username === 'daniel'
          && this.loginForm.value.password === 'daniel'
      ) {
          console.log("success");
          this.router.navigate(['dashboard']);
      } else {
          console.error('Login error.');
          this.errorMessage = 'Usuario o contraseña incorrecta';
      }

      /*
      
      this.http.post<AuthUser>('http://localhost:8081/api/v1/auth/login', this.loginForm.value, {
        headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
        withCredentials: true,
              // observe: 'response'
      }).subscribe({
        next: (user: AuthUser) => {
            console.log('Usuario recibido del backend:', user);

            this.themeClass = user?.lookAndFeel ?? '';

            this.authService.setUser(user); // 👈 AQUÍ SÍ


            
            let url = '/home/dashboard';
            if(user.roles?.some(a => a.authority == 'ROLE_SUPER')) {
               url = this.getBaseUrlByRole('ROLE_SUPER');
            } else if(user.roles?.some(a => a.authority == 'ROLE_ADMIN')) {
               url = this.getBaseUrlByRole('ROLE_ADMIN');
            } else if(user.roles?.some(a => a.authority == 'ROLE_STAFF1')) {
               url = this.getBaseUrlByRole('ROLE_STAFF1');
            } else if(user.roles?.some(a => a.authority == 'ROLE_STAFF2')) {
               url = this.getBaseUrlByRole('ROLE_STAFF2');
            } else if (user.roles?.some(a => a.authority == 'ROLE_USER')) {
               url = this.getBaseUrlByRole('ROLE_USER');
            }
               

            this.router.navigate([user.redirectTo]);
            //           this.router.navigate(['/catalog/products']);
          },
        error: (err) => {
          console.error('Login error:', err);
          this.errorMessage = err.error?.message || 'Usuario o contraseña incorrecta';
        }
      });
      */
    }
  }

  public getBaseUrlByRole(role: string): string {
    switch (role) {
      case 'ROLE_SUPER':
        return '/super/dashboard';
      case 'ROLE_ADMIN':
        return '/admin/dashboard';
      case 'ROLE_STAFF1':
        return '/consulta/dashboard';
      case 'ROLE_STAFF2':
        return '/atencion-clientes/dashboard';
      case 'ROLE_USER':
        return '/home/dashboard';
      default:
        return '/home/dashboard';
    }
  }
}
