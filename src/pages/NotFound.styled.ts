import styled from "styled-components";
import { glassControl, glassSurface } from "../styles/liquidGlass";

export const Section = styled.section`
  margin: 18px auto 0;
  padding: clamp(20px, 4vw, 44px);
  width: min(920px, 100%);
  border-radius: 32px;
  ${glassSurface}
  text-align: left;
`;

export const Code = styled.p`
  margin: 0;
  font-size: clamp(2.1rem, 5.3vw, 3.25rem);
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1.05;
`;

export const Message = styled.p`
  margin-top: 14px;
  font-size: clamp(1.02rem, 2vw, 1.2rem);
  line-height: 1.55;
  color: var(--text-h);
`;

export const HomeLink = styled.a`
  display: inline-flex;
  align-items: center;
  margin-top: 28px;
  padding: 9px 16px;
  color: #045d87;
  font-weight: 600;
  text-decoration: none;
  ${glassControl}

  &:hover {
    color: #0a7fb5;
  }

  :root[data-theme="dark"] & {
    color: #86d8ff;

    &:hover {
      color: #b2e9ff;
    }
  }
`;
