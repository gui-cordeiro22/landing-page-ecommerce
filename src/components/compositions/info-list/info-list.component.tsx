// Dependencies
import { FunctionComponent } from 'react';

// Types
import { InfoListProps } from './info-list.types';

// Styles
import {
    Container,
    ContentWrapper,
    Subttitle,
    List,
    ListItem,
} from './info-list.styles';

export const InfoList: FunctionComponent<InfoListProps> = ({
    subtitle,
    content,
}) => {
    return (
        <Container>
            <ContentWrapper>
                <Subttitle>{subtitle}</Subttitle>

                <List>
                    {content.map(item => (
                        <ListItem key={item}>{item}</ListItem>
                    ))}
                </List>
            </ContentWrapper>
        </Container>
    );
};
