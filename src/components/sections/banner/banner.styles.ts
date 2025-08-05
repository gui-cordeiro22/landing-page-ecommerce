// Dependencies
import styled from 'styled-components';

type ContainerStyleProps = {
  backgroundImage: string;
};

export const Container = styled.div<ContainerStyleProps>`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  height: 540px;
  color: #ffbb00;
  background: linear-gradient(
      rgba(0, 0, 0, 0.8),
      rgba(0, 0, 0, 0.3),
      rgba(0, 0, 0, 0.8)
    ),
    url(${({ backgroundImage }) => backgroundImage});
  background-size: cover;
  background-repeat: no-repeat;
  background-position-x: center;

  @media (min-width: 768px) {
    background: linear-gradient(
        rgba(0, 0, 0, 0.8),
        rgba(0, 0, 0, 0.3),
        rgba(0, 0, 0, 0.8)
      ),
      url(${({ backgroundImage }) => backgroundImage});
    background-size: cover;
    background-repeat: no-repeat;
    background-position-x: center;
    height: 620px;
  }
`;

export const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 100%;
  height: 100%;
  max-width: 1360px;
  padding: 25px;

  @media (min-width: 768px) {
    padding: 40px;
  }

  @media (min-width: 1280px) {
    padding: 40px 40px 50px 40px;
  }
`;

export const Header = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  width: 100%;

  img {
    height: 40px;
  }

  @media (min-width: 481px) {
    justify-content: space-between;

    img {
      height: auto;
    }
  }
`;

export const SocialNetworksWrapper = styled.div`
  display: none;
  align-items: center;

  a {
    display: flex;
  }

  img {
    cursor: pointer;
    height: 32px;
    width: 32px;
  }

  @media (min-width: 481px) {
    display: flex;
    flex-direction: row;
    gap: 16px;
  }

  @media (min-width: 768px) {
    gap: 24px;
  }
`;

export const TitleSectionWrapper = styled.div`
  width: 100%;

  @media (min-width: 768px) {
    display: flex;
    width: 400px;
  }

  @media (min-width: 1024px) {
    display: flex;
    width: 600px;
  }
`;

export const Title = styled.h1`
  color: #fff;
  font-size: 32px;
  line-height: 40px;

  @media (min-width: 768px) {
    font-size: 36px;
    line-height: 46px;
    font-weight: 700;
  }
`;

export const ButtonsWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  width: 100%;

  a {
    display: block;
    width: 100%;
  }
`;

export const DotsWrapper = styled.div`
  display: flex;
  gap: 12px;
`;

export const Button = styled.button`
  text-align: center;

  border-radius: 4px;
  padding: 16px 14px;
  margin-top: 20px;
  background: #ffbb00;
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;

  @media (min-width: 768px) {
    padding: 16px 30px;
  }

  @media (min-width: 1280px) {
    margin-top: 25px;
  }
`;
