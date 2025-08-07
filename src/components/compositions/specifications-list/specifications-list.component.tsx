// Dependencies
import { FunctionComponent } from 'react';

// Styles
import {
    Container,
    ContentWrapper,
    Content,
    Subttitle,
} from './specifications-list.styles';

// Types
import { SpecificationsListProps } from './specifications-list.types';

export const SpecificationsList: FunctionComponent<SpecificationsListProps> = ({
    subtitle,
    content,
    hasVariant,
}) => {
    return (
        <Container>
            <ContentWrapper>
                <Subttitle hasVariant={hasVariant}>{subtitle}</Subttitle>

                <Content>{content}</Content>
            </ContentWrapper>
        </Container>
    );
};
