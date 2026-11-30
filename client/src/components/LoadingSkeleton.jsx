import React from 'react';
import { Card, Placeholder } from 'react-bootstrap';

export const CardSkeleton = () => (
  <Card className="card-clean border-0 p-4 h-100">
    <Placeholder as="div" animation="glow" className="mb-3">
      <Placeholder xs={12} style={{ height: '180px', borderRadius: '12px' }} />
    </Placeholder>
    <Placeholder as={Card.Title} animation="glow">
      <Placeholder xs={8} />
    </Placeholder>
    <Placeholder as={Card.Text} animation="glow">
      <Placeholder xs={11} /> <Placeholder xs={7} /> <Placeholder xs={9} />
    </Placeholder>
    <div className="d-flex gap-2 mt-3">
      <Placeholder.Button xs={4} variant="primary" />
      <Placeholder.Button xs={4} variant="light" />
    </div>
  </Card>
);

export const SkillSkeleton = () => (
  <div className="card-clean p-3 d-flex align-items-center gap-3">
    <Placeholder animation="glow">
      <Placeholder style={{ width: '40px', height: '40px', borderRadius: '8px' }} />
    </Placeholder>
    <div className="flex-grow-1">
      <Placeholder as="div" animation="glow">
        <Placeholder xs={6} />
      </Placeholder>
      <Placeholder as="div" animation="glow" className="mt-1">
        <Placeholder xs={10} style={{ height: '6px' }} />
      </Placeholder>
    </div>
  </div>
);

export const TableSkeleton = ({ rows = 5 }) => (
  <tbody>
    {Array.from({ length: rows }).map((_, idx) => (
      <tr key={idx}>
        <td colSpan={6} className="p-3">
          <Placeholder animation="glow">
            <Placeholder xs={12} style={{ height: '24px' }} />
          </Placeholder>
        </td>
      </tr>
    ))}
  </tbody>
);

export default { CardSkeleton, SkillSkeleton, TableSkeleton };
