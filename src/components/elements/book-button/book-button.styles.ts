// Dependencies
import styled, { css } from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-direction: row;
`;

type ButtonStyleProps = {
    width: number;
    hasVariant: boolean;
};

export const Button = styled.a<ButtonStyleProps>`
    font-family: 'Heading Now Trial';
    text-align: center;
    text-transform: uppercase;
    color: #332500;
    background-color: #ffbb00;

    font-family: 'Heading Now Trial';
    font-size: 16px;
    font-weight: 500;

    padding: 16px 40px;
    border-radius: 4px;
    line-height: 24px;

    ${({ width }) =>
        !!width &&
        css`
            width: ${`${width}px`};
        `}

    ${({ hasVariant }) =>
        !!hasVariant &&
        css`
            text-transform: none;
            color: #ffbb00;
            background-color: #332500;
            padding: 16px 34px;
            font-weight: 400;
            line-height: 24px;
        `}
`;
