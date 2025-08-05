// Dependencies
import { FunctionComponent } from 'react';

// Types
import { CategoryProductsCardProps } from './category-products-card.types';

// Styles
import {
    Card,
    ContentCardWrapper,
    Title,
    Description,
    ButtonsWrapper,
} from './category-products-card.styles';

export const CategoryProductsCard: FunctionComponent<
    CategoryProductsCardProps
> = ({ image, title, description, actionButton, powerDetail }) => {
    return (
        <Card>
            <img src={image} />

            <ContentCardWrapper>
                <Title>{title}</Title>

                <Description>{description}</Description>

                {powerDetail}

                <ButtonsWrapper>{actionButton}</ButtonsWrapper>
            </ContentCardWrapper>
        </Card>
    );
};
