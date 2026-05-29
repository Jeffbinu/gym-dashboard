import { TrendingUp, Users, DollarSign, Calendar, Landmark, Download, FileSpreadsheet } from 'lucide-react';

export default function AnalyticsTab() {
  const stats = [
    { label: 'Active Members', val: '1,428', change: '+18.4% YoY', icon: Users, color: 'var(--accent-coral)' },
    { label: 'Monthly Revenue', val: '₹8,42,500', change: '+12.6% MoM', icon: DollarSign, color: 'var(--accent-emerald)' },
    { label: 'Daily Check-ins', val: '412', change: '84% active rate', icon: Calendar, color: 'var(--accent-violet)' },
    { label: 'Active Branches', val: '3', change: '100% operational', icon: Landmark, color: 'var(--accent-cyan)' },
  ];

  const branchPerformance = [
    { name: 'Iron Forge Downtown', members: 642, revenue: '₹3,80,000', percentage: 90 },
    { name: 'Iron Forge North Side', members: 486, revenue: '₹2,90,000', percentage: 72 },
    { name: 'Iron Forge South Metro', members: 300, revenue: '₹1,72,500', percentage: 48 }
  ];

  const peakHours = [
    { time: '6 AM', load: 85 },
    { time: '8 AM', load: 60 },
    { time: '10 AM', load: 30 },
    { time: '12 PM', load: 20 },
    { time: '2 PM', load: 25 },
    { time: '4 PM', load: 50 },
    { time: '6 PM', load: 95 },
    { time: '8 PM', load: 80 },
    { time: '10 PM', load: 40 }
  ];

  return (
    <div className="analytics-tab-container">
      {/* Top Quick Actions Bar */}
      <div className="analytics-actions flex-between glass-card">
        <div className="actions-left">
          <h3>Business Intelligence</h3>
          <p>Real-time revenue, check-in, and location analytics for your franchise.</p>
        </div>
        <div className="btn-group">
          <button className="btn btn-secondary">
            <FileSpreadsheet size={16} />
            <span>Export CSV</span>
          </button>
          <button className="btn btn-primary">
            <Download size={16} />
            <span>Generate Report</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid-3 stats-grid">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="glass-card stat-metric-card">
              <div className="card-top-wrap flex-between">
                <span className="metric-label">{stat.label}</span>
                <div className="metric-icon" style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
                  <Icon size={16} />
                </div>
              </div>
              <div className="metric-value-wrap">
                <span className="metric-val">{stat.val}</span>
                <span className="metric-change" style={{ color: stat.color }}>
                  <TrendingUp size={12} style={{ marginRight: '2px' }} />
                  {stat.change}
                </span>
              </div>
              <div className="card-footer-glow" style={{ background: `linear-gradient(to right, ${stat.color}50, transparent)` }} />
            </div>
          );
        })}
      </div>

      <div className="grid-2 chart-grid-layout">
        {/* Branch Sales Performance bar chart */}
        <div className="glass-card chart-container">
          <div className="chart-header flex-between">
            <h4>Revenue Performance by Location</h4>
            <span className="badge-analytics">Sales (Mo)</span>
          </div>
          
          <div className="branch-list-bar-chart">
            {branchPerformance.map((branch, i) => (
              <div key={i} className="branch-bar-row">
                <div className="row-labels flex-between">
                  <span className="branch-row-name">{branch.name}</span>
                  <span className="branch-row-rev">{branch.revenue} <span className="light-lbl">({branch.members} active)</span></span>
                </div>
                <div className="bar-track">
                  <div 
                    className="bar-fill" 
                    style={{ 
                      width: `${branch.percentage}%`,
                      background: `linear-gradient(to right, var(--accent-coral), var(--accent-violet))`
                    }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Peak Gym Usage hours graph */}
        <div className="glass-card chart-container">
          <div className="chart-header flex-between">
            <h4>Hourly Member Peak Times</h4>
            <span className="badge-analytics">Live Loads</span>
          </div>

          <div className="vertical-bar-chart">
            <div className="chart-bars-wrap">
              {peakHours.map((hour, i) => (
                <div key={i} className="vertical-bar-col">
                  <div className="col-bar-track">
                    <div 
                      className="col-bar-fill" 
                      style={{ 
                        height: `${hour.load}%`,
                        background: hour.load > 75 
                          ? 'linear-gradient(to top, var(--accent-violet), var(--accent-coral))'
                          : 'linear-gradient(to top, var(--bg-hover), var(--accent-violet))'
                      }} 
                    />
                    <span className="col-bar-val-overlay">{hour.load}%</span>
                  </div>
                  <span className="col-bar-label">{hour.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Weekday Check-in Heat Grid Mockup */}
      <div className="glass-card heat-grid-container">
        <div className="chart-header">
          <h4>Weekly Attendance Heatmap</h4>
          <p className="subtitle">Load density across morning, afternoon, and evening shifts.</p>
        </div>

        <div className="week-heat-matrix">
          <div className="shifts-labels">
            <span>Early Bird</span>
            <span>Mid Day</span>
            <span>Peak PM</span>
            <span>Late Shift</span>
          </div>
          <div className="matrix-cells-grid">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
              <div key={day} className="matrix-day-row">
                <span className="matrix-day-lbl">{day}</span>
                <div className="matrix-cells">
                  <span className="heat-cell lvl-3" title="85% load" />
                  <span className="heat-cell lvl-1" title="30% load" />
                  <span className="heat-cell lvl-4" title="98% load" />
                  <span className="heat-cell lvl-2" title="50% load" />
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="heat-legend flex-between">
          <span className="legend-lbl">Peak load levels</span>
          <div className="legend-scales">
            <span>Empty</span>
            <span className="heat-cell lvl-0" />
            <span className="heat-cell lvl-1" />
            <span className="heat-cell lvl-2" />
            <span className="heat-cell lvl-3" />
            <span className="heat-cell lvl-4" />
            <span>Peak</span>
          </div>
        </div>
      </div>

      <style>{`
        .analytics-tab-container {
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
        }

        .analytics-actions {
          padding: 1.25rem 1.75rem;
        }

        .actions-left h3 {
          font-size: 1.25rem;
        }

        .actions-left p {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .btn-group {
          display: flex;
          gap: 0.75rem;
        }

        /* KPI cards */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.25rem;
        }

        .stat-metric-card {
          padding: 1.5rem;
          background-color: var(--bg-surface);
          border: 1px solid var(--border-light);
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .metric-label {
          font-size: 0.8rem;
          color: var(--text-secondary);
          font-weight: 550;
        }

        .metric-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .metric-value-wrap {
          display: flex;
          align-items: baseline;
          gap: 0.75rem;
        }

        .metric-val {
          font-family: var(--font-heading);
          font-size: 2rem;
          font-weight: 800;
          color: #ffffff;
        }

        .metric-change {
          font-size: 0.75rem;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
        }

        .card-footer-glow {
          position: absolute;
          left: 0;
          bottom: 0;
          height: 3px;
          width: 100%;
        }

        /* Charts */
        .chart-grid-layout {
          gap: 1.5rem;
        }

        .chart-container {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-light);
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .chart-header h4 {
          font-size: 1.1rem;
          font-weight: 700;
        }

        .badge-analytics {
          background-color: var(--bg-hover);
          color: var(--text-secondary);
          padding: 0.2rem 0.5rem;
          border-radius: 6px;
          font-size: 0.7rem;
          font-weight: 600;
          border: 1px solid var(--border-light);
        }

        /* Horizontal Bar Chart */
        .branch-list-bar-chart {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .branch-bar-row {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .row-labels {
          font-size: 0.8rem;
        }

        .branch-row-name {
          font-weight: 600;
          color: #ffffff;
        }

        .branch-row-rev {
          font-weight: 700;
          color: #ffffff;
        }

        .light-lbl {
          font-weight: 400;
          color: var(--text-secondary);
          font-size: 0.7rem;
        }

        .bar-track {
          height: 10px;
          background-color: var(--bg-input);
          border-radius: 100px;
          overflow: hidden;
          border: 1px solid var(--border-light);
        }

        .bar-fill {
          height: 100%;
          border-radius: 100px;
          transition: width 1s ease-in-out;
        }

        /* Vertical Bar Chart */
        .vertical-bar-chart {
          height: 200px;
          display: flex;
          align-items: flex-end;
          padding-top: 1rem;
        }

        .chart-bars-wrap {
          display: flex;
          justify-content: space-between;
          width: 100%;
          height: 100%;
          align-items: flex-end;
        }

        .vertical-bar-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          flex: 1;
          height: 100%;
          justify-content: flex-end;
        }

        .col-bar-track {
          width: 16px;
          height: calc(100% - 25px);
          background-color: var(--bg-input);
          border-radius: 100px;
          display: flex;
          align-items: flex-end;
          position: relative;
          cursor: pointer;
          border: 1px solid var(--border-light);
        }

        .col-bar-fill {
          width: 100%;
          border-radius: 100px;
          transition: height 1s ease-in-out;
        }

        .col-bar-val-overlay {
          position: absolute;
          top: -20px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 0.6rem;
          color: #ffffff;
          font-weight: 700;
          opacity: 0;
          transition: opacity 0.2s ease;
          background-color: var(--bg-hover);
          padding: 0.15rem 0.3rem;
          border-radius: 4px;
          pointer-events: none;
          white-space: nowrap;
          border: 1px solid var(--border-light);
        }

        .col-bar-track:hover .col-bar-val-overlay {
          opacity: 1;
        }

        .col-bar-label {
          font-size: 0.65rem;
          color: var(--text-muted);
          font-weight: 600;
        }

        /* Daily telemetry heat map grid */
        .heat-grid-container {
          background-color: var(--bg-surface);
          border: 1px solid var(--border-light);
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .heat-grid-container h4 {
          font-size: 1.1rem;
        }

        .week-heat-matrix {
          display: flex;
          gap: 1rem;
          background-color: var(--bg-input);
          padding: 1.25rem;
          border-radius: 10px;
          border: 1px solid var(--border-light);
          overflow-x: auto;
        }

        .shifts-labels {
          display: flex;
          flex-direction: column;
          justify-content: space-around;
          font-size: 0.7rem;
          color: var(--text-secondary);
          font-weight: 550;
          text-align: right;
          padding-right: 0.5rem;
          border-right: 1px solid var(--border-light);
        }

        .matrix-cells-grid {
          display: flex;
          justify-content: space-between;
          flex: 1;
          min-width: 500px;
        }

        .matrix-day-row {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.6rem;
          flex: 1;
        }

        .matrix-day-lbl {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .matrix-cells {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          width: 100%;
          align-items: center;
        }

        .heat-cell {
          width: 28px;
          height: 28px;
          border-radius: 6px;
          cursor: pointer;
          transition: transform 0.1s ease;
          border: 1px solid rgba(255,255,255,0.02);
        }

        .heat-cell:hover {
          transform: scale(1.1);
        }

        .lvl-0 { background-color: rgba(255,255,255,0.02); }
        .lvl-1 { background-color: rgba(139, 92, 246, 0.15); border-color: rgba(139, 92, 246, 0.3); }
        .lvl-2 { background-color: rgba(139, 92, 246, 0.4); border-color: rgba(139, 92, 246, 0.6); }
        .lvl-3 { background-color: rgba(255, 107, 74, 0.55); border-color: rgba(255, 107, 74, 0.7); }
        .lvl-4 { background-color: var(--accent-coral); border-color: #ffffff; box-shadow: 0 0 10px var(--accent-coral-glow); }

        .heat-legend {
          border-top: 1px solid var(--border-light);
          padding-top: 0.85rem;
        }

        .legend-lbl {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .legend-scales {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        .legend-scales .heat-cell {
          width: 14px;
          height: 14px;
          border-radius: 3px;
        }
      `}</style>
    </div>
  );
}
