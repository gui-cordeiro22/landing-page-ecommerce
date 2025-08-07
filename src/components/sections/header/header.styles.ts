// Dependencies
import styled from 'styled-components';

type ContainerStyleProps = {
    backgroundImage: string;
};

export const Container = styled.div<ContainerStyleProps>`
    display: flex;
    position: sticky;
    top: 0;
    z-index: 3;
    flex-direction: column;
    align-items: center;
    background-image: none;
    background-color: #1f1e1c;
    width: 100%;

    @media (min-width: 768px) {
        position: static;
        background-image: url(${({ backgroundImage }) => backgroundImage});
        background-size: cover;
        background-repeat: no-repeat;
        background-position: top center;
    }
`;

export const ContentWrapper = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 16px 24px;
    width: 100%;
    max-width: 1440px;
    height: 100%;

    @media (min-width: 768px) {
        padding: 56px 40px;
    }

    @media (min-width: 1440px) {
        padding: 60px 108px;
    }
`;

export const SocialNetworksWrapper = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 24px;

    img {
        cursor: pointer;
    }

    @media (min-width: 768px) {
        gap: 16px;
    }

    @media (min-width: 1440px) {
        gap: 24px;
    }
`;
