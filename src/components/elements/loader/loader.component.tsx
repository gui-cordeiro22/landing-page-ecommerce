// Dependencies
import { FunctionComponent } from 'react';

// Styles
import { Container, Label, LoaderElement } from './loader.styles';

export const Loader: FunctionComponent = () => {
    return (
        <Container>
            <LoaderElement />

            <Label>Carregando...</Label>
        </Container>
    );
};
