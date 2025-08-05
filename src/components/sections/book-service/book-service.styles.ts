// Dependencies
import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: #ffbb00;
    width: 100%;

    @media (min-width: 768px) {
        background-color: #fff;
    }
`;

export const ContentWrapper = styled.div`
    display: flex;
    flex-direction: column;
    padding: 40px;
    width: 100%;
    max-width: 1360px;

    @media (min-width: 1024px) {
        padding: 80px 40px;
    }

    @media (min-width: 1280px) {
        padding: 80px 76px;
    }
`;

export const Content = styled.div`
    display: flex;
    flex-direction: column;
    text-align: center;
    align-items: center;
    justify-content: center;
    background-color: #ffbb00;
    border-radius: 4px;
    padding: 40px 0;
    gap: 40px;

    @media (min-width: 768px) {
        gap: 24px;
    }
`;

export const Title = styled.h3`
    font-family: 'Swiss 721';
    font-size: 24px;
    font-weight: 700;
    line-height: 40px;
`;
