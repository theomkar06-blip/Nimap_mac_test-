export interface Product {
    productId: number;
    productName: string;
    categoryId: number;
    categoryName: string;
    created_at?: string;
}

export interface PaginatedProducts {
    data: Product[];
    pagination: {
        page: number;
        pageSize: number;
        total: number;
        totalPages: number;
        hasPrev: boolean;
        hasNext: boolean;
    };
}
