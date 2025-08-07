// Dependencies
import styled, { css } from 'styled-components';

type DotElementStyleProps = {
    isSelected: boolean;
    variant?: string;
};

export const DotElement = styled.div<DotElementStyleProps>`
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background-color: #fff;
    cursor: pointer;

    ${({ isSelected }) =>
        !!isSelected &&
        css`
            background-color: #ffbb00;
        `}

    ${({ variant }) =>
        !!variant &&
        css`
            background-color: #ffbb00;
        `}

    ${({ isSelected, variant }) =>
        !!isSelected &&
        !!variant &&
        css`
            background-color: #332500;
            transition: background-color 0.5s;
        `}
`;
