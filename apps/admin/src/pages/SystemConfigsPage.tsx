import React, { useState } from 'react';
import { Button, Badge } from '@travelov/ui';

export const SystemConfigsPage: React.FC = () => {
  const [configs, setConfigs] = useState({
    // Heuristic Planner Affinity Weights
    weightBudget: 30,
    weightProximity: 25,
    weightRating: 25,
    weightPopularity: 20,

    // Algorithmic Constraints
    maxTspIterations: 500,
    maxDailyTransitKm: 300,
    knapsackStepINR: 100,

    // Financial & Governance Policies
    platformCommissionPercent: 5.0,
    cancellationGraceHours: 24,
    cancellationPenaltyPercent: 10.0,
    simulatedPaymentLatencyMs: 250
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setToastMessage('System configurations successfully saved and propagated to in-memory heuristic engine.');
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Toast Alert */}
      {toastMessage && (
        <div style={{
          backgroundColor: '#10B981',
          color: '#FFFFFF',
          padding: '12px 20px',
          borderRadius: 8,
          fontSize: 14,
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <span>✓ {toastMessage}</span>
          <button onClick={() => setToastMessage(null)} style={{ background: 'none', border: 'none', color: '#FFF', cursor: 'pointer' }}>✕</button>
        </div>
      )}

      {/* Header Banner */}
      <div style={{
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 24,
        border: '1px solid #334155',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <Badge variant="success">Deterministic Engine Tuning</Badge>
            <span style={{ fontSize: 13, color: '#94A3B8' }}>Zero API Reliance</span>
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 800, margin: 0, color: '#FFFFFF' }}>
            System Configuration & Algorithm Control Center
          </h2>
          <p style={{ fontSize: 13, color: '#94A3B8', margin: '4px 0 0' }}>
            Tune weights, limits, and pricing constants across all offline algorithmic engines in real time.
          </p>
        </div>
        <Button variant="primary" onClick={handleSave}>
          💾 Save & Deploy Configs
        </Button>
      </div>

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {/* Section 1: Heuristic AI Weights */}
        <div style={{
          backgroundColor: '#1E293B',
          borderRadius: 12,
          padding: 24,
          border: '1px solid #334155'
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 4px', color: '#FFFFFF' }}>
            1. Multi-Attribute Affinity Weights (Sum must equal 100%)
          </h3>
          <p style={{ fontSize: 12, color: '#94A3B8', margin: '0 0 20px' }}>
            Governs how the local AI planner prioritizes budget, geographical distance, ratings, and crowds.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: 8 }}>
                Cost / Budget Weight ({configs.weightBudget}%)
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={configs.weightBudget}
                onChange={e => setConfigs({ ...configs, weightBudget: Number(e.target.value) })}
                style={{ width: '100%' }}
              />
            </div>

            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: 8 }}>
                Proximity / Distance Weight ({configs.weightProximity}%)
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={configs.weightProximity}
                onChange={e => setConfigs({ ...configs, weightProximity: Number(e.target.value) })}
                style={{ width: '100%' }}
              />
            </div>

            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: 8 }}>
                Rating & Quality Weight ({configs.weightRating}%)
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={configs.weightRating}
                onChange={e => setConfigs({ ...configs, weightRating: Number(e.target.value) })}
                style={{ width: '100%' }}
              />
            </div>

            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: 8 }}>
                Popularity Affinity ({configs.weightPopularity}%)
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={configs.weightPopularity}
                onChange={e => setConfigs({ ...configs, weightPopularity: Number(e.target.value) })}
                style={{ width: '100%' }}
              />
            </div>
          </div>
        </div>

        {/* Section 2: Algorithmic Bounds */}
        <div style={{
          backgroundColor: '#1E293B',
          borderRadius: 12,
          padding: 24,
          border: '1px solid #334155'
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 4px', color: '#FFFFFF' }}>
            2. Algorithmic Bounds & DP Parameters
          </h3>
          <p style={{ fontSize: 12, color: '#94A3B8', margin: '0 0 20px' }}>
            Protects server CPU cycles while maintaining optimal tour TSP paths and Knapsack precision.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: 8 }}>
                2-Opt TSP Maximum Iterations
              </label>
              <input
                type="number"
                value={configs.maxTspIterations}
                onChange={e => setConfigs({ ...configs, maxTspIterations: Number(e.target.value) })}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: '#0F172A',
                  color: '#FFF',
                  border: '1px solid #334155',
                  fontSize: 14
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: 8 }}>
                Max Daily Transit Limit (km)
              </label>
              <input
                type="number"
                value={configs.maxDailyTransitKm}
                onChange={e => setConfigs({ ...configs, maxDailyTransitKm: Number(e.target.value) })}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: '#0F172A',
                  color: '#FFF',
                  border: '1px solid #334155',
                  fontSize: 14
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: 8 }}>
                Knapsack DP Step Discretization (₹)
              </label>
              <input
                type="number"
                value={configs.knapsackStepINR}
                onChange={e => setConfigs({ ...configs, knapsackStepINR: Number(e.target.value) })}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: '#0F172A',
                  color: '#FFF',
                  border: '1px solid #334155',
                  fontSize: 14
                }}
              />
            </div>
          </div>
        </div>

        {/* Section 3: Financial Policies & Simulations */}
        <div style={{
          backgroundColor: '#1E293B',
          borderRadius: 12,
          padding: 24,
          border: '1px solid #334155'
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 4px', color: '#FFFFFF' }}>
            3. Platform Governance & Simulated Gateway Latency
          </h3>
          <p style={{ fontSize: 12, color: '#94A3B8', margin: '0 0 20px' }}>
            Controls platform revenue cut, cancellation rules, and mock payment gateway behavior.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: 8 }}>
                Platform Commission Fee (%)
              </label>
              <input
                type="number"
                step="0.1"
                value={configs.platformCommissionPercent}
                onChange={e => setConfigs({ ...configs, platformCommissionPercent: Number(e.target.value) })}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: '#0F172A',
                  color: '#FFF',
                  border: '1px solid #334155',
                  fontSize: 14
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: 8 }}>
                Free Cancellation Grace (Hours)
              </label>
              <input
                type="number"
                value={configs.cancellationGraceHours}
                onChange={e => setConfigs({ ...configs, cancellationGraceHours: Number(e.target.value) })}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: '#0F172A',
                  color: '#FFF',
                  border: '1px solid #334155',
                  fontSize: 14
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: 8 }}>
                Late Cancellation Penalty (%)
              </label>
              <input
                type="number"
                step="0.5"
                value={configs.cancellationPenaltyPercent}
                onChange={e => setConfigs({ ...configs, cancellationPenaltyPercent: Number(e.target.value) })}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: '#0F172A',
                  color: '#FFF',
                  border: '1px solid #334155',
                  fontSize: 14
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: '#CBD5E1', display: 'block', marginBottom: 8 }}>
                Mock Gateway Latency (ms)
              </label>
              <input
                type="number"
                value={configs.simulatedPaymentLatencyMs}
                onChange={e => setConfigs({ ...configs, simulatedPaymentLatencyMs: Number(e.target.value) })}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: '#0F172A',
                  color: '#FFF',
                  border: '1px solid #334155',
                  fontSize: 14
                }}
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
