// Dependencies
import styled, { css } from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-direction: row;
`;

export const ContentInfoWrapper = styled.div`
    display: flex;
    flex-direction: column;
`;

export const Title = styled.p`
    font-size: 16px;
    font-weight: 600;
    line-height: 24px;
`;

type ContactNumberStyleProps = {
    hasURL: boolean;
};

export const ContactNumber = styled.a<ContactNumberStyleProps>`
    font-size: 16px;
    font-weight: 500;
    line-height: 24px;
    color: #332500;
    display: flex;
    align-items: center;

    img {
        width: 16px;
        height: 16px;
        margin-right: 5px;
    }

    ${({ hasURL }) =>
        !!hasURL &&
        css`
            cursor: pointer;
        `}
`;
