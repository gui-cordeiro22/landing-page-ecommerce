// Dependencies
import { FunctionComponent } from 'react';

// Types
import { CopyrightInfoProps } from './copyright-info.types';

// Styles
import {
    Container,
    Message,
    CompanyNameWrapper,
    ContentWrapper,
} from './copyright-info.styles';

export const CopyrightInfo: FunctionComponent<CopyrightInfoProps> = ({
    copyrightMessage,
    companyName,
}) => {
    return (
        <Container>
            <ContentWrapper>
                <Message>{copyrightMessage}</Message>

                <CompanyNameWrapper>{companyName}</CompanyNameWrapper>
            </ContentWrapper>
        </Container>
    );
};
