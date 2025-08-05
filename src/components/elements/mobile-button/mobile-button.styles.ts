// Dependencies
import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-direction: row;
    background-color: #ffbb00;
    border-bottom: 1px solid #e0e0e0;
    width: 100%;
    padding: 20px 24px;
    gap: 24px;
    box-shadow: 0px 2px 8px 0px rgba(0, 0, 0, 0.1);
`;

export const ProductName = styled.p`
    font-size: 14px;
    font-weight: 600;
    line-height: 16px;
    color: #332500;
`;

export const ActionButton = styled.a`
    display: flex;
    align-items: center;
    justify-content: center;
    color: #ffbb00;
    background-color: #1f1e1c;
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;
    width: 152px;
    border-radius: 4px;
    padding: 8px 24px;
`;
