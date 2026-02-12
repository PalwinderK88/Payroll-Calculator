"use client";

import React, { useState } from "react";
import { fmtMoney } from "../lib/format";

interface ExpandableRowProps {
  title: string;
  monthlyValue: number;
  annualValue: number;
  currency: string;
  children?: React.ReactNode;
  isHighlighted?: boolean;
}

export default function ExpandableRow({
  title,
  monthlyValue,
  annualValue,
  currency,
  children,
  isHighlighted = false,
}: ExpandableRowProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={`expandable-row ${isHighlighted ? 'highlighted' : ''}`}>
      <div 
        className="expandable-row-header"
        onClick={() => children && setIsExpanded(!isExpanded)}
        style={{ cursor: children ? 'pointer' : 'default' }}
      >
        <div className="expandable-row-title">
          {children && (
            <svg
              className={`dropdown-arrow ${isExpanded ? 'expanded' : ''}`}
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M4 6L8 10L12 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
          <span>{title}</span>
        </div>
        <div className="expandable-row-values">
          <div className="value-cell">{fmtMoney(monthlyValue, currency)}</div>
          <div className="value-cell">{fmtMoney(annualValue, currency)}</div>
        </div>
      </div>
      {children && isExpanded && (
        <div className="expandable-row-content">
          {children}
        </div>
      )}
    </div>
  );
}
