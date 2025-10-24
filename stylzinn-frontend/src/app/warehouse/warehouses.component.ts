import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule } from '@angular/material/dialog';
import { Warehouse } from '../Core/Model/warehouse.model';
import { WarehouseService } from '../Core/Services/warehouse.service';

@Component({
  selector: 'app-warehouses',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSnackBarModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatDialogModule
  ],
  templateUrl: './warehouses.component.html',
  styleUrls: ['./warehouses.component.scss']
})
export class WarehousesComponent implements OnInit {
  private fb = inject(FormBuilder);
  private warehouseService = inject(WarehouseService);
  private snack = inject(MatSnackBar);

  displayedColumns = ['id', 'name', 'location', 'actions'];
  dataSource = new MatTableDataSource<Warehouse>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  showForm = false;
  isEditing = false;

  form = this.fb.group({
    id: [0],
    name: ['', Validators.required],
    location: ['', Validators.required]
  });

  ngOnInit() {
    this.loadWarehouses();
  }

  loadWarehouses() {
    this.warehouseService.getAll().subscribe({
      next: (data) => {
        this.dataSource.data = data;
        this.dataSource.paginator = this.paginator;
      },
      error: () => this.snack.open('Failed to load warehouses', 'Close', { duration: 3000 })
    });
  }

  openForm(warehouse?: Warehouse) {
    this.showForm = true;
    if (warehouse) {
      this.form.patchValue(warehouse);
      this.isEditing = true;
    } else {
      this.resetForm();
      this.isEditing = false;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelForm() {
    this.showForm = false;
    this.resetForm();
  }

  saveWarehouse() {
    if (this.form.invalid) return;
    const data = this.form.value as Warehouse;

    if (this.isEditing) {
      this.warehouseService.update(data.id, data).subscribe({
        next: () => {
          this.snack.open('Warehouse updated successfully', 'Close', { duration: 2000 });
          this.loadWarehouses();
          this.cancelForm();
        },
        error: () => this.snack.open('Update failed', 'Close', { duration: 3000 })
      });
    } else {
      this.warehouseService.create(data).subscribe({
        next: () => {
          this.snack.open('Warehouse created successfully', 'Close', { duration: 2000 });
          this.loadWarehouses();
          this.cancelForm();
        },
        error: () => this.snack.open('Create failed', 'Close', { duration: 3000 })
      });
    }
  } // ✅ <--- properly close saveWarehouse() here

  deleteWarehouse(id: number) {
    if (!confirm('Are you sure you want to delete this warehouse?')) return;
    this.warehouseService.delete(id).subscribe({
      next: () => {
        this.snack.open('Warehouse deleted', 'Close', { duration: 2000 });
        this.loadWarehouses();
      },
      error: () => this.snack.open('Delete failed', 'Close', { duration: 3000 })
    });
  }

  resetForm() {
    this.form.reset({
      id: 0,
      name: '',
      location: ''
    });
  }
}
