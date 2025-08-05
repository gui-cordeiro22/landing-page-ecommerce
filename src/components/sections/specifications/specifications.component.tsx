// Dependencies
import { FunctionComponent } from 'react';

// Styles
import {
    Container,
    ContentWrapper,
    ListWrapper,
    ActionButton,
    VideoWrapper,
} from './specifications.styles';

// Types
import { SpecificationsProps } from './specifications.types';

export const Specifications: FunctionComponent<SpecificationsProps> = ({
    video,
    specificationsListElement,
    titleButton,
    url,
}) => {
    return (
        <Container>
            <ContentWrapper>
                <VideoWrapper>
                    <video src={video} autoPlay muted loop />
                </VideoWrapper>

                <ListWrapper>
                    {specificationsListElement}

                    <ActionButton href={url}>{titleButton}</ActionButton>
                </ListWrapper>
            </ContentWrapper>
        </Container>
    );
};
