import { ChangeDetectionStrategy, Component, inject, ViewChild } from '@angular/core';
import { FormGroup, FormControl, Validators, FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbar, MatToolbarModule } from "@angular/material/toolbar";
import { MatIcon, MatIconModule } from "@angular/material/icon";
import { MatDivider, MatDividerModule } from "@angular/material/divider";
import { MatListModule, MatNavList } from "@angular/material/list";
import { MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle, MatExpansionPanelDescription, MatExpansionModule } from "@angular/material/expansion";
import { MatButtonToggle, MatButtonToggleModule } from "@angular/material/button-toggle";
import { MatFormField, MatFormFieldModule, MatLabel } from "@angular/material/form-field";
import { MatDatepickerToggle, MatDatepickerModule } from "@angular/material/datepicker";
import { MatTable, MatTableModule} from '@angular/material/table';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { SideNavBarComponent } from '../side-nav-bar/side-nav-bar.component';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { FooterComponent } from "../footer/footer.component";


export interface Staff {
  nombre: string;
  telefono: string;
  correo: string;
  cargo: string;
  fecha: string;
  area: string;
  sueldo: string;
  activo: boolean;
  edit: string;
  remove: string;
}

const ELEMENT_DATA: Staff [] = [
  { nombre: 'Daniel H. Tapia', telefono: "(55) 3241-9876", correo: 'daniel.h@solucionescalorex.com', cargo: "Gerente",  fecha:'2006-01-01', area: 'Gerencia', sueldo: "3,000", activo: true, edit: '/api/catalog/products/product/{productId}', remove: '/api/catalog/products/product/{productId}'},
  { nombre: 'Anahi', telefono: "(55) 3241-9876", correo: 'anahi@solucionescalorex.com', cargo: "Contabilidad y Finanzas",  fecha:'2016-01-01', area: 'Contabilidad y Finanzas', sueldo: "2,000", activo: true, edit: '/api/catalog/products/product/{productId}', remove: '/api/catalog/products/product/{productId}'},
  { nombre: 'Naomi H.', telefono: "(55) 3241-9876", correo: 'naomi@solucionescalorex.com', cargo: "Coordinador(a)",  fecha:'2025-01-01', area: 'Recursos Humanos', sueldo: "1,000", activo: true, edit: '/api/catalog/products/product/{productId}', remove: '/api/catalog/products/product/{productId}'},
  { nombre: 'Daniel H.', telefono: "(55) 3241-9876", correo: 'daniel@solucionescalorex.com', cargo: "Técnico Nivel I",  fecha:'2025-01-01', area: 'Soporte', sueldo: "1,200", activo: true, edit: '/api/catalog/products/product/{productId}', remove: '/api/catalog/products/product/{productId}'},
  { nombre: 'Tecnico I', telefono: "(55) 3241-9876", correo: 'tecnico1@solucionescalorex.com', cargo: "Técnico Nivel I",  fecha:'2026-01-15', area: 'Soporte', sueldo: "1,200", activo: false, edit: '/api/catalog/products/product/{productId}', remove: '/api/catalog/products/product/{productId}'},
  { nombre: 'Tecnico II', telefono: "(55) 3241-9876", correo: 'tecnico2@solucionescalorex.com', cargo: "Técnico Nivel II",  fecha:'2026-02-10', area: 'Soporte', sueldo: "1,600", activo: true, edit: '/api/catalog/products/product/{productId}', remove: '/api/catalog/products/product/{productId}'},
  { nombre: 'Tecnico III', telefono: "(55) 3241-9876", correo: 'tecnico3@solucionescalorex.com', cargo: "Técnico Nivel III",  fecha:'2026-02-18', area: 'Soporte', sueldo: "2,000", activo: false, edit: '/api/catalog/products/product/{productId}', remove: '/api/catalog/products/product/{productId}'},
      
];

@Component({
  selector: 'app-staff',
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
  templateUrl: './staff.component.html',
  styleUrl: './staff.component.css'
})
export class StaffComponent {


  themeClass = 'red-300';
  
  errorMessage = '';

    private _formBuilder = inject(FormBuilder);
  
    options = this._formBuilder.group({
      bottom: 0,
      fixed: false,
      top: 0,
    });


  staffForm = new FormGroup({
    nombre: new FormControl('', Validators.required),
    telefono: new FormControl('', [Validators.required, Validators.minLength(10), Validators.max(14)]),
    correo: new FormControl('', [Validators.required, Validators.email]),
    cargo: new FormControl('', Validators.required),
    fecha: new FormControl('', [Validators.required]),
    area: new FormControl('', Validators.required),
    sueldo: new FormControl(0, Validators.nullValidator),
    activo: new FormControl(0, Validators.nullValidator),
  });

  displayedColumns: string[] = ['nombre', 'telefono', 'correo', 'cargo', 'fecha', 'area', 'sueldo', 'activo', 'edit', 'remove'];
  dataSource = [...ELEMENT_DATA];

  @ViewChild(MatTable) table!: MatTable<Staff>;

 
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
