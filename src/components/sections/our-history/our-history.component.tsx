// Dependencies
import { FunctionComponent } from 'react';

// Types
import { OurHistoryProps } from './our-history.types';

// Styles
import {
    Container,
    Headline,
    HistoryContentText,
    Title,
    ContentWrapper,
} from './our-history.styles';

export const OurHistory: FunctionComponent<OurHistoryProps> = ({
    titleSection,
    headline,
    content,
}) => {
    return (
        <Container>
            <ContentWrapper>
                <Title>{titleSection}</Title>

                <Headline>{headline}</Headline>

                {content.map(contentItem => (
                    <HistoryContentText key={contentItem}>
                        {contentItem}
                    </HistoryContentText>
                ))}
            </ContentWrapper>
        </Container>
    );
};
