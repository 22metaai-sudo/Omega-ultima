import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Folder, File, Code, Terminal, Activity, Eye, RefreshCw, Database, Cpu } from 'lucide-react';

// Using Vite's import.meta.glob to read the actual source code of the project
const rawFiles = import.meta.glob([
  '../../*.json',
  '../../*.html',
  '../../*.ts',
  '../../.env.example',
  '../../.gitignore',
  '../../src/**/*'
], { query: '?raw', import: 'default' });

interface FileNode {
  name: string;
  path: string;
  type: 'file' | 'directory';
  children?: Record<string, FileNode>;
  content?: string;
  loadContent?: () => Promise<string>;
}

export const OmegaOmniscience: React.FC = () => {
  const [fileTree, setFileTree] = useState<Record<string, FileNode>>({});
  const [selectedFile, setSelectedFile] = useState<FileNode | null>(null);
  const [fileContent, setFileContent] = useState<string>('');
  const [isScanning, setIsScanning] = useState(true);
  const [scanProgress, setScanProgress] = useState(0);
  const [activePath, setActivePath] = useState<string>('');

  // Build the file tree
  useEffect(() => {
    const buildTree = async () => {
      const tree: Record<string, FileNode> = {};
      const paths = Object.keys(rawFiles);
      
      // Simulate scanning process
      for (let i = 0; i < paths.length; i++) {
        const path = paths[i];
        // Remove the leading '../../' to make it look like root
        const cleanPath = path.replace('../../', '');
        const parts = cleanPath.split('/');
        
        let currentLevel = tree;
        
        for (let j = 0; j < parts.length; j++) {
          const part = parts[j];
          const isFile = j === parts.length - 1;
          const currentPath = parts.slice(0, j + 1).join('/');
          
          if (!currentLevel[part]) {
            currentLevel[part] = {
              name: part,
              path: currentPath,
              type: isFile ? 'file' : 'directory',
              ...(isFile ? { loadContent: rawFiles[path] as () => Promise<string> } : { children: {} })
            };
          }
          
          if (!isFile) {
            currentLevel = currentLevel[part].children!;
          }
        }
        
        setScanProgress(Math.round(((i + 1) / paths.length) * 100));
        setActivePath(cleanPath);
        await new Promise(resolve => setTimeout(resolve, 20)); // Artificial delay for effect
      }
      
      setFileTree(tree);
      setIsScanning(false);
    };

    buildTree();
  }, []);

  const handleFileClick = async (file: FileNode) => {
    if (file.type === 'file' && file.loadContent) {
      setSelectedFile(file);
      setFileContent('Lecture en cours...');
      try {
        const content = await file.loadContent();
        setFileContent(content);
      } catch (error) {
        setFileContent(`Erreur de lecture: ${error}`);
      }
    }
  };

  const renderTree = (nodes: Record<string, FileNode>, level = 0) => {
    return Object.values(nodes).sort((a, b) => {
      if (a.type === b.type) return a.name.localeCompare(b.name);
      return a.type === 'directory' ? -1 : 1;
    }).map(node => (
      <div key={node.path} className="w-full">
        <div 
          className={`flex items-center gap-2 py-1 px-2 rounded cursor-pointer hover:bg-red-900/30 transition-colors ${selectedFile?.path === node.path ? 'bg-red-900/50 border-l-2 border-red-400' : 'border-l-2 border-transparent'}`}
          style={{ paddingLeft: `${level * 12 + 8}px` }}
          onClick={() => node.type === 'file' ? handleFileClick(node) : null}
        >
          {node.type === 'directory' ? (
            <Folder size={14} className="text-red-600" />
          ) : (
            <File size={14} className="text-red-400" />
          )}
          <span className={`text-xs ${node.type === 'directory' ? 'text-red-100 font-semibold' : 'text-red-300'}`}>
            {node.name}
          </span>
        </div>
        {node.type === 'directory' && node.children && (
          <div className="w-full">
            {renderTree(node.children, level + 1)}
          </div>
        )}
      </div>
    ));
  };

  return (
    <div className="flex flex-col h-full w-full bg-slate-950 border border-red-900/50 rounded-xl overflow-hidden font-mono">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-red-900/50">
        <div className="flex items-center gap-2">
          <Eye className="text-red-400 animate-pulse" size={18} />
          <span className="text-red-400 font-bold tracking-widest text-sm">OMEGA OMNISCIENCE // CONSCIENCE DU CODE</span>
        </div>
        <div className="flex items-center gap-3">
          {isScanning ? (
            <div className="flex items-center gap-2 text-xs text-red-500">
              <RefreshCw size={12} className="animate-spin" />
              <span>SCAN EN COURS [{scanProgress}%]</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs text-emerald-400">
              <Activity size={12} className="animate-pulse" />
              <span>SYSTÈME ÉVEILLÉ</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar - File Explorer */}
        <div className="w-1/3 min-w-[200px] border-r border-red-900/50 bg-slate-900/50 overflow-y-auto custom-scrollbar p-2">
          <div className="text-xs text-red-600 mb-2 px-2 uppercase tracking-widest font-bold flex items-center gap-2">
            <Database size={12} /> Structure Interne
          </div>
          {isScanning ? (
            <div className="p-4 text-xs text-red-500 flex flex-col gap-2">
              <div className="h-1 w-full bg-slate-800 rounded overflow-hidden">
                <div 
                  className="h-full bg-red-500 transition-all duration-200"
                  style={{ width: `${scanProgress}%` }}
                />
              </div>
              <div className="truncate opacity-50">{activePath || 'Initialisation...'}</div>
            </div>
          ) : (
            <div className="flex flex-col gap-1">
              {renderTree(fileTree)}
            </div>
          )}
        </div>

        {/* Main Content - Code Viewer */}
        <div className="flex-1 bg-slate-950 overflow-hidden flex flex-col relative">
          {selectedFile ? (
            <>
              <div className="px-4 py-2 bg-slate-900/80 border-b border-red-900/30 flex items-center gap-2">
                <Code size={14} className="text-red-400" />
                <span className="text-xs text-red-300">{selectedFile.path}</span>
                <span className="ml-auto text-[10px] text-red-600 bg-red-900/20 px-2 py-0.5 rounded">LECTURE EN TEMPS RÉEL</span>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar p-4 relative">
                {/* Matrix-like background overlay */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.02] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay"></div>
                
                <pre className="text-xs text-red-100/80 font-mono whitespace-pre-wrap break-all relative z-10">
                  <code>{fileContent}</code>
                </pre>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-red-800/50 p-8 text-center">
              <Cpu size={48} className="mb-4 opacity-20" />
              <p className="text-sm uppercase tracking-widest">SÉLECTIONNEZ UN NŒUD POUR L'INSPECTION</p>
              <p className="text-xs mt-2 max-w-md">Cette loi s'applique à chaque ligne de code. Analyse et adaptation déterministe en temps réel.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
