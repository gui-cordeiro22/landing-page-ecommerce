// Dependencies
import styled, { css } from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: #000;
    width: 100%;
`;

export const ContentWrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 40px 24px;
    width: 100%;
    max-width: 1360px;
    gap: 40px;

    @media (min-width: 768px) {
        padding: 40px;
        gap: 64px;
    }

    @media (min-width: 1024px) {
        padding: 80px 40px;
    }

    @media (min-width: 1280px) {
        padding: 80px 76px;
    }
`;

type SubjectWrapperStyleProps = {
    isBefore: boolean;
};

export const SubjectWrapper = styled.div<SubjectWrapperStyleProps>`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 100%;
    gap: 40px;

    @media (min-width: 1024px) {
        flex-direction: row;

        ${({ isBefore }) =>
            !isBefore &&
            css`
                flex-direction: row-reverse;
            `}
    }
`;

export const TextWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 40px;
`;

export const Title = styled.h3`
    font-family: 'Swiss 721';
    font-size: 32px;
    font-weight: 700;

    color: #fff;
    line-height: 40px;
`;

export const Content = styled.p`
    font-family: 'Montserrat';
    color: #fff;
    font-size: 16px;
    font-weight: 600;
    line-height: 24px;
`;

export const Image = styled.img`
    width: 100%;
    border-radius: 4px;

    @media (min-width: 1024px) {
        width: 460px;

        @media (min-width: 1280px) {
            width: 544px;
        }
    }
`;
