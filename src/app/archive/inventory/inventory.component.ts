import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, signal, ViewChild } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { SideNavBarComponent } from '../../side-nav-bar/side-nav-bar.component';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import { MatTable, MatTableModule } from '@angular/material/table';
import { provideNativeDateAdapter } from '@angular/material/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService, AuthUser } from '../../services/auth.service';
import { MatSelectModule } from '@angular/material/select';

export interface Orden {
  orden: string;
  factura: string;
  fecha: string;
  proveedor:string;
  comprobante: string;
  detalle: string;
  monto: number;
  responsable: string;
}

const ELEMENT_DATA: Orden[] = [
  { orden: 'A0001', factura: 'AF54666', fecha:'12-06-2025', proveedor: 'Bayern', comprobante: '', detalle: 'product1', monto: 22345.00, responsable: 'Carlos Juarez' },
  { orden: 'B0002', factura: 'AF54666', fecha:'31-11-2025', proveedor: 'Bayern', comprobante: '', detalle: 'productA', monto: 22345.00, responsable: 'Carlos Juarez' },
  { orden: 'C0003', factura: 'AF54666', fecha:'03-07-2025', proveedor: 'Bayern', comprobante: '', detalle: 'productZ', monto: 22345.00, responsable: 'Carlos Juarez' }
];

@Component({
  selector: 'app-inventory',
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
      SideNavBarComponent,
      MatFormFieldModule, 
      MatInputModule, 
      FormsModule
    ],
  templateUrl: './inventory.component.html',
  styleUrl: './inventory.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InventoryComponent implements OnInit {

    readonly panelOpenState = signal(false);
    errorMessage = '';
    themeClass = '';

  inventoryForm = this.form.group({
    orden: ['', Validators.required],
    factura: ['', Validators.required],
    fecha: ['', Validators.required],
    proveedor: ['', Validators.required],
    comprobante: ['', Validators.required],
    detalle: ['', Validators.required],
    monto: [0.00, Validators.required],
    responsable: ['', Validators.required]
  });

  constructor(
    private http: HttpClient,
    private router: Router,
    private authService: AuthService,
    private form: FormBuilder,
    private sideNavBarComponent: SideNavBarComponent
  ) {}


    displayedColumns: string[] = ['orden', 'factura', 'fecha', 'proveedor', 'comprobante', 'detalle', 'monto', 'responsable'];
    dataSource = [...ELEMENT_DATA];
  
    @ViewChild(MatTable) table!: MatTable<Orden>;
  

    ngOnInit(): void {
      const body = {
          username: "admin",
          password: "admin"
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
  
              this.themeClass = user?.lookAndFeel ?? 'blue-300';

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


  submit(): void {
    if (this.inventoryForm.valid) {
      alert('Consulta guardada');
    }
  }
}
