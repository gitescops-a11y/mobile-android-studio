import { useApp } from '../context/AppContext';
import {
  Menu, Play, Save, Moon, Sun, Hammer,
  Search, FolderOpen, MoreVertical, X,
  FilePlus, FolderPlus, Undo2, Redo2
} from 'lucide-react';
import { useState } from 'react';

export default function Toolbar() {
  const {
    theme, toggleTheme,
    sidebarOpen, setSidebarOpen,
    saveFile, saveAllFiles, activeTab,
    runBuild, runApp,
    setBottomPanel, setBottomPanelOpen,
    searchInFiles
  } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    searchInFiles(searchInput);
    setBottomPanel('search');
    setBottomPanelOpen(true);
  };

  return (
    <div className="toolbar">
      <div className="toolbar-left">
        <button
          className="toolbar-btn"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          title="Toggle Explorer"
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div className="toolbar-title">
          <span className="toolbar-logo">{'</>'}</span>
          <span className="toolbar-name">Mobile Studio</span>
        </div>
      </div>

      {searchOpen && (
        <form className="toolbar-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search in files..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            autoFocus
          />
          <button type="submit" className="toolbar-btn small">
            <Search size={16} />
          </button>
          <button
            type="button"
            className="toolbar-btn small"
            onClick={() => { setSearchOpen(false); setSearchInput(''); }}
          >
            <X size={16} />
          </button>
        </form>
      )}

      <div className="toolbar-right">
        {!searchOpen && (
          <button className="toolbar-btn" onClick={() => setSearchOpen(true)} title="Search">
            <Search size={20} />
          </button>
        )}
        <button
          className="toolbar-btn run-btn"
          onClick={runApp}
          title="Run"
        >
          <Play size={18} />
        </button>
        <button
          className="toolbar-btn"
          onClick={runBuild}
          title="Build"
        >
          <Hammer size={18} />
        </button>
        <button className="toolbar-btn" onClick={toggleTheme} title="Toggle Theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button
          className="toolbar-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          title="More"
        >
          <MoreVertical size={18} />
        </button>
      </div>

      {menuOpen && (
        <>
          <div className="menu-backdrop" onClick={() => setMenuOpen(false)} />
          <div className="dropdown-menu">
            <button onClick={() => { if (activeTab) saveFile(activeTab); setMenuOpen(false); }}>
              <Save size={16} /> Save File
            </button>
            <button onClick={() => { saveAllFiles(); setMenuOpen(false); }}>
              <Save size={16} /> Save All
            </button>
            <div className="menu-divider" />
            <button onClick={() => { setMenuOpen(false); }}>
              <Undo2 size={16} /> Undo
            </button>
            <button onClick={() => { setMenuOpen(false); }}>
              <Redo2 size={16} /> Redo
            </button>
            <div className="menu-divider" />
            <button onClick={() => { setMenuOpen(false); }}>
              <FilePlus size={16} /> New File
            </button>
            <button onClick={() => { setMenuOpen(false); }}>
              <FolderPlus size={16} /> New Folder
            </button>
          </div>
        </>
      )}
    </div>
  );
}
