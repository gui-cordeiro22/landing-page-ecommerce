// Dependencies
import styled from 'styled-components';
import { SwiperSlide } from 'swiper/react';

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
`;

export const ContentWrapper = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    overflow: hidden;
    border: 1px solid #e0e0e0;
    border-radius: 4px;
    width: 100%;
    max-width: 1440px;
    height: 583px;
    margin-bottom: 16px;

    .swiper {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .swiper-vertical > .swiper-wrapper {
        align-items: center;
        justify-content: center;
        padding: 16px;
    }

    @media (min-width: 768px) {
        margin-bottom: 0;
    }
`;

export const CaretIcon = styled.img`
    width: 16.5px;
    height: 9px;
    cursor: pointer;
`;

export const ImageWrapper = styled(SwiperSlide)`
    display: flex !important;
    align-items: center;
    justify-content: center;
    background-color: #fff;
    width: 100%;
`;

export const Image = styled.img`
    object-fit: contain;
    width: 100%;
    height: 100%;
`;

export const Aside = styled.aside`
    display: none;

    @media (min-width: 768px) {
        display: flex;
        flex-direction: column;
        align-items: center;
        background-color: #fafafa;
        width: fit-content;
        height: 100%;
        padding: 16px;
    }
`;

export const SecondaryImage = styled(SwiperSlide)`
    display: flex !important;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border: 1px solid #e0e0e0;
    border-radius: 4px;
    width: 88px !important;
    height: 88px !important;
    cursor: pointer;

    img {
        width: 100%;
        height: 100%;
    }
`;

export const MobileCarouselDotsWrapper = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 16px;

    button {
        background-color: transparent;
    }

    @media (min-width: 768px) {
        display: none;
    }
`;

export const NavIcon = styled.img`
    cursor: pointer;
`;
