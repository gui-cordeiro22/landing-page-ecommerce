// Dependencies
import { ReactNode } from 'react';

export type CategoryProductsCardData = {
    image: string;
    title: string;
    description: string;
};

export type CategoryProductsCardElement = {
    actionButton: ReactNode;
    powerDetail?: ReactNode;
};

export type CategoryProductsCardProps = CategoryProductsCardData &
    CategoryProductsCardElement;
