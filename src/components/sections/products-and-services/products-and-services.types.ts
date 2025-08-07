// Dependencies
import { ReactNode } from 'react';

export type ProductsAndServicesData = {
    id?: string;
    title?: string;
};

export type ProductsAndServicesElements = {
    categoryCompositions: ReactNode;
};

export type ProductsAndServicesProps = ProductsAndServicesData &
    ProductsAndServicesElements;
