// OptionsMenu.js

import React from 'react';

const OptionsMenu = ({ position, onAction }) => {
  const menuStyle = {
    top: `${position.top}px`,
    right: `${position.right}px`,
  };

  return (
    <div className="options-menu-card" style={menuStyle}>
      <ul>
        <li onClick={() => onAction('Mute')}>
          <i className="fas fa-volume-mute"></i> Mute notifications
        </li>
        <li onClick={() => onAction('Delete')}>
          <i className="fas fa-trash-alt"></i> Delete notification
        </li>
        <li onClick={() => onAction('Hide')}>
          <i className="fas fa-eye-slash"></i> Hide notification
        </li>
      </ul>
    </div>
  );
};

export default OptionsMenu;