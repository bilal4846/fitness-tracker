import React from 'react';
import { Card } from 'react-bootstrap';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement } from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement);

export default function KpiCard({ title, value, growth, bgColor, iconClass }) {
  const sparklineData = {
    labels: ['1', '2', '3', '4', '5'],
    datasets: [{ data: [10, 20, 15, 25, 30], borderColor: '#0288D1', fill: false }],
  };

  return (
    <Card className="shadow-sm border-0 rounded-3 p-3" style={{ background: bgColor, width: '100%' }}>
      <div className="d-flex align-items-center">
        <i className={`bi ${iconClass} me-3`} style={{ fontSize: 'clamp(30px, 8vw, 40px)' }}></i>
        <div>
          <Card.Title className="mb-0" style={{ fontSize: 'clamp(1rem, 3vw, 1.2rem)' }}>{title}</Card.Title>
          <Card.Text className="fs-3 fw-bold" style={{ fontSize: 'clamp(1.5rem, 5vw, 2rem)' }}>{value}</Card.Text>
          <small style={{ fontSize: 'clamp(0.8rem, 2vw, 0.9rem)' }}>{growth}</small>
        </div>
      </div>
      <Line
        data={sparklineData}
        options={{ plugins: { legend: { display: false } }, scales: { x: { display: false }, y: { display: false } } }}
        height={50}
        style={{ maxHeight: '50px', width: '100%' }}
      />
    </Card>
  );
}