// Dependencies
import { FunctionComponent, useEffect, useState } from 'react';

// Styles
import { Container, Slider } from './banner-slider.styles';

// Types
import { BannerSliderProps } from './banner-slider.types';

export const BannerSlider: FunctionComponent<BannerSliderProps> = ({
    slides,
}) => {
    const banners = [...(slides ?? [])];

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setCurrentIndex(prevIndex => (prevIndex + 1) % banners.length);
        }, 5000);

        return () => clearInterval(intervalId);
    }, [banners.length]);
    return (
        <Container>
            <Slider>{banners[currentIndex]}</Slider>
        </Container>
    );
};
