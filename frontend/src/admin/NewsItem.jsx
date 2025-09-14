import React from 'react';
import { Card } from 'react-bootstrap';

export default function NewsItem({ title, summary }) {
  return (
    <Card
      className="shadow-sm border-0 rounded-3 mb-3 p-2"
      style={{ flexDirection: 'row', display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}
    >
      <div
        className="bg-secondary text-white d-flex align-items-center justify-content-center me-3 rounded"
        style={{
          width: 'clamp(60px, 15vw, 80px)',
          height: 'clamp(60px, 15vw, 80px)',
          fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
          flexShrink: 0
        }}
      >
        Thumbnail
      </div>
      <div style={{ flex: 1, minWidth: '200px' }}>
        <Card.Title className="mb-1" style={{ fontSize: 'clamp(1rem, 3vw, 1.1rem)' }}>{title}</Card.Title>
        <Card.Text style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)' }}>{summary}</Card.Text>
      </div>
    </Card>
  );
}