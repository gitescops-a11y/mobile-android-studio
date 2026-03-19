import { useEffect, useRef, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter } from '@codemirror/view';
import { EditorState } from '@codemirror/state';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { syntaxHighlighting, defaultHighlightStyle, bracketMatching, foldGutter, indentOnInput } from '@codemirror/language';
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete';
import { highlightSelectionMatches, searchKeymap } from '@codemirror/search';
import { oneDark } from '@codemirror/theme-one-dark';
import { javascript } from '@codemirror/lang-javascript';
import { java } from '@codemirror/lang-java';
import { python } from '@codemirror/lang-python';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { xml } from '@codemirror/lang-xml';
import { json } from '@codemirror/lang-json';
import { cpp } from '@codemirror/lang-cpp';
import { markdown } from '@codemirror/lang-markdown';
import { FileCode } from 'lucide-react';

function getLanguageExtension(language) {
  switch (language) {
    case 'javascript': return javascript();
    case 'java': return java();
    case 'python': return python();
    case 'html': return html();
    case 'css': return css();
    case 'xml': return xml();
    case 'json': return json();
    case 'cpp': return cpp();
    case 'markdown': return markdown();
    default: return javascript();
  }
}

const lightTheme = EditorView.theme({
  '&': {
    backgroundColor: '#ffffff',
    color: '#1e1e1e',
    fontSize: '14px',
  },
  '.cm-gutters': {
    backgroundColor: '#f5f5f5',
    color: '#6e7681',
    borderRight: '1px solid #e0e0e0',
  },
  '.cm-activeLineGutter': {
    backgroundColor: '#e8e8e8',
  },
  '.cm-activeLine': {
    backgroundColor: '#f0f0f0',
  },
  '.cm-cursor': {
    borderLeftColor: '#1e1e1e',
  },
  '.cm-selectionBackground': {
    backgroundColor: '#add6ff !important',
  },
  '&.cm-focused .cm-selectionBackground': {
    backgroundColor: '#add6ff !important',
  },
});

export default function CodeEditor() {
  const { openTabs, activeTab, updateFileContent, saveFile, theme } = useApp();
  const editorRef = useRef(null);
  const viewRef = useRef(null);
  const activeTabRef = useRef(activeTab);

  const activeFile = openTabs.find(t => t.path === activeTab);

  const handleUpdate = useCallback((filePath) => {
    return EditorView.updateListener.of((update) => {
      if (update.docChanged) {
        const content = update.state.doc.toString();
        updateFileContent(filePath, content);
      }
    });
  }, [updateFileContent]);

  useEffect(() => {
    activeTabRef.current = activeTab;
  }, [activeTab]);

  useEffect(() => {
    if (!editorRef.current || !activeFile) return;

    if (viewRef.current) {
      viewRef.current.destroy();
    }

    const extensions = [
      lineNumbers(),
      highlightActiveLine(),
      highlightActiveLineGutter(),
      history(),
      foldGutter(),
      indentOnInput(),
      bracketMatching(),
      closeBrackets(),
      highlightSelectionMatches(),
      syntaxHighlighting(defaultHighlightStyle, { fallback: true }),
      keymap.of([
        ...defaultKeymap,
        ...historyKeymap,
        ...closeBracketsKeymap,
        ...searchKeymap,
        indentWithTab,
        {
          key: 'Mod-s',
          run: () => {
            if (activeTabRef.current) saveFile(activeTabRef.current);
            return true;
          }
        }
      ]),
      getLanguageExtension(activeFile.language),
      handleUpdate(activeFile.path),
      EditorView.lineWrapping,
      theme === 'dark' ? oneDark : lightTheme,
    ];

    const state = EditorState.create({
      doc: activeFile.content,
      extensions,
    });

    const view = new EditorView({
      state,
      parent: editorRef.current,
    });

    viewRef.current = view;

    return () => {
      view.destroy();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, theme, activeFile?.language, handleUpdate, saveFile]);

  if (!activeFile) {
    return (
      <div className="editor-welcome">
        <div className="welcome-content">
          <FileCode size={64} className="welcome-icon" />
          <h2>Mobile Android Studio</h2>
          <p>Open a file from the explorer to start editing</p>
          <div className="welcome-shortcuts">
            <div className="shortcut">
              <kbd>Ctrl+S</kbd> Save file
            </div>
            <div className="shortcut">
              <kbd>Ctrl+F</kbd> Find in file
            </div>
            <div className="shortcut">
              <kbd>Ctrl+Z</kbd> Undo
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="code-editor">
      <div className="editor-info">
        <span className="editor-path">{activeFile.path}</span>
        <span className="editor-lang">{activeFile.language}</span>
        {activeFile.modified && <span className="editor-modified">Modified</span>}
      </div>
      <div className="editor-container" ref={editorRef} />
    </div>
  );
}
