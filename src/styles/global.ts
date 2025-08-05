// Dependencies
import { createGlobalStyle } from 'styled-components';
import HeadingNowTrialTtf from '../fonts/Heading-Now-Trial.ttf';
import Swiss721BtTtf from '../fonts/Swiss-721-BT.ttf';

export const GlobalStyle = createGlobalStyle`

@font-face {
  font-family: 'Swiss 721';
  src: url(${Swiss721BtTtf}) format('truetype');
}

@font-face {
  font-family: 'Heading Now Trial';
  src: url(${HeadingNowTrialTtf}) format('truetype');
}

html { scroll-behavior: smooth; }

html, body, #root, #__next {
    min-width: 360px;
  }

  body, div {
    -webkit-font-smoothing: antialiased;

    &::-webkit-scrollbar {
      width: 6px;
      background: transparent;
    }
  }

  *, body, input, button, textarea, span, h1, h2, h3, h4, h5, h6 {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    outline: 0;
    border: 0;
    font-family: 'Montserrat', sans-serif;
  }

  *:focus {
    outline: 0;
  }

  img {
    user-select: none;
  }

  a {
    text-decoration: none;
  }

  button {
    cursor: pointer;
  }
`;
