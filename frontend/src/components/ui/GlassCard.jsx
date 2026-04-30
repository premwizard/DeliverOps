import React from 'react';

const GlassCard = ({ title, value, icon, className }) => {
  return (
    <div className={`glass p-4 rounded-xl shadow-lg flex items-center justify-between ${className || ''}`}>
      <div>
        <div className="text-xs text-muted-foreground uppercase font-semibold">{title}</div>
        <div className="text-2xl font-extrabold">{value}</div>
      </div>
      {icon && <div className="ml-4">{icon}</div>}
    </div>
  );
};

export default GlassCard;
