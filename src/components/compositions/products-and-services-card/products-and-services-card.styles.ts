// Dependencies
import styled from 'styled-components';

export const DescriptionWrapper = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    position: relative;
    width: 100%;

    @media (min-width: 1024px) {
        display: none;
        gap: 24px;
    }
`;

export const ContentCardWrapper = styled.div`
    position: absolute;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: flex-start;
    background: #332c1a;
    color: #ebe4d8;
    width: 100%;
    bottom: 0;
    z-index: 2;
    padding: 18px;

    img {
        position: absolute;
        right: 14px;
        top: -14px;
        width: 28px;
        height: 28px;
    }

    @media (min-width: 1024px) {
        gap: 8px;

        img {
            display: none;
            position: static;
            width: 32px;
            height: 32px;
        }
    }
`;

export const Container = styled.a`
    position: relative;
    height: 290px;
    cursor: pointer;
    width: 100%;

    @media (min-width: 1024px) {
        &:hover {
            ${ContentCardWrapper} {
                background: #4d4227;
                align-items: flex-end;

                ${DescriptionWrapper} {
                    display: flex;
                    flex-direction: row;
                    justify-content: space-between;
                    align-items: center;
                    width: calc(100% - 40px);
                    padding-right: 10px;
                }

                img {
                    display: block;
                }
            }
        }
    }
`;

export const BackgroundImage = styled.div`
    width: 100%;
    height: 100%;
    background-size: cover;
    background-repeat: no-repeat;
    background-position-x: center;
`;

export const Description = styled.p`
    font-size: 14px;
    font-weight: 500;
    line-height: 18px;
    color: #ccc;

    @media (min-width: 1024px) {
        font-size: 16px;
        font-weight: 500;
        line-height: 24px;
    }
`;

export const Title = styled.h3`
    width: 100%;
    font-size: 20px;
    font-weight: 600;
    line-height: 18px;
    margin-bottom: 10px;

    @media (min-width: 1024px) {
        font-size: 22px;
        line-height: 22px;
        margin-bottom: 0px;
    }
`;
