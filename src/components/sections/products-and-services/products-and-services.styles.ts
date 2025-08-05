// Dependencies
import styled from 'styled-components';

export const Container = styled.div`
    background: #1f1e1c;
    color: #ffbb00;
    display: flex;
    width: 100%;
    flex-direction: column;
    align-items: center;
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
    color: #ffbb00;
    font-size: 32px;
    font-weight: 700;
    line-height: 40px;

    @media (min-width: 768px) {
        font-size: 36px;
        line-height: 46px;
    }
`;

export const CategoryCompositionWrapper = styled.div`
    display: grid;
    grid-gap: 25px;
    grid-template-columns: 1fr;

    @media (min-width: 600px) {
        grid-template-columns: 1fr 1fr;
    }

    @media (min-width: 900px) {
        grid-template-columns: 1fr 1fr 1fr;
    }
`;
