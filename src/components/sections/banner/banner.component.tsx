// Dependencies
import { FunctionComponent } from 'react';
import { Link } from 'react-router-dom';

// Types
import { BannerProps } from './banner.types';

// Styles
import {
    Container,
    ContentWrapper,
    Header,
    SocialNetworksWrapper,
    TitleSectionWrapper,
    Title,
    Button,
    SectionContentWrapper,
    BrandLogo,
} from './banner.styles';

export const Banner: FunctionComponent<BannerProps> = ({
    logo,
    backgoundImage,
    title,
    socialNetworkCompositions,
    productsAndServicesButtonElement,
    url,
}) => {
    return (
        <Container backgroundImage={backgoundImage}>
            <ContentWrapper>
                <Header>
                    <Link to="/" target="_self" rel="noreferrer">
                        <BrandLogo src={logo} />
                    </Link>

                    <SocialNetworksWrapper>
                        {socialNetworkCompositions}
                    </SocialNetworksWrapper>
                </Header>

                <SectionContentWrapper>
                    <TitleSectionWrapper>
                        <Title>{title}</Title>
                    </TitleSectionWrapper>

                    <Button href={url}>
                        {productsAndServicesButtonElement}
                    </Button>
                </SectionContentWrapper>
            </ContentWrapper>
        </Container>
    );
};
