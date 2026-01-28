
import React from 'react';

interface PlanSectionProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

const PlanSection: React.FC<PlanSectionProps> = ({ title, icon, children, className = "" }) => {
  return (
    <div className={`p-6 rounded-2xl glass-card shadow-sm border border-slate-200 transition-all hover:shadow-md ${className}`}>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-600/10 rounded-lg text-blue-600">
          {icon}
        </div>
        <h2 className="text-xl font-bold text-slate-800">{title}</h2>
      </div>
      {children}
    </div>
  );
};

export default PlanSection;
