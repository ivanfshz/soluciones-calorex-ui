import { Component, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { AuthService, AuthUser, UserRole } from '../services/auth.service';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [
    MatIconModule, 
    CommonModule,
    MatToolbarModule
  ],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit {
    user: AuthUser | null = null;
    themeClass = '';

   constructor(
     private authService: AuthService

   ) {}

    ngOnInit() {
       this.authService.user$.subscribe(user => {
         console.log('Usuario en header:', user);
         this.user = user;
         this.themeClass = user?.lookAndFeel ?? '';
         console.log('tema en header:', this.themeClass);
       });
     }


 }
