// Dependencies
import { FunctionComponent } from 'react';

// Types
import { HighlightCardsProps } from './highlight-card.types';

// Styles
import {
    Container,
    KnowTheProductButton,
    ProductCode,
    ProductName,
    Image,
} from './highlight-card.styles';

export const HighlightCard: FunctionComponent<HighlightCardsProps> = ({
    image,
    productName,
    productCode,
    titleButton,
    slug,
    categorySlug,
}) => {
    return (
        <Container href={`/${categorySlug}/${slug}`}>
            <Image src={image} />

            <ProductName>{productName}</ProductName>

            <ProductCode>{productCode}</ProductCode>

            <KnowTheProductButton>{titleButton}</KnowTheProductButton>
        </Container>
    );
};
