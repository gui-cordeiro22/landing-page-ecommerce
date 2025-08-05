// Dependencies
import { FunctionComponent } from 'react';
import { Swiper } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

// Styles
import 'swiper/css';
import {
    Container,
    ContentWrapper,
    ImageWrapper,
    Image,
    Title,
    Content,
    SubjectWrapper,
} from './service-image-carousel.styles';

// Types
import { ServiceImageCarouselProps } from './service-image-carousel.types';

export const ServiceImageCarousel: FunctionComponent<
    ServiceImageCarouselProps
> = ({ images, title, content }) => {
    const windowWidth = window.innerWidth;

    return (
        <Container>
            <ContentWrapper>
                <Swiper
                    modules={[Autoplay]}
                    autoplay={{
                        delay: 6000,
                        disableOnInteraction: false,
                    }}
                    style={{
                        width: windowWidth,
                    }}
                    loop
                    className="mySwiper2"
                    breakpoints={{
                        320: {
                            height: 162,
                            slidesPerView: 1,
                        },
                        480: {
                            height: 216,
                        },
                        768: {
                            slidesPerView: 1,
                            height: 345,
                        },
                        1024: {
                            height: 460,
                        },
                        1280: {
                            slidesPerView: 1,
                            height: 576,
                        },
                    }}
                >
                    {images.map(image => (
                        <ImageWrapper key={image}>
                            <Image src={image} />
                        </ImageWrapper>
                    ))}
                </Swiper>
            </ContentWrapper>

            <SubjectWrapper>
                <Title>{title}</Title>

                {content.map(contentValue => (
                    <Content key={contentValue}>{contentValue}</Content>
                ))}
            </SubjectWrapper>
        </Container>
    );
};
