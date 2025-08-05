// Dependencies
import { FunctionComponent } from 'react';

// Styles
import {
    Container,
    ContentWrapper,
    SubjectWrapper,
    Image,
    TextWrapper,
    Title,
    Content,
} from './about-our-service.styles';

// Types
import { AboutOurServiceProps } from './about-our-service.types';

export const AboutOurService: FunctionComponent<AboutOurServiceProps> = ({
    title,
    firstSectionContent,
    lastSectionContent,
    firstImage,
    secondImage,
    isImageBefore,
    buttonElementComposition,
}) => {
    return (
        <Container>
            <ContentWrapper>
                <SubjectWrapper isBefore={isImageBefore}>
                    <Image src={firstImage} />

                    <TextWrapper>
                        <Title>{title}</Title>

                        {firstSectionContent.map(contentValue => (
                            <Content>{contentValue}</Content>
                        ))}
                    </TextWrapper>
                </SubjectWrapper>

                {buttonElementComposition}

                <SubjectWrapper isBefore={!isImageBefore}>
                    <Image src={secondImage} />

                    <TextWrapper>
                        <Title>{title}</Title>

                        {lastSectionContent.map(contentValue => (
                            <Content>{contentValue}</Content>
                        ))}
                    </TextWrapper>
                </SubjectWrapper>
            </ContentWrapper>
        </Container>
    );
};
