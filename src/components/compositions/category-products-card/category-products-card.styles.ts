// Dependencies
import styled from 'styled-components';

export const Card = styled.div`
    display: flex;
    align-items: flex-start;
    flex-direction: column;
    background-color: #fafafa;
    border: 1px solid #e0e0e0;
    border-radius: 4px;
    width: 100%;
    gap: 16px;
    padding: 16px;

    img {
        object-fit: contain;
        border: 0.5px solid #e0e0e0;
        background-color: #fff;
        border-radius: 3px;
        width: 100%;
        height: 280px;
    }

    @media (min-width: 768px) {
        flex-direction: row;
        align-items: flex-start;
        width: 100%;
        padding: 24px;
        gap: 40px;

        img {
            width: 200px;
            height: 224px;
        }
    }

    @media (min-width: 1440px) {
        gap: 24px;
    }
`;

export const ContentCardWrapper = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 8px;
`;

export const Title = styled.h2`
    font-size: 24px;
    font-weight: 400;
    line-height: 32px;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
`;

export const Description = styled.p`
    display: -webkit-box;
    overflow: hidden;
    text-overflow: hidden;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    font-family: 'Montserrat';
    color: #807966;
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;
`;

export const ButtonsWrapper = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    align-items: center;
    gap: 16px;
    margin-top: 16px;

    @media (min-width: 1440px) {
        gap: 24px;
    }
`;
