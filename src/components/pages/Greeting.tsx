import type { PortfolioData } from '../../types/portfolio';

interface GreetingProps {
  data: PortfolioData['greeting'];
  cvUrl: string;
  downloadCvLabel: string;
}

export function Greeting({ data, cvUrl, downloadCvLabel }: GreetingProps) {
  return (
    <article className="story-card story-card--greeting" aria-label={data.heading}>
      <h1 className="story-heading">{data.heading}</h1>
      <p className="story-lead story-lead--intro">{data.body}</p>
      {cvUrl && (
        <div className="greeting-cv-wrap">
          <a
            href={cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="storybook-btn"
            aria-label="Download Amna Muhammad CV (PDF, opens in a new tab)"
          >
            {downloadCvLabel}
          </a>
        </div>
      )}
    </article>
  );
}
