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

export interface Servicio {
  nombre: string;
  descripcion: string;
}

const ELEMENT_DATA: Servicio [] = [
  { nombre: "Instalacion y Venta", descripcion: 'Instalacion de equipo calorex' },
  { nombre: "Soporte y Mantenimiento", descripcion: 'Soporte correctivo y preventivo de equipo calorex' },
  { nombre: "Consulta y Diagnostico", descripcion: 'Consulta y diagnostico de equipo calorex' },
 ];

@Component({
  selector: 'app-servicios',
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
    MatListModule
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './servicios.component.html',
  styleUrl: './servicios.component.css'
})
export class ServiciosComponent {
  themeClass = 'red-300';
  
  errorMessage = '';

    private _formBuilder = inject(FormBuilder);
  
    options = this._formBuilder.group({
      bottom: 0,
      fixed: false,
      top: 0,
    });


  servicioForm = new FormGroup({
    nombre: new FormControl('', Validators.required),
    descripcion: new FormControl('', [Validators.required])
  });

  displayedColumns: string[] = ['nombre', 'descripcion'];
  dataSource = [...ELEMENT_DATA];

  @ViewChild(MatTable) table!: MatTable<Servicio>;

 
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
