// Dependencies
import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: #fafafa;
    width: 100%;
`;

export const ContentWrapper = styled.div`
    display: flex;
    flex-direction: column;
    padding: 40px 24px;
    max-width: 1440px;
    width: 100%;

    @media (min-width: 768px) {
        padding: 80px 40px;
    }

    @media (min-width: 1440px) {
        padding: 120px 108px;
    }
`;

export const Title = styled.h1`
    font-size: 32px;
    font-weight: 700;
    line-height: 40px;
    margin-bottom: 24px;

    @media (min-width: 768px) {
        font-size: 36px;
        line-height: 56px;
        margin-bottom: 40px;
    }
`;

export const CardsCompositionWrapper = styled.div`
    display: grid;
    grid-gap: 24px;
    grid-auto-flow: column;
    overflow: hidden;
`;

export const ButtonCompositionWrapper = styled.div`
    display: none;

    @media (min-width: 1440px) {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: flex-end;
        gap: 16px;
        margin-top: 24px;
    }
`;
