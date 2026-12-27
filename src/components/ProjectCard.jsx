import './ProjectCard.css';
import { Link } from 'react-router-dom';

function formatDate(iso) {
  // Appending a time avoids the off-by-one-day bug from UTC parsing.
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function ProjectCard({
  slug,
  title,
  author,
  date,
  image,
  imageAlt = '',
  summary,
}) {
  // Later: swap <a href> for <Link to> from react-router-dom.
  const href = `/portfolio/${slug}`;

  return (
    <article className="project-card">
      {/* Decorative duplicate of the title link, so skip it for keyboard/screen readers */}
      <Link className="projct-card__image-link" to={href} tabIndex={-1} aria-hidden="true">
        <img className="project-card__image" src={image} alt={imageAlt} loading="lazy" />
      </Link>

      <div className="project-card__body">
        <p className="project-card__meta">
          {author} · <time dateTime={date}>{formatDate(date)}</time>
        </p>

        <h2 className="project-card__title">
          <Link to={href}>{title}</Link>
        </h2>

        <p className="project-card__summary">{summary}</p>

        <Link className="project-card__more" to={href}>
          Read more<span className="visually-hidden"> about {title}</span>
        </Link>
      </div>
    </article>
  );
}