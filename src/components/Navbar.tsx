import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router";
import ThemeToggle from "./ThemeToggle";
import * as Styled from "./Navbar.styled";

export default function Navbar() {
  const { pathname } = useLocation();
  const listRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  // Move the glass indicator under the active link. Styles are set directly
  // on the element, so following the route or a resize never re-renders.
  useLayoutEffect(() => {
    const list = listRef.current;
    const indicator = indicatorRef.current;
    if (!list || !indicator) return;

    const place = () => {
      const active = list.querySelector<HTMLElement>("a.active");
      if (!active) {
        indicator.style.opacity = "0";
        return;
      }
      indicator.style.width = `${active.offsetWidth}px`;
      indicator.style.height = `${active.offsetHeight}px`;
      indicator.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
      indicator.style.opacity = "1";
    };

    place();
    // Enable the slide only after the first placement, so it does not fly in on load.
    const frame = requestAnimationFrame(() => {
      indicator.dataset.ready = "true";
    });
    const observer = new ResizeObserver(place);
    observer.observe(list);
    document.fonts?.ready.then(place);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [pathname]);

  return (
    <Styled.Nav>
      <Styled.NavList ref={listRef}>
        <Styled.ActiveIndicator ref={indicatorRef} aria-hidden="true" />
        <Styled.NavItem to="/">Home</Styled.NavItem>
        <Styled.NavItem to="/projects">Projects</Styled.NavItem>
        <Styled.NavItem to="/tools">Tools</Styled.NavItem>
      </Styled.NavList>
      <Styled.NavActions>
        <ThemeToggle />
      </Styled.NavActions>
    </Styled.Nav>
  );
}
