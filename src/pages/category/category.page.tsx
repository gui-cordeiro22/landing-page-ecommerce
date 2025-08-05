// Dependencies
import { Fragment, FunctionComponent } from 'react';
import { useParams } from 'react-router-dom';

// Components
import { Category } from '../../components/pages/category';
import { Header } from '../../components/sections/header';
import { SocialNetwork } from '../../components/compositions/social-network';
import { CategoryProducts } from '../../components/sections/category-products';
import { OtherCategories } from '../../components/sections/category-other-categories';
import { NextPreviousButton } from '../../components/compositions/next-previous-button';
import { Breadcrumb } from '../../components/compositions/breadcrumb';
import { CategoryProductsCard } from '../../components/compositions/category-products-card';
import { Badge } from '../../components/elements/badge';
import { ButtonElement } from '../../components/elements/button';
import { OtherCategoriesCards } from '../../components/compositions/other-categories-card';
import { SliderCards } from '../../components/compositions/slider-cards';
import { Footer } from '../../components/sections/footer';
import { ContactInfo } from '../../components/compositions/contact-info';
import { WhatsappButton } from '../../components/compositions/whatsapp-button';
import { CopyrightInfo } from '../../components/compositions/copyright-info';

// Data
import { data } from './category.data';
import { categories } from '../../stores/categories';
import { products } from '../../stores/products';

export const CategoryPage: FunctionComponent = () => {
    const { categorySlug } = useParams();

    const categoryDetails =
        categories.find(category => category.slug === categorySlug) ??
        categories[0];

    return (
        <Category
            header={
                <Header
                    logo={data.header.logo}
                    socialNetworks={data.header.socialNetworks.map(
                        socialNetwork => (
                            <SocialNetwork
                                key={socialNetwork.url}
                                icon={socialNetwork.icon}
                                url={socialNetwork.url}
                            />
                        ),
                    )}
                    backgroundImage={data.header.BackgroundImage}
                />
            }
            productsSection={
                <CategoryProducts
                    breadcrumbComposition={
                        <Breadcrumb
                            icon={data.navbar.icon}
                            arrow={data.navbar.arrow}
                            category={categoryDetails.title}
                        />
                    }
                    title={categoryDetails.title}
                    description={categoryDetails.description}
                    productsComposition={products
                        .filter(
                            product =>
                                product.categorySlug === categoryDetails.slug,
                        )
                        .map(product => (
                            <CategoryProductsCard
                                key={product.slug}
                                image={product.image}
                                title={product.productName}
                                description={product.description}
                                powerDetail={
                                    <Badge content={product.powerDetail} />
                                }
                                actionButton={
                                    <Fragment>
                                        <ButtonElement
                                            title={data.buttons.book.title}
                                            url={`${
                                                data.buttons.book.url
                                            }&text=Olá, tudo bem?%0AGostaria de fazer uma reserva:%0A- Produto: ${
                                                product.productName
                                            }%0A- Código do produto: ${
                                                product.productCode === ''
                                                    ? '-'
                                                    : product.productCode
                                            }`}
                                        />

                                        <ButtonElement
                                            title={data.buttons.seeMore.title}
                                            url={`/${product.categorySlug}/${product.slug}`}
                                            variant={
                                                data.buttons.seeMore.variant
                                            }
                                        />
                                    </Fragment>
                                }
                            />
                        ))}
                />
            }
            otherCategoriesSection={
                <OtherCategories
                    title="Outras máquinas"
                    cardsComposition={
                        <SliderCards
                            mobileSlidePerView={1}
                            mediumSlidePerView={2}
                            largeSlidePerView={3}
                            cards={categories
                                .filter(
                                    category => category.slug !== categorySlug,
                                )
                                .map(category => (
                                    <OtherCategoriesCards
                                        key={category.title}
                                        image={category.image}
                                        productName={category.title}
                                        slug={category.slug}
                                        icon={category.icon}
                                    />
                                ))}
                        />
                    }
                    buttonsComposition={data.arrowButton.map(button => (
                        <NextPreviousButton
                            key={categoryDetails.slug}
                            icon={button.icon}
                            className={button.className}
                        />
                    ))}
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
