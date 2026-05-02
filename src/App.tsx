/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Github, Settings, Zap } from 'lucide-react';

export default function App() {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 md:p-8 bg-dark-bg selection:bg-neon-cyan selection:text-black">
      {/* Immersive Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-neon-cyan/5 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-neon-magenta/5 blur-[120px] rounded-full animate-pulse delay-700" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-20 [background-image:radial-gradient(#1f1f1f_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>

      {/* Header */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-10 w-full max-w-6xl flex items-center justify-between mb-12"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-neon-cyan rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(0,243,255,0.4)]">
            <Zap className="w-6 h-6 text-black fill-current" />
          </div>
          <div>
            <h1 className="text-2xl font-black uppercase tracking-tighter italic">
              Snake <span className="text-neon-cyan">&</span> Beats
            </h1>
            <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 font-mono">
              V.3.1.0 // Neural Network Logic
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 text-neutral-500">
           <button className="hover:text-neon-cyan transition-colors cursor-not-allowed"><Settings className="w-5 h-5" /></button>
           <button className="hover:text-neon-magenta transition-colors cursor-not-allowed"><Github className="w-5 h-5" /></button>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="relative z-10 w-full max-w-6xl flex flex-col xl:flex-row items-center xl:items-start justify-center gap-12">
        {/* Left Side (Desktop: Music Player) */}
        <motion.div 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="order-2 xl:order-1"
        >
          <MusicPlayer />
          
          <div className="mt-8 p-6 glass-panel rounded-2xl border-white/5 opacity-50 hidden xl:block">
            <h4 className="text-[10px] uppercase font-mono mb-4 text-neutral-400">Controls</h4>
            <div className="grid grid-cols-2 gap-4 text-xs font-mono">
               <div className="flex justify-between"><span>MOVE</span> <span className="text-neon-cyan">WASD</span></div>
               <div className="flex justify-between"><span>PAUSE</span> <span className="text-neon-cyan">SPACE</span></div>
               <div className="flex justify-between"><span>SKIP</span> <span className="text-neon-magenta">CTRL</span></div>
               <div className="flex justify-between"><span>RESET</span> <span className="text-neon-magenta">R</span></div>
            </div>
          </div>
        </motion.div>

        {/* Center (Snake Game) */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="order-1 xl:order-2"
        >
          <SnakeGame />
        </motion.div>

        {/* Right Side (Playlist/Leaderboard teaser) */}
        <motion.div 
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="hidden xl:flex flex-col gap-6 w-72 order-3"
        >
           <div className="glass-panel rounded-2xl p-6 border-white/5">
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] mb-4 text-neon-magenta">Live Feed</h3>
              <div className="space-y-4">
                 {[1, 2, 3].map(i => (
                    <div key={i} className="flex gap-3 items-center opacity-60 hover:opacity-100 transition-opacity cursor-default">
                       <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-[10px] font-mono">0{i}</div>
                       <div className="flex-1">
                          <div className="text-[11px] font-bold">User_{Math.random().toString(36).substring(7)}</div>
                          <div className="text-[9px] text-neutral-500 font-mono">Reached Level {10 + i * 2}</div>
                       </div>
                       <div className="text-[10px] text-neon-cyan font-mono">+{i*240}</div>
                    </div>
                 ))}
              </div>
           </div>

           <div className="glass-panel rounded-2xl p-6 border-white/5 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full border-2 border-neon-cyan border-dashed animate-spin flex items-center justify-center mb-4 text-neon-cyan">
                 <Zap className="w-5 h-5" />
              </div>
              <p className="text-[10px] uppercase font-mono text-neutral-400">System Status</p>
              <p className="text-xs font-bold text-neon-lime">ALL SYSTEMS NOMINAL</p>
           </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mt-12 text-[10px] font-mono text-neutral-600 uppercase tracking-[0.5em]">
        Neural Synth Engine &copy; 2026 // Distributed by Void Systems
      </footer>
    </div>
  );
}
