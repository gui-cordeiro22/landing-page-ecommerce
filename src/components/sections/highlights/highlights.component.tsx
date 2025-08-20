// Dependencies
import { FunctionComponent } from 'react';

// Types
import { HighlightsProps } from './highlights.types';

// Styles
import {
    ButtonWrapper,
    Container,
    ContentWrapper,
    ProductsCompositionWrapper,
    Title,
} from './highlights.styles';

export const Highlights: FunctionComponent<HighlightsProps> = ({
    title,
    productCompositions,
    buttonsComposition,
}) => {
    return (
        <Container>
            <ContentWrapper>
                <Title>{title}</Title>

                <ProductsCompositionWrapper>
                    {productCompositions}
                </ProductsCompositionWrapper>

                <ButtonWrapper>{buttonsComposition}</ButtonWrapper>
            </ContentWrapper>
        </Container>
    );
};
