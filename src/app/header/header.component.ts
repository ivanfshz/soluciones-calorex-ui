import { NavbarComponent } from "../navbar/navbar.component";
import { Component, OnInit  } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService, AuthUser, UserRole } from '../services/auth.service';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SideNavBarComponent } from "../side-nav-bar/side-nav-bar.component";
import { MatToolbar, MatToolbarModule } from "@angular/material/toolbar";
import { MatSidenavModule } from "@angular/material/sidenav";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  imports: [
    MatToolbar,
    CommonModule,
    HttpClientModule,
    MatToolbarModule,
    MatSidenavModule,
    FormsModule,
    ReactiveFormsModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
  
  ]
})
export class HeaderComponent implements OnInit {
   user: AuthUser | null = null;
   public themeClass = 'red-300';

  constructor(
    private authService: AuthService,
    private http: HttpClient,
    private router: Router
  ) {}

   ngOnInit() {
      this.authService.user$.subscribe(user => {
        console.log('Usuario en header:', user);
        this.user = user;
        this.themeClass = user?.lookAndFeel ?? this.themeClass;
        console.log('tema en header:', this.themeClass);
      });
    }

  menuOpen = false;

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  logout() {
    this.http.post('https://clinica-medica-neftali-api-c2865c1e53ce.herokuapp.com/api/v1/auth/logout', {}, { withCredentials: true })
      .subscribe({
        next: () => {
          this.menuOpen = false;
          this.authService.logout(); // limpia estado local
          this.router.navigate(['/login']);
          this.themeClass = 'blue';
        },
        error: (err) => {
          console.error('Error logout:', err);
        }
      });
  }
}
