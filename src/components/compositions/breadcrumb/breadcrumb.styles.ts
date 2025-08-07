// Dependencies
import styled from 'styled-components';

export const Container = styled.nav`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
`;

export const ContentWrapper = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
    height: 100%;
`;

export const HomeIcon = styled.a`
    cursor: pointer;

    img {
        display: block;
    }
`;

export const BreadcrumbList = styled.ol`
    display: flex;
    align-items: center;
    gap: 12px;
    list-style: none;
    width: 100%;
`;

export const BreadcrumbListItem = styled.li`
    display: flex;
    align-items: center;
    gap: 12px;
`;

export const BreadcrumbLink = styled.a`
    font-family: 'Montserrat', sans-serif;
    font-size: 14px;
    font-weight: 600;
    line-height: 16px;
    color: #000;
    text-decoration: none;
`;

export const BreadcrumbText = styled.span`
    font-family: 'Montserrat', sans-serif;
    font-size: 14px;
    font-weight: 600;
    line-height: 16px;
    color: #8f8f8f;
    cursor: not-allowed;
`;

export const ArrowSeparator = styled.img`
    display: block;
`;
