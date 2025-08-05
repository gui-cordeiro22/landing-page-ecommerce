// Dependencies
import { FunctionComponent } from 'react';

// Types
import { OtherCategoriesProps } from './other-categories.types';

// Styles
import {
    Container,
    ContentWrapper,
    Title,
    CardsCompositionWrapper,
    ButtonCompositionWrapper,
} from './other-categories.styles';

export const OtherCategories: FunctionComponent<OtherCategoriesProps> = ({
    title,
    cardsComposition,
    buttonsComposition,
}) => {
    return (
        <Container>
            <ContentWrapper>
                <Title>{title}</Title>

                <CardsCompositionWrapper>
                    {cardsComposition}
                </CardsCompositionWrapper>

                <ButtonCompositionWrapper>
                    {buttonsComposition}
                </ButtonCompositionWrapper>
            </ContentWrapper>
        </Container>
    );
};
