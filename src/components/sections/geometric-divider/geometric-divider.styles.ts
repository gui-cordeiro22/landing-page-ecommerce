// Dependencies
import styled from 'styled-components';

type BackgroundImageProps = {
    src?: string;
};

export const Container = styled.div<BackgroundImageProps>`
    width: 100%;
    height: 80px;
    background-image: url(${({ src }) => src});
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;

    @media (min-width: 480px) {
        height: 100px;
    }

    @media (min-width: 768px) {
        height: 150px;
    }

    @media (min-width: 1024px) {
        height: 180px;
    }

    @media (min-width: 1280px) {
        height: 215px;
    }
`;
