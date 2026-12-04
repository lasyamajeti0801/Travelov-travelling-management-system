import React, { useState } from 'react';
import { Badge } from '@travelov/ui';

interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  actorRole: string;
  action: string;
  entity: string;
  status: 'SUCCESS' | 'FAILURE' | 'WARNING';
  ipAddress: string;
  details: string;
}

export const AuditLogsPage: React.FC = () => {
  const [filterAction, setFilterAction] = useState<string>('ALL');
  const [selectedLog, setSelectedLog] = useState<AuditLogEntry | null>(null);

  const logs: AuditLogEntry[] = [
    {
      id: 'AUD-9021',
      timestamp: '2026-03-09 10:45:12',
      actor: 'kalyani@travelov.internal',
      actorRole: 'SUPER_ADMIN',
      action: 'CONFIG_UPDATE',
      entity: 'SystemConfig:HeuristicWeights',
      status: 'SUCCESS',
      ipAddress: '127.0.0.1 (Localhost)',
      details: '{"weightBudget": 30, "weightProximity": 25, "weightRating": 25, "weightPopularity": 20}'
    },
    {
      id: 'AUD-9020',
      timestamp: '2026-03-09 09:30:05',
      actor: 'kalyani@travelov.internal',
      actorRole: 'SUPER_ADMIN',
      action: 'PAYOUT_DISPATCH',
      entity: 'PartnerPayout:PAY-2026-001',
      status: 'SUCCESS',
      ipAddress: '127.0.0.1 (Localhost)',
      details: '{"partner": "Taj Fort Aguada Resort", "netAmount": 155100, "currency": "INR", "channel": "NEFT"}'
    },
    {
      id: 'AUD-9019',
      timestamp: '2026-03-09 08:14:22',
      actor: 'rahul.sharma@example.com',
      actorRole: 'TRAVELER',
      action: 'WALLET_TOPUP',
      entity: 'WalletTransaction:WTX-5819',
      status: 'SUCCESS',
      ipAddress: '192.168.1.45',
      details: '{"amount": 5000, "gateway": "SIMULATED_UPI", "vpa": "rahul@oksbi"}'
    },
    {
      id: 'AUD-9018',
      timestamp: '2026-03-08 22:40:11',
      actor: 'system.security',
      actorRole: 'SYSTEM_DAEMON',
      action: 'RATE_LIMIT_BLOCKED',
      entity: 'AuthTokenRoute:/api/auth/login',
      status: 'WARNING',
      ipAddress: '10.0.0.88',
      details: '{"reason": "Exceeded 5 failed password attempts in 60s window", "action": "Temporary IP freeze"}'
    },
    {
      id: 'AUD-9017',
      timestamp: '2026-03-08 19:15:33',
      actor: 'kalyani@travelov.internal',
      actorRole: 'SUPER_ADMIN',
      action: 'USER_SUSPEND',
      entity: 'UserAccount:usr-5',
      status: 'SUCCESS',
      ipAddress: '127.0.0.1 (Localhost)',
      details: '{"targetUser": "vikas.m@example.com", "reason": "Violation of community booking policy"}'
    },
    {
      id: 'AUD-9016',
      timestamp: '2026-03-08 17:02:40',
      actor: 'ananya.r@example.com',
      actorRole: 'TRAVELER',
      action: 'BOOKING_CANCEL',
      entity: 'BookingOrder:BKG-BOM-KER-4120',
      status: 'SUCCESS',
      ipAddress: '192.168.1.102',
      details: '{"cancellationFee": 5400, "refundProcessed": 48600, "reason": "Personal medical emergency"}'
    }
  ];

  const filteredLogs = logs.filter(l => {
    if (filterAction !== 'ALL' && !l.action.includes(filterAction)) return false;
    return true;
  });

  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Header & Filter */}
      <div style={{
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 20,
        border: '1px solid #334155',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 16
      }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {['ALL', 'CONFIG', 'PAYOUT', 'WALLET', 'RATE_LIMIT', 'USER', 'BOOKING'].map(act => (
            <button
              key={act}
              onClick={() => setFilterAction(act)}
              style={{
                padding: '8px 16px',
                borderRadius: 8,
                backgroundColor: filterAction === act ? '#0284C7' : '#0F172A',
                color: filterAction === act ? '#FFFFFF' : '#94A3B8',
                border: '1px solid #334155',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              {act}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Badge variant="success">Append-Only Immutable Ledger</Badge>
          <span style={{ fontSize: 12, color: '#94A3B8' }}>{filteredLogs.length} audit entries</span>
        </div>
      </div>

      {/* Logs Table */}
      <div style={{
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 24,
        border: '1px solid #334155'
      }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #334155', color: '#94A3B8' }}>
                <th style={{ padding: '12px 16px' }}>Timestamp</th>
                <th style={{ padding: '12px 16px' }}>Actor</th>
                <th style={{ padding: '12px 16px' }}>Action</th>
                <th style={{ padding: '12px 16px' }}>Target Entity</th>
                <th style={{ padding: '12px 16px' }}>IP / Origin</th>
                <th style={{ padding: '12px 16px' }}>Status</th>
                <th style={{ padding: '12px 16px', textAlign: 'right' }}>Payload</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map(log => (
                <tr key={log.id} style={{ borderBottom: '1px solid #1E293B' }}>
                  <td style={{ padding: '14px 16px', color: '#94A3B8', whiteSpace: 'nowrap' }}>{log.timestamp}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ fontWeight: 600, color: '#F1F5F9' }}>{log.actor}</div>
                    <div style={{ fontSize: 11, color: '#64748B' }}>{log.actorRole}</div>
                  </td>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#38BDF8' }}>{log.action}</td>
                  <td style={{ padding: '14px 16px', color: '#CBD5E1', fontFamily: 'monospace', fontSize: 12 }}>
                    {log.entity}
                  </td>
                  <td style={{ padding: '14px 16px', color: '#94A3B8', fontSize: 12 }}>{log.ipAddress}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <Badge variant={log.status === 'SUCCESS' ? 'success' : log.status === 'WARNING' ? 'warning' : 'danger'}>
                      {log.status}
                    </Badge>
                  </td>
                  <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                    <button
                      onClick={() => setSelectedLog(log)}
                      style={{
                        backgroundColor: '#0F172A',
                        color: '#38BDF8',
                        border: '1px solid #334155',
                        borderRadius: 6,
                        padding: '4px 10px',
                        fontSize: 12,
                        cursor: 'pointer',
                        fontWeight: 600
                      }}
                    >
                      Inspect JSON
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payload Modal */}
      {selectedLog && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.75)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 50
        }}>
          <div style={{
            backgroundColor: '#1E293B',
            borderRadius: 16,
            padding: 32,
            maxWidth: 600,
            width: '90%',
            border: '1px solid #334155'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3 style={{ fontSize: 18, fontWeight: 800, margin: 0, color: '#FFFFFF' }}>
                Audit Payload: {selectedLog.id}
              </h3>
              <button
                onClick={() => setSelectedLog(null)}
                style={{ background: 'none', border: 'none', color: '#94A3B8', fontSize: 18, cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            <div style={{ marginBottom: 16, fontSize: 13, color: '#CBD5E1' }}>
              <div><strong>Action:</strong> {selectedLog.action}</div>
              <div><strong>Actor:</strong> {selectedLog.actor} ({selectedLog.actorRole})</div>
              <div><strong>Timestamp:</strong> {selectedLog.timestamp}</div>
            </div>

            <pre style={{
              backgroundColor: '#0F172A',
              borderRadius: 8,
              padding: 16,
              color: '#38BDF8',
              fontSize: 12,
              fontFamily: 'monospace',
              overflowX: 'auto',
              border: '1px solid #334155',
              maxHeight: 250
            }}>
              {JSON.stringify(JSON.parse(selectedLog.details), null, 2)}
            </pre>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 24 }}>
              <button
                onClick={() => setSelectedLog(null)}
                style={{
                  padding: '8px 20px',
                  borderRadius: 8,
                  backgroundColor: '#0284C7',
                  color: '#FFF',
                  border: 'none',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
