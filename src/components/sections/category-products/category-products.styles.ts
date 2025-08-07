// Dependencies
import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: #fff;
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

export const BreadcrumbCompositionWrapper = styled.div`
    display: none;

    @media (min-width: 768px) {
        display: flex;
    }
`;

export const BackButtonMenu = styled.a`
    display: flex;
    width: fit-content;
    text-decoration: none;
    color: #000000;
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;

    @media (min-width: 768px) {
        display: none;
    }
`;

export const ProductsWrapper = styled.div`
    display: grid;
    grid-template-columns: 100%;
    gap: 24px;

    @media (min-width: 1024px) {
        grid-template-columns: 1fr 1fr;
    }
`;

export const Title = styled.h1`
    font-size: 32px;
    font-weight: 700;
    line-height: 40px;

    @media (min-width: 1024px) {
        font-size: 36px;
        font-weight: 700;
        line-height: 56px;
    }
`;
export const Description = styled.p`
    font-size: 16px;
    font-weight: 400;
    line-height: 26px;
    margin-bottom: 20px;

    @media (min-width: 1024px) {
        font-size: 20px;
        line-height: 36px;
        margin-bottom: 30px;
    }
`;
