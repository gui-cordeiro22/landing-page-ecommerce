// Dependencies
import styled, { css } from 'styled-components';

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
    width: 100%;
    gap: 8px;

    ul {
        list-style: none;
    }
`;

type SubtitleStyleProps = {
    hasVariant?: boolean;
};

export const Subttitle = styled.h2<SubtitleStyleProps>`
    font-family: 'Swiss 721';
    font-size: 16px;
    font-weight: 600px;

    color: #fff;
    line-height: 24px;

    ${({ hasVariant }) =>
        !!hasVariant &&
        css`
            font-size: 24px;
            font-weight: 700px;
            line-height: 40px;
        `}
`;

export const Content = styled.p`
    color: #fff;
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;
`;
