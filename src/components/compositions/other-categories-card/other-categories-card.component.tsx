// Dependencies
import { FunctionComponent } from 'react';

// Types
import { OtherCategoriesCardsProps } from './other-categories-card.types';

// Styles
import {
    Card,
    ContentWrapper,
    Icon,
    ProductName,
} from './other-categories-card.styles';

export const OtherCategoriesCards: FunctionComponent<
    OtherCategoriesCardsProps
> = ({ image, productName, slug, icon }) => {
    return (
        <Card backgroundImage={image} href={slug}>
            <ContentWrapper>
                <ProductName>{productName}</ProductName>

                <Icon src={icon} />
            </ContentWrapper>
        </Card>
    );
};
