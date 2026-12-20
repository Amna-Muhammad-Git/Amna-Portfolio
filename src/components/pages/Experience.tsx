import type { PortfolioData } from '../../types/portfolio';

interface ExperienceProps {
  data: PortfolioData['experience'];
}

export function Experience({ data }: ExperienceProps) {
  return (
    <article className="story-card experience-card">
      <h2 className="story-heading story-heading--compact story-heading--center">
        {data.heading}
      </h2>

      <div className="experience-list">
        {data.items.map((entry, idx) => (
          <section
            key={`${entry.title}-${idx}`}
            className="exp-item"
          >
            <div className="exp-header">
              <h3 className="exp-title">
                <span>{entry.title}</span>
              </h3>
              <span className="exp-dates">{entry.dates}</span>
            </div>

            <p className="exp-company">{entry.company} · {entry.location}</p>

            <ul className="exp-bullets">
              {entry.bullets.map((bullet, bIdx) => (
                <li key={bIdx}>{bullet}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
}
