// Types
import { categories } from '../../stores/categories';
import { products } from '../../stores/products';

export type BannerSectionData = {
    logoSource: string;
    backgroundImageSource: string;
    title: string;
    navigationSource: string;
    socialNetworks: { iconSource: string; navigationSource: string }[];
    ctaButton: { title: string; navigationSource: string };
}[];

export type ProductsAndServicesSectionData = {
    id: string;
    title: string;
    categories: typeof categories;
};

export type HighlightsSectionData = {
    title: string;
    productsComposition: typeof products;
    actionButtons: { leftIcon: string; rightIcon: string };
};

export type OurHistorySectionData = {
    geometricDividerSource: string;
    title: string;
    headline: string;
    content: string[];
};

export type FooterSectionData = {
    headline: string;
    networks: {
        title: string;
        socialNetworks: { iconSource: string; navigationSource: string }[];
    };
    contacts: {
        title: string;
        info: { title: string; number: string; url: string }[];
    };
    location: {
        title: string;
        address: string[];
        linkTitle: string;
        navigationSource: string;
    };
    whatsappButton: {
        iconSource: string;
        navigationSource: string;
    };
};

export type CopyrightSectionData = {
    message: string;
    companyName: string;
};

export type HomePageData<T> = {
    data?: T;
    isLoading: boolean;
};

export type HomePageProps = {
    bannerSectionData: BannerSectionData;
    productsAndServicesSectionData: ProductsAndServicesSectionData;
    highlightsSectionData: HighlightsSectionData;
    ourHistorySectionData: OurHistorySectionData;
    footerSectionData: FooterSectionData;
    copyrightSectionData: CopyrightSectionData;
};

export type HomePageState = HomePageData<HomePageProps>;

export type HomePageActions = {
    clearState: () => void;
    fetchData: () => boolean;
};

export type HomePageStores = {
    state: HomePageState;
    actions: HomePageActions;
};
