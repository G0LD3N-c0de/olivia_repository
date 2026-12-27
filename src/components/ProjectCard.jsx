import './ProjectCard.css';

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
      <a className="project-card__image-link" href={href} tabIndex={-1} aria-hidden="true">
        <img className="project-card__image" src={image} alt={imageAlt} loading="lazy" />
      </a>

      <div className="project-card__body">
        <p className="project-card__meta">
          {author} · <time dateTime={date}>{formatDate(date)}</time>
        </p>

        <h2 className="project-card__title">
          <a href={href}>{title}</a>
        </h2>

        <p className="project-card__summary">{summary}</p>

        <a className="project-card__more" href={href}>
          Read more<span className="visually-hidden"> about {title}</span>
        </a>
      </div>
    </article>
  );
}