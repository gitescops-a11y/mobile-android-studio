import { createContext, useContext, useState, useCallback } from 'react';
import { defaultFiles, getFileByPath, setFileContent, addFile, deleteItem, getLanguageFromFileName } from '../utils/fileSystem';

const AppContext = createContext(null);

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState('dark');
  const [fileTree, setFileTree] = useState(structuredClone(defaultFiles));
  const [openTabs, setOpenTabs] = useState([]);
  const [activeTab, setActiveTab] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [bottomPanel, setBottomPanel] = useState('terminal');
  const [bottomPanelOpen, setBottomPanelOpen] = useState(false);
  const [terminalLines, setTerminalLines] = useState([
    { type: 'system', text: 'Mobile Android Studio Terminal v1.0' },
    { type: 'system', text: 'Type "help" for available commands.' },
    { type: 'system', text: '' },
  ]);
  const [buildOutput, setBuildOutput] = useState([]);
  const [problems, setProblems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  }, []);

  const openFile = useCallback((filePath) => {
    const file = getFileByPath(fileTree, filePath);
    if (!file || file.type !== 'file') return;

    const existingTab = openTabs.find(t => t.path === filePath);
    if (existingTab) {
      setActiveTab(filePath);
      return;
    }

    const fileName = filePath.split('/').pop();
    const newTab = {
      path: filePath,
      name: fileName,
      language: file.language,
      content: file.content,
      modified: false,
    };

    setOpenTabs(prev => [...prev, newTab]);
    setActiveTab(filePath);
    setSidebarOpen(false);
  }, [fileTree, openTabs]);

  const closeTab = useCallback((filePath) => {
    setOpenTabs(prev => {
      const newTabs = prev.filter(t => t.path !== filePath);
      if (activeTab === filePath) {
        setActiveTab(newTabs.length > 0 ? newTabs[newTabs.length - 1].path : null);
      }
      return newTabs;
    });
  }, [activeTab]);

  const updateFileContent = useCallback((filePath, content) => {
    setOpenTabs(prev => prev.map(tab =>
      tab.path === filePath ? { ...tab, content, modified: true } : tab
    ));
  }, []);

  const saveFile = useCallback((filePath) => {
    const tab = openTabs.find(t => t.path === filePath);
    if (!tab) return;

    const newTree = structuredClone(fileTree);
    setFileContent(newTree, filePath, tab.content);
    setFileTree(newTree);
    setOpenTabs(prev => prev.map(t =>
      t.path === filePath ? { ...t, modified: false } : t
    ));

    addTerminalLine('system', `File saved: ${filePath}`);
  }, [fileTree, openTabs, addTerminalLine]);

  const saveAllFiles = useCallback(() => {
    const newTree = structuredClone(fileTree);
    let savedCount = 0;
    openTabs.forEach(tab => {
      if (tab.modified) {
        setFileContent(newTree, tab.path, tab.content);
        savedCount++;
      }
    });
    setFileTree(newTree);
    setOpenTabs(prev => prev.map(t => ({ ...t, modified: false })));
    addTerminalLine('system', `Saved ${savedCount} file(s).`);
  }, [fileTree, openTabs, addTerminalLine]);

  const createFile = useCallback((parentPath, fileName, fileType) => {
    const newTree = structuredClone(fileTree);
    const language = fileType === 'file' ? getLanguageFromFileName(fileName) : undefined;
    if (addFile(newTree, parentPath, fileName, fileType, language)) {
      setFileTree(newTree);
      if (fileType === 'file') {
        const fullPath = `${parentPath}/${fileName}`;
        openFile(fullPath);
      }
      addTerminalLine('system', `Created ${fileType}: ${parentPath}/${fileName}`);
    }
  }, [fileTree, openFile, addTerminalLine]);

  const deleteFile = useCallback((filePath) => {
    const newTree = structuredClone(fileTree);
    if (deleteItem(newTree, filePath)) {
      setFileTree(newTree);
      closeTab(filePath);
      addTerminalLine('system', `Deleted: ${filePath}`);
    }
  }, [fileTree, closeTab, addTerminalLine]);

  const addTerminalLine = useCallback((type, text) => {
    setTerminalLines(prev => [...prev, { type, text }]);
  }, []);

  const runBuild = useCallback(() => {
    setBuildOutput([]);
    setBottomPanel('output');
    setBottomPanelOpen(true);

    const steps = [
      { delay: 300, text: '> Task :app:preBuild UP-TO-DATE' },
      { delay: 600, text: '> Task :app:preDebugBuild UP-TO-DATE' },
      { delay: 900, text: '> Task :app:compileDebugJavaWithJavac' },
      { delay: 1500, text: '> Task :app:mergeDebugResources' },
      { delay: 2000, text: '> Task :app:processDebugManifest' },
      { delay: 2500, text: '> Task :app:packageDebug' },
      { delay: 3000, text: '> Task :app:assembleDebug' },
      { delay: 3500, text: '' },
      { delay: 3500, text: 'BUILD SUCCESSFUL in 3s' },
      { delay: 3500, text: '7 actionable tasks: 5 executed, 2 up-to-date' },
    ];

    steps.forEach(({ delay, text }) => {
      setTimeout(() => {
        setBuildOutput(prev => [...prev, text]);
      }, delay);
    });
  }, []);

  const runApp = useCallback(() => {
    setBuildOutput([]);
    setBottomPanel('output');
    setBottomPanelOpen(true);

    const steps = [
      { delay: 200, text: '> Compiling sources...' },
      { delay: 800, text: '> Task :app:assembleDebug' },
      { delay: 1500, text: '> Installing APK on device...' },
      { delay: 2500, text: '> Launching com.example.myapp.MainActivity' },
      { delay: 3000, text: '' },
      { delay: 3000, text: 'Application running on device.' },
      { delay: 3200, text: 'I/System.out: App initialized successfully!' },
    ];

    steps.forEach(({ delay, text }) => {
      setTimeout(() => {
        setBuildOutput(prev => [...prev, text]);
      }, delay);
    });
  }, []);

  const executeCommand = useCallback((command) => {
    addTerminalLine('input', `$ ${command}`);
    const cmd = command.trim().toLowerCase();

    if (cmd === 'help') {
      addTerminalLine('output', 'Available commands:');
      addTerminalLine('output', '  help          - Show this help message');
      addTerminalLine('output', '  clear         - Clear terminal');
      addTerminalLine('output', '  ls [path]     - List files');
      addTerminalLine('output', '  cat <file>    - Show file contents');
      addTerminalLine('output', '  build         - Build the project');
      addTerminalLine('output', '  run           - Run the application');
      addTerminalLine('output', '  gradle tasks  - Show gradle tasks');
      addTerminalLine('output', '  git status    - Show git status');
      addTerminalLine('output', '  git log       - Show git log');
      addTerminalLine('output', '  adb devices   - List connected devices');
      addTerminalLine('output', '  date          - Show current date');
      addTerminalLine('output', '  whoami        - Show current user');
    } else if (cmd === 'clear') {
      setTerminalLines([]);
    } else if (cmd.startsWith('ls')) {
      addTerminalLine('output', 'MyProject/');
      addTerminalLine('output', '  app/');
      addTerminalLine('output', '  build.gradle');
      addTerminalLine('output', '  settings.gradle');
      addTerminalLine('output', '  README.md');
    } else if (cmd === 'build' || cmd === 'gradle build' || cmd === './gradlew build') {
      runBuild();
    } else if (cmd === 'run' || cmd === 'gradle run') {
      runApp();
    } else if (cmd === 'gradle tasks') {
      addTerminalLine('output', 'Available tasks:');
      addTerminalLine('output', '  assembleDebug     - Build debug APK');
      addTerminalLine('output', '  assembleRelease   - Build release APK');
      addTerminalLine('output', '  clean             - Clean build');
      addTerminalLine('output', '  installDebug      - Install debug APK');
      addTerminalLine('output', '  test              - Run unit tests');
      addTerminalLine('output', '  lint              - Run lint checks');
    } else if (cmd === 'git status') {
      addTerminalLine('output', 'On branch main');
      addTerminalLine('output', 'nothing to commit, working tree clean');
    } else if (cmd === 'git log') {
      addTerminalLine('output', 'commit a1b2c3d (HEAD -> main)');
      addTerminalLine('output', 'Author: Developer <dev@example.com>');
      addTerminalLine('output', 'Date:   ' + new Date().toLocaleString());
      addTerminalLine('output', '');
      addTerminalLine('output', '    Initial commit');
    } else if (cmd === 'adb devices') {
      addTerminalLine('output', 'List of devices attached');
      addTerminalLine('output', 'emulator-5554   device');
    } else if (cmd === 'date') {
      addTerminalLine('output', new Date().toString());
    } else if (cmd === 'whoami') {
      addTerminalLine('output', 'developer');
    } else if (cmd.startsWith('cat ')) {
      const filePath = command.trim().substring(4).trim();
      const file = getFileByPath(fileTree, filePath);
      if (file && file.type === 'file') {
        file.content.split('\n').forEach(line => {
          addTerminalLine('output', line);
        });
      } else {
        addTerminalLine('error', `cat: ${filePath}: No such file`);
      }
    } else if (cmd === '') {
      // empty command
    } else {
      addTerminalLine('error', `Command not found: ${command.trim()}`);
      addTerminalLine('output', 'Type "help" for available commands.');
    }
  }, [addTerminalLine, runBuild, runApp, fileTree]);

  const searchInFiles = useCallback((query) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    const results = [];
    const searchTree = (tree, path = '') => {
      for (const [name, node] of Object.entries(tree)) {
        const fullPath = path ? `${path}/${name}` : name;
        if (node.type === 'file' && node.content) {
          const lines = node.content.split('\n');
          lines.forEach((line, index) => {
            if (line.toLowerCase().includes(query.toLowerCase())) {
              results.push({
                file: fullPath,
                line: index + 1,
                text: line.trim(),
              });
            }
          });
        } else if (node.type === 'folder') {
          searchTree(node.children, fullPath);
        }
      }
    };
    searchTree(fileTree);
    setSearchResults(results);
  }, [fileTree]);

  const value = {
    theme, toggleTheme,
    fileTree, setFileTree,
    openTabs, activeTab, setActiveTab,
    openFile, closeTab, updateFileContent, saveFile, saveAllFiles,
    createFile, deleteFile,
    sidebarOpen, setSidebarOpen,
    bottomPanel, setBottomPanel,
    bottomPanelOpen, setBottomPanelOpen,
    terminalLines, addTerminalLine, executeCommand,
    buildOutput, runBuild, runApp,
    problems, setProblems,
    searchQuery, searchResults, searchInFiles,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}
