// Dependencies
import { FunctionComponent } from 'react';

// Styles
import {
    Container,
    Content,
    ContentWrapper,
    Title,
} from './book-service.styles';

// Types
import { BookServiceProps } from './book-service.types';

export const BookService: FunctionComponent<BookServiceProps> = ({
    id,
    title,
    actionButtonComposition,
}) => {
    return (
        <Container id={id}>
            <ContentWrapper>
                <Content>
                    <Title>{title}</Title>

                    {actionButtonComposition}
                </Content>
            </ContentWrapper>
        </Container>
    );
};
