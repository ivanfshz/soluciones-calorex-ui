import { ChangeDetectionStrategy, Component, inject, ViewChild } from '@angular/core';
import {  FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatIconModule } from "@angular/material/icon";
import { MatListModule } from "@angular/material/list";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatButtonToggleModule } from "@angular/material/button-toggle";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatTable, MatTableModule} from '@angular/material/table';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { SideNavBarComponent } from '../side-nav-bar/side-nav-bar.component';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { FooterComponent } from "../footer/footer.component";

export interface Orden {
  id: number;
  fecha: string;
  cliente: string;
  responsable: string;
  servicio: string;
  detalle: string;
  total: string;
  liquidado: boolean,
  edit: string;
  remove: string;
}

const ELEMENT_DATA: Orden [] = [
  {id: 2341065008473, fecha: '2026-01-10', cliente: 'Brad Pitt', responsable: 'Daniel H',  servicio: 'Instalacion y Venta', detalle:'Instalacion calentador', total:'25,000', liquidado: true, edit: '/api/catalog/products/product/{productId}', remove: '/api/catalog/products/product/{productId}'},
  {id: 7651065008479, fecha: '2026-01-13', cliente: 'Shrek', responsable: 'Tecnico III', servicio: 'Consulta y Diagnostico', detalle:'Diagnostico y consulta', total:'1,500', liquidado: false, edit: '/api/catalog/products/product/{productId}', remove: '/api/catalog/products/product/{productId}'},
  {id: 4501065008466, fecha: '2026-02-03', cliente: 'Eugenio Derbez', responsable: 'Daniel Pollo', servicio: 'Instalacion y Venta', detalle:'Instalacion calentador', total:'6,000', liquidado: true, edit: '/api/catalog/products/product/{productId}', remove: '/api/catalog/products/product/{productId}'},
  {id: 6501065008487, fecha: '2026-02-08', cliente: 'john travolta', responsable: 'Tecnico II',  servicio: 'Soporte y Mantenimiento', detalle:'Mantenimiento de calentador', total:'3,000', liquidado: true, edit: '/api/catalog/products/product/{productId}', remove: '/api/catalog/products/product/{productId}'},
  {id: 7501065008473, fecha: '2026-02-20', cliente: 'Ardolneitor', responsable: 'Tecnico I',  servicio: 'Soporte y Mantenimiento', detalle:'Mantenimiento de calentador', total:'3,000', liquidado: false, edit: '/api/catalog/products/product/{productId}', remove: '/api/catalog/products/product/{productId}'},
];

@Component({
  selector: 'app-ordenes',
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
    FooterComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ordenes.component.html',
  styleUrl: './ordenes.component.css'
})
export class OrdenesComponent {

    themeClass = 'red-300';
    
    errorMessage = '';
  
      private _formBuilder = inject(FormBuilder);
    
      options = this._formBuilder.group({
        bottom: 0,
        fixed: false,
        top: 0,
      });
  
  
    productoForm = new FormGroup({
      id: new FormControl('', Validators.required),
      fecha: new FormControl('', Validators.required),
      cliente: new FormControl('', Validators.required),
      servicio: new FormControl(0, Validators.nullValidator),
      responsable: new FormControl('', [Validators.required]),
      detalle: new FormControl('', [Validators.required]),
      total: new FormControl('', [Validators.required]),
      liquidado: new FormControl('', [Validators.required]),

    });
  

    displayedColumns: string[] = ['id', 'fecha', 'cliente', 'responsable', 'servicio', 'detalle', 'total', 'liquidado', 'edit', 'remove'];
    dataSource = [...ELEMENT_DATA];
  
    @ViewChild(MatTable) table!: MatTable<Orden>;
  
   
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

