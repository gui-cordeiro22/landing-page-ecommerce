// Dependencies
import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    background: #ffbb00;
    width: 100%;
`;

export const ContentWrapper = styled.div`
    display: flex;
    flex-direction: column;
    padding: 25px;
    width: 100%;
    max-width: 1360px;
    gap: 25px;

    @media (min-width: 768px) {
        padding: 40px;
    }

    @media (min-width: 1280px) {
        padding: 50px 40px;
        gap: 30px;
    }
`;

export const Title = styled.h2`
    font-size: 14px;
    font-weight: 600;
    line-height: 20px;

    @media (min-width: 768px) {
        font-size: 16px;
        line-height: 22px;
    }
`;

export const Headline = styled.h3`
    font-size: 26px;
    font-weight: 700;
    line-height: 38px;

    @media (min-width: 768px) {
        font-size: 32px;
        line-height: 44px;
    }
`;

export const HistoryContentText = styled.p`
    font-size: 18px;
    font-weight: 500;
    line-height: 30px;

    @media (min-width: 768px) {
        font-size: 20px;
        line-height: 30px;
    }
`;
