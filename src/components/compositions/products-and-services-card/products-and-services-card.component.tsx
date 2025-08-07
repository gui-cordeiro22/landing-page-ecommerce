// Dependencies
import { FunctionComponent } from 'react';

// Types
import { ProductsAndServicesCardProps } from './products-and-services-card.types';

// Styles
import {
    BackgroundImage,
    Container,
    ContentCardWrapper,
    Description,
    DescriptionWrapper,
    Title,
} from './products-and-services-card.styles';

export const ProductAndServicesCard: FunctionComponent<
    ProductsAndServicesCardProps
> = ({ image, title, content, icon, slug }) => {
    return (
        <Container href={`/${slug}`}>
            <BackgroundImage style={{ backgroundImage: `url(${image})` }} />

            <ContentCardWrapper>
                <Title>{title}</Title>

                <DescriptionWrapper>
                    <Description>{content}</Description>
                </DescriptionWrapper>
                <img src={icon} />
            </ContentCardWrapper>
        </Container>
    );
};
