import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Lightbulb, 
  Target, 
  ChevronLeft, 
  ChevronRight, 
  Compass, 
  Shapes, 
  Trophy,
  Info
} from 'lucide-react';
import { lessons, Lesson } from './data/lessons';
import { 
  AngleInteractive, 
  ParallelogramInteractive, 
  TriangleInteractive, 
  CircleInteractive,
  UnitConverterInteractive,
  LandConverterInteractive,
  PrismInteractive,
  LiquidInteractive,
  VerticalAnglesInteractive,
  GeoBasicsInteractive,
  AngleTypesInteractive,
  TriangleTypesInteractive,
  QuadPropsInteractive,
  InteriorAnglesInteractive
} from './components/GeometryInteractives';
import { Quiz } from './components/Quiz';

export default function App() {
  const [currentLessonIdx, setCurrentLessonIdx] = useState(0);
  const [view, setView] = useState<'lesson' | 'quiz'>('lesson');
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  const currentLesson = lessons[currentLessonIdx];

  const handleNextLesson = () => {
    if (currentLessonIdx < lessons.length - 1) {
      setCurrentLessonIdx(currentLessonIdx + 1);
      setView('lesson');
    }
  };

  const handlePrevLesson = () => {
    if (currentLessonIdx > 0) {
      setCurrentLessonIdx(currentLessonIdx - 1);
      setView('lesson');
    }
  };

  const onQuizComplete = () => {
    if (!completedLessons.includes(currentLesson.id)) {
      setCompletedLessons([...completedLessons, currentLesson.id]);
    }
    // Show a success state or move to next lesson
  };

  const renderInteractive = (type: Lesson['interactiveType']) => {
    switch (type) {
      case 'angle': return <AngleInteractive />;
      case 'area-parallelogram': return <ParallelogramInteractive />;
      case 'area-triangle': return <TriangleInteractive />;
      case 'circle': return <CircleInteractive />;
      case 'unit-converter': return <UnitConverterInteractive />;
      case 'land-converter': return <LandConverterInteractive />;
      case 'prism-surface': return <PrismInteractive mode="surface" />;
      case 'prism-volume': return <PrismInteractive mode="volume" />;
      case 'liquid-volume': return <LiquidInteractive />;
      case 'vertical-angles': return <VerticalAnglesInteractive />;
      case 'geo-basics': return <GeoBasicsInteractive />;
      case 'angle-types': return <AngleTypesInteractive />;
      case 'triangle-types': return <TriangleTypesInteractive />;
      case 'quad-props': return <QuadPropsInteractive />;
      case 'interior-angles': return <InteriorAnglesInteractive />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="sticky top-0 z-50 glass px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-200">
            <Shapes className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Geometri Dünyası</h1>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">5. ve 6. Sınıf Müfredatı</p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-200 shadow-sm">
            <Trophy className="w-4 h-4 text-amber-500" />
            <span className="text-sm font-bold">{completedLessons.length} / {lessons.length} Tamamlandı</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="space-y-4">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest px-2">5. Sınıf Tekrar</h2>
            <nav className="space-y-2">
              {lessons.filter(l => l.grade === '5').map((lesson) => {
                const idx = lessons.findIndex(l => l.id === lesson.id);
                return (
                  <button
                    key={lesson.id}
                    onClick={() => {
                      setCurrentLessonIdx(idx);
                      setView('lesson');
                    }}
                    className={`
                      w-full text-left p-3 rounded-xl transition-all flex items-center gap-3
                      ${currentLessonIdx === idx 
                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' 
                        : 'bg-white text-slate-600 hover:bg-emerald-50 hover:text-emerald-600 border border-slate-200'}
                    `}
                  >
                    <span className="text-xs font-bold leading-tight">{lesson.title}</span>
                    {completedLessons.includes(lesson.id) && (
                      <div className="ml-auto bg-emerald-400 w-2 h-2 rounded-full"></div>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="space-y-4">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest px-2">6. Sınıf Konuları</h2>
            <nav className="space-y-2">
              {lessons.filter(l => l.grade === '6').map((lesson) => {
                const idx = lessons.findIndex(l => l.id === lesson.id);
                return (
                  <button
                    key={lesson.id}
                    onClick={() => {
                      setCurrentLessonIdx(idx);
                      setView('lesson');
                    }}
                    className={`
                      w-full text-left p-3 rounded-xl transition-all flex items-center gap-3
                      ${currentLessonIdx === idx 
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                        : 'bg-white text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 border border-slate-200'}
                    `}
                  >
                    <span className="text-xs font-bold leading-tight">{lesson.title}</span>
                    {completedLessons.includes(lesson.id) && (
                      <div className="ml-auto bg-emerald-400 w-2 h-2 rounded-full"></div>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6 bg-indigo-900 rounded-3xl text-white relative overflow-hidden mt-8">
            <div className="relative z-10">
              <h3 className="font-bold mb-2">Öğrenme İpucu</h3>
              <p className="text-xs text-indigo-200 leading-relaxed">
                Geometriyi en iyi çizerek ve dokunarak öğrenirsin. İnteraktif araçları kurcalamaktan çekinme!
              </p>
            </div>
            <Lightbulb className="absolute -bottom-4 -right-4 w-24 h-24 text-indigo-800 opacity-50" />
          </div>
        </aside>

        {/* Content Area */}
        <section className="lg:col-span-9 space-y-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentLesson.id + view}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden"
            >
              <div className="p-8 md:p-12">
                {view === 'lesson' ? (
                  <div className="space-y-10">
                    {/* Lesson Header */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${currentLesson.grade === '5' ? 'bg-emerald-100 text-emerald-700' : 'bg-indigo-100 text-indigo-700'}`}>
                          {currentLesson.grade}. Sınıf
                        </div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold uppercase tracking-wider">
                          <BookOpen className="w-3 h-3" />
                          {currentLesson.topic}
                        </div>
                      </div>
                      <h2 className="text-4xl font-black text-slate-900">{currentLesson.title}</h2>
                      <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
                        {currentLesson.content}
                      </p>
                    </div>

                    {/* Interactive Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                      <div className="space-y-6">
                        <div className="flex items-center gap-3 text-indigo-600">
                          <Target className="w-6 h-6" />
                          <h3 className="text-xl font-bold">İnteraktif Uygulama</h3>
                        </div>
                        {renderInteractive(currentLesson.interactiveType)}
                      </div>

                      <div className="space-y-8">
                        <div className="p-6 bg-amber-50 rounded-3xl border border-amber-100">
                          <div className="flex items-center gap-3 text-amber-700 mb-3">
                            <Info className="w-5 h-5" />
                            <h4 className="font-bold">Kural ve İspat</h4>
                          </div>
                          <p className="text-slate-700 leading-relaxed italic">
                            "{currentLesson.proof}"
                          </p>
                        </div>

                        <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100">
                          <div className="flex items-center gap-3 text-emerald-700 mb-3">
                            <Lightbulb className="w-5 h-5" />
                            <h4 className="font-bold">Gerçek Hayattan Örnek</h4>
                          </div>
                          <p className="text-slate-700 leading-relaxed">
                            {currentLesson.realLifeExample}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Action Footer */}
                    <div className="pt-8 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex gap-2">
                        <button 
                          onClick={handlePrevLesson}
                          disabled={currentLessonIdx === 0}
                          className="p-3 rounded-2xl border border-slate-200 hover:bg-slate-50 disabled:opacity-30 transition-colors"
                        >
                          <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button 
                          onClick={handleNextLesson}
                          disabled={currentLessonIdx === lessons.length - 1}
                          className="p-3 rounded-2xl border border-slate-200 hover:bg-slate-50 disabled:opacity-30 transition-colors"
                        >
                          <ChevronRight className="w-6 h-6" />
                        </button>
                      </div>
                      
                      <button 
                        onClick={() => setView('quiz')}
                        className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all"
                      >
                        Bilgini Test Et
                      </button>
                    </div>
                  </div>
                ) : (
                  <Quiz 
                    questions={currentLesson.quiz} 
                    onComplete={() => {
                      onQuizComplete();
                      setView('lesson');
                    }} 
                  />
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </section>
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto p-10 text-center text-slate-400 text-sm">
        <p>© 2026 Geometri Dünyası. 5. ve 6. Sınıf Öğrencileri İçin Sevgiyle Hazırlandı.</p>
      </footer>
    </div>
  );
}
