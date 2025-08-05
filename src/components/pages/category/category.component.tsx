// Dependencies
import { FunctionComponent } from 'react';

// Types
import { CategoryProps } from './category.types';

// Styles
import { Container } from './category.styles';

export const Category: FunctionComponent<CategoryProps> = ({
    header,
    productsSection,
    otherCategoriesSection,
    footer,
}) => {
    return (
        <Container>
            {header}
            {productsSection}
            {otherCategoriesSection}
            {footer}
        </Container>
    );
};
