// Dependencies
import { FunctionComponent } from 'react';

// Styles
import { Button, Container } from './book-button.styles';

// Types
import { BookButtonProps } from './book-button.types';

export const BookButton: FunctionComponent<BookButtonProps> = ({
    title,
    url,
    width,
    hasVariant,
}) => {
    return (
        <Container>
            <Button
                target="_blank"
                href={url}
                width={width}
                hasVariant={!!hasVariant}
            >
                {title}
            </Button>
        </Container>
    );
};
