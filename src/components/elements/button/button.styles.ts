// Dependencies
import styled, { css } from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-direction: row;
`;

type ButtonStyleProps = {
    variantColor?: string;
};

export const Button = styled.a<ButtonStyleProps>`
    font-family: 'Montserrat';
    text-align: center;
    width: 100%;
    padding: 16px 28px;
    border-radius: 4px;
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;
    color: #332500;
    background-color: #ffbb00;

    ${({ variantColor }) =>
        !!variantColor &&
        css`
            background-color: #fff1cc;
            border: 1px solid #ffbb00;
        `}

    @media (min-width: 768px) {
        width: 158px;
        padding: 16px 42px;
    }

    @media (min-width: 1440px) {
        width: 149px;
        padding: 16px 35px;
    }
`;
