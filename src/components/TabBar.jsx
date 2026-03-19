import { useApp } from '../context/AppContext';
import { X, FileCode } from 'lucide-react';

export default function TabBar() {
  const { openTabs, activeTab, setActiveTab, closeTab } = useApp();

  if (openTabs.length === 0) return null;

  return (
    <div className="tab-bar">
      <div className="tab-list">
        {openTabs.map((tab) => (
          <div
            key={tab.path}
            className={`tab ${activeTab === tab.path ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.path)}
          >
            <FileCode size={14} className="tab-icon" />
            <span className="tab-name">
              {tab.name}
              {tab.modified && <span className="tab-modified">*</span>}
            </span>
            <button
              className="tab-close"
              onClick={(e) => { e.stopPropagation(); closeTab(tab.path); }}
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
