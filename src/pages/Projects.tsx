import { useI18n } from "../i18n/context";
import { format } from "../i18n/locales";
import * as Styled from "./Projects.styled";

const projects = [
  {
    id: "sort",
    name: "Sort",
    accent: ["rgba(193, 122, 210, 0.42)", "rgba(135, 10, 212, 0.18)"],
    appHref: "/app/sort/",
    githubHref: "https://github.com/KohseyPower/sort",
    isPrivate: false,
  },
  {
    id: "excelValidator",
    name: "Excel Validator",
    accent: ["rgba(177, 211, 5, 0.42)", "rgba(17, 176, 14, 0.18)"],
    appHref: "https://excellent.kohsey.ovh",
    githubHref: "https://github.com/4mouskitos/excel-validator",
    isPrivate: true,
  },
  {
    id: "budgetTracker",
    name: "Budget Tracker",
    accent: ["rgba(56, 189, 248, 0.42)", "rgba(37, 99, 235, 0.18)"],
    appHref: "/app/anas",
    githubHref: "https://github.com/KohseyPower/budget-tracker",
    isPrivate: false,
  },
  {
    id: "connect4",
    name: "Connect-4",
    accent: ["rgba(248, 113, 113, 0.42)", "rgba(220, 38, 38, 0.18)"],
    appHref: "https://github.com/KohseyPower/Connect-4",
    githubHref: "https://github.com/KohseyPower/Connect-4",
    isPrivate: false,
  },
  {
    id: "memoryPairs",
    name: "Memory Pairs",
    accent: ["rgba(244, 114, 182, 0.42)", "rgba(219, 39, 119, 0.18)"],
    appHref:
      "https://github.com/KohseyPower/Jeu-de-Paires-avec-bilioth-que-graphique",
    githubHref:
      "https://github.com/KohseyPower/Jeu-de-Paires-avec-bilioth-que-graphique",
    isPrivate: false,
  },
  {
    id: "maze",
    name: "Maze",
    accent: ["rgba(251, 191, 36, 0.42)", "rgba(234, 88, 12, 0.18)"],
    appHref: "https://kohseypower.github.io/Maze/",
    githubHref: "https://github.com/KohseyPower/Maze",
    isPrivate: false,
  },
  {
    id: "basicExcelJava",
    name: "Basic Excel in Java",
    accent: ["rgba(129, 140, 248, 0.42)", "rgba(79, 70, 229, 0.18)"],
    appHref: "https://github.com/KohseyPower/Basic-Excel-In-Java",
    githubHref: "https://github.com/KohseyPower/Basic-Excel-In-Java",
    isPrivate: false,
  },
  {
    id: "surveyCodeIgniter",
    name: "Survey with CodeIgniter",
    accent: ["rgba(45, 212, 191, 0.42)", "rgba(8, 145, 178, 0.18)"],
    appHref: "https://github.com/KohseyPower/Survey-with-CodeIgniter",
    githubHref: "https://github.com/KohseyPower/Survey-with-CodeIgniter",
    isPrivate: false,
  },
] as const;

export default function Projects() {
  const { t } = useI18n();

  return (
    <Styled.Section>
      <Styled.Title>{t.projects.title}</Styled.Title>
      <Styled.Description>{t.projects.description}</Styled.Description>
      <Styled.ProjectsGrid>
        {projects.map((project) => {
          const githubLabel = format(t.projects.githubLabel, {
            name: project.name,
          });
          return (
            <Styled.ProjectCard key={project.id}>
              <Styled.ProjectLink
                href={project.appHref}
                rel="noreferrer"
                $accent={project.accent}
              >
                <Styled.ProjectTop>
                  <Styled.ProjectMainLink
                    href={project.appHref}
                    rel="noreferrer"
                  >
                    <Styled.ProjectLabel>{project.name}</Styled.ProjectLabel>
                  </Styled.ProjectMainLink>
                  <Styled.ProjectRight>
                    {project.isPrivate ? (
                      <Styled.DisabledGithubButtonWraper>
                        <Styled.DisabledGithubButton
                          href={project.githubHref}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={githubLabel}
                          title={githubLabel}
                        >
                          <Styled.GithubIcon
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M12 0.297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385 0.6 0.113 0.82-0.258 0.82-0.577 0-0.285-0.012-1.23-0.017-2.23-3.338 0.724-4.042-1.416-4.042-1.416-0.546-1.385-1.333-1.754-1.333-1.754-1.089-0.744 0.084-0.729 0.084-0.729 1.205 0.084 1.838 1.237 1.838 1.237 1.07 1.834 2.809 1.304 3.495 0.997 0.108-0.776 0.418-1.305 0.762-1.605-2.665-0.303-5.467-1.334-5.467-5.931 0-1.311 0.469-2.381 1.236-3.221-0.123-0.303-0.535-1.524 0.117-3.176 0 0 1.008-0.322 3.301 1.23a11.52 11.52 0 0 1 3.006-0.404c1.02 0.005 2.047 0.138 3.006 0.404 2.291-1.552 3.297-1.23 3.297-1.23 0.653 1.653 0.241 2.874 0.118 3.176 0.77 0.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.625-5.479 5.921 0.43 0.372 0.823 1.102 0.823 2.222 0 1.606-0.015 2.898-0.015 3.293 0 0.321 0.216 0.694 0.825 0.576 4.765-1.587 8.2-6.082 8.2-11.383 0-6.627-5.373-12-12-12" />
                          </Styled.GithubIcon>
                        </Styled.DisabledGithubButton>
                      </Styled.DisabledGithubButtonWraper>
                    ) : (
                      <Styled.GithubButton
                        href={project.githubHref}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={githubLabel}
                        title={githubLabel}
                      >
                        <Styled.GithubIcon
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M12 0.297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385 0.6 0.113 0.82-0.258 0.82-0.577 0-0.285-0.012-1.23-0.017-2.23-3.338 0.724-4.042-1.416-4.042-1.416-0.546-1.385-1.333-1.754-1.333-1.754-1.089-0.744 0.084-0.729 0.084-0.729 1.205 0.084 1.838 1.237 1.838 1.237 1.07 1.834 2.809 1.304 3.495 0.997 0.108-0.776 0.418-1.305 0.762-1.605-2.665-0.303-5.467-1.334-5.467-5.931 0-1.311 0.469-2.381 1.236-3.221-0.123-0.303-0.535-1.524 0.117-3.176 0 0 1.008-0.322 3.301 1.23a11.52 11.52 0 0 1 3.006-0.404c1.02 0.005 2.047 0.138 3.006 0.404 2.291-1.552 3.297-1.23 3.297-1.23 0.653 1.653 0.241 2.874 0.118 3.176 0.77 0.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.625-5.479 5.921 0.43 0.372 0.823 1.102 0.823 2.222 0 1.606-0.015 2.898-0.015 3.293 0 0.321 0.216 0.694 0.825 0.576 4.765-1.587 8.2-6.082 8.2-11.383 0-6.627-5.373-12-12-12" />
                        </Styled.GithubIcon>
                      </Styled.GithubButton>
                    )}
                  </Styled.ProjectRight>
                </Styled.ProjectTop>
                <Styled.ProjectDescription>
                  {t.projects.items[project.id]}
                </Styled.ProjectDescription>
              </Styled.ProjectLink>
            </Styled.ProjectCard>
          );
        })}
      </Styled.ProjectsGrid>
    </Styled.Section>
  );
}
