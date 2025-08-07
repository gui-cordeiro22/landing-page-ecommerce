// Dependencies
import { FunctionComponent } from 'react';

// Types
import { HeaderProps } from './header.types';

// Styles
import {
    Container,
    ContentWrapper,
    SocialNetworksWrapper,
} from './header.styles';

export const Header: FunctionComponent<HeaderProps> = ({
    logo,
    socialNetworks,
    backgroundImage,
}) => {
    return (
        <Container backgroundImage={backgroundImage}>
            <ContentWrapper>
                <a href="/" target="_self" rel="noreferrer">
                    <img src={logo} alt="" />
                </a>

                <SocialNetworksWrapper>{socialNetworks}</SocialNetworksWrapper>
            </ContentWrapper>
        </Container>
    );
};
