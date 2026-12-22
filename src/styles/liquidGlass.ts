import { css } from "styled-components";

/** Overshooting ease that gives movement a soft, springy settle. */
export const spring = "cubic-bezier(0.34, 1.56, 0.64, 1)";

/**
 * Large floating surfaces (navbar, page sections).
 * Frosts and saturates what is behind it, with a bright rim on the top edge,
 * a faint inner glow for thickness and a specular sheen on the top-left curve.
 * Content stays above the sheen thanks to `isolation: isolate`.
 */
export const glassSurface = css`
  position: relative;
  isolation: isolate;
  border: 1px solid rgba(255, 255, 255, 0.42);
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.34),
    rgba(255, 255, 255, 0.12)
  );
  backdrop-filter: blur(24px) saturate(180%);
  -webkit-backdrop-filter: blur(24px) saturate(180%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.85),
    inset 0 -1px 0 rgba(255, 255, 255, 0.28),
    inset 0 0 28px rgba(255, 255, 255, 0.18),
    0 24px 48px -30px rgba(15, 23, 42, 0.6);

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background:
      radial-gradient(
        120% 80% at 0% 0%,
        rgba(255, 255, 255, 0.45),
        rgba(255, 255, 255, 0) 45%
      ),
      radial-gradient(
        90% 60% at 100% 100%,
        rgba(255, 255, 255, 0.2),
        rgba(255, 255, 255, 0) 50%
      );
    pointer-events: none;
  }

  :root[data-theme="dark"] & {
    border-color: rgba(255, 255, 255, 0.14);
    background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.1),
      rgba(255, 255, 255, 0.03)
    );
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.24),
      inset 0 -1px 0 rgba(255, 255, 255, 0.06),
      inset 0 0 28px rgba(255, 255, 255, 0.04),
      0 28px 50px -30px rgba(0, 0, 0, 0.9);

    &::before {
      background:
        radial-gradient(
          120% 80% at 0% 0%,
          rgba(255, 255, 255, 0.12),
          rgba(255, 255, 255, 0) 45%
        ),
        radial-gradient(
          90% 60% at 100% 100%,
          rgba(255, 255, 255, 0.05),
          rgba(255, 255, 255, 0) 50%
        );
    }
  }

  @media (prefers-reduced-transparency: reduce) {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    background: rgb(236, 248, 251);

    :root[data-theme="dark"] & {
      background: rgb(12, 24, 35);
    }
  }
`;

/**
 * Cards that sit on a glass surface. They keep their own background
 * (set after this mixin) and get the glass rim, sheen and a springy lift.
 */
export const glassCard = css`
  position: relative;
  isolation: isolate;
  border: 1px solid rgba(255, 255, 255, 0.55);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.8),
    inset 0 -1px 0 rgba(255, 255, 255, 0.22),
    inset 0 0 18px rgba(255, 255, 255, 0.14);
  transition:
    transform 0.45s ${spring},
    box-shadow 0.25s ease,
    border-color 0.25s ease;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    border-radius: inherit;
    background: radial-gradient(
      110% 70% at 0% 0%,
      rgba(255, 255, 255, 0.38),
      rgba(255, 255, 255, 0) 50%
    );
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-3px) scale(1.01);
    border-color: rgba(255, 255, 255, 0.8);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.95),
      inset 0 -1px 0 rgba(255, 255, 255, 0.3),
      inset 0 0 22px rgba(255, 255, 255, 0.2),
      0 22px 34px -26px rgba(15, 23, 42, 0.8);
  }

  :root[data-theme="dark"] & {
    border-color: rgba(255, 255, 255, 0.16);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.2),
      inset 0 -1px 0 rgba(255, 255, 255, 0.05),
      inset 0 0 18px rgba(255, 255, 255, 0.03);

    &::before {
      background: radial-gradient(
        110% 70% at 0% 0%,
        rgba(255, 255, 255, 0.1),
        rgba(255, 255, 255, 0) 50%
      );
    }

    &:hover {
      border-color: rgba(255, 255, 255, 0.32);
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.3),
        inset 0 -1px 0 rgba(255, 255, 255, 0.08),
        inset 0 0 22px rgba(255, 255, 255, 0.05),
        0 24px 36px -26px rgba(0, 0, 0, 0.95);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    transition:
      box-shadow 0.25s ease,
      border-color 0.25s ease;

    &:hover {
      transform: none;
    }
  }
`;

/**
 * Capsule buttons and pills. They swell on hover and squish on press,
 * like iOS controls.
 */
export const glassControl = css`
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 999px;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.46),
    rgba(255, 255, 255, 0.16)
  );
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.9),
    inset 0 -1px 0 rgba(255, 255, 255, 0.3),
    0 10px 22px -16px rgba(15, 23, 42, 0.6);
  transition:
    transform 0.4s ${spring},
    box-shadow 0.2s ease,
    color 0.2s ease;

  &:hover {
    transform: scale(1.05);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 1),
      inset 0 -1px 0 rgba(255, 255, 255, 0.36),
      0 14px 26px -16px rgba(15, 23, 42, 0.7);
  }

  &:active {
    transform: scale(0.95);
    transition-duration: 0.12s;
  }

  :root[data-theme="dark"] & {
    border-color: rgba(255, 255, 255, 0.16);
    background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.12),
      rgba(255, 255, 255, 0.04)
    );
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.26),
      inset 0 -1px 0 rgba(255, 255, 255, 0.06),
      0 12px 24px -16px rgba(0, 0, 0, 0.9);

    &:hover {
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.36),
        inset 0 -1px 0 rgba(255, 255, 255, 0.08),
        0 14px 26px -16px rgba(0, 0, 0, 0.95);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    &:hover,
    &:active {
      transform: none;
    }
  }

  @media (prefers-reduced-transparency: reduce) {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
`;
