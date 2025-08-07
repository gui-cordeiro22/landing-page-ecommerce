// Dependencies
import { FunctionComponent } from 'react';

// Types
import { FooterProps } from './footer.types';

// Styles
import {
    Container,
    Title,
    LocationContentWrapper,
    Headline,
    NetworksIconsWrapper,
    Address,
    LinkContent,
    NetworksInfoWrapper,
    CompanyInfoWrapper,
    ContactInfo,
    LocationTitleWrapper,
    ContactInfoCompositionWrapper,
    WhatsappButtonWrapper,
    ContentWrapper,
} from './footer.styles';

export const Footer: FunctionComponent<FooterProps> = ({
    footerHeadline,
    networkTitle,
    networksComposition,
    contactTitle,
    contactInfoComposition,
    locationTitle,
    address,
    locationLinkTitle,
    whatsappButtonElement,
    url,
}) => {
    return (
        <Container>
            <ContentWrapper>
                <Headline
                    dangerouslySetInnerHTML={{ __html: footerHeadline }}
                />

                <NetworksInfoWrapper>
                    <Title>{networkTitle}</Title>
                    <NetworksIconsWrapper>
                        {networksComposition}
                    </NetworksIconsWrapper>
                </NetworksInfoWrapper>

                <ContactInfo>
                    <Title>{contactTitle}</Title>

                    <ContactInfoCompositionWrapper>
                        {contactInfoComposition}
                    </ContactInfoCompositionWrapper>
                </ContactInfo>

                <CompanyInfoWrapper>
                    <LocationTitleWrapper>
                        <Title>{locationTitle}</Title>
                    </LocationTitleWrapper>

                    <LocationContentWrapper>
                        {(address ?? []).map(addressItem => (
                            <Address key={addressItem}>{addressItem}</Address>
                        ))}

                        <LinkContent href={url} target="_blannk">
                            {locationLinkTitle}
                        </LinkContent>
                    </LocationContentWrapper>

                    <WhatsappButtonWrapper>
                        {whatsappButtonElement}
                    </WhatsappButtonWrapper>
                </CompanyInfoWrapper>
            </ContentWrapper>
        </Container>
    );
};
