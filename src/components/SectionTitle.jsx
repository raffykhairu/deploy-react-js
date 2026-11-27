import React from "react";

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  rightContent,
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
      <div>
        {eyebrow && (
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#F97316] mb-1">
            {eyebrow}
          </p>
        )}
        <h2 className="text-2xl sm:text-[26px] font-extrabold text-slate-900 tracking-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs sm:text-sm text-slate-500 mt-1">{subtitle}</p>
        )}
      </div>
      {rightContent && <div>{rightContent}</div>}
    </div>
  );
}
