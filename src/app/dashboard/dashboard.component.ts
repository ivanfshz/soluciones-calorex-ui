import { OnInit, ChangeDetectionStrategy, signal, Component, ViewChild, inject } from '@angular/core';
import { MatTable, MatTableModule} from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormGroup, FormControl, Validators, ReactiveFormsModule, FormBuilder, FormsModule } from '@angular/forms';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from '@angular/material/input';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { SideNavBarComponent } from '../side-nav-bar/side-nav-bar.component';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { HeaderComponent } from "../header/header.component";
import { MatListModule } from '@angular/material/list';
import { FooterComponent } from "../footer/footer.component";


export interface Orden {
  sku: number;
  nombre: string;
  precio: number;
  descripcion: string;
  cantidad: string;
  tag: string;
  minStock: number;
  maxStock: number;
  edit: string;
  remove: string;
}

const ELEMENT_DATA: Orden [] = [
  {sku: 2341065008473, nombre: 'Calentador De Agua Calorex Plenus Advance 24 17l/min Gas Lp Color Blanco Tipo de gas GLP', precio: 1.0079, descripcion: 'Calentador de Agua Instantáneo Modulante PLENUS ADVANCE 24 para 4 Servicios, 17 Litros/Minuto Gas LP.',  cantidad:'8', tag:'tag', minStock: 10, maxStock: 30, edit: '/api/catalog/products/product/{productId}', remove: '/api/catalog/products/product/{productId}'},
  {sku: 7651065008479, nombre: 'Piloto Para Calorex Con Bujia Refaccion Boiler Calentador', precio: 180.50, descripcion: 'Piloto marca Mapiza utilizada en todos los equipos Calorex.', cantidad:'10', tag:'tag', minStock: 8, maxStock: 15, edit: '/api/catalog/products/product/{productId}', remove: '/api/catalog/products/product/{productId}'},
  {sku: 4501065008466, nombre: 'Termostato Calorex Protec Inver Flare Calentador Deposito', precio: 108.00, descripcion: 'TERMOSTATO PROTEC INVER FLARE 100 % ORIGINAL NUEVO.', cantidad:'20', tag:'tag', minStock: 20, maxStock: 20, edit: '/api/catalog/products/product/{productId}', remove: '/api/catalog/products/product/{productId}'},
  {sku: 6501065008487, nombre: 'Llave De Drenado Calorex Calentador Boiler Refaccion', precio: 62.00, descripcion: 'LLAVE DE DRENADO ORIGINAL CALOREX TODOS LOS MODELOS.', cantidad:'6', tag:'tag', minStock: 5, maxStock: 15, edit: '/api/catalog/products/product/{productId}', remove: '/api/catalog/products/product/{productId}'},
  {sku: 7501065008473, nombre: 'Módulo De Ignición Eltec Para Calentador Boiler Calorex', precio: 10.811, descripcion: 'MODULO DE IGNICION DE 1.5 VOLTS PARA CUALQUIER MODELO CALOREX.', cantidad:'2', tag:'tag', minStock: 1, maxStock: 5, edit: '/api/catalog/products/product/{productId}', remove: '/api/catalog/products/product/{productId}'},
];

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  providers: [provideNativeDateAdapter()],
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatTableModule,
    MatIconModule,
    MatButtonToggleModule,
    MatFormFieldModule,
    MatInputModule,
    MatExpansionModule,
    MatDatepickerModule,
    MatToolbarModule,
    MatSidenavModule,
    FormsModule,
    ReactiveFormsModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatListModule,
    SideNavBarComponent,
],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {

  
  private _formBuilder = inject(FormBuilder);

  options = this._formBuilder.group({
    bottom: 0,
    fixed: false,
    top: 0,
  });

  productForm = new FormGroup({
    nombre: new FormControl('', Validators.required),
    precio: new FormControl('', Validators.required),
    descripcion: new FormControl('', [Validators.required, Validators.min(0)]),
    cantidad: new FormControl('', Validators.required),
    tag: new FormControl('', Validators.required),
    minStock: new FormControl(0, Validators.required),
    maxStock: new FormControl(0, Validators.required),
  });

  displayedColumns: string[] = ['sku', 'nombre', 'precio', 'descripcion', 'cantidad', 'minStock', 'maxStock', 'tag', 'edit', 'remove'];
  dataSource = [...ELEMENT_DATA];

  @ViewChild(MatTable) table!: MatTable<Orden>;

  themeClass = 'red-300';
  
  errorMessage = '';

  // Cargar lista de productos
  loadProducts() {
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
  
    submitProduct() {
      if (this.productForm.valid) {
        this.loadProducts();
        /*
        // Casting seguro: los campos del formulario coinciden con Omit<Product, 'id'>
        
        this.productService.addProduct(this.productForm.value as Omit<Product, 'id'>)
          .subscribe({
            next: (res) => {
              this.loadProducts(); // recargar lista
              console.log(res)
            },
            error: (err) => {
              console.log(err)
            }
          });
      */
      }
    }
}
