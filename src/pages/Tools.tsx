import * as Styled from "./Tools.styled.ts";

const tools = [
  {
    name: "IT-Tools",
    accent: ["rgba(45, 212, 191, 0.42)", "rgba(13, 148, 136, 0.18)"],
    href: "https://it-tools.kohsey.ovh",
    description:
      "Handy online tools for developers: JSON, Base64, JWT, hashes, UUIDs and more.",
  },
  {
    name: "BentoPDF",
    accent: ["rgba(251, 146, 60, 0.42)", "rgba(234, 88, 12, 0.18)"],
    href: "https://bentopdf.kohsey.ovh",
    description: "A tool for PDF conversion.",
  },
  {
    name: "Vertsh",
    accent: ["rgba(163, 230, 53, 0.42)", "rgba(22, 163, 74, 0.18)"],
    href: "https://vert.kohsey.ovh",
    description: "A file conversion tool.",
  },
  {
    name: "Planka",
    accent: ["rgba(56, 189, 248, 0.42)", "rgba(37, 99, 235, 0.18)"],
    href: "https://planka.kohsey.ovh",
    description: "A Kanban board for project management.",
  },
  {
    name: "Excalidraw",
    accent: ["rgba(167, 139, 250, 0.42)", "rgba(105, 101, 219, 0.18)"],
    href: "https://excalidraw.kohsey.ovh",
    description:
      "A hand-drawn style whiteboard for sketching diagrams and architectures.",
  },
  {
    name: "PrivateBin",
    href: "https://privatebin.kohsey.ovh",
    accent: ["rgba(244, 114, 182, 0.42)", "rgba(219, 39, 119, 0.18)"],
    description:
      "An encrypted pastebin: pastes are encrypted in the browser, so the server never sees their content.",
  },
] as const;

export default function Tools() {
  return (
    <Styled.Section>
      <Styled.Header>
        <Styled.Title>Tools</Styled.Title>
        <Styled.StatusLink
          href="https://homepage.kohsey.ovh"
          target="_blank"
          rel="noreferrer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" />
          </svg>
          Homelab status
          <span aria-hidden="true">↗</span>
        </Styled.StatusLink>
      </Styled.Header>
      <Styled.Description>
        A selection of useful tools I use and I self host.
      </Styled.Description>
      <Styled.ToolsGrid>
        {tools.map((tool) => (
          <Styled.ToolCard key={tool.name}>
            <Styled.ToolLink
              href={tool.href}
              target="_blank"
              rel="noreferrer"
              $accent={tool.accent}
            >
              <Styled.ToolName>{tool.name}</Styled.ToolName>
              <Styled.ToolText>{tool.description}</Styled.ToolText>
            </Styled.ToolLink>
          </Styled.ToolCard>
        ))}
      </Styled.ToolsGrid>
    </Styled.Section>
  );
}
