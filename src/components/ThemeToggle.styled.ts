import styled from "styled-components";
import { glassControl } from "../styles/liquidGlass";

export const ToggleButton = styled.button`
  display: inline-grid;
  place-items: center;
  width: 42px;
  height: 42px;
  padding: 0;
  color: var(--text-h);
  cursor: pointer;
  ${glassControl}

  svg {
    width: 20px;
    height: 20px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  &:focus-visible {
    outline: 2px solid #0a7fb5;
    outline-offset: 2px;
  }

  :root[data-theme="dark"] & {
    &:focus-visible {
      outline-color: #86d8ff;
    }
  }
`;
