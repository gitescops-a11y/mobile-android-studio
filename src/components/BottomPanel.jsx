import { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Terminal, AlertTriangle, Search, ChevronDown, ChevronUp, FileCode } from 'lucide-react';

function TerminalPanel() {
  const { terminalLines, executeCommand } = useApp();
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [terminalLines]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      setCmdHistory(prev => [input, ...prev]);
      setHistoryIdx(-1);
    }
    executeCommand(input);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIdx < cmdHistory.length - 1) {
        const newIdx = historyIdx + 1;
        setHistoryIdx(newIdx);
        setInput(cmdHistory[newIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const newIdx = historyIdx - 1;
        setHistoryIdx(newIdx);
        setInput(cmdHistory[newIdx]);
      } else {
        setHistoryIdx(-1);
        setInput('');
      }
    }
  };

  return (
    <div className="terminal-panel">
      <div className="terminal-output" ref={scrollRef} onClick={() => inputRef.current?.focus()}>
        {terminalLines.map((line, i) => (
          <div key={i} className={`terminal-line ${line.type}`}>
            {line.text}
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="terminal-input-row">
        <span className="terminal-prompt">$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="terminal-input"
          placeholder="Type a command..."
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
        />
      </form>
    </div>
  );
}

function OutputPanel() {
  const { buildOutput } = useApp();
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [buildOutput]);

  return (
    <div className="output-panel" ref={scrollRef}>
      {buildOutput.length === 0 ? (
        <div className="output-empty">No build output yet. Click Run or Build to start.</div>
      ) : (
        buildOutput.map((line, i) => (
          <div key={i} className={`output-line ${line.includes('SUCCESSFUL') ? 'success' : line.includes('FAILED') || line.includes('ERROR') ? 'error' : ''}`}>
            {line}
          </div>
        ))
      )}
    </div>
  );
}

function ProblemsPanel() {
  const { problems } = useApp();

  return (
    <div className="problems-panel">
      {problems.length === 0 ? (
        <div className="problems-empty">
          <AlertTriangle size={24} />
          <span>No problems detected</span>
        </div>
      ) : (
        problems.map((problem, i) => (
          <div key={i} className={`problem-item ${problem.severity}`}>
            <AlertTriangle size={14} />
            <span className="problem-file">{problem.file}:{problem.line}</span>
            <span className="problem-text">{problem.message}</span>
          </div>
        ))
      )}
    </div>
  );
}

function SearchPanel() {
  const { searchResults, searchQuery, openFile } = useApp();

  return (
    <div className="search-panel">
      {searchQuery && (
        <div className="search-header-info">
          {searchResults.length} result(s) for &quot;{searchQuery}&quot;
        </div>
      )}
      {searchResults.length === 0 ? (
        <div className="search-empty">
          <Search size={24} />
          <span>{searchQuery ? 'No results found' : 'Use the search bar to find in files'}</span>
        </div>
      ) : (
        searchResults.map((result, i) => (
          <div
            key={i}
            className="search-result-item"
            onClick={() => openFile(result.file)}
          >
            <div className="search-result-file">
              <FileCode size={14} />
              <span>{result.file}</span>
              <span className="search-result-line">Line {result.line}</span>
            </div>
            <div className="search-result-text">{result.text}</div>
          </div>
        ))
      )}
    </div>
  );
}

export default function BottomPanel() {
  const { bottomPanel, setBottomPanel, bottomPanelOpen, setBottomPanelOpen } = useApp();

  const tabs = [
    { id: 'terminal', label: 'Terminal', icon: <Terminal size={14} /> },
    { id: 'output', label: 'Output', icon: <FileCode size={14} /> },
    { id: 'problems', label: 'Problems', icon: <AlertTriangle size={14} /> },
    { id: 'search', label: 'Search', icon: <Search size={14} /> },
  ];

  return (
    <div className={`bottom-panel ${bottomPanelOpen ? 'open' : ''}`}>
      <div className="bottom-panel-header">
        <div className="bottom-panel-tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`bottom-tab ${bottomPanel === tab.id ? 'active' : ''}`}
              onClick={() => {
                if (bottomPanel === tab.id && bottomPanelOpen) {
                  setBottomPanelOpen(false);
                } else {
                  setBottomPanel(tab.id);
                  setBottomPanelOpen(true);
                }
              }}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
        <button
          className="bottom-panel-toggle"
          onClick={() => setBottomPanelOpen(!bottomPanelOpen)}
        >
          {bottomPanelOpen ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
        </button>
      </div>
      {bottomPanelOpen && (
        <div className="bottom-panel-content">
          {bottomPanel === 'terminal' && <TerminalPanel />}
          {bottomPanel === 'output' && <OutputPanel />}
          {bottomPanel === 'problems' && <ProblemsPanel />}
          {bottomPanel === 'search' && <SearchPanel />}
        </div>
      )}
    </div>
  );
}
