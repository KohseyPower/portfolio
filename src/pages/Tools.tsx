import * as Styled from "./Tools.styled.ts";

const tools = [
  {
    name: "IT-Tools",
    href: "https://it-tools.kohsey.ovh",
    description:
      "Handy online tools for developers: JSON, Base64, JWT, hashes, UUIDs and more.",
  },
  {
    name: "BentoPDF",
    href: "https://bentopdf.kohsey.ovh",
    description: "A tool for PDF conversion.",
  },
  {
    name: "Vertsh",
    href: "https://vert.kohsey.ovh",
    description: "A file conversion tool.",
  },
  {
    name: "Planka",
    href: "https://planka.kohsey.ovh",
    description: "A Kanban board for project management.",
  },
  {
    name: "Excalidraw",
    href: "https://excalidraw.kohsey.ovh",
    description:
      "A hand-drawn style whiteboard for sketching diagrams and architectures.",
  },
] as const;

export default function Tools() {
  return (
    <Styled.Section>
      <Styled.Title>Tools</Styled.Title>
      <Styled.Description>
        A selection of useful tools I use and I self host.
      </Styled.Description>
      <Styled.ToolsGrid>
        {tools.map((tool) => (
          <Styled.ToolCard key={tool.name}>
            <Styled.ToolLink href={tool.href} target="_blank" rel="noreferrer">
              <Styled.ToolName>{tool.name}</Styled.ToolName>
              <Styled.ToolText>{tool.description}</Styled.ToolText>
            </Styled.ToolLink>
          </Styled.ToolCard>
        ))}
      </Styled.ToolsGrid>
    </Styled.Section>
  );
}
