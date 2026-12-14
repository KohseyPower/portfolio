import { useI18n } from "../i18n/context";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import * as Styled from "./Navbar.styled";

export default function Navbar() {
  const { t } = useI18n();

  return (
    <Styled.Nav>
      <Styled.NavList>
        <Styled.NavItem to="/">{t.nav.home}</Styled.NavItem>
        <Styled.NavItem to="/projects">{t.nav.projects}</Styled.NavItem>
        <Styled.NavItem to="/tools">{t.nav.tools}</Styled.NavItem>
      </Styled.NavList>
      <Styled.NavActions>
        <LanguageSwitcher />
        <ThemeToggle />
      </Styled.NavActions>
    </Styled.Nav>
  );
}
