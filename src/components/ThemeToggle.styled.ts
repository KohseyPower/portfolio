import styled from "styled-components";

export const ToggleButton = styled.button`
  display: inline-grid;
  place-items: center;
  width: 42px;
  height: 42px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.38);
  border-radius: 12px;
  color: var(--text-h);
  background: linear-gradient(
    120deg,
    rgba(255, 255, 255, 0.34),
    rgba(255, 255, 255, 0.12)
  );
  cursor: pointer;
  transition:
    transform 0.2s ease,
    background-color 0.2s ease,
    box-shadow 0.2s ease;

  svg {
    width: 20px;
    height: 20px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 14px 18px -16px rgba(17, 24, 39, 0.9);
  }

  &:focus-visible {
    outline: 2px solid #0a7fb5;
    outline-offset: 2px;
  }

  :root[data-theme="dark"] & {
    border-color: rgba(255, 255, 255, 0.14);
    background: linear-gradient(
      120deg,
      rgba(255, 255, 255, 0.09),
      rgba(255, 255, 255, 0.04)
    );

    &:focus-visible {
      outline-color: #86d8ff;
    }
  }
`;
