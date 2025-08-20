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
