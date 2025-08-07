// Dependencies
import { FunctionComponent } from 'react';

// Types
import { NextPreviousButtonProps } from './next-previous-button.types';

// Styles
import { Container, Icon } from './next-previous-button.styles';

export const NextPreviousButton: FunctionComponent<NextPreviousButtonProps> = ({
    icon,
    className,
}) => {
    return (
        <Container>
            <Icon src={icon} className={className} />
        </Container>
    );
};
