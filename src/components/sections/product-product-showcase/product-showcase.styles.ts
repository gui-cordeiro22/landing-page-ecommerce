// Dependencies
import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
`;

export const ContentWrapper = styled.div`
    display: flex;
    flex-direction: column;
    padding: 24px 24px 38px 24px;
    max-width: 1440px;
    width: 100%;
    gap: 40px;

    @media (min-width: 768px) {
        padding: 40px 40px 45px 40px;
    }

    @media (min-width: 1440px) {
        padding: 44px 108px 80px;
    }
`;

export const BreadcrumbWrapper = styled.div`
    display: none;

    @media (min-width: 768px) {
        display: flex;
    }
`;

export const MobileBreadcrumb = styled.a`
    display: flex;
    width: fit-content;
    font-size: 14px;
    font-weight: 600;
    line-height: 24px;
    color: #000000;

    @media (min-width: 768px) {
        display: none;
    }
`;

export const ProductWrapper = styled.div`
    display: flex;
    flex-direction: column;

    @media (min-width: 768px) {
        gap: 24px;
        align-items: flex-start;
    }

    @media (min-width: 1440px) {
        flex-direction: row;
        align-items: flex-start;
        justify-content: space-between;
    }
`;

export const ImageCarouselWrapper = styled.div`
    display: flex;
    flex-direction: column;
    text-align: center;
    width: 100%;

    @media (min-width: 768px) {
        width: 704px;
    }
`;

export const ProductInfo = styled.div`
    display: flex;
    flex-direction: column;
    gap: 40px;

    @media (min-width: 1440px) {
        width: 392px;
    }
`;

export const NameWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 16px;
`;

export const Name = styled.h1`
    font-size: 36px;
    font-weight: 700;
    line-height: 56px;
    color: #332500;
`;

export const DetailsWrapper = styled.div`
    display: flex;
    flex-direction: column;
    position: relative;

    @media (min-width: 768px) {
        flex-direction: row;
        align-items: center;
        justify-content: flex-start;
        gap: 24px;
    }

    @media (min-width: 1440px) {
        flex-direction: column;
        align-items: flex-start;
        gap: 0;
    }
`;

export const Details = styled.p`
    display: flex;
    font-size: 24px;
    font-weight: 400;
    line-height: 40px;

    @media (min-width: 768px) {
        display: none;
    }

    @media (min-width: 1440px) {
        display: flex;
    }
`;

export const MobileDetails = styled.p`
    display: none;

    @media (min-width: 768px) {
        display: flex;
        font-size: 24px;
        font-weight: 400;
        line-height: 40px;
    }

    @media (min-width: 1440px) {
        display: none;
    }
`;

export const ActionButtonWrapper = styled.div`
    margin-top: 24px;

    @media (min-width: 768px) {
        margin-top: 0;
    }

    @media (min-width: 1440px) {
        margin-top: 40px;
    }
`;

export const MobileButtonWrapper = styled.div`
    display: flex;
    //position: fixed;
    z-index: 2;
    top: 76px;
    right: 0;
    left: 0;

    @media (min-width: 768px) {
        display: none;
    }
`;
