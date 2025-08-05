// Dependencies
import { Fragment, FunctionComponent } from 'react';

// Components
import { Service } from '../../components/pages/service';
import { SocialNetwork } from '../../components/compositions/social-network';
import { BannerBookServicePage } from '../../components/sections/banner-book-service-page';
import { BookButton } from '../../components/elements/book-button';
import { AboutOurService } from '../../components/sections/about-our-service';
import { ServiceImageCarousel } from '../../components/compositions/service-image-carousel';
import { PaginationDot } from '../../components/compositions/pagination-dot';
import { BookService } from '../../components/sections/book-service';
import { Specifications } from '../../components/sections/specifications';
import { SpecificationsList } from '../../components/compositions/specifications-list';
import { Footer } from '../../components/sections/footer';
import { ContactInfo } from '../../components/compositions/contact-info';
import { WhatsappButton } from '../../components/compositions/whatsapp-button';
import { CopyrightInfo } from '../../components/compositions/copyright-info';

// Data
import { data } from './service.data';

export const ServicePage: FunctionComponent = () => {
    return (
        <Service
            bannerSection={
                <BannerBookServicePage
                    logo={data.banner.logo}
                    mobileLogo={data.banner.mobileLogo}
                    backgoundImage={data.banner.backgroundImage}
                    title={data.banner.titleInfos}
                    socialNetworkCompositions={data.banner.socialNetworks.map(
                        socialNetwork => (
                            <SocialNetwork
                                key={socialNetwork.url}
                                icon={socialNetwork.icon}
                                url={socialNetwork.url}
                            />
                        ),
                    )}
                    bookServiceButtonElement={
                        <BookButton
                            title={data.banner.bookButton.title}
                            url={data.banner.bookButton.url}
                            width={320}
                        />
                    }
                />
            }
            aboutOurServiceSection={
                <AboutOurService
                    title={data.aboutOurService.title}
                    firstSectionContent={data.aboutOurService.firstSectionContents.map(
                        content => (
                            <SpecificationsList
                                key={content.id}
                                subtitle={content.subtitle}
                                content={content.content}
                            />
                        ),
                    )}
                    lastSectionContent={data.aboutOurService.lastSectionContents.map(
                        content => (
                            <SpecificationsList
                                key={content.id}
                                subtitle={content.subtitle}
                                content={content.content}
                            />
                        ),
                    )}
                    firstImage={data.aboutOurService.firstImage}
                    secondImage={data.aboutOurService.secondImage}
                    isImageBefore
                    buttonElementComposition={
                        <BookButton
                            title={data.aboutOurService.bookButton.title}
                            url={data.aboutOurService.bookButton.url}
                            width={320}
                        />
                    }
                />
            }
            carouselSection={
                <ServiceImageCarousel
                    title={data.carouselSection.title}
                    content={data.carouselSection.contents}
                    images={data.carouselSection.images}
                    paginationDotElement={data.carouselSection.paginatioDots.map(
                        paginationDot => (
                            <PaginationDot
                                key={paginationDot.id}
                                isSelected={paginationDot.isSelected}
                                handleClick={window.open}
                            />
                        ),
                    )}
                    handleClick={window.open}
                />
            }
            bookServiceSection={
                <BookService
                    id={data.bookServiceSection.id}
                    title={data.bookServiceSection.title}
                    actionButtonComposition={
                        <BookButton
                            title={data.bookServiceSection.bookButton.title}
                            url={data.bookServiceSection.bookButton.url}
                            width={280}
                            hasVariant
                        />
                    }
                />
            }
            specificationsSection={
                <Specifications
                    video={data.specificationsAssets.video}
                    specificationsListElement={data.specifications.map(
                        specification => (
                            <SpecificationsList
                                key={specification.id}
                                subtitle={specification.subtitle}
                                content={specification.content}
                                hasVariant
                            />
                        ),
                    )}
                    titleButton={data.specificationsData.title}
                    url={data.specificationsData.url}
                />
            }
            footerSection={
                <Fragment>
                    <Footer
                        footerHeadline={data.footer.principal}
                        networkTitle={data.footer.networkTitle}
                        networksComposition={data.banner.socialNetworks.map(
                            socialNetwork => (
                                <SocialNetwork
                                    key={socialNetwork.url}
                                    icon={socialNetwork.icon}
                                    url={socialNetwork.url}
                                />
                            ),
                        )}
                        contactTitle={data.footer.contactTitle}
                        contactInfoComposition={
                            <ContactInfo
                                key={data.footer.contactInfo.url}
                                title={data.footer.contactInfo.title}
                                number={data.footer.contactInfo.number}
                                url={data.footer.contactInfo.url}
                            />
                        }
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
