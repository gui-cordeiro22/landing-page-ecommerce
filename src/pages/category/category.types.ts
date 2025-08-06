export type HeaderSectionData = {
    logoSource: string;
    backgroundImageSource: string;
    socialNetworks: { iconSource: string; navigationSource: string }[];
};

export type BreadcrumbSectionData = {
    homeIconSource: string;
    arrowIconSource: string;
};

export type CardsButtonSectionData = {
    book: {
        label: string;
        navigationSource?: string;
        variant?: string;
    };

    seeMore: {
        label: string;
        navigationSource?: string;
        variant?: string;
    };
};

export type OtherCategoriesSectionData = {
    title: string;
    buttons: {
        iconSource: string;
        className: string;
    }[];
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

export type CategoryPageData<T> = {
    data?: T;
    isLoading: boolean;
};

export type CategoryPageProps = {
    headerSectionData: HeaderSectionData;
    breadcrumbSectionData: BreadcrumbSectionData;
    cardsButtonSectionData: CardsButtonSectionData;
    otherCategoriesSectionData: OtherCategoriesSectionData;
    footerSectionData: FooterSectionData;
    copyrightSectionData: CopyrightSectionData;
};

export type CategoryPageState = CategoryPageData<CategoryPageProps>;

export type CategoryPageActions = {
    clearState: () => void;
    fetchData: () => boolean;
};

export type CategoryPageStores = {
    state: CategoryPageState;
    actions: CategoryPageActions;
};
