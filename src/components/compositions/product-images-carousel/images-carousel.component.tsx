// Dependencies
import { FunctionComponent, useCallback, useState } from 'react';
import { Swiper } from 'swiper/react';

// Components
import { PaginationDot } from '../pagination-dot';

// Types
import { ImagesCarouselProps } from './images-carousel.types';

// Styles
import {
    Aside,
    CaretIcon,
    Container,
    ContentWrapper,
    Image,
    ImageWrapper,
    MobileCarouselDotsWrapper,
    NavIcon,
    SecondaryImage,
} from './images-carousel.styles';

export const ImagesCarousel: FunctionComponent<ImagesCarouselProps> = ({
    thumbnails,
    upIcon,
    downIcon,
    leftIcon,
    rightIcon,
}) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const handlePrevious = () => {
        setCurrentIndex(
            prevIndex =>
                (prevIndex - 1 + thumbnails.length) % thumbnails.length,
        );
    };

    const handleNext = useCallback(() => {
        setCurrentIndex(prevIndex => (prevIndex + 1) % thumbnails.length);
    }, [thumbnails.length]);

    const handleThumbnailClick = (index: number) => {
        setCurrentIndex(index);
    };

    return (
        <Container>
            <ContentWrapper>
                <Aside>
                    <CaretIcon src={upIcon} onClick={handlePrevious} />
                    <Swiper
                        style={{
                            width: 'fit-content',
                            height: '100%',
                        }}
                        className="mySwiper"
                        spaceBetween={12}
                        direction="vertical"
                        breakpoints={{
                            768: {
                                width: window.innerWidth - 64,
                                slidesPerView: 4,
                            },
                            1440: {
                                slidesPerView: 4,
                            },
                        }}
                    >
                        {thumbnails.map((thumbnail, index) => (
                            <SecondaryImage
                                key={thumbnail}
                                onClick={() => handleThumbnailClick(index)}
                            >
                                <img src={thumbnail} />
                            </SecondaryImage>
                        ))}
                    </Swiper>
                    <CaretIcon src={downIcon} onClick={handleNext} />
                </Aside>

                <Swiper
                    style={{
                        width: 583,
                        height: 583,
                    }}
                    loop
                    className="mySwiper2"
                    breakpoints={{
                        360: {
                            width: window.innerWidth - 48,
                            height: 312,
                        },
                        768: {
                            slidesPerView: 1,
                        },
                        1440: {
                            slidesPerView: 1,
                        },
                    }}
                >
                    <ImageWrapper>
                        <Image src={thumbnails[currentIndex]} />
                    </ImageWrapper>
                </Swiper>
            </ContentWrapper>

            <MobileCarouselDotsWrapper>
                <NavIcon src={leftIcon} onClick={handlePrevious} />

                {thumbnails.map((_, index) => (
                    <PaginationDot
                        key={index}
                        isSelected={index === currentIndex}
                        handleClick={() => handleThumbnailClick(index)}
                        variant="dark"
                    />
                ))}

                <NavIcon src={rightIcon} onClick={handleNext} />
            </MobileCarouselDotsWrapper>
        </Container>
    );
};
