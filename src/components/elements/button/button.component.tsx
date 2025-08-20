// Dependencies
import { FunctionComponent } from 'react';

// Types
import { ButtonElementProps } from './button.types';

// Styles
import { ButtonElement, Container } from './button.styles';

export const Button: FunctionComponent<ButtonElementProps> = ({
    label: title,
    navigationSource: url,
    variant,
}) => {
    return (
        <Container>
            <ButtonElement href={url} rel="noreferrer" variantColor={variant}>
                {title}
            </ButtonElement>
        </Container>
    );
};
