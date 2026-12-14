import { useI18n } from "../i18n/context";
import * as Styled from "./NotFound.styled";

export default function NotFound() {
  const { t } = useI18n();

  return (
    <Styled.Section>
      <Styled.Code>404</Styled.Code>
      <Styled.Message>{t.notFound.message}</Styled.Message>
      <Styled.HomeLink href="/">{t.notFound.home}</Styled.HomeLink>
    </Styled.Section>
  );
}
