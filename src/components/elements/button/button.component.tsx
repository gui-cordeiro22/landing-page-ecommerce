// Dependencies
import { FunctionComponent } from 'react';

// Types
import { ButtonElementProps } from './button.types';

// Styles
import { Button, Container } from './button.styles';

export const ButtonElement: FunctionComponent<ButtonElementProps> = ({
    title,
    url,
    variant,
}) => {
    return (
        <Container>
            <Button href={url} rel="noreferrer" variantColor={variant}>
                {title}
            </Button>
        </Container>
    );
};
