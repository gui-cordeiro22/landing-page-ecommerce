// Dependencies
import { FunctionComponent } from 'react';

// Styles
import {
    Container,
    ContentWrapper,
    Header,
    SocialNetworksWrapper,
    HeadlineWrapper,
    TitleSectionWrapper,
    Title,
    ButtonsWrapper,
    MobileLogo,
    Logo,
} from './banner-book-service-page.styles';

// Types
import { BannerBookServicePageProps } from './banner-book-service-page.types';

export const BannerBookServicePage: FunctionComponent<
    BannerBookServicePageProps
> = ({
    logo,
    mobileLogo,
    socialNetworkCompositions,
    backgoundImage,
    title,
    bookServiceButtonElement,
}) => {
    return (
        <Container backgroundImage={backgoundImage}>
            <ContentWrapper>
                <Header>
                    <a href="/" target="_self" rel="noreferrer">
                        <Logo src={logo} />

                        <MobileLogo src={mobileLogo} />
                    </a>

                    <SocialNetworksWrapper>
                        {socialNetworkCompositions}
                    </SocialNetworksWrapper>
                </Header>

                <HeadlineWrapper>
                    <TitleSectionWrapper>
                        {title.map(titleInfo => (
                            <Title key={titleInfo}>{titleInfo}</Title>
                        ))}
                    </TitleSectionWrapper>

                    <ButtonsWrapper>{bookServiceButtonElement}</ButtonsWrapper>
                </HeadlineWrapper>
            </ContentWrapper>
        </Container>
    );
};
