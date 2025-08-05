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
    align-items: flex-start;
    padding: 38px 24px 29px 24px;
    width: 100%;
    gap: 40px;
    max-width: 1440px;

    @media (min-width: 768px) {
        padding: 45px 40px 40px;
    }

    @media (min-width: 1440px) {
        padding: 80px 108px 127px;
    }
`;

export const Divider = styled.div`
    width: 100%;
    border-top: 1px solid #e0e0e0;
`;

export const Title = styled.h1`
    font-size: 24px;
    font-weight: 400;
    line-height: 40px;
`;
