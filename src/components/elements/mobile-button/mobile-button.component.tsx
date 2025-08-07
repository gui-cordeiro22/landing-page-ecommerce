// Dependencies
import { FunctionComponent } from 'react';

// Types
import { MobileButtonProps } from './mobile-button.types';

// Styles
import { Container, ProductName, ActionButton } from './mobile-button.styles';

export const MobileButton: FunctionComponent<MobileButtonProps> = ({
    title,
    productName,
    url,
}) => {
    return (
        <Container>
            <ProductName>{productName}</ProductName>

            <ActionButton href={url}>{title}</ActionButton>
        </Container>
    );
};
