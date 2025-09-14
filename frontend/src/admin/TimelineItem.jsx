import React from 'react';
import { ListGroup } from 'react-bootstrap';

export default function TimelineItem({ id, amount, date, isLatest }) {
  return (
    <ListGroup.Item
      className={`border-0 d-flex align-items-center ${isLatest ? 'bg-success bg-opacity-10' : ''}`}
      style={{ padding: '10px' }}
    >
      <div className="me-3">
        <div
          className="rounded-circle bg-primary"
          style={{ width: 'clamp(8px, 2vw, 10px)', height: 'clamp(8px, 2vw, 10px)' }}
        />
      </div>
      <div>
        <strong style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1rem)' }}>Order #{id}</strong>
        <p className="mb-0" style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>Amount: {amount}</p>
        <small style={{ fontSize: 'clamp(0.8rem, 2vw, 0.9rem)' }}>{date}</small>
      </div>
    </ListGroup.Item>
  );
}