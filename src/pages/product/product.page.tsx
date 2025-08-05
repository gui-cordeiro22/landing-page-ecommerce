// Dependencies
import { Fragment, FunctionComponent } from 'react';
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

// Data
import { data } from './product.data';
import { categories } from '../../stores/categories';
import { products } from '../../stores/products';

export const ProductPage: FunctionComponent = () => {
    const { categorySlug, productSlug } = useParams();

    const categoryDetails =
        categories.find(category => category.slug === categorySlug) ??
        categories[0];

    const productDetails =
        products.find(product => product.slug === productSlug) ?? products[0];

    return (
        <Product
            header={
                <Header
                    logo={data.header.logo}
                    backgroundImage={data.header.BackgroundImage}
                    socialNetworks={data.header.socialNetworks.map(
                        socialNetwork => (
                            <SocialNetwork
                                key={socialNetwork.url}
                                icon={socialNetwork.icon}
                                url={socialNetwork.url}
                            />
                        ),
                    )}
                />
            }
            showcaseSection={
                <ProductShowcase
                    breadcrumb={
                        <Breadcrumb
                            icon={data.breadcrumb.icon}
                            arrow={data.breadcrumb.arrow}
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
                            leftIcon={data.navButtonLeft.icon}
                            rightIcon={data.navButtonRight.icon}
                        />
                    }
                    name={productDetails.productName}
                    powerDetail={<Badge content={productDetails.powerDetail} />}
                    details={productDetails.details}
                    mobileDetails={productDetails.mobileDetails}
                    productCategory={productDetails.categorySlug}
                    actionButton={
                        <ButtonElement
                            title={data.button.title}
                            url={`${
                                data.button.url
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
                            title={data.button.title}
                            productName={productDetails.productName}
                            url={`${
                                data.button.url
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
                    listComposition={productDetails.specifications.map(list => (
                        <InfoList
                            key={list.subtitle}
                            subtitle={list.subtitle}
                            content={list.info}
                        />
                    ))}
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
                            cards={products
                                .filter(
                                    product =>
                                        product.slug !== productSlug &&
                                        product.categorySlug === categorySlug,
                                )
                                .map(product => (
                                    <HighlightCard
                                        key={product.slug}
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
                        footerHeadline={data.footer.principal}
                        networkTitle={data.footer.networkTitle}
                        networksComposition={data.header.socialNetworks.map(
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
