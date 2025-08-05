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
    align-items: center;
    flex-direction: column;
    justify-content: space-between;
    padding: 25px;
    width: 100%;
    max-width: 1360px;
    gap: 10px;

    @media (min-width: 480px) {
        flex-direction: row;
        gap: 30px;
    }

    @media (min-width: 768px) {
        flex-direction: row;
        padding: 30px 40px;
    }

    @media (min-width: 1280px) {
        flex-direction: row;
        padding: 30px 40px;
    }
`;

export const Message = styled.p`
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
    color: #332500;
`;

export const CompanyNameWrapper = styled.p`
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
    color: #332500;
`;
