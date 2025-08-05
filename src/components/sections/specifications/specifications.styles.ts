// Dependencies
import styled from 'styled-components';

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
    justify-content: center;
    padding: 40px 24px;
    gap: 24px;
    width: 100%;
    max-width: 1360px;

    @media (min-width: 768px) {
        flex-direction: row;
        padding: 40px;
    }

    @media (min-width: 1024px) {
        padding: 80px 40px;
        gap: 80px;
    }

    @media (min-width: 1280px) {
        padding: 80px 268px;
    }
`;

export const VideoWrapper = styled.div`
    position: relative;
    width: 100%;
    height: 176px;
    border-radius: 12px;
    overflow: hidden;

    video {
        width: 100%;
        height: 100%;
        object-fit: fill;
    }

    @media (min-width: 480px) {
        height: 244px;
    }

    @media (min-width: 768px) {
        width: auto;
        height: 520px;
    }
`;

export const ListWrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
`;

export const ActionButton = styled.a`
    font-family: 'Heading Now Trial';
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;
    letter-spacing: 0.02em;
    text-align: center;
    text-transform: uppercase;
    color: #332500;
    background-color: #ffbb00;

    cursor: pointer;

    width: 100%;
    padding: 16px 40px;
    border-radius: 4px;
    line-height: 24px;

    @media (min-width: 768px) {
        width: 320px;
    }
`;
