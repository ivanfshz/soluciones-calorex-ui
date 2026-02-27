import { Component, OnInit  } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService, AuthUser, UserRole } from '../services/auth.service';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule,
                RouterLink,
                RouterLinkActive,
                HttpClientModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {

 constructor() { }

 ngOnInit() {
 }
}
