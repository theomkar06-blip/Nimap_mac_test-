import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { Product } from '../../models/product.model';
import { Category } from '../../models/category.model';

@Component({
    selector: 'app-product',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './product.component.html',
    styles: []
})
export class ProductComponent implements OnInit {

    // ----- Data -----
    products: Product[] = [];
    categories: Category[] = [];
    loading = false;
    errorMsg = '';
    successMsg = '';

    // ----- Pagination -----
    currentPage = 1;
    pageSize = 10;
    totalRecords = 0;
    totalPages = 0;
    hasPrev = false;
    hasNext = false;
    pageSizeOptions = [5, 10, 15, 20, 25];

    // ----- Modal (Add / Edit) -----
    showModal = false;
    isEditing = false;
    formName = '';
    formCategoryId: number | null = null;
    editingId: number | null = null;
    saving = false;

    // ----- Delete Confirm -----
    showDeleteConfirm = false;
    deletingId: number | null = null;
    deleting = false;

    constructor(
        private productService: ProductService,
        private categoryService: CategoryService
    ) { }

    ngOnInit(): void {
        this.loadCategories(); // needed for the category dropdown in the form
        this.loadProducts();
    }

    // Fetch categories for the dropdown (only done once on load)
    loadCategories(): void {
        this.categoryService.getAll().subscribe({
            next: (res) => { this.categories = res.data; },
            error: (err) => { console.error('Failed to load categories', err); }
        });
    }

    // Fetch one page of products and update pagination state
    loadProducts(): void {
        this.loading = true;
        this.errorMsg = '';
        this.productService.getAll(this.currentPage, this.pageSize).subscribe({
            next: (res) => {
                this.products = res.data;
                this.currentPage = res.pagination.page;
                this.pageSize = res.pagination.pageSize;
                this.totalRecords = res.pagination.total;
                this.totalPages = res.pagination.totalPages;
                this.hasPrev = res.pagination.hasPrev;
                this.hasNext = res.pagination.hasNext;
                this.loading = false;
            },
            error: (err) => { this.errorMsg = err.error?.message || 'Failed to load'; this.loading = false; }
        });
    }

    // ----- Pagination helpers -----

    goToPage(page: number): void {
        if (page < 1 || page > this.totalPages) return;
        this.currentPage = page;
        this.loadProducts();
    }

    // Reset to page 1 when the user changes rows-per-page
    onPageSizeChange(): void {
        this.currentPage = 1;
        this.loadProducts();
    }

    // Returns an array of page numbers to show (max 5 visible at a time)
    getPageNumbers(): number[] {
        const max = 5;
        let start = Math.max(1, this.currentPage - Math.floor(max / 2));
        let end = Math.min(this.totalPages, start + max - 1);
        if (end - start < max - 1) start = Math.max(1, end - max + 1);
        const pages: number[] = [];
        for (let i = start; i <= end; i++) pages.push(i);
        return pages;
    }

    // "Showing X – Y of Z" record info
    get startRecord(): number { return this.totalRecords === 0 ? 0 : (this.currentPage - 1) * this.pageSize + 1; }
    get endRecord(): number { return Math.min(this.currentPage * this.pageSize, this.totalRecords); }

    // ----- CRUD Modal Actions -----

    openAddModal(): void {
        this.isEditing = false;
        this.formName = '';
        this.formCategoryId = null;
        this.editingId = null;
        this.errorMsg = '';
        this.showModal = true;
    }

    openEditModal(prod: Product): void {
        this.isEditing = true;
        this.formName = prod.productName;
        this.formCategoryId = prod.categoryId;
        this.editingId = prod.productId;
        this.errorMsg = '';
        this.showModal = true;
    }

    closeModal(): void {
        this.showModal = false;
        this.formName = '';
        this.formCategoryId = null;
        this.editingId = null;
        this.errorMsg = '';
    }

    // One method handles both Create and Update
    saveProduct(): void {
        if (!this.formName.trim()) { this.errorMsg = 'Product name cannot be empty.'; return; }
        if (!this.formCategoryId) { this.errorMsg = 'Please select a category.'; return; }

        this.saving = true;
        this.errorMsg = '';
        const payload = { name: this.formName.trim(), category_id: Number(this.formCategoryId) };

        const req$ = this.isEditing
            ? this.productService.update(this.editingId!, payload)
            : this.productService.create(payload);

        req$.subscribe({
            next: () => {
                this.flash(this.isEditing ? 'Product updated!' : 'Product added!');
                this.closeModal();
                this.saving = false;
                if (!this.isEditing) this.currentPage = 1; // jump to page 1 to see new product
                this.loadProducts();
            },
            error: (err) => { this.errorMsg = err.error?.message || 'Save failed'; this.saving = false; }
        });
    }

    // ----- Delete Actions -----

    confirmDelete(prod: Product): void {
        this.deletingId = prod.productId;
        this.showDeleteConfirm = true;
    }

    cancelDelete(): void {
        this.showDeleteConfirm = false;
        this.deletingId = null;
    }

    executeDelete(): void {
        if (!this.deletingId) return;
        this.deleting = true;
        this.productService.delete(this.deletingId).subscribe({
            next: () => {
                this.flash('Product deleted!');
                this.showDeleteConfirm = false;
                this.deletingId = null;
                this.deleting = false;
                // If we deleted the last item on this page, go back one page
                if (this.products.length === 1 && this.currentPage > 1) this.currentPage--;
                this.loadProducts();
            },
            error: (err) => {
                this.errorMsg = err.error?.message || 'Delete failed';
                this.showDeleteConfirm = false;
                this.deleting = false;
            }
        });
    }

    // Auto-vanishing success toast
    flash(msg: string): void {
        this.successMsg = msg;
        setTimeout(() => this.successMsg = '', 3000);
    }
}
