import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/projects';
import './Project.css';

function formatDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function Project() {
  // useParams reads the :slug part of the URL, e.g. /portfolio/resume -> "resume"
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <main className="project">
        <h1>Project not found</h1>
        <p>There's no project at this address.</p>
        <Link to="/portfolio">Back to portfolio</Link>
      </main>
    );
  }

  const { title, author, date, image, imageAlt, summary, longDescription } = project;

  return (
    <main className="project">
      <Link className="project__back" to="/portfolio">
        Back to portfolio
      </Link>

      <h1 className="project__title">{title}</h1>
      <p className="project__meta">
        {author} · <time dateTime={date}>{formatDate(date)}</time>
      </p>

      <img className="project__image" src={image} alt={imageAlt} />

      <p className="project__summary">{summary}</p>

      {/* A blank line in the string starts a new paragraph */}
      {longDescription?.split('\n\n').map((paragraph, i) => (
        <p key={i} className="project__text">
          {paragraph}
        </p>
      ))}
    </main>
  );
}