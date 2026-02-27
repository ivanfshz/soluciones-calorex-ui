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


export interface Cliente {
  nombre: string;
  telefono: string;
  correo: string;
  fecha: string;
  edit: string;
  remove: string;
}

const ELEMENT_DATA: Cliente [] = [
  { nombre: 'Brad Pitt', telefono: "(55) 3241-9876", correo: 'brad.pitt@gmial.com', fecha:'2006-01-01', edit: '#', remove: '#'},
  { nombre: 'John Travolta', telefono: "(55) 3241-9876", correo: 'jhon.t@hotmail.com', fecha:'2006-01-01', edit: '#', remove: '#'},
  { nombre: 'Arnold Schwarzenegger', telefono: "(55) 3241-9876", correo: 'arnold.fhfgjghf@mymail.com', fecha:'2006-01-01', edit: '#', remove: '#'},
  { nombre: 'Eugenio Derbez', telefono: "(55) 3241-9876", correo: 'eugenio.derzbezh@mail.com', fecha:'2006-01-01', edit: '#', remove: '#'},
  { nombre: 'Shrek', telefono: "(55) 3241-9876", correo: 'shrek@mailto.com', fecha:'2006-01-01', edit: '#', remove: '#'}
      
];

@Component({
  selector: 'app-clientes',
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
  templateUrl: './clientes.component.html',
  styleUrl: './clientes.component.css'
})
export class ClientesComponent {

  themeClass = 'red-300';
  
  errorMessage = '';

    private _formBuilder = inject(FormBuilder);
  
    options = this._formBuilder.group({
      bottom: 0,
      fixed: false,
      top: 0,
    });


  clienteForm = new FormGroup({
    nombre: new FormControl('', Validators.required),
    telefono: new FormControl('', [Validators.required, Validators.minLength(10), Validators.max(14)]),
    correo: new FormControl('', [Validators.required, Validators.email]),
    fecha: new FormControl('', [Validators.required]),
  });

  displayedColumns: string[] = ['nombre', 'telefono', 'correo','fecha', 'edit', 'remove'];
  dataSource = [...ELEMENT_DATA];

  @ViewChild(MatTable) table!: MatTable<Cliente>;

 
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
