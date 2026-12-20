import { useState } from 'react';
import type { PortfolioData } from '../../types/portfolio';
import { ASSETS } from '../../utils/assets';

interface AboutProps {
  data: PortfolioData['about'];
}

export function About({ data }: AboutProps) {
  const [avatarMissing, setAvatarMissing] = useState(false);

  return (
    <div className="about-layout">
      {!avatarMissing && (
        <div className="about-avatar-wrap">
          <img
            src={ASSETS.avatar}
            alt={data.avatarAlt}
            className="about-avatar"
            width={200}
            height={250}
            loading="lazy"
            onError={() => {
              console.warn(`[Assets] Missing avatar image: ${ASSETS.avatar}`);
              setAvatarMissing(true);
            }}
          />
        </div>
      )}
      <article className="story-card about-card">
        <h2 className="story-heading">{data.heading}</h2>
        <p className="story-lead story">{data.body}</p>
      </article>
    </div>
  );
}
