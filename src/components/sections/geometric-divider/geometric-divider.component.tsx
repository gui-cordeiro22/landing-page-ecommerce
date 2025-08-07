// Dependencies
import { FunctionComponent } from 'react';

// Types
import { GeometricDividerProps } from './geometric-divider.types';

// Styles
import { Container } from './geometric-divider.styles';

export const GeometricDivider: FunctionComponent<GeometricDividerProps> = ({
    backgroundImage,
}) => {
    return <Container src={backgroundImage} />;
};
