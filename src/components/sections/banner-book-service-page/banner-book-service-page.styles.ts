// Dependencies
import styled from 'styled-components';

type ContainerStyleProps = {
    backgroundImage: string;
};

export const Container = styled.div<ContainerStyleProps>`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    height: 540px;
    color: #ffbb00;
    background: linear-gradient(0deg, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)),
        linear-gradient(180deg, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0) 50%),
        url(${({ backgroundImage }) => backgroundImage});
    background-size: cover;
    background-repeat: no-repeat;
    background-position-x: center;

    @media (min-width: 768px) {
        height: 620px;
    }
`;

export const ContentWrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    height: 100%;
    max-width: 1360px;
    padding: 24px;

    @media (min-width: 768px) {
        justify-content: flex-start;
        padding: 56px 40px;
    }

    @media (min-width: 1280px) {
        padding: 60px 76px;
    }
`;

export const Header = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    width: 100%;

    @media (min-width: 481px) {
        justify-content: space-between;
    }
`;

export const Logo = styled.img`
    display: none;

    @media (min-width: 480px) {
        display: flex;
        height: auto;
    }
`;

export const MobileLogo = styled.img`
    display: flex;

    @media (min-width: 480px) {
        display: none;
    }
`;

export const SocialNetworksWrapper = styled.div`
    display: flex;
    align-items: center;
    flex-direction: row;
    gap: 24px;
`;

export const HeadlineWrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 20px;

    @media (min-width: 1280px) {
        gap: 24px;
    }
`;

export const TitleSectionWrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    padding-top: 44px;

    @media (min-width: 480px) {
        padding-top: 92px;
    }

    @media (min-width: 768px) {
        padding-top: 84px;
    }

    @media (min-width: 1024px) {
        padding-top: 58px;
    }

    @media (min-width: 1280px) {
        padding-top: 88px;
    }
`;

export const Title = styled.h1`
    font-family: 'Heading Now Trial';
    text-transform: uppercase;
    color: #fff;
    font-size: 20px;
    line-height: 32px;
    font-weight: 500;

    @media (min-width: 480px) {
        font-size: 24px;
    }

    @media (min-width: 1024px) {
        font-size: 32px;
        line-height: 48px;
        font-weight: 500;
    }

    @media (min-width: 1280px) {
        font-size: 40px;
        line-height: 56px;
    }
`;

export const ButtonsWrapper = styled.div`
    display: flex;
    justify-content: center;
    align-items: flex-end;
    width: 100%;
`;
