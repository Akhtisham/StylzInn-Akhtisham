import { Routes } from '@angular/router';
import { ItemsComponent } from './items/items.component';
import { WarehousesComponent } from './warehouse/warehouses.component';

export const routes: Routes = [
  { path: '', redirectTo: 'items', pathMatch: 'full' },
  { path: 'items', component: ItemsComponent },
  { path: 'warehouses', component: WarehousesComponent },
  { path: '**', redirectTo: 'items' } // fallback for unknown routes
];
