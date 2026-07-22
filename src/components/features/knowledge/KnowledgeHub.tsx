import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Trash2, Search, Sparkles, UploadCloud } from 'lucide-react';
import { KnowledgeDocument } from '../../../types';
import { aiService, RagResponse } from '../../../services/aiService';

interface KnowledgeHubProps {
  knowledgeDocs: KnowledgeDocument[];
  onUploadDoc: (title: string, fileName: string, mimeType: string) => Promise<void>;
  onDeleteDoc: (id: string) => Promise<void>;
}

export default function KnowledgeHub({
  knowledgeDocs,
  onUploadDoc,
  onDeleteDoc
}: KnowledgeHubProps) {
  // Upload States
  const [docTitle, setDocTitle] = useState('');
  const [docFileName, setDocFileName] = useState('');
  const [docMimeType, setDocMimeType] = useState('text/markdown');
  const [isUploading, setIsUploading] = useState(false);

  // Search RAG States
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [ragResult, setRagResult] = useState<RagResponse | null>(null);

  const handleSubmitUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!docTitle || !docFileName) return;
    setIsUploading(true);
    try {
      await onUploadDoc(docTitle, docFileName, docMimeType);
      setDocTitle('');
      setDocFileName('');
    } finally {
      setIsUploading(false);
    }
  };

  const handleGlobalSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    setRagResult(null);
    try {
      const res = await aiService.queryKnowledgeBase(searchQuery);
      setRagResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* GLOBAL SEARCH / RAG QUERY PANEL */}
      <div className="p-6 rounded-2xl border border-white/5 bg-[#0F0F11] space-y-4">
        <h3 className="font-display font-bold text-sm text-white flex items-center gap-2">
          <Search className="w-4 h-4 text-blue-400" /> Global Semantic Search (Gemini RAG)
        </h3>
        <p className="text-xs text-gray-400 leading-normal">
          Query indexed chapter documentation, tutorials, and workshop slide notes. The RAG system retrieves local text chunks and synthesizes verified explanations using Gemini.
        </p>

        <form onSubmit={handleGlobalSearch} className="flex gap-2">
          <input 
            type="text" 
            placeholder="E.g., What are the geofence check-in boundaries? or How do I deploy Express?"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 p-3 rounded-xl border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-blue-500"
          />
          <button 
            type="submit"
            disabled={isSearching}
            className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs text-white font-bold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
          >
            {isSearching ? 'Searching Hub...' : 'Search Engine'}
          </button>
        </form>

        <AnimatePresence>
          {ragResult && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="p-5 rounded-xl border border-blue-500/20 bg-blue-500/[0.01] space-y-3"
            >
              <div className="flex justify-between items-center text-[10px] font-mono border-b border-white/5 pb-2">
                <span className="text-blue-400 font-bold uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-500" /> Synthesized verified answer
                </span>
                <span className="text-gray-500">Confidence Match: {(ragResult.confidenceScore * 100).toFixed(0)}%</span>
              </div>
              <p className="text-xs text-gray-100 leading-relaxed whitespace-pre-line">{ragResult.answer}</p>
              
              {ragResult.chunks && ragResult.chunks.length > 0 && (
                <div className="pt-2 space-y-1.5 border-t border-white/5">
                  <span className="text-[8px] text-gray-500 font-mono uppercase font-bold tracking-wider">Retrieved References</span>
                  {ragResult.chunks.map((chunk, i) => (
                    <div key={i} className="p-2 bg-black/20 rounded text-[10px] text-gray-400 leading-relaxed font-mono">
                      📚 Source: {chunk.source} (Match: {((chunk.confidenceScore || 0.8) * 100).toFixed(0)}%)
                      <p className="mt-1 text-gray-500 line-clamp-1">{chunk.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* THREE-COLUMN RAG SEEDER & INVENTORY LIST */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* DOCUMENTS LIST */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-display font-bold text-sm text-white">Indexed Knowledge Hub Documents</h3>
              <p className="text-[10px] text-gray-500">These files are chunks-seeded into the server semantic RAG search system.</p>
            </div>
          </div>

          <div className="space-y-4">
            {knowledgeDocs.length === 0 ? (
              <p className="text-xs text-gray-500 text-center py-6 border border-dashed border-white/5 rounded-xl">No materials uploaded yet.</p>
            ) : (
              knowledgeDocs.map(doc => (
                <div key={doc.id} className="p-4 rounded-xl border border-white/5 bg-black/20 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                      <BookOpen className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white">{doc.title}</h4>
                      <p className="text-[10px] text-gray-500 font-mono mt-0.5">{doc.fileName} ({doc.fileSize}) | Chunks count: {doc.chunksCount}</p>
                    </div>
                  </div>

                  <button 
                    onClick={() => onDeleteDoc(doc.id)}
                    className="p-1.5 rounded-lg border border-red-500/10 hover:bg-red-500/15 text-red-400 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* UPLOAD FORM */}
        <div>
          <form onSubmit={handleSubmitUpload} className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] space-y-4">
            <h3 className="font-display font-bold text-sm text-white">Upload Workshop Materials</h3>
            <p className="text-[10px] text-gray-500 leading-normal">Seeding workshop markdown documentation helps the AI Mentor and global query search answer questions accurately.</p>
            
            <div className="space-y-3.5">
              <div>
                <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Document Title</label>
                <input 
                  type="text" 
                  placeholder="E.g., Firebase Auth Guidelines"
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  className="w-full mt-1 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Simulated File Name</label>
                <input 
                  type="text" 
                  placeholder="E.g., firebase-auth-notes.md"
                  value={docFileName}
                  onChange={(e) => setDocFileName(e.target.value)}
                  className="w-full mt-1 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="text-[9px] uppercase font-mono text-gray-500 tracking-wider">Material Format</label>
                <select 
                  value={docMimeType}
                  onChange={(e) => setDocMimeType(e.target.value)}
                  className="w-full mt-1 p-2.5 rounded-lg border border-white/10 bg-black/40 text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="text/markdown">Markdown Notes (.md)</option>
                  <option value="application/pdf">PDF Slides (.pdf)</option>
                </select>
              </div>
            </div>

            <button 
              type="submit"
              disabled={isUploading}
              className="w-full mt-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs text-white font-bold transition-colors shadow-md shadow-emerald-500/10 cursor-pointer"
            >
              {isUploading ? 'Indexing Doc...' : 'Index into RAG Storage'}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
