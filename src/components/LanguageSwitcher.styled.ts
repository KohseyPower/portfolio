import styled from "styled-components";

export const Group = styled.div`
  display: inline-flex;
  gap: 2px;
  height: 42px;
  padding: 3px;
  border: 1px solid rgba(255, 255, 255, 0.38);
  border-radius: 12px;
  background: linear-gradient(
    120deg,
    rgba(255, 255, 255, 0.34),
    rgba(255, 255, 255, 0.12)
  );

  :root[data-theme="dark"] & {
    border-color: rgba(255, 255, 255, 0.14);
    background: linear-gradient(
      120deg,
      rgba(255, 255, 255, 0.09),
      rgba(255, 255, 255, 0.04)
    );
  }
`;

export const Option = styled.button`
  min-width: 38px;
  padding: 0 8px;
  border: 0;
  border-radius: 9px;
  color: var(--text-h);
  background: transparent;
  font: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.34);
  }

  &[aria-pressed="true"] {
    color: #032834;
    background: linear-gradient(
      120deg,
      rgba(172, 243, 248, 0.88),
      rgba(107, 235, 233, 0.75)
    );
    cursor: default;
  }

  &:focus-visible {
    outline: 2px solid #0a7fb5;
    outline-offset: 2px;
  }

  :root[data-theme="dark"] & {
    &:hover {
      background: rgba(255, 255, 255, 0.08);
    }

    &[aria-pressed="true"] {
      color: #dffcff;
      background: linear-gradient(
        120deg,
        rgba(0, 145, 154, 0.55),
        rgba(0, 111, 130, 0.58)
      );
    }

    &:focus-visible {
      outline-color: #86d8ff;
    }
  }
`;
