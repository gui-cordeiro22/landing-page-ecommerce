// Dependencies
import { Fragment, FunctionComponent, useEffect } from 'react';
import { useParams } from 'react-router-dom';

// Components
import { Product } from '../../components/pages/product';
import { Header } from '../../components/sections/header';
import { SocialNetwork } from '../../components/compositions/social-network';
import { Breadcrumb } from '../../components/compositions/breadcrumb';
import { ProductShowcase } from '../../components/sections/product-product-showcase';
import { ImagesCarousel } from '../../components/compositions/product-images-carousel';
import { Badge } from '../../components/elements/badge';
import { ButtonElement } from '../../components/elements/button';
import { MobileButton } from '../../components/elements/mobile-button';
import { DescriptionProduct } from '../../components/compositions/description-product';
import { InfoList } from '../../components/compositions/info-list';
import { Highlights } from '../../components/sections/highlights';
import { HighlightCard } from '../../components/compositions/highlight-card';
import { SliderCards } from '../../components/compositions/slider-cards';
import { Footer } from '../../components/sections/footer';
import { ContactInfo } from '../../components/compositions/contact-info';
import { WhatsappButton } from '../../components/compositions/whatsapp-button';
import { CopyrightInfo } from '../../components/compositions/copyright-info';
import { Loader } from '../../components/elements/loader';

// Utils
import { projectSlogan } from '../../utils/constants';

// Stores
import { categories } from '../../stores/categories';
import { products } from '../../stores/products';
import { useProductPageStores } from './product.stores';

export const ProductPage: FunctionComponent = () => {
    const { categorySlug, productSlug } = useParams();

    const categoryDetails =
        categories.find(category => category.slug === categorySlug) ??
        categories[0];

    const productDetails =
        products.find(product => product.slug === productSlug) ?? products[0];

    const { state, actions } = useProductPageStores();

    const { data, isLoading } = state;

    const { fetchProductData } = actions;

    useEffect(() => {
        fetchProductData();
    }, [fetchProductData]);

    if (!!isLoading || !data) {
        return (
            <Loader
                label={`Buscando informações sobre: ${productDetails.productName}`}
                projectName={projectSlogan}
            />
        );
    }
    return (
        <Product
            header={
                <Header
                    logo={data.headerSectionData.logoSource}
                    backgroundImage={
                        data.headerSectionData.backgroundImageSource
                    }
                    socialNetworks={(
                        data.headerSectionData.socialNetworks ?? []
                    ).map((socialNetwork, index) => (
                        <SocialNetwork
                            key={`socialNetwork-${index}`}
                            icon={socialNetwork.iconSource}
                            url={socialNetwork.navigationSource}
                        />
                    ))}
                />
            }
            showcaseSection={
                <ProductShowcase
                    breadcrumb={
                        <Breadcrumb
                            icon={data.breadcrumbSectionData.homeIconSource}
                            arrow={data.breadcrumbSectionData.arrowIconSource}
                            category={categoryDetails.title}
                            categorySlug={categoryDetails.slug}
                            product={productDetails.productName}
                        />
                    }
                    imageCarousel={
                        <ImagesCarousel
                            image={productDetails.carouselImage.principal}
                            thumbnails={productDetails.carouselImage.thumbnail}
                            upIcon={productDetails.carouselImage.caretUp}
                            downIcon={productDetails.carouselImage.caretDown}
                            leftIcon={
                                data.navigationButtonsSectionData
                                    .previousNavigationButton.iconSource
                            }
                            rightIcon={
                                data.navigationButtonsSectionData
                                    .nextNavigationButton.iconSource
                            }
                        />
                    }
                    name={productDetails.productName}
                    powerDetail={<Badge content={productDetails.powerDetail} />}
                    details={productDetails.details}
                    mobileDetails={productDetails.mobileDetails}
                    productCategory={productDetails.categorySlug}
                    actionButton={
                        <ButtonElement
                            title={data.showcaseButtonSection.label}
                            url={`${
                                data.showcaseButtonSection.navigationSource
                            }&text=Olá, tudo bem?%0AGostaria de fazer uma reserva:%0A- Produto: ${
                                productDetails.productName
                            }%0A- Código do produto: ${
                                productDetails.productCode === ''
                                    ? '-'
                                    : productDetails.productCode
                            }`}
                        />
                    }
                    mobileActionButton={
                        <MobileButton
                            title={data.showcaseButtonSection.label}
                            productName={productDetails.productName}
                            url={`${
                                data.showcaseButtonSection.navigationSource
                            }&text=Olá, tudo bem?%0AGostaria de fazer uma reserva:%0A- Produto: ${
                                productDetails.productName
                            }%0A- Código do produto: ${
                                productDetails.productCode === ''
                                    ? '-'
                                    : productDetails.productCode
                            }`}
                        />
                    }
                />
            }
            description={
                <DescriptionProduct
                    title={
                        productDetails.categorySlug === 'andaimes'
                            ? 'Informações sobre o produto'
                            : 'Informações sobre a máquina'
                    }
                    listComposition={(productDetails.specifications ?? []).map(
                        (list, index) => (
                            <InfoList
                                key={`list-item-${index}`}
                                subtitle={list.subtitle}
                                content={list.info}
                            />
                        ),
                    )}
                />
            }
            relatedCards={
                <Highlights
                    title="Relacionados"
                    productCompositions={
                        <SliderCards
                            mobileSlidePerView={1}
                            mediumSlidePerView={2}
                            largeSlidePerView={4}
                            cards={(
                                products.filter(
                                    product =>
                                        product.slug !== productSlug &&
                                        product.categorySlug === categorySlug,
                                ) ?? []
                            ).map((product, index) => (
                                <HighlightCard
                                    key={`highlight-card-${index}`}
                                    image={product.image}
                                    productName={product.productName}
                                    productCode={product.productCode}
                                    titleButton="Conheça"
                                    categorySlug={product.categorySlug}
                                    slug={product.slug}
                                />
                            ))}
                        />
                    }
                />
            }
            footer={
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
