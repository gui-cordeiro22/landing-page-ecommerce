// Dependencies
import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    background: #fff;
    width: 100%;
`;

export const ContentWrapper = styled.div`
    display: flex;
    flex-direction: column;
    padding: 25px;
    width: 100%;
    max-width: 1360px;
    gap: 25px;

    @media (min-width: 480px) {
        padding: 25px;
        display: grid;
        grid-template-columns: 30% 70%;
        grid-template-areas:
            'headline headline'
            'networks contactInfo'
            'location location';
    }

    @media (min-width: 768px) {
        padding: 40px;
        display: grid;
        grid-template-columns: 40% 60%;
        grid-template-areas:
            'headline headline'
            'networks contactInfo'
            'location location';
    }

    @media (min-width: 1024px) {
        display: grid;
        grid-template-columns: 4fr 3fr;
        grid-template-areas:
            'headline contactInfo'
            'networks location';
    }

    @media (min-width: 1280px) {
        padding: 50px 40px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        grid-template-areas:
            'headline contactInfo'
            'networks location';
    }
`;

export const Title = styled.h3`
    font-size: 20px;
    font-weight: 400;
    line-height: 30px;

    @media (min-width: 768px) {
        font-size: 22px;
        line-height: 36px;
    }

    @media (min-width: 1024px) {
        font-size: 24px;
        line-height: 40px;
    }
`;

export const Headline = styled.p`
    font-size: 20px;
    font-weight: 400;
    line-height: 36px;
    grid-area: headline;
    width: 100%;
    margin-bottom: 0px;

    @media (min-width: 480px) {
        margin-bottom: 10px;
    }

    @media (min-width: 768px) {
        font-size: 24px;
        line-height: 40px;
        margin-bottom: 15px;
    }

    @media (min-width: 1024px) {
        font-size: 24px;
        line-height: 40px;
        max-width: 480px;
        margin-bottom: 0px;
    }
`;

export const NetworksInfoWrapper = styled.div`
    grid-area: networks;

    @media (min-width: 1024px) {
        margin-top: 20px;
    }

    @media (min-width: 1280px) {
        margin-top: 30px;
    }
`;

export const NetworksIconsWrapper = styled.div`
    display: flex;
    gap: 16px;
    margin-top: 8px;

    @media (min-width: 1024px) {
        margin-top: 12px;
    }
`;

export const ContactInfo = styled.div`
    grid-area: contactInfo;
`;

export const ContactInfoCompositionWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 24px;

    @media (min-width: 480px) {
        flex-direction: row;
        gap: 22px;
        margin-top: 8px;
    }

    @media (min-width: 1024px) {
        flex-direction: row;
        gap: 36px;
        margin-top: 12px;
    }
`;

export const CompanyInfoWrapper = styled.div`
    margin-top: 0px;
    grid-area: location;

    @media (min-width: 480px) {
        margin-top: 10px;
    }

    @media (min-width: 768px) {
        margin-top: 15px;
    }
`;

export const LocationTitleWrapper = styled.div``;

export const LocationContentWrapper = styled.div`
    width: 100%;

    @media (min-width: 768px) {
        margin-top: 8px;
    }

    @media (min-width: 1024px) {
        margin-top: 12px;
    }
`;

export const Address = styled.p`
    font-size: 16px;
    font-weight: 400;
    line-height: 30px;
`;

export const LinkContent = styled.a`
    display: inline-flex;
    font-size: 16px;
    font-weight: 500;
    line-height: 22px;
    color: #0094ff;
    cursor: pointer;
    margin-top: 24px;
    margin-top: 8px;
`;

export const WhatsappButtonWrapper = styled.div`
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 3;

    @media (min-width: 1280px) {
        bottom: 30px;
        right: 30px;
    }
`;
