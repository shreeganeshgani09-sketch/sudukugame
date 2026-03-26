/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  RotateCcw, 
  AlertCircle, 
  Gamepad2, 
  BookOpen, 
  Home as HomeIcon, 
  Trophy,
  ChevronRight,
  Play
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Constants & Data ---

const INITIAL_PUZZLE = [
  [5, 3, 0, 0, 7, 0, 0, 0, 0],
  [6, 0, 0, 1, 9, 5, 0, 0, 0],
  [0, 9, 8, 0, 0, 0, 0, 6, 0],
  [8, 0, 0, 0, 6, 0, 0, 0, 3],
  [4, 0, 0, 8, 0, 3, 0, 0, 1],
  [7, 0, 0, 0, 2, 0, 0, 0, 6],
  [0, 6, 0, 0, 0, 0, 2, 8, 0],
  [0, 0, 0, 4, 1, 9, 0, 0, 5],
  [0, 0, 0, 0, 8, 0, 0, 7, 9]
];

const SOLUTION = [
  [5, 3, 4, 6, 7, 8, 9, 1, 2],
  [6, 7, 2, 1, 9, 5, 3, 4, 8],
  [1, 9, 8, 3, 4, 2, 5, 6, 7],
  [8, 5, 9, 7, 6, 1, 4, 2, 3],
  [4, 2, 6, 8, 5, 3, 7, 9, 1],
  [7, 1, 3, 9, 2, 4, 8, 5, 6],
  [9, 6, 1, 5, 3, 7, 2, 8, 4],
  [2, 8, 7, 4, 1, 9, 6, 3, 5],
  [3, 4, 5, 2, 8, 6, 1, 7, 9]
];

type View = 'home' | 'play' | 'rules';

// --- Components ---

const Navbar = ({ currentView, setView }: { currentView: View, setView: (v: View) => void, key?: string }) => (
  <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
    <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
      <div 
        className="flex items-center gap-2 cursor-pointer" 
        onClick={() => setView('home')}
      >
        <div className="bg-slate-900 p-1.5 rounded-lg">
          <Gamepad2 className="text-white" size={20} />
        </div>
        <span className="font-bold text-xl tracking-tight text-slate-900">PuzzlePalace</span>
      </div>
      <div className="flex items-center gap-6">
        {[
          { id: 'home', label: 'Home', icon: HomeIcon },
          { id: 'play', label: 'Play', icon: Play },
          { id: 'rules', label: 'Rules', icon: BookOpen },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as View)}
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${
              currentView === item.id ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <item.icon size={16} />
            <span className="hidden sm:inline">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  </nav>
);

const Home = ({ onStart }: { onStart: () => void, key?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    className="max-w-4xl mx-auto pt-32 pb-20 px-6 text-center"
  >
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-6">
      <Trophy size={14} />
      New Challenge Available
    </div>
    <h1 className="text-5xl sm:text-7xl font-black text-slate-900 mb-6 leading-tight tracking-tighter">
      Master Your Mind with <span className="text-blue-600">Sudoku.</span>
    </h1>
    <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
      The ultimate puzzle experience designed for clarity, challenge, and fun. 
      Sharpen your logic skills with our beautifully crafted Sudoku app.
    </p>
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
      <button 
        onClick={onStart}
        className="w-full sm:w-auto bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-slate-200"
      >
        Start Playing Now
        <ChevronRight size={20} />
      </button>
      <button 
        className="w-full sm:w-auto bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all"
      >
        Explore Puzzles
      </button>
    </div>

    <div className="mt-24 grid grid-cols-1 sm:grid-cols-3 gap-8 text-left">
      {[
        { title: 'Daily Challenges', desc: 'Fresh puzzles every single day to keep your brain sharp.' },
        { title: 'Smart Validation', desc: 'Real-time feedback to help you learn and improve your strategy.' },
        { title: 'Clean Interface', desc: 'Zero distractions. Just you and the puzzle in a beautiful environment.' }
      ].map((feature, i) => (
        <div key={i} className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="font-bold text-lg text-slate-900 mb-2">{feature.title}</h3>
          <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
        </div>
      ))}
    </div>
  </motion.div>
);

const Rules = ({ key }: { key?: string }) => (
  <motion.div 
    key={key}
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.95 }}
    className="max-w-2xl mx-auto pt-32 pb-20 px-6"
  >
    <h2 className="text-3xl font-bold text-slate-900 mb-8">How to Play Sudoku</h2>
    <div className="space-y-8">
      {[
        { step: '01', title: 'The Grid', text: 'Sudoku is played on a grid of 9 x 9 spaces. Within the rows and columns are 9 "squares" (made up of 3 x 3 spaces).' },
        { step: '02', title: 'The Numbers', text: 'Each row, column and square (9 spaces each) needs to be filled out with the numbers 1-9, without repeating any numbers within the row, column or square.' },
        { step: '03', title: 'The Strategy', text: 'Look for rows or columns that are nearly full. Use the process of elimination to figure out which number belongs in each empty cell.' }
      ].map((item, i) => (
        <div key={i} className="flex gap-6">
          <div className="text-4xl font-black text-slate-200 select-none">{item.step}</div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
            <p className="text-slate-600 leading-relaxed">{item.text}</p>
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

const SudokuGame = ({ key }: { key?: string }) => {
  const [grid, setGrid] = useState<number[][]>([]);
  const [errors, setErrors] = useState<boolean[][]>([]);
  const [message, setMessage] = useState<string>('');

  useEffect(() => {
    resetGame();
  }, []);

  const resetGame = () => {
    setGrid(INITIAL_PUZZLE.map(row => [...row]));
    setErrors(Array(9).fill(null).map(() => Array(9).fill(false)));
    setMessage('');
  };

  const handleInputChange = (row: number, col: number, value: string) => {
    if (value !== '' && !/^[1-9]$/.test(value)) return;
    const newGrid = [...grid];
    newGrid[row][col] = value === '' ? 0 : parseInt(value);
    setGrid(newGrid);
    const newErrors = [...errors];
    newErrors[row][col] = false;
    setErrors(newErrors);
  };

  const checkSolution = () => {
    const newErrors = Array(9).fill(null).map(() => Array(9).fill(false));
    let hasErrors = false;
    let isComplete = true;

    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (grid[r][c] === 0) {
          isComplete = false;
        } else if (grid[r][c] !== SOLUTION[r][c]) {
          newErrors[r][c] = true;
          hasErrors = true;
        }
      }
    }

    setErrors(newErrors);

    if (!isComplete) {
      setMessage('The puzzle is not complete yet!');
    } else if (hasErrors) {
      setMessage('Some numbers are incorrect. Try again!');
    } else {
      setMessage('Congratulations! You solved the Sudoku!');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="max-w-md mx-auto pt-32 pb-20 px-6"
    >
      <div className="bg-white p-6 rounded-3xl shadow-2xl border border-slate-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Sudoku Challenge</h2>
          <span className="px-3 py-1 bg-slate-100 rounded-full text-xs font-bold text-slate-500 uppercase tracking-widest">Level: Easy</span>
        </div>

        <div className="grid grid-cols-9 gap-0 border-2 border-slate-900 mb-6 overflow-hidden rounded-lg">
          {grid.map((row, rIndex) => (
            row.map((cell, cIndex) => {
              const isInitial = INITIAL_PUZZLE[rIndex][cIndex] !== 0;
              const isError = errors[rIndex][cIndex];
              const borderRight = (cIndex + 1) % 3 === 0 && cIndex !== 8 ? 'border-r-2 border-r-slate-900' : 'border-r border-slate-200';
              const borderBottom = (rIndex + 1) % 3 === 0 && rIndex !== 8 ? 'border-b-2 border-b-slate-900' : 'border-b border-slate-200';

              return (
                <input
                  key={`${rIndex}-${cIndex}`}
                  type="text"
                  inputMode="numeric"
                  value={cell === 0 ? '' : cell}
                  onChange={(e) => handleInputChange(rIndex, cIndex, e.target.value)}
                  disabled={isInitial}
                  className={`
                    w-full aspect-square text-center text-xl font-semibold outline-none transition-all
                    ${borderRight} ${borderBottom}
                    ${isInitial ? 'bg-slate-50 text-slate-900 cursor-not-allowed' : 'bg-white text-blue-600 focus:bg-blue-50'}
                    ${isError ? 'bg-red-50 text-red-600' : ''}
                  `}
                />
              );
            })
          ))}
        </div>

        {message && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-6 p-4 rounded-xl flex items-center gap-3 text-sm font-bold ${
              message.includes('Congratulations') ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'
            }`}
          >
            {message.includes('Congratulations') ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
            {message}
          </motion.div>
        )}

        <div className="flex gap-4">
          <button
            onClick={checkSolution}
            className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-4 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-slate-200"
          >
            <CheckCircle size={20} />
            Check
          </button>
          <button
            onClick={resetGame}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <RotateCcw size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [view, setView] = useState<View>('home');

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-blue-100 selection:text-blue-900">
      <Navbar currentView={view} setView={setView} />
      
      <main className="relative">
        <AnimatePresence mode="wait">
          {view === 'home' && <Home key="home" onStart={() => setView('play')} />}
          {view === 'play' && <SudokuGame key="play" />}
          {view === 'rules' && <Rules key="rules" />}
        </AnimatePresence>
      </main>

      <footer className="py-10 border-t border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-slate-900 p-1 rounded-md">
              <Gamepad2 className="text-white" size={16} />
            </div>
            <span className="font-bold text-slate-900">PuzzlePalace</span>
          </div>
          <p className="text-slate-400 text-sm">© 2026 PuzzlePalace. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-slate-900 text-sm transition-colors">Privacy</a>
            <a href="#" className="text-slate-400 hover:text-slate-900 text-sm transition-colors">Terms</a>
            <a href="#" className="text-slate-400 hover:text-slate-900 text-sm transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
