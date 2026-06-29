import React, { useEffect, useState } from 'react';
import { BookOpen, Award, Sparkles, Scale } from 'lucide-react';
import { VCLDatabase } from '../db';
import { Rule } from '../types';

interface RulesSectionProps {
  onRegisterClick: () => void;
}

export default function RulesSection({ onRegisterClick }: RulesSectionProps) {
  const [rules, setRules] = useState<Rule[]>([]);

  useEffect(() => {
    // Load rules from storage
    setRules(VCLDatabase.getRules());
  }, []);

  return (
    <section className="py-12 px-4 max-w-5xl mx-auto">
      {/* Rules Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 mb-3">
          <BookOpen className="w-4 h-4 text-red-500" />
          <span className="text-xs font-bold tracking-wider uppercase text-red-400 font-display">Tournament Codex</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white font-display">
          RULES & <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500">REGULATIONS</span>
        </h2>
        <p className="text-sm text-slate-400 max-w-lg mx-auto mt-2 font-sans">
          Familiarize yourself with the official guidelines of Vishwa Cricket League (VCL) Season 2.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Rules Core Cards (List) */}
        <div className="lg:col-span-2 space-y-5">
          {rules.map((rule, idx) => (
            <div
              key={rule.id}
              className="group p-5 bg-slate-900/40 hover:bg-slate-900/70 border border-slate-800/80 hover:border-red-500/30 rounded-xl transition-all duration-300"
            >
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-red-950/60 border border-red-900/50 flex items-center justify-center font-mono text-sm font-bold text-red-400">
                  {idx + 1}
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-base md:text-lg group-hover:text-amber-400 transition-colors">
                    {rule.title}
                  </h3>
                  <p className="text-slate-400 text-xs md:text-sm mt-1.5 leading-relaxed font-sans">
                    {rule.content}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Highlight Sidebar Panel */}
        <div className="flex flex-col gap-6">
          {/* Quick Registration Card */}
          <div className="p-6 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800/80 rounded-xl relative overflow-hidden glow-red">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 blur-3xl rounded-full" />
            <Award className="w-8 h-8 text-amber-500 mb-4" />
            <h4 className="font-display font-black text-white text-lg tracking-wide uppercase">
              BECOME A CHAMPION
            </h4>
            <p className="text-slate-400 text-xs mt-2 leading-relaxed font-sans">
              Test your limits and build your legacy. VCL Season 2 is a district-wide draft event connecting the best talent around the region. Don't miss your spot!
            </p>
            <div className="border-t border-slate-800/60 my-4" />
            <div className="flex justify-between text-xs text-slate-400 font-mono mb-4">
              <span>Registration Fee:</span>
              <span className="text-amber-400 font-bold">Rs. 100 Only</span>
            </div>
            <button
              onClick={onRegisterClick}
              id="rules-register-cta"
              className="w-full py-2.5 bg-gradient-to-r from-red-500 to-crimson-600 text-white font-display font-bold text-xs tracking-wider rounded-lg hover:from-red-400 hover:to-crimson-500 transition-all duration-300 glow-button-red uppercase cursor-pointer"
            >
              Register Now
            </button>
          </div>

          {/* Fair Play Code Card */}
          <div className="p-6 bg-slate-900/20 border border-slate-800/60 rounded-xl">
            <div className="flex items-center gap-2 mb-3">
              <Scale className="w-5 h-5 text-red-500" />
              <h5 className="font-display font-bold text-white text-sm uppercase tracking-wider">
                VCL Fair Play Oath
              </h5>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed font-sans">
              "We play with absolute discipline. We respect decisions made by the VCL organizers, our opponents, and the umpires. We represent cricket in its truest spirit of camaraderie."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
