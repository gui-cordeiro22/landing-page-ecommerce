// Dependencies
import { FunctionComponent } from 'react';

// Styles
import { Container, Label, LoaderElement } from './loader.styles';

// Types
import { LoaderProps } from './loader.types';

export const Loader: FunctionComponent<LoaderProps> = ({
    projectName,
    label,
}) => {
    return (
        <Container>
            <LoaderElement />

            <Label>{projectName}</Label>

            <Label>{label}</Label>
        </Container>
    );
};
