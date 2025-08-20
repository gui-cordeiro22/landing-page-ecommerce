// Dependencies
import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
`;

export const BadgeWrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background-color: #332500;
    width: fit-content;
    border-radius: 100px;
    padding: 4px 12px;
`;

export const BadgeContent = styled.p`
    font-family: 'Montserrat';
    text-align: center;
    color: #ffbb00;
    font-size: 12px;
    font-weight: 500;
    line-height: 16px;
`;
