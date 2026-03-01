// ============================================================
// product.service.ts — Angular Service for Product API
// Handles product CRUD and handles sending pagination params via Query String.
// ============================================================

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product, PaginatedProducts } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
    private baseUrl = 'http://localhost:3000/api/products';

    constructor(private http: HttpClient) { }

    // READ (Paginated): Sends ?page=X&pageSize=Y to the backend
    getAll(page: number = 1, pageSize: number = 10): Observable<{ success: boolean } & PaginatedProducts> {
        const params = new HttpParams().set('page', page).set('pageSize', pageSize);
        return this.http.get<{ success: boolean } & PaginatedProducts>(this.baseUrl, { params });
    }

    // CREATE: Send new product (name + category_id) to backend
    create(product: { name: string; category_id: number }): Observable<{ success: boolean; data: Product; message: string }> {
        return this.http.post<{ success: boolean; data: Product; message: string }>(this.baseUrl, product);
    }

    // UPDATE: Send updated product fields to backend
    update(id: number, product: { name: string; category_id: number }): Observable<{ success: boolean; data: Product; message: string }> {
        return this.http.put<{ success: boolean; data: Product; message: string }>(`${this.baseUrl}/${id}`, product);
    }

    // DELETE: Remove product by ID
    delete(id: number): Observable<{ success: boolean; message: string }> {
        return this.http.delete<{ success: boolean; message: string }>(`${this.baseUrl}/${id}`);
    }
}
