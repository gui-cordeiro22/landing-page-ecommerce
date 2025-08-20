// Dependencies
import { FunctionComponent } from 'react';

// Styles
import { Container, BadgeContent, BadgeWrapper } from './badge.styles';

// Types
import { BadgeProps } from './badge.types';

export const Badge: FunctionComponent<BadgeProps> = ({ content }) => {
    return (
        <Container>
            {!!content && (
                <BadgeWrapper>
                    <BadgeContent>{content}</BadgeContent>
                </BadgeWrapper>
            )}
        </Container>
    );
};
