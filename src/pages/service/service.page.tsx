// Dependencies
import { Fragment, FunctionComponent, useEffect } from 'react';

// Components
import { Service } from '../../components/pages/service';
import { SocialNetwork } from '../../components/compositions/social-network';
import { BannerBookServicePage } from '../../components/sections/banner-book-service-page';
import { BookButton } from '../../components/elements/book-button';
import {
    AboutOurService,
    AboutOurServiceItem,
} from '../../components/sections/about-our-service';
import { ServiceImageCarousel } from '../../components/compositions/service-image-carousel';
import { BookService } from '../../components/sections/book-service';
import { Specifications } from '../../components/sections/specifications';
import { SpecificationsList } from '../../components/compositions/specifications-list';
import { Footer } from '../../components/sections/footer';
import { ContactInfo } from '../../components/compositions/contact-info';
import { WhatsappButton } from '../../components/compositions/whatsapp-button';
import { CopyrightInfo } from '../../components/compositions/copyright-info';
import { Loader } from '../../components/elements/loader';

// Utils
import { projectSlogan } from '../../utils/constants';

// Stores
import { useServicePageStores } from './service.stores';

export const ServicePage: FunctionComponent = () => {
    const { state, actions } = useServicePageStores();

    const { data, isLoading } = state;

    const { fetchServicesData } = actions;

    useEffect(() => {
        fetchServicesData();
    }, [fetchServicesData]);

    if (!!isLoading || !data) {
        return (
            <Loader
                label="Buscando dados sobre: Perfuração em concreto"
                projectName={projectSlogan}
            />
        );
    }

    return (
        <Service
            bannerSection={
                <BannerBookServicePage
                    logo={data.headerSectionData.logoSource}
                    mobileLogo={data.headerSectionData.mobileLogoSource}
                    backgoundImage={
                        data.bannerSectionData.backgroundImageSource
                    }
                    title={data.bannerSectionData.highlightTexts}
                    socialNetworkCompositions={(
                        data.headerSectionData.socialNetworks ?? []
                    ).map((socialNetwork, index) => (
                        <SocialNetwork
                            key={`social-network-${index}`}
                            icon={socialNetwork.iconSource}
                            url={socialNetwork.navigationSource}
                        />
                    ))}
                    bookServiceButtonElement={
                        <BookButton
                            title={data.bookServiceSectionData.ctaButton.label}
                            url={
                                data.bookServiceSectionData.ctaButton
                                    .navigationSource
                            }
                            width={320}
                        />
                    }
                />
            }
            aboutOurServiceSection={
                <AboutOurService
                    title={data.aboutOurServiceSectionData.title}
                    firstSectionCompositions={
                        <AboutOurServiceItem
                            title={data.aboutOurServiceSectionData.title}
                            imageSource={
                                data.aboutOurServiceSectionData
                                    .firstSectionContents.imageSource
                            }
                            variant="initial"
                            contentSectionCompositions={(
                                data.aboutOurServiceSectionData
                                    .firstSectionContents.contents ?? []
                            ).map((content, index) => (
                                <SpecificationsList
                                    key={`first-section-content-${index}`}
                                    subtitle={content.subtitle}
                                    content={content.content}
                                />
                            ))}
                        />
                    }
                    buttonElementComposition={
                        <BookButton
                            title={
                                data.aboutOurServiceSectionData.ctaButton.label
                            }
                            url={
                                data.aboutOurServiceSectionData.ctaButton
                                    .navigationSource
                            }
                            width={320}
                        />
                    }
                    lastSectionCompositions={
                        <AboutOurServiceItem
                            title={data.aboutOurServiceSectionData.title}
                            imageSource={
                                data.aboutOurServiceSectionData
                                    .lastSectionContents.imageSource
                            }
                            variant="final"
                            contentSectionCompositions={(
                                data.aboutOurServiceSectionData
                                    .lastSectionContents.contents ?? []
                            ).map((content, index) => (
                                <SpecificationsList
                                    key={`first-section-content-${index}`}
                                    subtitle={content.subtitle}
                                    content={content.content}
                                />
                            ))}
                        />
                    }
                />
            }
            carouselSection={
                <ServiceImageCarousel
                    title={data.carouselSectionData.title}
                    content={data.carouselSectionData.contents}
                    images={data.carouselSectionData.imagesSource}
                />
            }
            bookServiceSection={
                <BookService
                    id="data.bookServiceSectionData.id"
                    title={data.bookServiceSectionData.title}
                    actionButtonComposition={
                        <BookButton
                            title={data.bookServiceSectionData.ctaButton.label}
                            url={
                                data.bookServiceSectionData.ctaButton
                                    .navigationSource
                            }
                            width={280}
                            hasVariant
                        />
                    }
                />
            }
            specificationsSection={
                <Specifications
                    video={data.specificationsSectionData.mediaSource}
                    specificationsListElement={(
                        data.specificationsSectionData.specifications ?? []
                    ).map((specification, index) => (
                        <SpecificationsList
                            key={`specification-${index}`}
                            subtitle={specification.subtitle}
                            content={specification.content}
                            hasVariant
                        />
                    ))}
                    titleButton={data.specificationsSectionData.ctaButton.label}
                    url={
                        data.specificationsSectionData.ctaButton
                            .navigationSource
                    }
                />
            }
            footerSection={
                <Fragment>
                    <Footer
                        footerHeadline={data.footerSectionData.headline}
                        networkTitle={data.footerSectionData.networks.title}
                        networksComposition={(
                            data.footerSectionData.networks.socialNetworks ?? []
                        ).map((socialNetwork, index) => (
                            <SocialNetwork
                                key={`socialNetwork-${index}`}
                                icon={socialNetwork.iconSource}
                                url={socialNetwork.navigationSource}
                            />
                        ))}
                        contactTitle={data.footerSectionData.contacts.title}
                        contactInfoComposition={(
                            data.footerSectionData.contacts.info ?? []
                        ).map((info, index) => (
                            <ContactInfo
                                key={`contact-info-${index}`}
                                title={info.title}
                                number={info.number}
                                url={info.url}
                            />
                        ))}
                        locationTitle={data.footerSectionData.location.title}
                        address={data.footerSectionData.location.address}
                        locationLinkTitle={
                            data.footerSectionData.location.linkTitle
                        }
                        url={data.footerSectionData.location.navigationSource}
                        whatsappButtonElement={
                            <WhatsappButton
                                icon={
                                    data.footerSectionData.whatsappButton
                                        .iconSource
                                }
                                url={
                                    data.footerSectionData.whatsappButton
                                        .navigationSource
                                }
                            />
                        }
                    />

                    <CopyrightInfo
                        copyrightMessage={data.copyrightSectionData.message}
                        companyName={data.copyrightSectionData.companyName}
                    />
                </Fragment>
            }
        />
    );
};
