import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { ConsultationsComponent } from './archive/consultations/consultations.component';
import { InventoryComponent } from './archive/inventory/inventory.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { StaffComponent } from './staff/staff.component';
import { OrdenesComponent } from './ordenes/ordenes.component';
import { ServiciosComponent } from './servicios/servicios.component';
import { ClientesComponent } from './clientes/clientes.component';
import { ProveedoresComponent } from './proveedores/proveedores.component';
import { FinanzasComponent } from './finanzas/finanzas.component';
import { ProductosComponent } from './productos/productos.component';
import { InventarioComponent } from './inventario/inventario.component';

export const routes: Routes = [
    { path: '',   redirectTo: 'login', pathMatch: 'full' },
    { title:'Login', path: 'login', component: LoginComponent},
    { title:'Dashboard', path: 'dashboard',   component: DashboardComponent},
    { title:'Staff', path: 'staff',   component: StaffComponent},
    { title:'Productos', path: 'productos',   component: ProductosComponent},
    { title:'Ordenes', path: 'ordenes',   component: OrdenesComponent},
    { title:'Inventario', path: 'inventario',   component: InventarioComponent},
    { title:'Servicios', path: 'servicios',   component: ServiciosComponent},
    { title:'Clientes', path: 'clientes',   component: ClientesComponent},
    { title:'Proveedores', path: 'proveedores',   component: ProveedoresComponent},
    { title:'Finanzas', path: 'finanzas',   component: FinanzasComponent},
    { title:'about', path: 'about',   component: AboutComponent},

    /*
    { path: 'catalogos',
      children: [
        { path: 'productos', component: ProductsComponent },
      ]
    },
    { path: 'medico/dashboard',  component: ConsultationsComponent},
    { path: 'admin/dashboard',   component: InventoryComponent },
    { path: 'atencion-cliente/dashboard',   component: PatientsComponent },
    {
      path: 'catalogos',
      children: [
        { path: 'productos', component: ProductsComponent },
        { path: 'pacientes', component: PatientsComponent },
      ]
    },
     {
      path: 'archivo',
      children: [
        { path: 'inventario', component: InventoryComponent },
        { path: 'consultas', component: ConsultationsComponent }
      ]
    },
    {'path':'about','title':'About',component: AboutComponent},
    {'path':'contact','title': 'Contact',component:ContactComponent},
    {'path':'**','title':'Page not found', component:PageNotFoundComponent}
    */
    {'path':'**','title':'Page not found', component:PageNotFoundComponent}
];
