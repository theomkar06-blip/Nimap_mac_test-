import { Routes } from '@angular/router';
import { CategoryComponent } from './components/category/category.component';
import { ProductComponent } from './components/product/product.component';

export const routes: Routes = [
    { path: '', redirectTo: 'categories', pathMatch: 'full' },
    { path: 'categories', component: CategoryComponent, title: 'Category Master' },
    { path: 'products', component: ProductComponent, title: 'Product Master' },
    { path: '**', redirectTo: 'categories' }
];
