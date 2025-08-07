// Dependencies
import { FunctionComponent } from 'react';
import { icons } from '../../../assets';

// Types
import { ContactInfoProps } from './contact-info.types';

// Styles
import {
    ContactNumber,
    Container,
    ContentInfoWrapper,
    Title,
} from './contact-info.styles';

export const ContactInfo: FunctionComponent<ContactInfoProps> = ({
    title,
    number,
    url,
}) => {
    return (
        <Container>
            <ContentInfoWrapper>
                <Title>{title}</Title>

                <ContactNumber href={url} target="_blank" hasURL={!!url}>
                    <img src={icons.whatsapp_black} />
                    {number}
                </ContactNumber>
            </ContentInfoWrapper>
        </Container>
    );
};
