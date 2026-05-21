"use client";
import React, { useState } from 'react';
import { Terminal, ShieldAlert, Share2, Video, Key, Send, Copy, Check, Cpu } from 'lucide-react';

export default function LegendMAlitools() {
  const [activeTab, setActiveTab] = useState('script');
  const [copied, setCopied] = useState(false);
  
  // States for API Logic
  const [scriptInput, setScriptInput] = useState('');
  const [scriptPlatform, setScriptPlatform] = useState('YouTube');
  const [scriptResult, setScriptResult] = useState('');
  const [loading, setLoading] = useState(false);

  // WhatsApp States
  const [wpNumber, setWpNumber] = useState('');
  const [wpText, setWpText] = useState('');
  const [wpResult, setWpResult] = useState('');

  // Handle Real API Call to Backend (Render/Railway)
  const handleGenerateScript = async (e) => {
    e.preventDefault();
    if (!scriptInput) return;
    setLoading(true);
    setScriptResult('');
    
    try {
      // NOTE: localhost temporary hai, jab backend deploy hoga toh ye url badal jayega
      const response = await fetch('http://localhost:8000/api/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: scriptInput, platform: scriptPlatform })
      });
      const data = await response.json();
      setScriptResult(data.script || 'Something went wrong!');
    } catch (error) {
      setScriptResult('Error connecting to backend server. Make sure Python backend is running.');
    }
    setLoading(false);
  };

  // Generate WhatsApp Link
  const handleWpLink = (e) => {
    e.preventDefault();
    if (!wpNumber) return;
    const cleanNumber = wpNumber.replace(/\D/g, '');
    const encodedText = encodeURIComponent(wpText);
    const finalLink = `https://wa.me/${cleanNumber}?text=${encodedText}`;
    setWpResult(finalLink);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#06060c] text-slate-100 font-sans selection:bg-cyber-cyan selection:text-black">
      
      {/* GLOW BACKGROUND DECORATION */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyber-cyan/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-cyber-neon/10 rounded-full blur-[120px] pointer-events-none" />

      {/* HEADER BAR */}
      <header className="border-b border-cyber-border bg-black/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyber-cyan/10 rounded-lg border border-cyber-cyan/30 animate-pulse">
              <Cpu className="w-6 h-6 text-cyber-cyan" />
            </div>
            <div>
              <h1 className="font-black text-xl tracking-wider bg-gradient-to-r from-white via-slate-200 to-cyber-cyan bg-clip-text text-transparent">
                LEGEND M ALI
              </h1>
              <p className="text-xs text-cyber-cyan/70 tracking-widest uppercase">Useful Tools Hub v1.0</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            SYSTEMS ONLINE
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
        
        {/* SIDEBAR NAVIGATION */}
        <div className="lg:col-span-1 space-y-3">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider px-2">Core Utilities</p>
          
          <button 
            onClick={() => setActiveTab('script')}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border transition-all duration-300 ${activeTab === 'script' ? 'bg-cyber-cyan/10 border-cyber-cyan text-cyber-cyan shadow-neon-cyan' : 'bg-cyber-card/40 border-transparent hover:border-cyber-border hover:bg-cyber-card'}`}
          >
            <Terminal className="w-5 h-5" />
            <span className="font-medium text-sm">AI Script Generator</span>
          </button>

          <button 
            onClick={() => setActiveTab('whatsapp')}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border transition-all duration-300 ${activeTab === 'whatsapp' ? 'bg-cyber-cyan/10 border-cyber-cyan text-cyber-cyan shadow-neon-cyan' : 'bg-cyber-card/40 border-transparent hover:border-cyber-border hover:bg-cyber-card'}`}
          >
            <Share2 className="w-5 h-5" />
            <span className="font-medium text-sm">Advanced WP Linker</span>
          </button>

          <button 
            onClick={() => setActiveTab('encrypt')}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border transition-all duration-300 ${activeTab === 'encrypt' ? 'bg-cyber-neon/10 border-cyber-neon text-cyber-neon shadow-neon-magenta' : 'bg-cyber-card/40 border-transparent hover:border-cyber-border hover:bg-cyber-card'}`}
          >
            <Key className="w-5 h-5" />
            <span className="font-medium text-sm">File Encryptor</span>
          </button>

          <button 
            onClick={() => setActiveTab('downloader')}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border transition-all duration-300 ${activeTab === 'downloader' ? 'bg-cyber-cyan/10 border-cyber-cyan text-cyber-cyan shadow-neon-cyan' : 'bg-cyber-card/40 border-transparent hover:border-cyber-border hover:bg-cyber-card'}`}
          >
            <Video className="w-5 h-5" />
            <span className="font-medium text-sm">Video Smart Downloader</span>
          </button>
        </div>

        {/* DYNAMIC WORKSPACE WORK AREA */}
        <div className="lg:col-span-3 bg-cyber-card border border-cyber-border/60 rounded-2xl backdrop-blur-xl p-6 lg:p-8 shadow-2xl relative">
          
          {/* TAB 1: AI SCRIPT GENERATOR */}
          {activeTab === 'script' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold flex items-center gap-2 text-cyber-cyan"><Terminal className="w-5 h-5"/> AI Script & Title Planner</h2>
                <p className="text-sm text-slate-400 mt-1">Directly connected to Google Gemini Pro. Write a topic and let AI structure your content.</p>
              </div>

              <form onSubmit={handleGenerateScript} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">Video Topic / Concept</label>
                    <input 
                      type="text" 
                      placeholder="e.g., 5 Hidden Python Tricks nobody talks about" 
                      value={scriptInput}
                      onChange={(e) => setScriptInput(e.target.value)}
                      className="w-full bg-black/40 border border-cyber-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyber-cyan transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">Platform</label>
                    <select 
                      value={scriptPlatform}
                      onChange={(e) => setScriptPlatform(e.target.value)}
                      className="w-full bg-black/40 border border-cyber-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyber-cyan text-slate-300 transition-colors"
                    >
                      <option>YouTube</option>
                      <option>Instagram Reel</option>
                      <option>TikTok</option>
                      <option>LinkedIn Post</option>
                    </select>
                  </div>
                </div>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full md:w-auto bg-gradient-to-r from-cyber-cyan to-blue-600 text-black font-bold px-6 py-3 rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-neon-cyan disabled:opacity-50"
                >
                  {loading ? 'Processing System...' : 'Generate Script'} <Send className="w-4 h-4" />
                </button>
              </form>

              {scriptResult && (
                <div className="border border-cyber-border bg-black/60 rounded-xl p-5 font-mono text-sm leading-relaxed whitespace-pre-wrap max-h-96 overflow-y-auto custom-scroll text-slate-300">
                  {scriptResult}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: ADVANCED WHATSAPP LINK GENERATOR */}
          {activeTab === 'whatsapp' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold flex items-center gap-2 text-cyber-cyan"><Share2 className="w-5 h-5"/> Advanced WhatsApp Link Generator</h2>
                <p className="text-sm text-slate-400 mt-1">Create instant chat links embedded with preset text encoding for your clients.</p>
              </div>

              <form onSubmit={handleWpLink} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">Phone Number (With Country Code)</label>
                  <input 
                    type="text" 
                    placeholder="e.g., 923001234567" 
                    value={wpNumber}
                    onChange={(e) => setWpNumber(e.target.value)}
                    className="w-full max-w-md bg-black/40 border border-cyber-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyber-cyan transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">Pre-filled Message</label>
                  <textarea 
                    rows="3" 
                    placeholder="Hello Legend M Ali, I am interested in your development services..." 
                    value={wpText}
                    onChange={(e) => setWpText(e.target.value)}
                    className="w-full bg-black/40 border border-cyber-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyber-cyan transition-colors resize-none"
                  />
                </div>
                <button type="submit" className="bg-cyber-cyan text-black font-bold px-6 py-3 rounded-xl shadow-neon-cyan hover:opacity-90 transition-all">
                  Generate Secure Link
                </button>
              </form>

              {wpResult && (
                <div className="p-4 bg-black/40 border border-cyber-border/40 rounded-xl flex items-center justify-between gap-4">
                  <span className="text-xs font-mono text-cyber-cyan break-all select-all">{wpResult}</span>
                  <button 
                    onClick={() => copyToClipboard(wpResult)}
                    className="p-2.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors flex-shrink-0"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: FILE ENCRYPTOR */}
          {activeTab === 'encrypt' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold flex items-center gap-2 text-cyber-neon"><Key className="w-5 h-5"/> Secure Cryptographic File Locker</h2>
                <p className="text-sm text-slate-400 mt-1">Encrypt media or confidential code files using military-grade key algorithms.</p>
              </div>
              <div className="border border-dashed border-cyber-neon/30 bg-cyber-neon/5 rounded-2xl p-8 text-center space-y-4">
                <div className="mx-auto w-12 h-12 rounded-full bg-cyber-neon/10 flex items-center justify-center border border-cyber-neon/30">
                  <ShieldAlert className="w-6 h-6 text-cyber-neon" />
                </div>
                <div className="max-w-xs mx-auto space-y-2">
                  <p className="text-sm font-semibold">Encryption Pipeline Waiting</p>
                  <p className="text-xs text-slate-400">Secure backend logic integration needed to safely process binary file buffers.</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: DOWNLOADER */}
          {activeTab === 'downloader' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold flex items-center gap-2 text-cyber-cyan"><Video className="w-5 h-5"/> Smart Resource Downloader</h2>
                <p className="text-sm text-slate-400 mt-1">Download production assets or social videos directly via media pipeline links.</p>
              </div>
              <div className="bg-black/30 border border-cyber-border p-4 rounded-xl flex items-center gap-3">
                <input type="text" placeholder="Paste target video streaming URL here..." className="w-full bg-transparent text-sm focus:outline-none text-slate-300" disabled/>
                <button className="bg-slate-800 text-slate-500 text-xs font-bold px-4 py-2 rounded-lg cursor-not-allowed flex-shrink-0" disabled>Analyze Link</button>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
