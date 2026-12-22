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
  font-size: clamp(2.1rem, 5.3vw, 3.25rem);
  letter-spacing: -0.04em;
  line-height: 1.05;
`;

export const Subtitle = styled.h2`
  margin: 32px 0 0;
  font-size: clamp(1.2rem, 2.1vw, 1.45rem);
`;

export const Paragraph = styled.p`
  margin-top: 16px;
  line-height: 1.6;
  color: var(--text);
`;

export const IntroText = styled.p`
  margin-top: 14px;
  font-size: clamp(1.02rem, 2vw, 1.2rem);
  line-height: 1.55;
  color: var(--text-h);
`;

export const ContactLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #045d87;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s ease;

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

export const SocialLinks = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 12px;
  flex-wrap: wrap;

  ${ContactLink} {
    padding: 9px 16px;
    ${glassControl}
  }
`;

export const SkillsGrid = styled.ul`
  list-style: none;
  margin: 16px 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 14px;
`;

export const SkillCard = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px;
  border-radius: 22px;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.3),
    rgba(255, 255, 255, 0.08)
  );
  ${glassCard}

  :root[data-theme="dark"] & {
    background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.08),
      rgba(255, 255, 255, 0.02)
    );
  }
`;

export const SkillLogo = styled.div`
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 48px;
  min-height: 48px;
  padding: 10px 0;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  background: rgba(255, 255, 255, 0.78);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 1),
    inset 0 -2px 4px rgba(15, 23, 42, 0.06),
    0 10px 18px -16px rgba(15, 23, 42, 0.9);

  img {
    width: 28px;
    height: 28px;
    object-fit: contain;
  }

  :root[data-theme="dark"] & {
    border-color: rgba(255, 255, 255, 0.2);
    background: rgba(255, 255, 255, 0.86);
  }
`;

export const SkillBody = styled.div`
  min-width: 0;
`;

export const SkillName = styled.h3`
  margin: 0;
  font-size: 1.05rem;
  color: var(--text-h);
`;

export const SkillDescription = styled.p`
  margin: 6px 0 0;
  font-size: 0.92rem;
  line-height: 1.5;
  color: var(--text);
`;
