// components/HighlightText.jsx
import React from 'react';

const HighlightText = ({ text, highlight, className }) => {
  if (!text.includes(highlight)) return <span>{text}</span>;

  const [start, end] = text.split(highlight);
  return (
    <span className={className}>
      {start}
      <span className="text-primary">{highlight}</span>
      {end}
    </span>
  );
};

export default HighlightText;
