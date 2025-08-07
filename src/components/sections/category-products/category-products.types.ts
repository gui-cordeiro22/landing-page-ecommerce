import { ReactNode } from 'react';

export type CategoryProductsData = {
    title: string;
    description: string;
};

export type CategoryProductsElements = {
    breadcrumbComposition: ReactNode;
    productsComposition: ReactNode;
};

export type CategoryProductsProps = CategoryProductsData &
    CategoryProductsElements;
