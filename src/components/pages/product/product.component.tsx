// Dependencies
import { Fragment, FunctionComponent } from 'react';
import { ProductProps } from './product.types';

export const Product: FunctionComponent<ProductProps> = ({
    header,
    showcaseSection,
    description,
    relatedCards,
}) => {
    return (
        <Fragment>
            {header}
            {showcaseSection}
            {description}
            {relatedCards}
        </Fragment>
    );
};
