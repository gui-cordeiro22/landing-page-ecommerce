// Dependencies
import styled from 'styled-components';

type CardStyleProps = {
    backgroundImage: string;
};

export const Card = styled.a<CardStyleProps>`
    display: flex;
    flex-direction: row;
    align-items: flex-end;
    background-image: url(${({ backgroundImage }) => backgroundImage});
    background-repeat: no-repeat;
    background-size: cover;
    width: 310px;
    height: 184px;
    padding: 24px;
    border-radius: 4px;
    cursor: pointer;

    @media (min-width: 768px) {
        width: 268px;
        height: 194px;
    }

    @media (min-width: 1440px) {
        width: 392px;
        height: 258px;
    }
`;

export const ContentWrapper = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    gap: 8px;
`;

export const ProductName = styled.h3`
    font-size: 16px;
    font-weight: 600;
    line-height: 24px;
    overflow: hidden;
    text-overflow: ellipsis;
    color: #ffbb00;

    @media (min-width: 1440px) {
        font-size: 24px;
        font-weight: 700;
        line-height: 40px;
    }
`;

export const Icon = styled.img`
    width: 24px;

    @media (min-width: 1440px) {
        width: 40px;
    }
`;
