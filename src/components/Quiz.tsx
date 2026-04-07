import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, ChevronRight, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Question } from '../data/lessons';

interface QuizProps {
  questions: Question[];
  onComplete: () => void;
}

export const Quiz: React.FC<QuizProps> = ({ questions, onComplete }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentIdx];

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
  };

  const handleCheck = () => {
    if (selectedOption === null) return;
    setIsAnswered(true);
    if (selectedOption === currentQuestion.correctAnswer) {
      setScore(score + 1);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#4f46e5', '#10b981', '#f59e0b']
      });
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      onComplete();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-indigo-500" />
          Bilgini Test Et
        </h3>
        <span className="text-sm font-medium text-slate-500">Soru {currentIdx + 1} / {questions.length}</span>
      </div>

      <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200">
        <p className="text-lg font-medium mb-6">{currentQuestion.question}</p>
        
        <div className="grid gap-3">
          {currentQuestion.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              disabled={isAnswered}
              className={`
                w-full p-4 text-left rounded-xl border-2 transition-all
                ${selectedOption === idx ? 'border-indigo-500 bg-indigo-50' : 'border-white bg-white hover:border-slate-200'}
                ${isAnswered && idx === currentQuestion.correctAnswer ? 'border-emerald-500 bg-emerald-50' : ''}
                ${isAnswered && selectedOption === idx && idx !== currentQuestion.correctAnswer ? 'border-red-500 bg-red-50' : ''}
              `}
            >
              <div className="flex items-center justify-between">
                <span>{option}</span>
                {isAnswered && idx === currentQuestion.correctAnswer && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                {isAnswered && selectedOption === idx && idx !== currentQuestion.correctAnswer && <XCircle className="w-5 h-5 text-red-500" />}
              </div>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isAnswered && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-4 rounded-xl ${selectedOption === currentQuestion.correctAnswer ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}
          >
            <p className="text-sm font-medium">{currentQuestion.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-end">
        {!isAnswered ? (
          <button
            onClick={handleCheck}
            disabled={selectedOption === null}
            className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold disabled:opacity-50 hover:bg-indigo-700 transition-colors"
          >
            Kontrol Et
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-colors"
          >
            {currentIdx < questions.length - 1 ? 'Sıradaki Soru' : 'Dersi Bitir'}
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
};
