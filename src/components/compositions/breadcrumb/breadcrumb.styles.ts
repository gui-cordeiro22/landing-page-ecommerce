// Dependencies
import styled, { css } from 'styled-components';

export const Container = styled.div`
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
  gap: 12px;
  width: 100%;
  height: 100%;
`;

export const HomeIcon = styled.a`
  cursor: pointer;
`;

type ContentStyleProps = {
  hasProduct: boolean;
};

export const Content = styled.p<ContentStyleProps>`
  font-family: 'Montserrat' sans-serif;
  font-size: 14px;
  font-weight: 600;
  line-height: 16px;

  a {
    color: #8f8f8f;
  }

  ${({ hasProduct }) =>
    !!hasProduct &&
    css`
      a {
        color: #000;
      }
    `}
`;

export const Name = styled.p`
  font-family: 'Montserrat' sans-serif;
  font-size: 14px;
  font-weight: 600;
  line-height: 16px;
  color: #8f8f8f;
`;
