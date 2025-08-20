// Dependencies
import { Fragment, FunctionComponent, useEffect } from 'react';

// Components
import { Home } from '../../components/pages/home';
import { BannerSlider } from '../../components/compositions/banner-slider';
import { Banner } from '../../components/sections/banner';
import { Button } from '../../components/elements/button';
import { ProductsAndServices } from '../../components/sections/products-and-services';
import { Highlights } from '../../components/sections/highlights';
import { SocialNetwork } from '../../components/compositions/social-network';
import { GeometricDivider } from '../../components/sections/geometric-divider/geometric-divider.component';
import { OurHistory } from '../../components/sections/our-history';
import { ProductAndServicesCard } from '../../components/compositions/products-and-services-card';
import { HighlightCard } from '../../components/compositions/highlight-card';
import { SliderCards } from '../../components/compositions/slider-cards';
import { NextPreviousButton } from '../../components/compositions/next-previous-button';
import { Footer } from '../../components/sections/footer';
import { CopyrightInfo } from '../../components/compositions/copyright-info';
import { ContactInfo } from '../../components/compositions/contact-info';
import { WhatsappButton } from '../../components/compositions/whatsapp-button';
import { Loader } from '../../components/elements/loader';

// Utils
import { projectSlogan } from '../../utils/constants';

// Stores
import { useHomePageStores } from './home.stores';

export const HomePage: FunctionComponent = () => {
    const { state, actions } = useHomePageStores();

    const { data, isLoading } = state;

    const { fetchData } = actions;

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    if (!!isLoading || !data) {
        return (
            <Loader
                label="Carregando as informações do site"
                projectName={projectSlogan}
            />
        );
    }

    return (
        <Home
            bannerSection={
                <BannerSlider
                    slides={data.bannerSectionData.map(banner => (
                        <Banner
                            logo={banner.logoSource}
                            backgoundImage={banner.backgroundImageSource}
                            title={banner.title}
                            socialNetworkCompositions={banner.socialNetworks.map(
                                socialNetwork => (
                                    <SocialNetwork
                                        key={socialNetwork.navigationSource}
                                        url={socialNetwork.navigationSource}
                                        icon={socialNetwork.iconSource}
                                    />
                                ),
                            )}
                            productsAndServicesButtonElement={
                                <Button
                                    label={banner.ctaButton.title}
                                    navigationSource={
                                        banner.ctaButton.navigationSource
                                    }
                                    variant="cta"
                                />
                            }
                        />
                    ))}
                />
            }
            productsAndServicesSection={
                <ProductsAndServices
                    id={data.productsAndServicesSectionData.id}
                    title={data.productsAndServicesSectionData.title}
                    categoryCompositions={data.productsAndServicesSectionData.categories.map(
                        category => (
                            <ProductAndServicesCard
                                key={category.slug}
                                image={category.image}
                                title={category.title}
                                content={category.content}
                                icon={category.icon}
                                slug={category.slug}
                            />
                        ),
                    )}
                />
            }
            highlightsSection={
                <Highlights
                    title={data.highlightsSectionData.title}
                    productCompositions={
                        <SliderCards
                            mobileSlidePerView={1}
                            mediumSlidePerView={2}
                            largeSlidePerView={4}
                            cards={data.highlightsSectionData.productsComposition.map(
                                product => (
                                    <HighlightCard
                                        key={product.slug}
                                        image={product.image}
                                        productName={product.productName}
                                        productCode={product.productCode}
                                        titleButton="Conheça"
                                        categorySlug={product.categorySlug}
                                        slug={product.slug}
                                    />
                                ),
                            )}
                        />
                    }
                    buttons={
                        <Fragment>
                            <NextPreviousButton
                                key={
                                    data.highlightsSectionData.actionButtons
                                        .leftIcon
                                }
                                icon={
                                    data.highlightsSectionData.actionButtons
                                        .leftIcon
                                }
                                className="swiper-button-prev"
                            />

                            <NextPreviousButton
                                key={
                                    data.highlightsSectionData.actionButtons
                                        .rightIcon
                                }
                                icon={
                                    data.highlightsSectionData.actionButtons
                                        .rightIcon
                                }
                                className="swiper-button-next"
                            />
                        </Fragment>
                    }
                />
            }
            geometricDividerSection={
                <GeometricDivider
                    backgroundImage={
                        data.ourHistorySectionData.geometricDividerSource
                    }
                />
            }
            ourHistorySection={
                <OurHistory
                    titleSection={data.ourHistorySectionData.title}
                    headline={data.ourHistorySectionData.headline}
                    content={data.ourHistorySectionData.content}
                />
            }
            footerSection={
                <Fragment>
                    <Footer
                        footerHeadline={data.footerSectionData.headline}
                        networkTitle={data.footerSectionData.networks.title}
                        networksComposition={data.footerSectionData.networks.socialNetworks.map(
                            socialNetwork => (
                                <SocialNetwork
                                    key={socialNetwork.navigationSource}
                                    icon={socialNetwork.iconSource}
                                    url={socialNetwork.navigationSource}
                                />
                            ),
                        )}
                        contactTitle={data.footerSectionData.contacts.title}
                        contactInfoComposition={data.footerSectionData.contacts.info.map(
                            info => (
                                <ContactInfo
                                    key={info.url}
                                    title={info.title}
                                    number={info.number}
                                    url={info.url}
                                />
                            ),
                        )}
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
