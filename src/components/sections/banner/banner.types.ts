// Dependencies
import { ReactNode } from 'react';

export type BannerData = {
    logo: string;
    backgoundImage: string;
    title: string;
};

export type BannerElements = {
    socialNetworkCompositions: ReactNode;
    productsAndServicesButtonElement: ReactNode;
};

export type BannerProps = BannerData & BannerElements;
