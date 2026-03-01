// ============================================================
// category.service.ts — Angular Service for Category API
// Handles all HTTP communication with the Node.js backend.
// Services keep components clean by extracting data-fetching logic.
// ============================================================

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category } from '../models/category.model';

// @Injectable({ providedIn: 'root' }) makes this a singleton service available everywhere
@Injectable({ providedIn: 'root' })
export class CategoryService {
    private baseUrl = 'http://localhost:3000/api/categories';

    // Inject HttpClient to make AJAX API requests
    constructor(private http: HttpClient) { }

    // READ: Fetch all categories
    getAll(): Observable<{ success: boolean; data: Category[] }> {
        return this.http.get<{ success: boolean; data: Category[] }>(this.baseUrl);
    }

    // CREATE: Send new category data to backend
    create(category: { name: string }): Observable<{ success: boolean; data: Category; message: string }> {
        return this.http.post<{ success: boolean; data: Category; message: string }>(this.baseUrl, category);
    }

    // UPDATE: Send updated category name to backend
    update(id: number, category: { name: string }): Observable<{ success: boolean; data: Category; message: string }> {
        return this.http.put<{ success: boolean; data: Category; message: string }>(`${this.baseUrl}/${id}`, category);
    }

    // DELETE: Remove category by ID
    delete(id: number): Observable<{ success: boolean; message: string }> {
        return this.http.delete<{ success: boolean; message: string }>(`${this.baseUrl}/${id}`);
    }
}
