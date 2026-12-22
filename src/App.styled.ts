import styled from "styled-components";

export const AppShell = styled.div`
  position: relative;
  min-height: 100svh;
  padding: clamp(14px, 2.2vw, 26px);
  overflow: hidden;

  /* Colored light behind the glass. Fixed to the viewport, so the glass
     surfaces slide over it while scrolling. */
  &::before,
  &::after {
    content: "";
    position: fixed;
    border-radius: 50%;
    filter: blur(70px);
    pointer-events: none;
    z-index: 0;
  }

  &::before {
    width: 420px;
    height: 420px;
    top: -140px;
    left: -110px;
    background: rgba(0, 156, 166, 0.3);
  }

  &::after {
    width: 480px;
    height: 480px;
    right: -170px;
    bottom: -190px;
    background: rgba(255, 146, 66, 0.28);
  }
`;

export const AppContent = styled.main`
  position: relative;
  z-index: 1;
  width: min(1120px, 100%);
  margin: 0 auto;
`;
