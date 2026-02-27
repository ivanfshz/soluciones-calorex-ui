import { ChangeDetectionStrategy, Component, inject, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatTable, MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { SideNavBarComponent } from "../side-nav-bar/side-nav-bar.component";
import { FooterComponent } from "../footer/footer.component";

export interface Producto {
  sku: string;
  nombre: string;
  descripcion: string;
  precio: string;
  disponibilidad: boolean
}

const ELEMENT_DATA: Producto [] = [
  { sku: 'COXDP06', nombre: "Calentador De Agua Calorex Plenus Advance 24 17l/min Gas Lp Color Blanco Tipo de gas GLP", descripcion: 'Calentador de Agua Instantáneo Modulante PLENUS ADVANCE 24 para 4 Servicios, 17 Litros/Minuto Gas LP.', precio: "15,661",  disponibilidad:true },
  { sku: 'MAPIZA', nombre: "Piloto Para Calorex Con Bujia Refaccion Boiler Calentador", descripcion: 'Piloto marca Mapiza utilizada en todos los equipos Calorex.', precio: "441",  disponibilidad:true },
  { sku: 'G60', nombre: "Termostato Calorex Protec Inver Flare Calentador Deposito", descripcion: 'TERMOSTATO PROTEC INVER FLARE 100 % ORIGINAL NUEVO.', precio: "1,453",  disponibilidad:true },
  { sku: 'COXDP', nombre: "Llave De Drenado Calorex Calentador Boiler Refaccion", descripcion: 'LLAVE DE DRENADO ORIGINAL CALOREX TODOS LOS MODELOS.', precio: "273",  disponibilidad:false },
  { sku: 'COXDP06', nombre: "Módulo De Ignición Eltec Para Calentador Boiler Calorex", descripcion: 'MODULO DE IGNICION DE 1.5 VOLTS PARA CUALQUIER MODELO CALOREX.', precio: "299",  disponibilidad:true },
];

@Component({
  selector: 'app-productos',
  standalone: true,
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
    FooterComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})
export class ProductosComponent {

  themeClass = 'red-300';
  
  errorMessage = '';

    private _formBuilder = inject(FormBuilder);
  
    options = this._formBuilder.group({
      bottom: 0,
      fixed: false,
      top: 0,
    });


  productoForm = new FormGroup({
    sku: new FormControl('', Validators.required),
    nombre: new FormControl('', Validators.required),
    precio: new FormControl('', Validators.required),
    disponibilidad: new FormControl(0, Validators.nullValidator),
    descripcion: new FormControl('', [Validators.required])
  });

  displayedColumns: string[] = ['sku', 'nombre', 'precio', 'disponibilidad', 'descripcion'];
  dataSource = [...ELEMENT_DATA];

  @ViewChild(MatTable) table!: MatTable<Producto>;

 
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
    }
}
