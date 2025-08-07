// Dependencies
import { Fragment, FunctionComponent } from 'react';

// Styles
import {
    AboutOurServiceContainer,
    AboutOurServiceContentWrapper,
    AboutOurServiceItemSubjectWrapper,
    AboutOurServiceItemImage,
    AboutOurServiceItemTextWrapper,
    AboutOurServiceItemTitle,
} from './about-our-service.styles';

// Types
import {
    AboutOurServiceItemProps,
    AboutOurServiceProps,
} from './about-our-service.types';

export const AboutOurService: FunctionComponent<AboutOurServiceProps> = ({
    firstSectionCompositions,
    lastSectionCompositions,
    buttonElementComposition,
}) => {
    return (
        <AboutOurServiceContainer>
            <AboutOurServiceContentWrapper>
                {firstSectionCompositions}

                {buttonElementComposition}

                {lastSectionCompositions}
            </AboutOurServiceContentWrapper>
        </AboutOurServiceContainer>
    );
};

export const AboutOurServiceItem: FunctionComponent<
    AboutOurServiceItemProps
> = ({ contentSectionCompositions, title, imageSource, variant }) => {
    return (
        <Fragment>
            <AboutOurServiceItemSubjectWrapper variant={variant}>
                <AboutOurServiceItemImage src={imageSource} />

                <AboutOurServiceItemTextWrapper>
                    <AboutOurServiceItemTitle>{title}</AboutOurServiceItemTitle>

                    {contentSectionCompositions}
                </AboutOurServiceItemTextWrapper>
            </AboutOurServiceItemSubjectWrapper>
        </Fragment>
    );
};
