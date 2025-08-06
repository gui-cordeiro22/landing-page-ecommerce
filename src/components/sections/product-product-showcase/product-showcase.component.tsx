// Dependencies
import { FunctionComponent } from 'react';

// Types
import { ProductShowcaseProps } from './product-showcase.types';

// Styles
import {
    Container,
    ContentWrapper,
    ProductWrapper,
    ProductInfo,
    NameWrapper,
    Name,
    Details,
    DetailsWrapper,
    ActionButtonWrapper,
    MobileDetails,
    ImageCarouselWrapper,
    BreadcrumbWrapper,
    MobileBreadcrumb,
    MobileButtonWrapper,
} from './product-showcase.styles';

export const ProductShowcase: FunctionComponent<ProductShowcaseProps> = ({
    breadcrumb,
    imageCarousel,
    name,
    powerDetail,
    details,
    mobileDetails,
    productCategory,
    actionButton,
    mobileActionButton,
}) => {
    return (
        <Container>
            <ContentWrapper>
                <BreadcrumbWrapper>{breadcrumb}</BreadcrumbWrapper>

                <MobileBreadcrumb href={`/${productCategory}`}>
                    voltar
                </MobileBreadcrumb>

                <ProductWrapper>
                    <ImageCarouselWrapper>{imageCarousel}</ImageCarouselWrapper>

                    <ProductInfo>
                        <NameWrapper>
                            <Name>{name}</Name>

                            {powerDetail}
                        </NameWrapper>

                        <DetailsWrapper>
                            {details.map(detail => (
                                <Details key={detail}>{detail}</Details>
                            ))}

                            <MobileDetails>{mobileDetails}</MobileDetails>

                            <ActionButtonWrapper>
                                {actionButton}
                            </ActionButtonWrapper>

                            {/* <MobileButtonWrapper>
                                {mobileActionButton}
                            </MobileButtonWrapper> */}
                        </DetailsWrapper>
                    </ProductInfo>
                </ProductWrapper>
            </ContentWrapper>
        </Container>
    );
};
