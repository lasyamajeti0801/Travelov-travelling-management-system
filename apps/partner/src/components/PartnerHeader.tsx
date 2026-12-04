import React from 'react';
import { Button, Badge } from '@travelov/ui';

export interface PartnerHeaderProps {
  title: string;
  subtitle?: string;
  onQuickAdd?: () => void;
  quickAddLabel?: string;
}

export const PartnerHeader: React.FC<PartnerHeaderProps> = ({
  title,
  subtitle,
  onQuickAdd,
  quickAddLabel = '+ Add Inventory'
}) => {
  return (
    <header style={{
      height: 70,
      backgroundColor: '#0F172A',
      borderBottom: '1px solid #1E293B',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 28px',
      position: 'sticky',
      top: 0,
      zIndex: 10
    }}>
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0, color: '#FFFFFF' }}>
          {title}
        </h2>
        {subtitle && (
          <p style={{ fontSize: 12, margin: 0, color: '#94A3B8' }}>
            {subtitle}
          </p>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <Badge variant="success">Merchant Status: Active</Badge>

        {onQuickAdd && (
          <Button variant="primary" size="sm" onClick={onQuickAdd}>
            {quickAddLabel}
          </Button>
        )}
      </div>
    </header>
  );
};
