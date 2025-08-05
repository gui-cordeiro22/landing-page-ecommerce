// Dependencies
import { ReactNode } from 'react';

export type BannerBookServicePageData = {
    logo: string;
    mobileLogo: string;
    backgoundImage: string;
    title: string[];
};

export type BannerBookServicePageElements = {
    socialNetworkCompositions: ReactNode;
    bookServiceButtonElement: ReactNode;
};

export type BannerBookServicePageProps = BannerBookServicePageData &
    BannerBookServicePageElements;
