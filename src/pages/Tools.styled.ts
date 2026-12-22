import styled from "styled-components";
import { glassCard, glassControl, glassSurface } from "../styles/liquidGlass";

export const Section = styled.section`
  width: min(920px, 100%);
  margin: 18px auto 0;
  padding: clamp(20px, 4vw, 44px);
  border-radius: 32px;
  ${glassSurface}
  text-align: left;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
`;

export const StatusLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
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

export const Title = styled.h1`
  margin: 0;
  font-size: clamp(2rem, 3.6vw, 2.7rem);
  letter-spacing: -0.03em;
`;

export const Description = styled.p`
  margin-top: 12px;
  color: var(--text);
`;

export const ToolsGrid = styled.ul`
  list-style: none;
  margin: 24px 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
`;

export const ToolCard = styled.li`
  border-radius: 24px;
`;

export const ToolLink = styled.a<{ $accent: readonly [string, string] }>`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: 100%;
  min-height: 220px;
  padding: 20px;
  border-radius: 24px;
  text-decoration: none;
  color: var(--text-h);
  background: linear-gradient(
    135deg,
    ${({ $accent }) => $accent[0]},
    ${({ $accent }) => $accent[1]}
  );
  ${glassCard}
`;

export const ToolName = styled.h2`
  margin: 0;
  font-size: clamp(1.4rem, 2.8vw, 1.9rem);
  letter-spacing: -0.02em;
`;

export const ToolText = styled.p`
  margin: 0;
  line-height: 1.5;
  color: var(--text);
`;
