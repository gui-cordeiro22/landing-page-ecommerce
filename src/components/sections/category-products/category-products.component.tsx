// Dependencies
import { FunctionComponent } from 'react';

// Types
import { CategoryProductsProps } from './category-products.types';

// Styles
import {
    BackButtonMenu,
    BreadcrumbCompositionWrapper,
    Container,
    ContentWrapper,
    Description,
    ProductsWrapper,
    Title,
} from './category-products.styles';

export const CategoryProducts: FunctionComponent<CategoryProductsProps> = ({
    breadcrumbComposition,
    title,
    description,
    productsComposition,
}) => {
    return (
        <Container>
            <ContentWrapper>
                <BreadcrumbCompositionWrapper>
                    {breadcrumbComposition}
                </BreadcrumbCompositionWrapper>

                <BackButtonMenu href="/">voltar</BackButtonMenu>

                <Title>{title}</Title>

                <Description>{description}</Description>

                <ProductsWrapper>{productsComposition}</ProductsWrapper>
            </ContentWrapper>
        </Container>
    );
};
