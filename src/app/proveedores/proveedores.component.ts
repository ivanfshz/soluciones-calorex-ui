import { ChangeDetectionStrategy, Component, inject, ViewChild } from '@angular/core';
import { FormGroup, FormControl, Validators, FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatIconModule } from "@angular/material/icon";
import { MatListModule } from "@angular/material/list";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatButtonToggleModule } from "@angular/material/button-toggle";
import { MatFormFieldModule, MatLabel } from "@angular/material/form-field";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatTable, MatTableModule} from '@angular/material/table';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { SideNavBarComponent } from '../side-nav-bar/side-nav-bar.component';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { FooterComponent } from "../footer/footer.component";


export interface Proveedor {
  nombre: string;
  telefono: string;
  correo: string;
  fecha: string;
  edit: string;
  remove: string;
}

const ELEMENT_DATA: Proveedor [] = [
  { nombre: 'Calorex', telefono: "(55) 3241-9876", correo: 'calorex@calorex.com', fecha:'2006-01-01', edit: '#', remove: '#'},
  { nombre: 'Bosch', telefono: "(55) 3241-9876", correo: 'bosch@bosch.com', fecha:'2006-01-01', edit: '#', remove: '#'},
  { nombre: 'Cinsa', telefono: "(55) 3241-9876", correo: 'cinsa@cinsa.com', fecha:'2006-01-01', edit: '#', remove: '#'},
  { nombre: 'Rheem', telefono: "(55) 3241-9876", correo: 'rhemm@rhemm.com', fecha:'2006-01-01', edit: '#', remove: '#'},
  { nombre: 'IUSA', telefono: "(55) 3241-9876", correo: 'iusa@iusa.com', fecha:'2006-01-01', edit: '#', remove: '#'}
      
];


@Component({
  selector: 'app-proveedores',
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
  templateUrl: './proveedores.component.html',
  styleUrl: './proveedores.component.css'
})
export class ProveedoresComponent {

  themeClass = 'red-300';
  
  errorMessage = '';

    private _formBuilder = inject(FormBuilder);
  
    options = this._formBuilder.group({
      bottom: 0,
      fixed: false,
      top: 0,
    });


  proveedorForm = new FormGroup({
    nombre: new FormControl('', Validators.required),
    telefono: new FormControl('', [Validators.required, Validators.minLength(10), Validators.max(14)]),
    correo: new FormControl('', [Validators.required, Validators.email]),
    fecha: new FormControl('', [Validators.required]),
  });

  displayedColumns: string[] = ['nombre', 'telefono', 'correo','fecha', 'edit', 'remove'];
  dataSource = [...ELEMENT_DATA];

  @ViewChild(MatTable) table!: MatTable<Proveedor>;

 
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
