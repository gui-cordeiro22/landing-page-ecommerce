// Dependencies
import { FunctionComponent } from 'react';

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
  ButtonsWrapper,
  Button,
  // DotsWrapper,
} from './banner.styles';

export const Banner: FunctionComponent<BannerProps> = ({
  logo,
  backgoundImage,
  title,
  socialNetworkCompositions,
  productsAndServicesButtonElement,
  // paginationDotElement,
  url,
}) => {
  return (
    <Container backgroundImage={backgoundImage}>
      <ContentWrapper>
        <Header>
          <a href="/" target="_self" rel="noreferrer">
            <img src={logo} />
          </a>

          <SocialNetworksWrapper>
            {socialNetworkCompositions}
          </SocialNetworksWrapper>
        </Header>

        <div>
          <TitleSectionWrapper>
            <Title>{title}</Title>
          </TitleSectionWrapper>

          <ButtonsWrapper>
            <a href={url}>
              <Button>{productsAndServicesButtonElement}</Button>
            </a>

            {/* <DotsWrapper>{paginationDotElement}</DotsWrapper> */}
          </ButtonsWrapper>
        </div>
      </ContentWrapper>
    </Container>
  );
};
