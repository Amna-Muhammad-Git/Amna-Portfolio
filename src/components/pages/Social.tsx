import type { PortfolioData } from '../../types/portfolio';

interface SocialProps {
  data: PortfolioData['social'];
  onCloseBook: () => void;
}

export function Social({ data, onCloseBook }: SocialProps) {
  return (
    <article className="story-card story-card--social">
      <h2 className="story-heading">{data.heading}</h2>
      <p className="story-lead">{data.subtitle}</p>

      <nav className="social-links" aria-label="Contact and social links">
        <a
          href={`mailto:${data.email}`}
          className="social-link-btn"
          aria-label={`Send email to ${data.email}`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2" y="4" width="20" height="16" rx="3" />
            <path d="M2 7l10 6 10-6" />
          </svg>
          <span>Email</span>
        </a>

        <a
          href={data.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="social-link-btn"
          aria-label="Open LinkedIn profile in a new tab"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect x="2" y="9" width="4" height="12" />
            <circle cx="4" cy="4" r="2" />
          </svg>
          <span>LinkedIn</span>
        </a>

        <a
          href={data.github}
          target="_blank"
          rel="noopener noreferrer"
          className="social-link-btn"
          aria-label="Open GitHub profile in a new tab"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
          </svg>
          <span>GitHub</span>
        </a>
      </nav>

      <div className="social-close-wrap">
        <button
          type="button"
          className="storybook-btn storybook-btn--pulse"
          onClick={onCloseBook}
        >
          {data.closeBookLabel}
        </button>
      </div>
    </article>
  );
}
