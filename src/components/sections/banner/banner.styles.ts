// Dependencies
import styled from 'styled-components';

// Types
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
    background: linear-gradient(
            rgba(0, 0, 0, 0.8),
            rgba(0, 0, 0, 0.3),
            rgba(0, 0, 0, 0.8)
        ),
        url(${({ backgroundImage }) => backgroundImage});
    background-size: cover;
    background-repeat: no-repeat;
    background-position-x: center;

    @media (min-width: 768px) {
        background: linear-gradient(
                rgba(0, 0, 0, 0.8),
                rgba(0, 0, 0, 0.3),
                rgba(0, 0, 0, 0.8)
            ),
            url(${({ backgroundImage }) => backgroundImage});
        background-size: cover;
        background-repeat: no-repeat;
        background-position-x: center;
        height: 620px;
    }
`;

export const ContentWrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 100%;
    height: 100%;
    max-width: 1360px;
    padding: 25px;

    @media (min-width: 768px) {
        padding: 40px;
    }

    @media (min-width: 1280px) {
        padding: 40px 40px 50px 40px;
    }
`;

export const Header = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    width: 100%;

    @media (min-width: 481px) {
        justify-content: space-between;
    }
`;

export const BrandLogo = styled.img`
    height: 40px;

    @media (min-width: 481px) {
        height: auto;
    }
`;

export const SocialNetworksWrapper = styled.div`
    display: none;
    align-items: center;

    @media (min-width: 481px) {
        display: flex;
        flex-direction: row;
        gap: 16px;
    }

    @media (min-width: 768px) {
        gap: 24px;
    }
`;

export const SectionContentWrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    width: 100%;
    gap: 20px;

    @media (min-width: 768px) {
        gap: 25px;
    }
`;

export const TitleSectionWrapper = styled.div`
    display: flex;
    width: 100%;

    @media (min-width: 768px) {
        width: 400px;
    }

    @media (min-width: 1024px) {
        width: 600px;
    }
`;

export const Title = styled.h1`
    color: #fff;
    font-size: 32px;
    line-height: 40px;

    @media (min-width: 768px) {
        font-size: 36px;
        line-height: 46px;
        font-weight: 700;
    }
`;

export const Button = styled.a`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-decoration: none;

    border-radius: 4px;
    padding: 16px 14px;
    background: #ffbb00;
    color: #332500;
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
    width: 100%;

    @media (min-width: 768px) {
        //padding: 16px 30px;
        width: 400px;
    }
`;
