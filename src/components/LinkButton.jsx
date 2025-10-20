import React from 'react';
import './LinkButton.css';

function LinkButton({ text, url, icon: Icon }) {
  return (
    <a className="link-button" href={url} target="_blank" rel="noopener noreferrer">
      {Icon && <Icon className="icon" />}
      {text}
    </a>
  );
}

export default LinkButton;