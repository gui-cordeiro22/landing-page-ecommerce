// Dependencies
import styled, { css } from 'styled-components';

export const AboutOurServiceContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: #000;
    width: 100%;
`;

export const AboutOurServiceContentWrapper = styled.div`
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

type AboutOurServiceItemSubjectWrapperStyleProps = {
    variant: 'initial' | 'final';
};

export const AboutOurServiceItemSubjectWrapper = styled.div<AboutOurServiceItemSubjectWrapperStyleProps>`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 100%;
    gap: 40px;

    @media (min-width: 1024px) {
        ${({ variant }) =>
            variant === 'initial' &&
            css`
                flex-direction: row;
            `}

        ${({ variant }) =>
            variant === 'final' &&
            css`
                flex-direction: row-reverse;
            `}
    }
`;

export const AboutOurServiceItemTextWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 40px;
`;

export const AboutOurServiceItemTitle = styled.h3`
    font-family: 'Swiss 721';
    font-size: 32px;
    font-weight: 700;

    color: #fff;
    line-height: 40px;
`;

export const AboutOurServiceItemImage = styled.img`
    width: 100%;
    border-radius: 4px;

    @media (min-width: 1024px) {
        width: 460px;

        @media (min-width: 1280px) {
            width: 544px;
        }
    }
`;
