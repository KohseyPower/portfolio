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

export const Title = styled.h1`
  margin: 0;
  font-size: clamp(2rem, 3.6vw, 2.7rem);
  letter-spacing: -0.03em;
`;

export const Description = styled.p`
  margin-top: 12px;
  color: var(--text);
`;

export const ProjectsGrid = styled.ul`
  list-style: none;
  margin: 24px 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
`;

export const ProjectLink = styled.a<{ $accent: readonly [string, string] }>`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 18px;
  height: 100%;
  min-height: 200px;
  padding: 18px;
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

export const ProjectMainLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  max-width: calc(100% - 52px);
  color: var(--text-h);
  text-decoration: none;
  font-weight: 600;

  &:hover {
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
  }
`;

export const ProjectRight = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
`;

export const ProjectTop = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  min-height: 56px;
`;

export const ProjectCard = styled.li`
  display: flex;
  border-radius: 24px;
`;

export const GithubButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  color: var(--text-h);
  text-decoration: none;
  ${glassControl}
  /* Sits on a card: no need to frost again, and it keeps the private-repo
     tooltip out of a new containing block. */
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
`;

export const DisabledGithubButtonWraper = styled.div`
  cursor: no-drop;
  display: inline-block;
`;

export const DisabledGithubButton = styled(GithubButton)`
  pointer-events: auto;
  cursor: not-allowed;
  background-color: #442020;

  &:active {
    pointer-events: none;
  }

  &:hover::after {
    content: "Private repository - Access restricted";
    position: absolute;
    bottom: 100%;
    left: -20%;
    background-color: #1a1a1a;
    color: #fff;
    padding: 6px 12px;
    border-radius: 6px;
    font-size: 12px;
    white-space: nowrap;
    z-index: 10;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
    border: 1px solid #555;
  }
`;

export const GithubIcon = styled.svg`
  width: 18px;
  height: 18px;
`;

export const ProjectLabel = styled.span`
  font-size: 1.9rem;
  line-height: 1.05;
  letter-spacing: -0.02em;
  font-weight: 600;
`;

export const ProjectDescription = styled.p`
  margin: 0;
  font-size: clamp(0.95rem, 1.3vw, 1.05rem);
  line-height: 1.5;
  color: color-mix(in oklab, var(--text) 82%, #6ee7c8 18%);
`;
