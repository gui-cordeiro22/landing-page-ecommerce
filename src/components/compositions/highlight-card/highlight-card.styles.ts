// Dependencies
import styled from 'styled-components';

export const Container = styled.a`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    transition: background-color, box-shadow, 0.3s;
    cursor: pointer;
    width: 228px;
    height: 408px;
    border-radius: 4px;
    padding: 24px;
    gap: 24px;
    background: #f5f5f5;

    &:hover {
        background: #fff;
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
    }

    @media (min-width: 768px) {
        width: 288px;
        height: 464px;
    }
`;

export const Image = styled.img`
    width: 160px;
    height: 160px;
    border-radius: 50%;
    border: 1px solid #e0e0e0;
    object-fit: contain;
    background-color: #fff;

    @media (min-width: 768px) {
        width: 216px;
        height: 216px;
    }
`;

export const ProductName = styled.h3`
    text-align: center;
    font-size: 24px;
    font-weight: 400;
    line-height: 32px;
    color: #332500;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
`;

export const ProductCode = styled.h4`
    text-align: center;
    height: 16px;
    font-size: 14px;
    font-weight: 500;
    line-height: 16px;
    color: #807966;
`;

export const KnowTheProductButton = styled.button`
    width: 150px;
    height: 40px;
    border-radius: 4px;
    padding: 8px 24px;
    gap: 8px;
    background: #ffbb00;

    font-size: 16px;
    line-height: 24px;
    font-weight: 400;
`;
