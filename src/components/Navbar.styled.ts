import { NavLink } from "react-router";
import styled from "styled-components";
import { glassSurface, spring } from "../styles/liquidGlass";

export const Nav = styled.nav`
  width: min(920px, 100%);
  margin: 0 auto;
  padding: 10px;
  border-radius: 999px;
  ${glassSurface}

  /* Empty left column mirrors the actions column so the links stay centered. */
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 10px;

  /* Links wrap on narrow screens: a full capsule would clip the corners. */
  @media (max-width: 480px) {
    border-radius: 28px;
  }
`;

export const NavList = styled.div`
  grid-column: 2;
  position: relative;
  display: flex;
  justify-content: center;
  gap: 6px;
  flex-wrap: wrap;
`;

/* The glass lens that slides under the active link. */
export const ActiveIndicator = styled.span`
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;
  border-radius: 999px;
  opacity: 0;
  pointer-events: none;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.72),
    rgba(172, 243, 248, 0.5)
  );
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 1),
    inset 0 -1px 1px rgba(0, 111, 130, 0.18),
    0 8px 18px -10px rgba(0, 111, 130, 0.55);

  &[data-ready="true"] {
    transition:
      transform 0.55s ${spring},
      width 0.55s ${spring},
      height 0.3s ease,
      opacity 0.2s ease;
  }

  :root[data-theme="dark"] & {
    background: linear-gradient(
      135deg,
      rgba(0, 160, 170, 0.55),
      rgba(0, 111, 130, 0.45)
    );
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.3),
      inset 0 -1px 1px rgba(0, 0, 0, 0.25),
      0 8px 18px -10px rgba(0, 0, 0, 0.8);
  }

  @media (prefers-reduced-motion: reduce) {
    &[data-ready="true"] {
      transition: opacity 0.2s ease;
    }
  }
`;

export const NavActions = styled.div`
  grid-column: 3;
  justify-self: end;
  display: flex;
`;

export const NavItem = styled(NavLink)`
  position: relative;
  z-index: 1;
  padding: 10px 18px;
  border-radius: 999px;
  color: var(--text-h);
  text-decoration: none;
  font-weight: 600;
  letter-spacing: 0.02em;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;

  &:hover:not(.active) {
    background: rgba(255, 255, 255, 0.26);
  }

  &.active {
    color: #032834;
  }

  :root[data-theme="dark"] & {
    &:hover:not(.active) {
      background: rgba(255, 255, 255, 0.07);
    }

    &.active {
      color: #dffcff;
    }
  }
`;
