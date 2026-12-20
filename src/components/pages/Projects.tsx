import type { ProjectItem, ProjectsFooter } from '../../types/portfolio';

interface ProjectsProps {
  heading: string;
  items: ProjectItem[];
  footer: ProjectsFooter;
}

export function Projects({ heading, items, footer }: ProjectsProps) {
  const parts = footer.text.split('my GitHub');

  return (
    <div className="projects-page-wrap">
      <div className="projects-header-pill">
        <h2 className="story-heading">{heading}</h2>
      </div>

      <div className="projects-grid">
        {items.map((project) => (
          <article key={project.id} className="project-card">
            <div className="project-card-body">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <div className="project-tags" aria-label="Technologies and topics">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-actions">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
                aria-label={`Visit ${project.title} repository on GitHub (opens in a new tab)`}
              >
                <span>Visit the repo →</span>
              </a>

              {project.reportUrl && (
                <a
                  href={project.reportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link project-link--secondary"
                  aria-label={`Read ${project.title} report (opens in a new tab)`}
                >
                  <span>Read the report →</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      <p className="projects-footer-note">
        {parts.length === 2 ? (
          <>
            {parts[0]}
            <a
              href={footer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="projects-footer-link"
            >
              my GitHub
            </a>
            {parts[1]}
          </>
        ) : (
          <a
            href={footer.url}
            target="_blank"
            rel="noopener noreferrer"
            className="projects-footer-link"
          >
            {footer.text}
          </a>
        )}
      </p>
    </div>
  );
}
