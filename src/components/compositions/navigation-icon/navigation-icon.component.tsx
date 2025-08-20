// Dependencies
import { FunctionComponent } from 'react';

// Types
import { NavigationIconProps } from './navigation-icon.types';

// Styles
import { Container, Icon } from './navigation-icon.styles';

export const NavigationIcon: FunctionComponent<NavigationIconProps> = ({
    iconSource,
    className,
}) => {
    return (
        <Container>
            <Icon src={iconSource} className={className} />
        </Container>
    );
};
