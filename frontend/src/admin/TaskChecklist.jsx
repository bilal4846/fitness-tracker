import React from 'react';
import { Form } from 'react-bootstrap';

export default function TaskChecklist({ tasks }) {
  return (
    <div>
      <h5 style={{ fontSize: 'clamp(1.2rem, 4vw, 1.5rem)' }}>Task Checklist</h5>
      {tasks.map((task, index) => (
        <Form.Check
          key={index}
          type="checkbox"
          label={task}
          className="mb-2"
          style={{ fontSize: 'clamp(0.85rem, 2.5vw, 0.95rem)', paddingLeft: '30px' }}
        />
      ))}
    </div>
  );
}