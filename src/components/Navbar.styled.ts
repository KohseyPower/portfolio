import { NavLink } from "react-router";
import styled from "styled-components";

export const Nav = styled.nav`
  width: min(920px, 100%);
  margin: 0 auto;
  padding: 14px;
  border-radius: 22px;
  background: linear-gradient(
    120deg,
    rgba(255, 255, 255, 0.28),
    rgba(255, 255, 255, 0.1)
  );
  border: 1px solid rgba(255, 255, 255, 0.38);
  box-shadow: 0 20px 40px -30px rgba(16, 29, 46, 0.8);
  backdrop-filter: blur(14px) saturate(140%);
  -webkit-backdrop-filter: blur(14px) saturate(140%);

  /* Empty left column mirrors the actions column so the links stay centered. */
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 10px;

  /* On phones, the actions move to their own row below the links. */
  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

export const NavList = styled.div`
  grid-column: 2;
  display: flex;
  justify-content: center;
  gap: 10px;
  flex-wrap: wrap;

  @media (max-width: 640px) {
    grid-column: 1;
    gap: 4px;
  }
`;

export const NavActions = styled.div`
  grid-column: 3;
  justify-self: end;
  display: flex;
  gap: 8px;

  @media (max-width: 640px) {
    grid-column: 1;
    justify-self: center;
  }
`;

export const NavItem = styled(NavLink)`
  padding: 10px 16px;
  border-radius: 12px;
  color: var(--text-h);
  text-decoration: none;
  font-weight: 600;
  letter-spacing: 0.02em;
  transition:
    transform 0.2s ease,
    background-color 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;

  @media (max-width: 640px) {
    padding: 10px 12px;
  }

  &:hover {
    transform: translateY(-1px);
    background: rgba(255, 255, 255, 0.34);
    box-shadow: 0 14px 18px -16px rgba(17, 24, 39, 0.9);
  }

  &.active {
    color: #032834;
    background: linear-gradient(
      120deg,
      rgba(172, 243, 248, 0.88),
      rgba(107, 235, 233, 0.75)
    );
  }

  :root[data-theme="dark"] & {
    &:hover {
      background: rgba(255, 255, 255, 0.08);
    }

    &.active {
      color: #dffcff;
      background: linear-gradient(
        120deg,
        rgba(0, 145, 154, 0.55),
        rgba(0, 111, 130, 0.58)
      );
    }
  }
`;
