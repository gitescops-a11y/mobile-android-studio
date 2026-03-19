import { useApp } from '../context/AppContext';
import { GitBranch, AlertTriangle, CheckCircle } from 'lucide-react';

export default function StatusBar() {
  const { activeTab, openTabs, problems } = useApp();
  const activeFile = openTabs.find(t => t.path === activeTab);

  return (
    <div className="status-bar">
      <div className="status-left">
        <span className="status-item">
          <GitBranch size={12} />
          main
        </span>
        {problems.length === 0 ? (
          <span className="status-item success">
            <CheckCircle size={12} />
            0 issues
          </span>
        ) : (
          <span className="status-item warning">
            <AlertTriangle size={12} />
            {problems.length} issue(s)
          </span>
        )}
      </div>
      <div className="status-right">
        {activeFile && (
          <>
            <span className="status-item">{activeFile.language}</span>
            <span className="status-item">UTF-8</span>
            <span className="status-item">LF</span>
          </>
        )}
      </div>
    </div>
  );
}
