import React, { useState, useEffect } from 'react';
import { BrutalistButton } from './components/BrutalistButton';
import { BrutalistCard } from './components/BrutalistCard';
import { ProgressBar } from './components/ProgressBar';
import { questions } from './data/questions';
import { Check, X, RotateCcw, Trophy, AlertTriangle, ArrowRight, Monitor, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<'start' | 'quiz' | 'result'>('start');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  useEffect(() => {
    if (gameState === 'quiz') {
      setSelectedOption(null);
      setIsAnswered(false);
    }
  }, [currentQuestionIndex, gameState]);

  const handleStart = () => {
    setGameState('quiz');
    setCurrentQuestionIndex(0);
    setScore(0);
  };

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    
    setSelectedOption(index);
    setIsAnswered(true);
    
    const isCorrect = index === questions[currentQuestionIndex].correctAnswer;
    
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setGameState('result');
    }
  };

  const handleRestart = () => {
    setGameState('start');
    setScore(0);
    setCurrentQuestionIndex(0);
  };

  const getOptionStyle = (index: number) => {
    if (!isAnswered) return "bg-white hover:bg-gray-50 border-black text-black";
    
    const isCorrect = index === questions[currentQuestionIndex].correctAnswer;
    const isSelected = index === selectedOption;
    
    if (isCorrect) return "bg-[#00FF57] border-black text-black";
    if (isSelected && !isCorrect) return "bg-[#FF0057] border-black text-white";
    
    return "bg-gray-200 text-gray-400 border-gray-400 cursor-not-allowed opacity-50";
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.4,
        staggerChildren: 0.1
      }
    },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <div className="min-h-screen bg-[#FBFF00] p-4 md:p-8 font-sans flex flex-col items-center justify-center relative overflow-hidden text-black selection:bg-black selection:text-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
           style={{ 
             backgroundImage: 'radial-gradient(circle, #000 2px, transparent 2.5px)', 
             backgroundSize: '24px 24px' 
           }}>
      </div>

      <div className="max-w-2xl w-full z-10 relative">
        
        {/* Header */}
        <motion.header 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="mb-8 text-center transform -rotate-1"
        >
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter bg-black text-white inline-block px-4 py-2 transform skew-x-[-10deg] shadow-[8px_8px_0px_0px_rgba(255,255,255,1)]">
            KUIS GIZI
          </h1>
          <motion.p 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-4 text-xl font-bold uppercase tracking-widest bg-white inline-block px-2 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          >
            UJI PENGETAHUAN ANDA
          </motion.p>
        </motion.header>

        <AnimatePresence mode="wait">
          {gameState === 'start' && (
            <motion.div
              key="start"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <BrutalistCard className="text-center py-12 relative overflow-hidden">
                 <motion.div 
                   animate={{ rotate: [0, 5, -5, 0] }}
                   transition={{ repeat: Infinity, duration: 2 }}
                   className="mb-8 flex justify-center"
                 >
                  <div className="w-24 h-24 bg-[#00F0FF] rounded-full border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <AlertTriangle size={48} className="text-black" />
                  </div>
                </motion.div>
                <h2 className="text-3xl font-black mb-4 uppercase">Siap Menjawab?</h2>
                <p className="text-xl font-bold mb-8">
                  {questions.length} Pertanyaan tentang Nutrisi & Kesehatan.
                </p>
                <BrutalistButton onClick={handleStart} className="text-2xl py-6 hover:scale-[1.02] active:scale-[0.98] transition-transform">
                  MULAI SEKARANG
                </BrutalistButton>
              </BrutalistCard>
            </motion.div>
          )}

          {gameState === 'quiz' && (
            <motion.div
              key="quiz"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="w-full"
            >
              <motion.div layout>
                <ProgressBar current={currentQuestionIndex + 1} total={questions.length} />
              </motion.div>
              
              <BrutalistCard className="mb-6 min-h-[180px] flex flex-col items-center justify-center relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentQuestionIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="w-full flex flex-col items-center"
                  >
                     {questions[currentQuestionIndex].image && (
                      <div className="w-full h-48 md:h-64 mb-6 border-4 border-black overflow-hidden relative shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-white">
                        <img 
                          src={questions[currentQuestionIndex].image} 
                          alt="Question Illustration" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <h2 className="text-2xl md:text-3xl font-black text-center leading-tight w-full">
                      {questions[currentQuestionIndex].question}
                    </h2>
                  </motion.div>
                </AnimatePresence>
                <div className="absolute top-0 right-0 p-2 opacity-10 font-black text-6xl pointer-events-none select-none">?</div>
              </BrutalistCard>

              <div className="grid grid-cols-1 gap-4 mb-8">
                <AnimatePresence mode="popLayout">
                  {questions[currentQuestionIndex].options.map((option, idx) => (
                    <motion.button
                      key={`${currentQuestionIndex}-${idx}`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      onClick={() => handleAnswer(idx)}
                      disabled={isAnswered}
                      whileHover={!isAnswered ? { scale: 1.01, x: 4, y: -4, boxShadow: "6px 6px 0px 0px rgba(0,0,0,1)" } : {}}
                      whileTap={!isAnswered ? { scale: 0.98, x: 0, y: 0, boxShadow: "0px 0px 0px 0px rgba(0,0,0,0)" } : {}}
                      className={`
                        w-full text-left p-4 border-4 border-black font-bold text-lg md:text-xl transition-colors relative overflow-hidden
                        shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
                        ${getOptionStyle(idx)}
                      `}
                    >
                      <div className="flex items-center justify-between relative z-10">
                        <span className="flex items-center">
                          <span className="mr-4 inline-flex items-center justify-center w-8 h-8 min-w-[2rem] border-2 border-black bg-white text-black text-sm font-black">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          {option}
                        </span>
                        {isAnswered && idx === questions[currentQuestionIndex].correctAnswer && (
                          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                            <Check className="w-8 h-8 text-black" strokeWidth={3} />
                          </motion.div>
                        )}
                        {isAnswered && idx === selectedOption && idx !== questions[currentQuestionIndex].correctAnswer && (
                          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                            <X className="w-8 h-8 text-white" strokeWidth={3} />
                          </motion.div>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </AnimatePresence>
              </div>

              {isAnswered && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-end"
                >
                  <BrutalistButton onClick={handleNext} variant="primary" className="flex items-center justify-center gap-2">
                    {currentQuestionIndex < questions.length - 1 ? "LANJUT" : "HASIL"} <ArrowRight strokeWidth={3} />
                  </BrutalistButton>
                </motion.div>
              )}
            </motion.div>
          )}

          {gameState === 'result' && (
            <motion.div
              key="result"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="text-center"
            >
              <BrutalistCard className="py-12 border-8 relative">
                <motion.div 
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                  className="mb-6 flex justify-center"
                >
                  <div className={`w-32 h-32 rounded-full border-4 border-black flex items-center justify-center shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] ${score > questions.length / 2 ? 'bg-[#00FF57]' : 'bg-[#FF0057]'}`}>
                    <Trophy size={64} className="text-black" />
                  </div>
                </motion.div>
                
                <h2 className="text-4xl font-black mb-2 uppercase">KUIS SELESAI!</h2>
                
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  className="text-6xl font-black mb-4 bg-black text-white inline-block px-6 py-2 transform -rotate-2 shadow-[8px_8px_0px_0px_rgba(255,0,255,1)]"
                >
                  {score} / {questions.length}
                </motion.div>
                
                <p className="text-2xl font-bold mb-8 uppercase px-4">
                  {score === questions.length ? "SEMPURNA! AHLI GIZI!" : 
                   score > questions.length * 0.8 ? "LUAR BIASA! KAMU PAHAM BETUL!" :
                   score > questions.length * 0.5 ? "CUKUP BAGUS! TINGKATKAN LAGI!" :
                   "JANGAN MENYERAH! COBA LAGI!"}
                </p>

                <div className="w-full h-6 bg-white border-4 border-black mb-8 relative max-w-md mx-auto rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(score / questions.length) * 100}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-[#00F0FF] border-r-4 border-black" 
                  />
                </div>

                <BrutalistButton onClick={handleRestart} variant="secondary" className="text-xl max-w-sm mx-auto">
                  <div className="flex items-center justify-center gap-2">
                    <RotateCcw /> MAIN LAGI
                  </div>
                </BrutalistButton>
              </BrutalistCard>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
      
      {/* Footer */}
      <div className="fixed bottom-4 right-4 flex gap-4 z-50">
        <button 
          onClick={() => setShowInfo(!showInfo)}
          className="bg-white text-black p-2 border-2 border-black font-bold hover:bg-gray-100 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
          title="Cara Install"
        >
          <Info size={20} />
        </button>
        <button 
          onClick={toggleFullscreen}
          className="bg-white text-black p-2 border-2 border-black font-bold hover:bg-gray-100 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
          title="Fullscreen Mode"
        >
          <Monitor size={20} />
        </button>
      </div>

      <AnimatePresence>
        {showInfo && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={() => setShowInfo(false)}
          >
            <div className="bg-white border-4 border-black p-8 max-w-md w-full shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]" onClick={e => e.stopPropagation()}>
              <div className="flex justify-between items-center mb-6 border-b-4 border-black pb-4">
                <h3 className="text-2xl font-black uppercase">Cara Install App</h3>
                <button onClick={() => setShowInfo(false)} className="hover:bg-red-500 hover:text-white p-1 transition-colors">
                  <X size={24} strokeWidth={3} />
                </button>
              </div>
              
              <div className="space-y-4 font-bold">
                <p>Aplikasi ini berbasis Web (PWA). Untuk menjadikannya seperti aplikasi Windows:</p>
                
                <ol className="list-decimal pl-6 space-y-2">
                  <li>Buka menu browser (titik tiga di pojok kanan atas).</li>
                  <li>Pilih menu <strong>"Apps"</strong> atau <strong>"Aplikasi"</strong>.</li>
                  <li>Klik <strong>"Install this site as an app"</strong>.</li>
                </ol>

                <div className="bg-[#FBFF00] p-4 border-2 border-black mt-6">
                  <p className="text-sm">Tips: Tekan tombol <strong>F11</strong> atau ikon layar di pojok kanan bawah untuk mode layar penuh.</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed bottom-4 left-4 text-xs font-bold opacity-50 bg-white px-2 border-2 border-black">
        v1.1 • WINDOWS EDITION
      </div>
    </div>
  );
};

export default App;
