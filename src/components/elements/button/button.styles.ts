// Dependencies
import styled, { css } from 'styled-components';

// Types
import { ButtonVariant } from './button.types';

export const Container = styled.div`
    display: flex;
    flex-direction: row;
    width: 100%;
`;

type ButtonStyleProps = {
    variantColor?: ButtonVariant;
};

export const ButtonElement = styled.a<ButtonStyleProps>`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    text-align: center;

    font-family: 'Montserrat';
    width: 100%;
    padding: 16px 28px;
    border-radius: 4px;
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;

    cursor: pointer;

    @media (min-width: 768px) {
        width: 158px;
        padding: 16px 42px;
    }

    @media (min-width: 1440px) {
        width: 149px;
        padding: 16px 35px;
    }

    ${({ variantColor }) =>
        variantColor === 'light' &&
        css`
            color: #332500;
            background-color: #fff1cc;
            border: 1px solid #ffbb00;
        `}

    ${({ variantColor }) =>
        variantColor === 'dark' &&
        css`
            color: #332500;
            background-color: #ffbb00;
        `}

    ${({ variantColor }) =>
        variantColor === 'cta' &&
        css`
            background: #ffbb00;
            color: #332500;
            width: 100%;

            @media (min-width: 768px) {
                width: 400px;
            }
        `}
`;
