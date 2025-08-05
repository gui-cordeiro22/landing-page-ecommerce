// Dependencies
import { Fragment, FunctionComponent } from 'react';

// Components
import { Home } from '../../components/pages/home';
import { BannerSlider } from '../../components/compositions/banner-slider';
import { Banner } from '../../components/sections/banner';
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

// Data
import { data } from './home.data';

export const HomePage: FunctionComponent = () => {
    return (
        <Home
            bannerSection={
                <BannerSlider
                    slides={data.banners.map(banner => (
                        <Banner
                            logo={banner.logo}
                            backgoundImage={banner.backgroundImage}
                            title={banner.title}
                            url={banner.productsAndServicesButton.url}
                            socialNetworkCompositions={banner.socialNetworks.map(
                                socialNetwork => (
                                    <SocialNetwork
                                        key={socialNetwork.url}
                                        url={socialNetwork.url}
                                        icon={socialNetwork.icon}
                                    />
                                ),
                            )}
                            productsAndServicesButtonElement={
                                <div>
                                    {banner.productsAndServicesButton.title}
                                </div>
                            }
                        />
                    ))}
                />
            }
            productsAndServicesSection={
                <ProductsAndServices
                    id={data.productsAndServices.id}
                    title={data.productsAndServices.title}
                    categoryCompositions={data.productsAndServices.categories.map(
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
                    title={data.highlights.title}
                    productCompositions={
                        <SliderCards
                            mobileSlidePerView={1}
                            mediumSlidePerView={2}
                            largeSlidePerView={4}
                            cards={data.highlights.productsComposition.map(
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
                                key={data.highlights.buttons.leftIcon}
                                icon={data.highlights.buttons.leftIcon}
                                className="swiper-button-prev"
                            />

                            <NextPreviousButton
                                key={data.highlights.buttons.rightIcon}
                                icon={data.highlights.buttons.rightIcon}
                                className="swiper-button-next"
                            />
                        </Fragment>
                    }
                />
            }
            geometricDividerSection={
                <GeometricDivider
                    backgroundImage={data.geometricDivider.backgroundImage}
                />
            }
            ourHistorySection={
                <OurHistory
                    titleSection={data.ourHistory.titleSection}
                    headline={data.ourHistory.headline}
                    content={data.ourHistory.content}
                />
            }
            footerSection={
                <Fragment>
                    <Footer
                        footerHeadline={data.footer.principal}
                        networkTitle={data.footer.networkTitle}
                        networksComposition={data.footer.socialNetworks.map(
                            socialNetwork => (
                                <SocialNetwork
                                    key={socialNetwork.url}
                                    icon={socialNetwork.icon}
                                    url={socialNetwork.url}
                                />
                            ),
                        )}
                        contactTitle={data.footer.contactTitle}
                        contactInfoComposition={data.footer.contactInfo.map(
                            info => (
                                <ContactInfo
                                    key={info.url}
                                    title={info.title}
                                    number={info.number}
                                    url={info.url}
                                />
                            ),
                        )}
                        locationTitle={data.footer.locationTitle}
                        address={data.footer.address}
                        locationLinkTitle={data.footer.locationLinkTitle}
                        url={data.footer.locationLink}
                        whatsappButtonElement={
                            <WhatsappButton
                                icon={data.footer.whatsappButton.icon}
                                url={data.footer.whatsappButton.url}
                            />
                        }
                    />

                    <CopyrightInfo
                        copyrightMessage={data.copyrightInfo.message}
                        companyName={data.copyrightInfo.companyName}
                    />
                </Fragment>
            }
        />
    );
};
