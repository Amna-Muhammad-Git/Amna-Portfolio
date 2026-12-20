import { motion } from 'framer-motion';
import type { PortfolioData } from '../../types/portfolio';

export function Education({ data, reducedMotion }: { data: PortfolioData['education']; reducedMotion: boolean }) {
  return (
    <main className="education-page" aria-label={data.heading}>
      <motion.article
        className="education-card"
        initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <h2>{data.heading}</h2>
        <p className="education-degree">{data.degree}</p>
        <p className="education-institution">{data.institution}</p>
        <p className="education-meta">{data.location} · {data.dates}</p>
        <h3>{data.courseworkLabel}</h3>
        <ul role="list">
          {data.coursework.map((course, index) => (
            <motion.li key={course} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: reducedMotion ? 0 : index * 0.05 }}>
              {course}
            </motion.li>
          ))}
        </ul>
      </motion.article>
    </main>
  );
}
