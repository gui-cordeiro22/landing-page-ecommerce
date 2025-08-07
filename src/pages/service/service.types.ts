export type HeaderSectionData = {
    logoSource: string;
    mobileLogoSource: string;
    socialNetworks: { iconSource: string; navigationSource: string }[];
};

export type BannerSectionData = {
    highlightTexts: string[];
    backgroundImageSource: string;
    ctaButton: { label: string; navigationSource: string };
};

export type AboutOurServiceSectionData = {
    title: string;
    firstSectionContents: {
        imageSource?: string;
        contents: {
            subtitle: string;
            content: string;
        }[];
    };
    lastSectionContents: {
        imageSource?: string;
        contents: {
            subtitle: string;
            content: string;
        }[];
    };
    ctaButton: { label: string; navigationSource: string };
};

export type CarouselSectionData = {
    imagesSource: string[];
    title: string;
    contents: string[];
};

export type BookServiceSectionData = {
    title: string;
    ctaButton: { label: string; navigationSource: string };
};

export type SpecificationsSectionData = {
    specifications: { subtitle: string; content: string }[];
    mediaSource: string;
    ctaButton: { label: string; navigationSource: string };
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

export type ServicePageData<T> = {
    data?: T;
    isLoading: boolean;
};
export type ServicePageProps = {
    headerSectionData: HeaderSectionData;
    bannerSectionData: BannerSectionData;
    aboutOurServiceSectionData: AboutOurServiceSectionData;
    carouselSectionData: CarouselSectionData;
    bookServiceSectionData: BookServiceSectionData;
    specificationsSectionData: SpecificationsSectionData;
    footerSectionData: FooterSectionData;
    copyrightSectionData: CopyrightSectionData;
};

export type ServicePageState = ServicePageData<ServicePageProps>;

export type ServicePageActions = {
    clearState: () => void;
    fetchServicesData: () => boolean;
};

export type ServicePageStores = {
    state: ServicePageState;
    actions: ServicePageActions;
};
