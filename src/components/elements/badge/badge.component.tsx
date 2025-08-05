// Dependencies
import { FunctionComponent } from 'react';

// Types
import { BadgeProps } from './badge.types';

// Styles
import { Container, BadgeContent } from './badge.styles';

export const Badge: FunctionComponent<BadgeProps> = ({ content }) => {
    return (
        <Container>
            {!!content && <BadgeContent>{content}</BadgeContent>}
        </Container>
    );
};
