import { Inject, Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Warehouse } from '../Model/warehouse.model';

// // 👇 API URL (direct, since no environment.ts)
// const API_BASE_URL = 'https://localhost:5001/api/warehouses';

@Injectable({ providedIn: 'root' })
export class WarehouseService {
  private http = inject(HttpClient);
   constructor(@Inject('API_URL') private apiUrl: string) {}
   private get baseUrl() {
    return `${this.apiUrl}/warehouses`;
  }

  getAll(): Observable<Warehouse[]> {
    return this.http.get<Warehouse[]>(this.baseUrl);;
  }

  getById(id: number): Observable<Warehouse> {
    return this.http.get<Warehouse>(`${this.baseUrl}/${id}`);
  }

  create(data: Partial<Warehouse>): Observable<Warehouse> {
    return this.http.post<Warehouse>(this.baseUrl, data);
  }

  update(id: number, data: Partial<Warehouse>): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
