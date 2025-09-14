import React from 'react';
import { Card } from 'react-bootstrap';

export default function TrafficCard({ site, visits, iconClass }) {
  return (
    <Card className="shadow-sm border-0 rounded-3 p-3" style={{ width: '100%' }}>
      <div className="d-flex align-items-center">
        <i className={`bi ${iconClass} me-3`} style={{ fontSize: 'clamp(24px, 6vw, 30px)' }}></i>
        <div>
          <Card.Title className="mb-0" style={{ fontSize: 'clamp(1rem, 3vw, 1.2rem)' }}>{site}</Card.Title>
          <Card.Text className="fs-4" style={{ fontSize: 'clamp(1.2rem, 4vw, 1.5rem)' }}>{visits}</Card.Text>
        </div>
      </div>
    </Card>
  );
}