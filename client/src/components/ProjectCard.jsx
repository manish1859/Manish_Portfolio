import React from 'react';
import { Card, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FiExternalLink, FiGithub, FiArrowUpRight } from 'react-icons/fi';
import { resolveAssetUrl } from '../services/api';

const ProjectCard = ({ project }) => {
  const {
    _id,
    title,
    slug,
    description,
    technologies = [],
    thumbnail,
    liveDemo,
    githubRepo,
    isFeatured,
    category,
  } = project;

  const detailUrl = `/projects/${slug || _id}`;

  return (
    <Card className="card-clean h-100 overflow-hidden">
      <div className="p-2 pb-0">
        <div
          className="position-relative overflow-hidden rounded-4"
          style={{ height: '205px', backgroundColor: '#EDE9FE' }}
        >
          <img
            src={
              resolveAssetUrl(thumbnail) ||
              'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'
            }
            alt={title}
            loading="lazy"
            decoding="async"
            className="w-100 h-100 object-fit-cover"
            style={{ transition: 'transform 0.35s ease' }}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src =
                'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80';
            }}
          />
          <div className="position-absolute top-0 start-0 p-3 d-flex gap-2">
            {isFeatured && <span className="badge-featured">Featured</span>}
            {category && (
              <Badge
                bg="white"
                text="dark"
                className="bg-opacity-90 rounded-pill px-3 py-1 fw-semibold shadow-sm"
                style={{ fontSize: '0.72rem' }}
              >
                {category}
              </Badge>
            )}
          </div>
        </div>
      </div>

      <Card.Body className="d-flex flex-column p-4">
        <h5 className="fw-bold mb-2 text-navy">
          <Link to={detailUrl} className="text-navy text-decoration-none">
            {title}
          </Link>
        </h5>

        <p className="text-muted small mb-3 flex-grow-1" style={{ lineHeight: '1.65' }}>
          {description.length > 125 ? `${description.substring(0, 125)}...` : description}
        </p>

        {/* Tech Stack Pills */}
        <div className="d-flex flex-wrap gap-1 mb-4">
          {technologies.slice(0, 4).map((tech, idx) => (
            <span key={idx} className="badge-tech">
              {tech}
            </span>
          ))}
          {technologies.length > 4 && (
            <span className="badge-tech text-muted">+{technologies.length - 4}</span>
          )}
        </div>

        {/* Action Links */}
        <div
          className="d-flex align-items-center justify-content-between pt-3 border-top mt-auto"
          style={{ borderColor: 'rgba(226, 232, 240, 0.7)' }}
        >
          <div className="d-flex gap-2">
            {liveDemo && (
              <a
                href={liveDemo}
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm rounded-pill px-3 fw-semibold d-inline-flex align-items-center gap-1 text-white"
                style={{ backgroundColor: '#7C3AED' }}
                aria-label={`Live Demo of ${title}`}
              >
                <FiExternalLink size={13} />
                <span>Demo</span>
              </a>
            )}
            {githubRepo && (
              <a
                href={githubRepo}
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-light border rounded-pill px-3 fw-semibold d-inline-flex align-items-center gap-1"
                aria-label={`GitHub Repo of ${title}`}
              >
                <FiGithub size={13} />
                <span>Code</span>
              </a>
            )}
          </div>

          <Link
            to={detailUrl}
            className="icon-circle-glass text-decoration-none"
            style={{ width: '34px', height: '34px' }}
            title="View Project Details"
          >
            <FiArrowUpRight size={16} />
          </Link>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProjectCard;
