import { AppProvider, useApp } from './context/AppContext';
import Toolbar from './components/Toolbar';
import FileExplorer from './components/FileExplorer';
import TabBar from './components/TabBar';
import CodeEditor from './components/CodeEditor';
import BottomPanel from './components/BottomPanel';
import StatusBar from './components/StatusBar';
import './App.css';

function AppLayout() {
  const { theme, sidebarOpen, setSidebarOpen } = useApp();

  return (
    <div className={`app ${theme}`}>
      <Toolbar />
      <div className="main-content">
        {sidebarOpen && (
          <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
        )}
        <FileExplorer />
        <div className="editor-area">
          <TabBar />
          <CodeEditor />
        </div>
      </div>
      <BottomPanel />
      <StatusBar />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppLayout />
    </AppProvider>
  );
}
