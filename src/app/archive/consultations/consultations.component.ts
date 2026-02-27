import { Component, OnInit, ChangeDetectionStrategy, ViewChild, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { AuthService, AuthUser, UserRole } from '../../services/auth.service';
import { ConsultationsService } from './consultations.service';

// Material
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import {MatExpansionModule} from '@angular/material/expansion';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {provideNativeDateAdapter} from '@angular/material/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import {MatTable, MatTableModule} from '@angular/material/table';
import { SideNavBarComponent } from '../../side-nav-bar/side-nav-bar.component';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';


export interface Consulta {
  id: string;
  medico?: Medico;
  servicio: string;
  paciente?: Paciente;
  fecha: string
  rx: string 
  edit: string;
  remove: string;
}

export interface Paciente {
  nombre: string;
  peso: number;
  talla: number;
  edad: number;
}

export interface Medico {
  nombre: string;
  especialidad: string;
  telefono: string
}

const ELEMENT_DATA: Consulta[] = [
  {
    id: "0344104",
    servicio: 'Traumatología',
    medico: {
      nombre: 'Mario Hernandez',
      especialidad: 'Médico Cirujano',
      telefono: '55-5555-5555'
    }, 
    paciente: {
      nombre: 'Carlos Vargas',
      peso: 84.4,
      talla: 1.78,
      edad: 45
    } , 
    fecha:'2026-01-01',  
    rx: '12 Cápsulas Cápsulas Caja Paracetamol 325.0 MG', 
    edit: '/api/v1/archivo/consultas/consulta/{id}', 
    remove: '/api/archivo/consultas/consulta/{id}'
  },
  {
    id: "0500403",
    servicio: 'Urgencias',
    medico: {
      nombre: 'Mario Hernandez',
      especialidad: 'Médico Cirujano',
      telefono: '55-5555-5555'
    }, 
    paciente: {
      nombre: 'Luis Chavez',
      peso: 65.4,
      talla: 1.65,
      edad: 23
    } , 
    fecha:'2026-01-01',  
    rx: 'Floratil es un probiótico natural de levadura para prevenir y tratar cualquier tipo de diarrea.', 
    edit: '/api/v1/archivo/consultas/consulta/{id}', 
    remove: '/api/archivo/consultas/consulta/{id}'
  }
];


@Component({
  selector: 'app-consultations',
  standalone: true,
  providers: [provideNativeDateAdapter()],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatExpansionModule, 
    MatDatepickerModule,
    MatButtonToggleModule,
    MatIconModule,
    MatTableModule,
    SideNavBarComponent
  ],
  templateUrl: './consultations.component.html',
  styleUrls: ['./consultations.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConsultationsComponent implements OnInit {

  readonly panelOpenState = signal(false);
  errorMessage = '';
  user!: AuthUser | null;
  themeClass = '';

  medicalReceiptForm = this.fb.group({
    servicio: ['', Validators.required],
    nombre: ['', Validators.required],
    peso: ['', Validators.required],
    edad: ['', Validators.required],
    talla: ['', Validators.required],
    fecha: ['', Validators.required],
    rx: ['', Validators.required]
  });

  constructor(
    private http: HttpClient,
    private router: Router,
    private fb: FormBuilder,
    private authService: AuthService,
    private consultationsService: ConsultationsService,
    private sideNavBarComponent: SideNavBarComponent
  ) {}

    displayedColumns: string[] = ['id', 'medico', 'paciente', 'servicio','fecha', 'rx', 'edit', 'remove'];
    dataSource = [...ELEMENT_DATA];
  
    @ViewChild(MatTable) table!: MatTable<Consulta>;


    ngOnInit(): void {
      const body = {
          username: "medico",
          password: "medico"
      };
      
      //this.http.post<AuthUser>('http://localhost:8081/api/v1/auth/login', body, {

      this.http.post<AuthUser>('https://clinica-medica-neftali-api-c2865c1e53ce.herokuapp.com/api/v1/auth/login', body, {
          headers: new HttpHeaders({ 
            'Content-Type': 'application/json' ,
            'Authorization': 'Basic ' + btoa('admin:admin')
          }),
          withCredentials: true,
                // observe: 'response'
        }).subscribe({
          next: (user: AuthUser) => {
              console.log('Usuario recibido del backend:', user);
  
              this.themeClass = user?.lookAndFeel ?? 'purple-300';

              console.log('themeClass');
              console.log(this.themeClass);
  
              this.authService.setUser(user); // 👈 AQUÍ SÍ

              this.router.navigate([user.redirectTo]);
              //           this.router.navigate(['/catalog/products']);
            },
          error: (err) => {
            console.error('Login error:', err);
            this.errorMessage = err.error?.message || 'Usuario o contraseña incorrecta';
          }
        });
      }
    
    /*
  ngOnInit(): void {



    
    this.authService.user$.subscribe(user => {
      this.user = user;
      this.themeClass = user?.lookAndFeel ?? '';
      console.log("theme");
      console.log(this.themeClass);
    });
  
  }
  */

  submit(): void {
    if (this.medicalReceiptForm.valid) {
      this.consultationsService.save(this.medicalReceiptForm.value)
        .subscribe(() => alert('Consulta guardada'));
    }
  }

  addData() {
    const randomElementIndex = Math.floor(Math.random() * ELEMENT_DATA.length);
    this.dataSource = [];
    this.dataSource.push(ELEMENT_DATA[randomElementIndex]);
    this.dataSource.push(...ELEMENT_DATA);
    this.table.renderRows();
  }


  removeData() {
    this.dataSource.pop();
    this.table.renderRows();
  }

  generatePdf(): void {
    this.consultationsService.generatePdf(this.medicalReceiptForm.value);
  }
}
