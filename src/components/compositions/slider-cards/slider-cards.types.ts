// Dependencies
import { ReactNode } from 'react';

export type SliderCardsData = {
    mobileSlidePerView: number;
    mediumSlidePerView: number;
    largeSlidePerView: number;
};

export type SliderCardsElements = {
    cards?: ReactNode[];
};

export type SliderCardsProps = SliderCardsData & SliderCardsElements;
