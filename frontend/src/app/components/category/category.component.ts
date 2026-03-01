import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../models/category.model';

@Component({
    selector: 'app-category',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './category.component.html',
    styles: []
})
export class CategoryComponent implements OnInit {

    // ----- Data -----
    categories: Category[] = [];
    loading = false;
    errorMsg = '';
    successMsg = '';

    // ----- Modal (Add / Edit) -----
    showModal = false;
    isEditing = false;
    formName = '';
    editingId: number | null = null;
    saving = false;

    // ----- Delete Confirm -----
    showDeleteConfirm = false;
    deletingId: number | null = null;
    deleting = false;

    constructor(private categoryService: CategoryService) { }

    ngOnInit(): void {
        this.loadCategories();
    }

    // Fetch all categories from the backend
    loadCategories(): void {
        this.loading = true;
        this.categoryService.getAll().subscribe({
            next: (res) => { this.categories = res.data; this.loading = false; },
            error: (err) => { this.errorMsg = err.error?.message || 'Failed to load'; this.loading = false; }
        });
    }

    // Open add modal (blank form)
    openAddModal(): void {
        this.isEditing = false;
        this.formName = '';
        this.editingId = null;
        this.errorMsg = '';
        this.showModal = true;
    }

    // Open edit modal (pre-fill form)
    openEditModal(cat: Category): void {
        this.isEditing = true;
        this.formName = cat.name;
        this.editingId = cat.id;
        this.errorMsg = '';
        this.showModal = true;
    }

    closeModal(): void {
        this.showModal = false;
        this.formName = '';
        this.editingId = null;
    }

    // Handles both Create and Update depending on isEditing flag
    saveCategory(): void {
        if (!this.formName.trim()) { this.errorMsg = 'Category name cannot be empty.'; return; }
        this.saving = true;
        this.errorMsg = '';
        const payload = { name: this.formName.trim() };

        if (this.isEditing && this.editingId !== null) {
            // UPDATE
            this.categoryService.update(this.editingId, payload).subscribe({
                next: (res) => {
                    const idx = this.categories.findIndex(c => c.id === this.editingId);
                    if (idx !== -1) this.categories[idx] = res.data; // update in-place
                    this.flash('Category updated!');
                    this.closeModal();
                    this.saving = false;
                },
                error: (err) => { this.errorMsg = err.error?.message || 'Update failed'; this.saving = false; }
            });
        } else {
            // CREATE
            this.categoryService.create(payload).subscribe({
                next: (res) => {
                    this.categories.unshift(res.data); // add to top of list
                    this.flash('Category added!');
                    this.closeModal();
                    this.saving = false;
                },
                error: (err) => { this.errorMsg = err.error?.message || 'Create failed'; this.saving = false; }
            });
        }
    }

    confirmDelete(cat: Category): void {
        this.deletingId = cat.id;
        this.showDeleteConfirm = true;
    }

    cancelDelete(): void {
        this.showDeleteConfirm = false;
        this.deletingId = null;
    }

    executeDelete(): void {
        if (this.deletingId === null) return;
        this.deleting = true;
        this.categoryService.delete(this.deletingId).subscribe({
            next: () => {
                this.categories = this.categories.filter(c => c.id !== this.deletingId);
                this.flash('Category deleted!');
                this.showDeleteConfirm = false;
                this.deletingId = null;
                this.deleting = false;
            },
            error: (err) => {
                this.errorMsg = err.error?.message || 'Delete failed';
                this.showDeleteConfirm = false;
                this.deleting = false;
            }
        });
    }

    // Show a success toast that auto-hides after 3 seconds
    flash(msg: string): void {
        this.successMsg = msg;
        setTimeout(() => this.successMsg = '', 3000);
    }
}
