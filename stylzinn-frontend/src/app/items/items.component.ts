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
import { Item } from '../Core/Model/item.model';
import { ItemService } from '../Core/Services/item.services';

@Component({
  selector: 'app-items',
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
  templateUrl: './item.component.html',
  styleUrls: ['./item.component.scss']
})
export class ItemsComponent implements OnInit {

  private fb = inject(FormBuilder);
  private itemService = inject(ItemService);
  private snack = inject(MatSnackBar);

  displayedColumns = ['id', 'name', 'quantity', 'price', 'actions'];
  dataSource = new MatTableDataSource<Item>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  showForm = false;
  isEditing = false;

  // ✅ Add categoryId and warehouseId fields
  form = this.fb.group({
    id: [0],
    name: ['', Validators.required],
    description: [''],
    quantity: [0, [Validators.required, Validators.min(0)]],
    price: [0, [Validators.required, Validators.min(0)]],
    categoryId: [1, Validators.required],   // Default value (adjust as needed)
    warehouseId: [1, Validators.required]   // Default value (adjust as needed)
  });

  ngOnInit() {
    this.loadItems();
  }

  loadItems() {
    this.itemService.getAll().subscribe({
      next: (items) => {
        this.dataSource.data = items;
        this.dataSource.paginator = this.paginator;
      },
      error: () => this.snack.open('Failed to load items', 'Close', { duration: 3000 })
    });
  }

  openForm(item?: Item) {
    this.showForm = true;
    if (item) {
      this.form.patchValue(item);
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

  saveItem() {
    if (this.form.invalid) return;
    const item = this.form.value as Item;

    const request = this.isEditing
      ? this.itemService.update(item.id, item)
      : this.itemService.create(item);

    request.subscribe({
      next: () => {
        this.snack.open(
          this.isEditing ? 'Item updated successfully' : 'Item created successfully',
          'Close',
          { duration: 2000 }
        );
        this.loadItems();
        this.cancelForm();
      },
      error: (err) => {
        console.error(err);
        this.snack.open(
          err.error || 'Operation failed',
          'Close',
          { duration: 3000 }
        );
      }
    });
  }

  deleteItem(id: number) {
    if (!confirm('Are you sure you want to delete this item?')) return;
    this.itemService.delete(id).subscribe({
      next: () => {
        this.snack.open('Item deleted', 'Close', { duration: 2000 });
        this.loadItems();
      },
      error: () => this.snack.open('Delete failed', 'Close', { duration: 3000 })
    });
  }

  resetForm() {
    this.form.reset({
      id: 0,
      name: '',
      description: '',
      quantity: 0,
      price: 0,
      categoryId: 1,  // ✅ default existing IDs
      warehouseId: 1
    });
  }
}
