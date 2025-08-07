// Dependencies
import { Fragment, FunctionComponent, useEffect } from 'react';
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
import { Loader } from '../../components/elements/loader';

// Utils
import { projectSlogan } from '../../utils/constants';

// Stores
import { categories } from '../../stores/categories';
import { products } from '../../stores/products';
import { useCategoryPageStores } from './category.stores';

export const CategoryPage: FunctionComponent = () => {
    const { categorySlug } = useParams();

    const categoryDetails =
        categories.find(category => category.slug === categorySlug) ??
        categories[0];

    const { state, actions } = useCategoryPageStores();

    const { data, isLoading } = state;

    const { fetchData } = actions;

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    if (!!isLoading || !data) {
        return (
            <Loader
                label={`Buscando informações sobre: ${categoryDetails.title}`}
                projectName={projectSlogan}
            />
        );
    }
    return (
        <Category
            header={
                <Header
                    logo={data.headerSectionData.logoSource}
                    socialNetworks={data.headerSectionData.socialNetworks.map(
                        socialNetwork => (
                            <SocialNetwork
                                key={socialNetwork.navigationSource}
                                icon={socialNetwork.iconSource}
                                url={socialNetwork.navigationSource}
                            />
                        ),
                    )}
                    backgroundImage={
                        data.headerSectionData.backgroundImageSource
                    }
                />
            }
            productsSection={
                <CategoryProducts
                    breadcrumbComposition={
                        <Breadcrumb
                            icon={data.breadcrumbSectionData.homeIconSource}
                            arrow={data.breadcrumbSectionData.arrowIconSource}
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
                                            title={
                                                data.cardsButtonSectionData.book
                                                    .label
                                            }
                                            url={`${
                                                data.cardsButtonSectionData.book
                                                    .navigationSource
                                            }&text=Olá, tudo bem?%0AGostaria de fazer uma reserva:%0A- Produto: ${
                                                product.productName
                                            }%0A- Código do produto: ${
                                                product.productCode === ''
                                                    ? '-'
                                                    : product.productCode
                                            }`}
                                        />

                                        <ButtonElement
                                            title={
                                                data.cardsButtonSectionData
                                                    .seeMore.label
                                            }
                                            url={`/${product.categorySlug}/${product.slug}`}
                                            variant={
                                                data.cardsButtonSectionData
                                                    .seeMore.variant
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
                    title={data.otherCategoriesSectionData.title}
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
                    buttonsComposition={data.otherCategoriesSectionData.buttons.map(
                        button => (
                            <NextPreviousButton
                                key={categoryDetails.slug}
                                icon={button.iconSource}
                                className={button.className}
                            />
                        ),
                    )}
                />
            }
            footer={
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
