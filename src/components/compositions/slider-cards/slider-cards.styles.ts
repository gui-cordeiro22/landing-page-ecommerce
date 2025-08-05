// Dependencies
import styled from 'styled-components';
import { SwiperSlide } from 'swiper/react';

export const CardWrapper = styled(SwiperSlide)`
    display: flex;
    width: 228px;

    @media (min-width: 768px) {
        width: 288px;
    }

    @media (min-width: 1440px) {
        width: 288px;
    }
`;
