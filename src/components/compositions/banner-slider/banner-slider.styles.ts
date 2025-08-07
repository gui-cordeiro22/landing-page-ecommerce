// Dependencies
import styled from 'styled-components';

export const Container = styled.div`
    background-color: #1f1e1c;
    overflow: hidden;
`;

export const Slider = styled.div`
    animation: slideIn 5s ease-in-out infinite;

    @keyframes slideIn {
        0% {
            transform: translateX(100%);
            opacity: 0;
        }
        20% {
            transform: translateX(0);
            opacity: 1;
        }
        80% {
            transform: translateX(0);
            opacity: 1;
        }
        100% {
            transform: translateX(-100%);
            opacity: 0;
        }
    }
`;
