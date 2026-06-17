import React from 'react';

const mockAlerts = [
  { id: 'AL-1001', subject: 'Max (Golden Retriever)', status: 'ACTIVE', location: 'Curauma, Valparaíso', time: '2 hours ago' },
  { id: 'AL-1002', subject: 'Luna (Siamese Cat)', status: 'RESOLVED', location: 'Viña del Mar', time: '1 day ago' },
];

const mockSightings = [
  { id: 'SG-2001', alertId: 'AL-1001', spotter: 'Juan P.', location: 'Curauma Center', confidence: 'High' },
  { id: 'SG-2002', alertId: 'AL-1003', spotter: 'Maria S.', location: 'Plaza Sotomayor', confidence: 'Medium' },
];

export default function ModerationDashboard() {
  return (
    <div className="min-h-screen bg-[var(--color-brand-navy-base)] text-[var(--color-brand-slate-lightest)] p-8">
      <header className="mb-10 border-b border-[var(--color-brand-navy-lighter)] pb-4 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[var(--color-brand-slate-lightest)] tracking-tight">Back to me</h1>
          <p className="text-[var(--color-brand-slate)] mt-1">Admin Moderation Dashboard</p>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-[var(--color-brand-electric)] text-sm font-mono bg-[var(--color-brand-navy-light)] px-3 py-1 rounded-full">System Normal</span>
          <div className="h-10 w-10 rounded-full bg-[var(--color-brand-navy-lighter)] border border-[var(--color-brand-electric)] flex items-center justify-center font-bold text-sm">A</div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Active Alerts Panel */}
        <div className="bg-[var(--color-brand-navy-light)] rounded-xl border border-[var(--color-brand-navy-lighter)] overflow-hidden shadow-2xl transition-transform hover:-translate-y-1 duration-300">
          <div className="p-6 border-b border-[var(--color-brand-navy-lighter)] flex justify-between items-center">
            <h2 className="text-xl font-semibold text-[var(--color-brand-slate-lightest)] flex items-center">
              <span className="w-2 h-2 rounded-full bg-[var(--color-brand-electric)] mr-3"></span>
              Recent Alerts
            </h2>
            <button className="text-sm text-[var(--color-brand-electric)] hover:text-white transition-colors">View All</button>
          </div>
          <div className="p-0">
            <ul className="divide-y divide-[var(--color-brand-navy-lighter)]">
              {mockAlerts.map(alert => (
                <li key={alert.id} className="p-6 hover:bg-[var(--color-brand-navy-lighter)] transition-colors cursor-pointer group">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-[var(--color-brand-slate-lightest)] group-hover:text-[var(--color-brand-electric)] transition-colors">{alert.subject}</p>
                      <p className="text-sm text-[var(--color-brand-slate)] mt-1">{alert.location}</p>
                    </div>
                    <div className="text-right">
                      <span className={`text-xs px-2 py-1 rounded-full font-mono ${alert.status === 'ACTIVE' ? 'bg-red-900/30 text-red-400 border border-red-800' : 'bg-green-900/30 text-green-400 border border-green-800'}`}>
                        {alert.status}
                      </span>
                      <p className="text-xs text-[var(--color-brand-slate)] mt-2">{alert.time}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Recent Sightings Panel */}
        <div className="bg-[var(--color-brand-navy-light)] rounded-xl border border-[var(--color-brand-navy-lighter)] overflow-hidden shadow-2xl transition-transform hover:-translate-y-1 duration-300">
          <div className="p-6 border-b border-[var(--color-brand-navy-lighter)] flex justify-between items-center">
            <h2 className="text-xl font-semibold text-[var(--color-brand-slate-lightest)] flex items-center">
              <span className="w-2 h-2 rounded-full bg-blue-400 mr-3 animate-pulse"></span>
              Live Sightings
            </h2>
            <button className="text-sm text-[var(--color-brand-electric)] hover:text-white transition-colors">Filter</button>
          </div>
          <div className="p-0">
            <ul className="divide-y divide-[var(--color-brand-navy-lighter)]">
              {mockSightings.map(sighting => (
                <li key={sighting.id} className="p-6 hover:bg-[var(--color-brand-navy-lighter)] transition-colors cursor-pointer">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-[var(--color-brand-slate-lightest)]">Ref: {sighting.alertId}</p>
                      <p className="text-sm text-[var(--color-brand-slate)] mt-1">Spotted by {sighting.spotter} at {sighting.location}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs px-2 py-1 rounded-full font-mono bg-blue-900/30 text-blue-400 border border-blue-800">
                        {sighting.confidence} Match
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
