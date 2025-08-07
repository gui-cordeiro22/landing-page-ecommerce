// Types
import { products } from '../../stores/products';

export type HeaderSectionData = {
    logoSource: string;
    backgroundImageSource: string;
    socialNetworks: { iconSource: string; navigationSource: string }[];
};

export type BreadcrumbSectionData = {
    homeIconSource: string;
    arrowIconSource: string;
};

export type ShowcaseButtonSection = { label: string; navigationSource: string };

export type ProductsCompositionsSectionData = {
    products: typeof products;
};

export type NavigationButtonsSectionData = {
    previousNavigationButton: { iconSource: string };
    nextNavigationButton: { iconSource: string };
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

export type ProductPageData<T> = {
    data?: T;
    isLoading: boolean;
};

export type ProductPageProps = {
    headerSectionData: HeaderSectionData;
    breadcrumbSectionData: BreadcrumbSectionData;
    showcaseButtonSection: ShowcaseButtonSection;
    productsCompositionsSectionData: ProductsCompositionsSectionData;
    navigationButtonsSectionData: NavigationButtonsSectionData;
    footerSectionData: FooterSectionData;
    copyrightSectionData: CopyrightSectionData;
};

export type ProductPageState = ProductPageData<ProductPageProps>;

export type ProductPageActions = {
    clearState: () => void;
    fetchProductData: () => boolean;
};

export type ProductPageStores = {
    state: ProductPageState;
    actions: ProductPageActions;
};
