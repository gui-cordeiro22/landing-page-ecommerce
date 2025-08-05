// Dependencies
import { ReactNode } from 'react';

export type ProductShowcaseData = {
    name: string;
    details: string[];
    mobileDetails: string;
    productCategory: string;
};

export type ProductShowcaseElements = {
    breadcrumb: ReactNode;
    imageCarousel: ReactNode;
    powerDetail: ReactNode;
    actionButton: ReactNode;
    mobileActionButton: ReactNode;
};

export type ProductShowcaseProps = ProductShowcaseData &
    ProductShowcaseElements;
