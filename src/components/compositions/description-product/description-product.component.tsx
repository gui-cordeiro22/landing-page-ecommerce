// Dependencies
import { FunctionComponent } from 'react';

// Types
import { DescriptionProductListProps } from './description-product.types';

// Styles
import {
    Container,
    ContentWrapper,
    Divider,
    Title,
} from './description-product.styles';

export const DescriptionProduct: FunctionComponent<
    DescriptionProductListProps
> = ({ title, listComposition }) => {
    return (
        <Container>
            <ContentWrapper>
                <Divider />

                <Title>{title}</Title>

                {listComposition}
            </ContentWrapper>
        </Container>
    );
};
