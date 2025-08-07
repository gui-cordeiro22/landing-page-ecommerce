// Dependencies
import { FunctionComponent } from 'react';

// Types
import { ProductsAndServicesProps } from './products-and-services.types';

// Styles
import {
    CategoryCompositionWrapper,
    Container,
    ContentWrapper,
    Title,
} from './products-and-services.styles';

export const ProductsAndServices: FunctionComponent<
    ProductsAndServicesProps
> = ({ id, title, categoryCompositions }) => {
    return (
        <Container>
            <ContentWrapper>
                <Title id={id}>{title}</Title>

                <CategoryCompositionWrapper>
                    {categoryCompositions}
                </CategoryCompositionWrapper>
            </ContentWrapper>
        </Container>
    );
};
