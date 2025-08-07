// Dependencies
import { FunctionComponent } from 'react';
import { Swiper } from 'swiper/react';
import { Navigation } from 'swiper/modules';

// Types
import { SliderCardsProps } from './slider-cards.types';

// Styles
import 'swiper/css';
import { CardWrapper } from './slider-cards.styles';

export const SliderCards: FunctionComponent<SliderCardsProps> = ({
    cards,
    mobileSlidePerView,
    mediumSlidePerView,
    largeSlidePerView,
}) => {
    return (
        <Swiper
            className="mySwiper"
            wrapperTag="div"
            spaceBetween={24}
            modules={[Navigation]}
            navigation={{
                prevEl: '.swiper-button-prev',
                nextEl: '.swiper-button-next',
            }}
            breakpoints={{
                360: {
                    width: window.innerWidth - 48,
                    height: window.innerHeight - 44,
                    slidesPerView: mobileSlidePerView,
                },
                768: {
                    width: window.innerWidth - 80,
                    slidesPerView: mediumSlidePerView,
                },
                1024: {
                    width: window.innerWidth - 80,
                    slidesPerView: 3,
                },
                1440: {
                    width: 1224,
                    slidesPerView: largeSlidePerView,
                },
            }}
        >
            {cards?.map((card, index) => (
                <CardWrapper key={`card-${index}`}>{card}</CardWrapper>
            ))}
        </Swiper>
    );
};
