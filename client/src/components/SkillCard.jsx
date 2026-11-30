import React from 'react';
import { renderSkillIcon } from '../utils/iconHelper';

const SkillCard = ({ skill }) => {
  const { name, proficiency, icon, category } = skill;

  return (
    <div className="card-clean p-3 p-md-4 h-100 d-flex flex-column justify-content-between overflow-hidden">
      <div className="d-flex align-items-center gap-2 gap-sm-3 mb-3">
        <div
          className="d-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
          style={{
            width: '42px',
            height: '42px',
            backgroundColor: '#EDE9FE',
            border: '1px solid rgba(124, 58, 237, 0.16)',
          }}
        >
          {renderSkillIcon(icon, 21, '#7C3AED')}
        </div>
        <div className="flex-grow-1" style={{ minWidth: 0 }}>
          <h6 className="fw-bold mb-0 text-navy text-truncate" title={name}>
            {name}
          </h6>
          <span className="text-muted small d-block text-truncate" style={{ fontSize: '0.785rem' }}>
            {category}
          </span>
        </div>
        <span
          className="fw-bold small flex-shrink-0 px-2 py-1 rounded-pill"
          style={{
            color: '#7C3AED',
            backgroundColor: '#EDE9FE',
            fontSize: '0.75rem',
          }}
        >
          {proficiency}%
        </span>
      </div>

      <div className="striped-progress-track">
        <div className="striped-progress-fill" style={{ width: `${proficiency}%` }} />
      </div>
    </div>
  );
};

export default SkillCard;
