"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, FileText, Calendar, RefreshCcw, Activity } from 'lucide-react';

export default function Home() {
  const [currentMode, setCurrentMode] = useState<'standup' | 'retro'>('standup');
  const [update, setUpdate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch('http://localhost:8000/standup/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: 'user1',
          content: update,
          type: currentMode
        }),
      });
      if (response.ok) {
        setShowConfirmation(true);
        setTimeout(() => setShowConfirmation(false), 3000);
        setUpdate('');
      } else {
        alert('Failed to capture intelligence');
      }
    } catch (error) {
      console.error('Error submitting:', error);
      alert('Error connecting to intelligence relay');
    } finally {
      setIsSubmitting(false);
    }
  };

  const standupTags = ["Context-aware follow-ups", "NLP Task Extraction", "Jira Auto-Sync", "Blocker Detection"];
  const retroTags = ["Theme Analysis", "Sentiment Tracking", "Action Item extraction", "Velocity Prediction"];

  return (
    <main className="min-h-screen pt-28 pb-20 px-4 bg-[#f8fafc]">
      <Navbar />

      <div className="max-w-5xl mx-auto">
        {/* Mode Selector */}
        <div className="flex justify-center mb-12">
          <div className="bg-white p-1.5 rounded-full shadow-lg border border-gray-100 flex gap-2">
            <button
              onClick={() => setCurrentMode('standup')}
              className={`pill-button flex items-center gap-2 text-sm px-8 ${currentMode === 'standup' ? 'pill-button-primary' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <Activity size={16} /> Daily Standup
            </button>
            <button
              onClick={() => setCurrentMode('retro')}
              className={`pill-button flex items-center gap-2 text-sm px-8 ${currentMode === 'retro' ? 'pill-button-primary' : 'text-gray-500 hover:bg-gray-50'}`}
            >
              <RefreshCcw size={16} /> Sprint Retrospective
            </button>
          </div>
        </div>

        {/* Hero Section */}
        <section className="text-center mb-12 px-4">
          <motion.h1
            key={currentMode}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl font-extrabold text-[#004a99] mb-4 leading-tight tracking-tight"
          >
            {currentMode === 'standup' ? 'AgileOrbit: Daily Sync' : 'AgileOrbit: Sprint Retro'}
          </motion.h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            {currentMode === 'standup'
              ? 'Capture daily updates in natural language. Our agentic loop handles the Jira tickets and blocker tracking.'
              : 'Reflect on the sprint performance. AI extracts themes and actionable improvements for the next cycle.'}
          </p>
        </section>

        {/* Contextual Summary Section */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="premium-card p-6 bg-white shadow-md border-l-4 border-[#004a99]">
            <h3 className="text-[#004a99] font-bold flex items-center gap-2 mb-3 text-lg">
              <Calendar size={20} />
              {currentMode === 'standup' ? 'Previous Day Update' : 'Previous Month Retro Update'}
            </h3>
            <div className="p-4 rounded-xl bg-[#f8fafc] border border-gray-50 text-gray-600 italic">
              {currentMode === 'standup'
                ? "Yesterday: Completed the initial UI setup and integrated Framer Motion for smooth transitions. Blocked by Neo4j connection string validation."
                : "Last Retro: Focused on improving documentation and reducing PR turnaround time. Velocity was stable at 42 points."}
            </div>
          </div>
        </motion.section>

        {/* Main Interface Card */}
        <div className="premium-card overflow-hidden shadow-2xl bg-white border-none">
          <div className="bg-[#e6f0fa] px-8 py-4 border-b border-[#004a99]/5">
            <div className="flex flex-wrap justify-center gap-2">
              {(currentMode === 'standup' ? standupTags : retroTags).map((tag, i) => (
                <span key={i} className="pill-tag text-xs font-semibold py-1 bg-white/60 border-none shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="p-8 md:p-12">
            {/* Form */}
            <form onSubmit={handleSubmit} className="relative">
              <div className="mb-8 relative group">
                <textarea
                  value={update}
                  onChange={(e) => setUpdate(e.target.value)}
                  placeholder={currentMode === 'standup'
                    ? `What did you work on today? (e.g., Finished the auth layer, blocked by devops latency)`
                    : `What went well this sprint? What could be improved? (e.g., Code reviews were slow, CI/CD improved)`}
                  className="w-full h-64 p-8 text-lg rounded-3xl border-2 border-gray-50 focus:border-[#004a99]/20 focus:ring-4 focus:ring-[#004a99]/5 outline-none transition-all duration-300 bg-[#fbfcfd] focus:bg-white resize-none shadow-inner"
                  required
                />
              </div>

              <div className="flex justify-center flex-col items-center gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="pill-button pill-button-primary text-lg px-16 py-5 flex items-center gap-3 shadow-[0_10px_40px_-10px_rgba(0,74,153,0.4)]"
                >
                  {isSubmitting ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    >
                      <Sparkles size={24} />
                    </motion.div>
                  ) : (
                    <>
                      Distill {currentMode === 'standup' ? 'Update' : 'Retrospective'} <Send size={20} />
                    </>
                  )}
                </button>
                <p className="text-xs text-gray-400 font-medium tracking-widest uppercase">
                  Neo4j Graph Relay v1.0
                </p>
              </div>

              <AnimatePresence>
                {showConfirmation && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute -bottom-16 left-0 right-0 text-center text-[#004a99] font-bold flex items-center justify-center gap-2"
                  >
                    <Sparkles size={20} className="text-amber-400" /> Intelligence captured and linked in Knowledge Graph.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>

        {/* Dynamic Context Section */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="premium-card p-8 border-none shadow-sm">
            <h3 className="text-[#004a99] font-bold flex items-center gap-2 mb-4">
              <Calendar size={18} /> {currentMode === 'standup' ? 'Pending Action Items' : 'Legacy Retro Themes'}
            </h3>
            <div className="space-y-3">
              {[1, 2].map((_, i) => (
                <div key={i} className="p-4 rounded-2xl bg-[#f8fafc] border border-gray-100 text-sm text-gray-600">
                  {currentMode === 'standup'
                    ? 'Improve API documentation for the pod (Assigned from Retro)'
                    : 'Slow code reviews affecting velocity (Sentiment: High Stress)'}
                </div>
              ))}
            </div>
          </div>
          <div className="premium-card p-8 border-none shadow-sm">
            <h3 className="text-[#004a99] font-bold flex items-center gap-2 mb-4">
              <Activity size={18} /> Graph Continuity
            </h3>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-[#e6f0fa] rounded-full flex items-center justify-center text-[#004a99] font-bold text-xl">
                98%
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">Knowledge Retention</p>
                <p className="text-xs text-gray-400">Context preserved across 42 sessions.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
