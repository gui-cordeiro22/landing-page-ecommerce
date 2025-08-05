// Dependencies
import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    background: #fafafa;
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
    font-size: 32px;
    font-weight: 700;
    line-height: 40px;

    @media (min-width: 768px) {
        font-size: 36px;
        line-height: 46px;
    }
`;

export const ProductsCompositionWrapper = styled.div`
    display: grid;
    grid-gap: 24px;
    grid-auto-flow: column;
    justify-content: start;
    overflow: hidden;
`;

export const ButtonWrapper = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-end;
    margin-top: 24px;
    gap: 16px;
`;
