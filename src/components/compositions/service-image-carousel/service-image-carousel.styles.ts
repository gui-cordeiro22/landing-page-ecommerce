// Dependencies
import { SwiperSlide } from 'swiper/react';
import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: #000;
    width: 100%;
`;

export const ContentWrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    overflow: hidden;
    width: 100%;
    max-width: 1920px;
    height: 162px;
    margin-bottom: 16px;

    .swiper {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }

    .swiper-vertical > .swiper-wrapper {
        align-items: center;
        justify-content: center;
    }

    @media (min-width: 480px) {
        height: 216px;
    }

    @media (min-width: 768px) {
        height: 345px;
        margin-bottom: 0;
    }

    @media (min-width: 1024px) {
        height: 460px;
    }

    @media (min-width: 1280px) {
        height: 576px;
    }
`;

export const ImageWrapper = styled(SwiperSlide)`
    display: flex !important;
    align-items: center;
    justify-content: center;
    width: 100%;
`;

export const Image = styled.img`
    cursor: pointer;
    object-fit: cover;
    width: 100%;
    height: 100%;
`;

export const SubjectWrapper = styled.div`
    display: flex;
    flex-direction: column;
    text-align: center;
    gap: 24px;
    padding: 40px 24px;
    max-width: 1440px;

    @media (min-width: 480px) {
        padding: 32px 24px;
        gap: 40px;
    }

    @media (min-width: 768px) {
        padding: 40px;
    }

    @media (min-width: 1024px) {
        padding: 48px 40px;
    }

    @media (min-width: 1280px) {
        padding: 48px 172px;
    }
`;

export const Title = styled.h2`
    font-family: 'Heading Now Trial';
    text-transform: uppercase;
    font-size: 24px;
    font-weight: 500;
    line-height: 32px;
    color: #fff;

    @media (min-width: 480px) {
        font-size: 32px;
        line-height: 40px;
    }
`;

export const Content = styled.p`
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;
    color: #fff;
`;
