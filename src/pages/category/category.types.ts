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
    };

    seeMore: {
        label: string;
        navigationSource?: string;
    };
};

export type OtherCategoriesSectionData = {
    title: string;
    buttons: {
        iconSource: string;
        className: string;
    }[];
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
