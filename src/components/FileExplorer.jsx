import { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ChevronRight, ChevronDown, File, Folder, FolderOpen,
  FilePlus, FolderPlus, Trash2, FileCode, FileText, FileJson
} from 'lucide-react';

function getFileIcon(name) {
  const ext = name.split('.').pop().toLowerCase();
  switch (ext) {
    case 'java':
    case 'kt':
      return <FileCode size={16} className="file-icon java" />;
    case 'xml':
      return <FileCode size={16} className="file-icon xml" />;
    case 'json':
      return <FileJson size={16} className="file-icon json" />;
    case 'gradle':
      return <FileCode size={16} className="file-icon gradle" />;
    case 'md':
      return <FileText size={16} className="file-icon markdown" />;
    case 'py':
      return <FileCode size={16} className="file-icon python" />;
    case 'js':
    case 'jsx':
    case 'ts':
    case 'tsx':
      return <FileCode size={16} className="file-icon javascript" />;
    case 'css':
      return <FileCode size={16} className="file-icon css" />;
    case 'html':
      return <FileCode size={16} className="file-icon html" />;
    default:
      return <File size={16} className="file-icon default" />;
  }
}

function TreeNode({ name, node, path, depth = 0 }) {
  const { openFile, createFile, deleteFile, activeTab } = useApp();
  const [expanded, setExpanded] = useState(depth < 2);
  const [showActions, setShowActions] = useState(false);
  const [newItemType, setNewItemType] = useState(null);
  const [newItemName, setNewItemName] = useState('');

  const fullPath = path ? `${path}/${name}` : name;
  const isFolder = node.type === 'folder';
  const isActive = activeTab === fullPath;

  const handleClick = () => {
    if (isFolder) {
      setExpanded(!expanded);
    } else {
      openFile(fullPath);
    }
  };

  const handleNewItem = (e) => {
    e.preventDefault();
    if (newItemName.trim()) {
      createFile(fullPath, newItemName.trim(), newItemType);
      setNewItemType(null);
      setNewItemName('');
    }
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (confirm(`Delete "${name}"?`)) {
      deleteFile(fullPath);
    }
  };

  return (
    <div className="tree-node">
      <div
        className={`tree-item ${isActive ? 'active' : ''}`}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
        onClick={handleClick}
        onTouchStart={() => setShowActions(true)}
        onTouchEnd={() => setTimeout(() => setShowActions(false), 3000)}
        onMouseEnter={() => setShowActions(true)}
        onMouseLeave={() => setShowActions(false)}
      >
        <span className="tree-arrow">
          {isFolder ? (
            expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />
          ) : <span style={{ width: 14 }} />}
        </span>
        <span className="tree-icon">
          {isFolder ? (
            expanded ? <FolderOpen size={16} className="folder-icon open" /> : <Folder size={16} className="folder-icon" />
          ) : getFileIcon(name)}
        </span>
        <span className="tree-name">{name}</span>
        {showActions && (
          <span className="tree-actions" onClick={(e) => e.stopPropagation()}>
            {isFolder && (
              <>
                <button onClick={(e) => { e.stopPropagation(); setNewItemType('file'); setExpanded(true); }} title="New File">
                  <FilePlus size={14} />
                </button>
                <button onClick={(e) => { e.stopPropagation(); setNewItemType('folder'); setExpanded(true); }} title="New Folder">
                  <FolderPlus size={14} />
                </button>
              </>
            )}
            <button onClick={handleDelete} title="Delete" className="delete-btn">
              <Trash2 size={14} />
            </button>
          </span>
        )}
      </div>

      {isFolder && expanded && (
        <div className="tree-children">
          {newItemType && (
            <form onSubmit={handleNewItem} className="new-item-form" style={{ paddingLeft: `${(depth + 1) * 16 + 8}px` }}>
              {newItemType === 'folder' ? <Folder size={14} /> : <File size={14} />}
              <input
                type="text"
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
                placeholder={`New ${newItemType}...`}
                autoFocus
                onBlur={() => { setNewItemType(null); setNewItemName(''); }}
              />
            </form>
          )}
          {Object.entries(node.children)
            .sort(([, a], [, b]) => {
              if (a.type === 'folder' && b.type !== 'folder') return -1;
              if (a.type !== 'folder' && b.type === 'folder') return 1;
              return 0;
            })
            .map(([childName, childNode]) => (
              <TreeNode
                key={childName}
                name={childName}
                node={childNode}
                path={fullPath}
                depth={depth + 1}
              />
            ))}
        </div>
      )}
    </div>
  );
}

export default function FileExplorer() {
  const { fileTree, sidebarOpen } = useApp();

  if (!sidebarOpen) return null;

  return (
    <div className="file-explorer">
      <div className="explorer-header">
        <span>EXPLORER</span>
      </div>
      <div className="explorer-tree">
        {Object.entries(fileTree).map(([name, node]) => (
          <TreeNode key={name} name={name} node={node} path="" depth={0} />
        ))}
      </div>
    </div>
  );
}
