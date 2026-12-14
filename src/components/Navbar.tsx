import ThemeToggle from "./ThemeToggle";
import * as Styled from "./Navbar.styled";

export default function Navbar() {
  return (
    <Styled.Nav>
      <Styled.NavList>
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
