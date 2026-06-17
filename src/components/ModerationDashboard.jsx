import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import MapView from './MapView';

const mockAlerts = [
  { id: 'AL-1001', subject: 'Max (Golden Retriever)', status: 'ACTIVE', location: 'Curauma, Valparaíso', time: '2 hours ago' },
  { id: 'AL-1002', subject: 'Luna (Siamese Cat)', status: 'RESOLVED', location: 'Viña del Mar', time: '1 day ago' },
];

const mockSightings = [
  { id: 'SG-2001', alertId: 'AL-1001', spotter: 'Juan P.', location: 'Curauma Center', confidence: 'High' },
  { id: 'SG-2002', alertId: 'AL-1003', spotter: 'Maria S.', location: 'Plaza Sotomayor', confidence: 'Medium' },
];

export default function ModerationDashboard() {
  const { t, i18n } = useTranslation();
  const [alerts, setAlerts] = useState([]);
  const [sightings, setSightings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';
        
        // Fetch nearby alerts (mock center of valparaiso for now)
        const alertsRes = await fetch(`${baseUrl}/alerts/nearby?latitude=-33.0456&longitude=-71.6203`);
        const alertsData = await alertsRes.json();
        
        // We'll just display empty sightings if the endpoint isn't ready
        // But assuming /sightings?alert_id=... is implemented or we fetch all
        // For now we'll just set alerts
        if (alertsData.items) {
          setAlerts(alertsData.items);
        }
      } catch (error) {
        console.error("Failed to fetch data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'es' ? 'en' : 'es';
    i18n.changeLanguage(newLang);
  };

  return (
    <div className="min-h-screen bg-[var(--color-brand-navy-base)] text-[var(--color-brand-slate-lightest)] p-8">
      <header className="mb-10 border-b border-[var(--color-brand-navy-lighter)] pb-4 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[var(--color-brand-slate-lightest)] tracking-tight">{t('dashboard.title')}</h1>
          <p className="text-[var(--color-brand-slate)] mt-1">{t('dashboard.subtitle')}</p>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={toggleLanguage}
            className="text-[var(--color-brand-slate-lightest)] text-sm font-semibold bg-[var(--color-brand-navy-lighter)] hover:bg-[var(--color-brand-electric)] hover:text-white transition-colors px-3 py-1 rounded-full cursor-pointer"
          >
            {i18n.language === 'es' ? 'EN' : 'ES'}
          </button>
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
              {t('dashboard.stats.active_alerts')}
            </h2>
            <button className="text-sm text-[var(--color-brand-electric)] hover:text-white transition-colors">View All</button>
          </div>
          <div className="p-0">
            <ul className="divide-y divide-[var(--color-brand-navy-lighter)]">
              {loading ? (
                <li className="p-6 text-[var(--color-brand-slate)]">Loading alerts...</li>
              ) : alerts.length === 0 ? (
                <li className="p-6 text-[var(--color-brand-slate)]">No active alerts found in your area.</li>
              ) : (
                alerts.map(alert => (
                  <li key={alert.alert_id} className="p-6 hover:bg-[var(--color-brand-navy-lighter)] transition-colors cursor-pointer group">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium text-[var(--color-brand-slate-lightest)] group-hover:text-[var(--color-brand-electric)] transition-colors">{alert.subject_id}</p>
                        <p className="text-sm text-[var(--color-brand-slate)] mt-1">{alert.latitude}, {alert.longitude}</p>
                      </div>
                      <div className="text-right">
                        <span className={`text-xs px-2 py-1 rounded-full font-mono ${alert.status === 'ACTIVE' ? 'bg-red-900/30 text-red-400 border border-red-800' : 'bg-green-900/30 text-green-400 border border-green-800'}`}>
                          {alert.status}
                        </span>
                        <p className="text-xs text-[var(--color-brand-slate)] mt-2">{new Date(alert.created_at).toLocaleString()}</p>
                      </div>
                    </div>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>

        {/* Recent Sightings / Map Panel */}
        <div className="bg-[var(--color-brand-navy-light)] rounded-xl border border-[var(--color-brand-navy-lighter)] overflow-hidden shadow-2xl transition-transform hover:-translate-y-1 duration-300">
          <div className="p-6 border-b border-[var(--color-brand-navy-lighter)] flex justify-between items-center">
            <h2 className="text-xl font-semibold text-[var(--color-brand-slate-lightest)] flex items-center">
              <span className="w-2 h-2 rounded-full bg-blue-400 mr-3 animate-pulse"></span>
              {t('dashboard.map.title')}
            </h2>
            <button className="text-sm text-[var(--color-brand-electric)] hover:text-white transition-colors">Filter</button>
          </div>
          <div className="p-6">
            <MapView alerts={alerts} />
          </div>
        </div>

      </div>
    </div>
  );
}
