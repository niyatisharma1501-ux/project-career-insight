import React, { useState } from 'react';
import { quizQuestions } from '../data/supplementaryData';
import { streams } from '../data/streamsData';
import { Stream } from '../types';
import { 
  Sparkles, 
  ArrowRight, 
  RotateCcw, 
  CheckCircle2, 
  Binary, 
  Dna, 
  CircleDollarSign, 
  Palette, 
  Wrench, 
  BookOpen, 
  HelpCircle,
  TrendingUp,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface QuizProps {
  onExploreStream: (streamId: string) => void;
}

export default function Quiz({ onExploreStream }: QuizProps) {
  const [started, setStarted] = useState<boolean>(false);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [scores, setScores] = useState<{ [streamId: string]: number }>({
    science_pcm: 0,
    science_pcb: 0,
    commerce: 0,
    humanities: 0,
    vocational: 0
  });
  const [finished, setFinished] = useState<boolean>(false);

  const currentQuestion = quizQuestions[currentQuestionIdx];

  const handleAnswerSelect = (weights: { [streamId: string]: number }) => {
    // Tally up scores
    const updatedScores = { ...scores };
    Object.keys(weights).forEach((streamId) => {
      if (updatedScores[streamId] !== undefined) {
        updatedScores[streamId] += weights[streamId];
      }
    });
    setScores(updatedScores);

    // Proceed to next question or finish
    if (currentQuestionIdx < quizQuestions.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
    } else {
      setFinished(true);
    }
  };

  const resetQuiz = () => {
    setStarted(false);
    setCurrentQuestionIdx(0);
    setScores({
      science_pcm: 0,
      science_pcb: 0,
      commerce: 0,
      humanities: 0,
      vocational: 0
    });
    setFinished(false);
  };

  // Determine the winning stream
  const recommendation = React.useMemo(() => {
    if (!finished) return null;

    let bestStreamId = 'science_pcm';
    let highestScore = -1;

    Object.keys(scores).forEach((streamId) => {
      if (scores[streamId] > highestScore) {
        highestScore = scores[streamId];
        bestStreamId = streamId;
      }
    });

    const recommendedStream = streams.find(s => s.id === bestStreamId) || streams[0];
    
    // Calculate relative percentages for each stream
    const scoreList = Object.values(scores) as number[];
    const totalScore = scoreList.reduce((sum, s) => sum + s, 0) || 1;
    const streamBreakdowns = Object.keys(scores).map((streamId) => {
      const streamObj = streams.find(s => s.id === streamId)!;
      const currentScore = scores[streamId] as number;
      return {
        id: streamId,
        name: streamObj.name,
        percentage: Math.round((currentScore / totalScore) * 100),
        raw: currentScore
      };
    }).sort((a, b) => b.percentage - a.percentage);

    return {
      stream: recommendedStream,
      breakdowns: streamBreakdowns
    };
  }, [finished, scores]);

  const getStreamIcon = (id: string, className: string = "h-5 w-5") => {
    switch (id) {
      case 'science_pcm': return <Binary className={className} />;
      case 'science_pcb': return <Dna className={className} />;
      case 'commerce': return <CircleDollarSign className={className} />;
      case 'humanities': return <Palette className={className} />;
      case 'vocational': return <Wrench className={className} />;
      default: return <BookOpen className={className} />;
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-4" id="quiz-container">
      <AnimatePresence mode="wait">
        
        {/* Intro Screen */}
        {!started && !finished && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-10 text-center shadow-xs space-y-8"
            id="quiz-intro-screen"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 mx-auto shadow-sm">
              <Sparkles className="h-8 w-8" />
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Stream Finder Quiz
              </h1>
              <p className="text-slate-600 max-w-lg mx-auto text-sm sm:text-base">
                Confused about which stream to pick after 10th? Answer these 7 intuitive questions about your hobbies, favorite subjects, and working style, and let our dynamic algorithm find your perfect match.
              </p>
            </div>

            {/* Features lists */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl mx-auto text-left text-xs text-slate-600">
              <div className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <CheckCircle2 className="h-4.5 w-4.5 text-indigo-500 shrink-0 mt-0.5" />
                <span>Analyses interests, hobbies & logic preference</span>
              </div>
              <div className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <CheckCircle2 className="h-4.5 w-4.5 text-indigo-500 shrink-0 mt-0.5" />
                <span>Ranks fit percentages for all 5 streams</span>
              </div>
              <div className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <CheckCircle2 className="h-4.5 w-4.5 text-indigo-500 shrink-0 mt-0.5" />
                <span>Highlights suitable careers and pathways</span>
              </div>
            </div>

            <button
              id="start-quiz-btn"
              onClick={() => setStarted(true)}
              className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 text-white font-semibold text-sm px-8 py-4 shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all cursor-pointer hover:scale-101"
            >
              Start Stream Finder Quiz
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        )}

        {/* Active Question Screen */}
        {started && !finished && (
          <motion.div
            key="question"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-xs space-y-6"
            id={`quiz-question-${currentQuestion.id}`}
          >
            {/* Header: Progress indicators */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-semibold text-slate-500">
                <span className="text-indigo-600 uppercase tracking-wider">Evaluation Mode</span>
                <span>Question {currentQuestionIdx + 1} of {quizQuestions.length}</span>
              </div>
              {/* Progress Bar */}
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-600 transition-all duration-300"
                  style={{ width: `${((currentQuestionIdx + 1) / quizQuestions.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question Text */}
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
              {currentQuestion.text}
            </h2>

            {/* Options list */}
            <div className="space-y-3 pt-2" id="quiz-options-list">
              {currentQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  id={`quiz-option-btn-${idx}`}
                  onClick={() => handleAnswerSelect(option.weights)}
                  className="w-full text-left bg-slate-50/50 hover:bg-indigo-50/30 border border-slate-200 hover:border-indigo-400 p-4.5 rounded-2xl text-xs sm:text-sm font-semibold text-slate-700 hover:text-indigo-900 transition-all cursor-pointer flex items-start gap-3.5 group"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-md border border-slate-300 group-hover:border-indigo-500 text-3xs font-bold text-slate-400 group-hover:bg-indigo-600 group-hover:text-white shrink-0 mt-0.5">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="leading-relaxed">{option.text}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Results Screen */}
        {finished && recommendation && (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
            id="quiz-results-screen"
          >
            {/* Main matching card */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-10 text-center shadow-xs space-y-6 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-2 bg-indigo-600" />

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 mx-auto shadow-xs">
                {getStreamIcon(recommendation.stream.id, "h-8 w-8")}
              </div>

              <div className="space-y-2">
                <span className="inline-flex items-center rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                  Highly Recommended
                </span>
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                  {recommendation.stream.fullName}
                </h1>
                <p className="text-sm font-medium text-slate-500">
                  Based on your hobby interest, problem solving methods, and academic timelines.
                </p>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed max-w-xl mx-auto">
                {recommendation.stream.description}
              </p>

              <div className="flex flex-wrap gap-3.5 justify-center pt-2">
                <button
                  id="result-explore-btn"
                  onClick={() => onExploreStream(recommendation.stream.id)}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 text-white font-semibold text-xs px-5 py-3 shadow-md hover:bg-indigo-700 transition-all cursor-pointer"
                >
                  Explore Stream & Careers
                  <ArrowRight className="h-4.5 w-4.5" />
                </button>
                <button
                  id="result-retake-btn"
                  onClick={resetQuiz}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-250 bg-white text-slate-600 font-semibold text-xs px-5 py-3 hover:bg-slate-50 transition-all cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  Retake Quiz
                </button>
              </div>
            </div>

            {/* Grid layout for fit breakdown & alternatives */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column: Fit breakdown progress bars */}
              <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-5">
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900 flex items-center gap-1.5">
                    <Award className="h-5 w-5 text-indigo-500" />
                    Complete Stream Fit Breakdown
                  </h3>
                  <p className="text-4xs text-slate-400 uppercase tracking-wider font-semibold">Our scored percentage alignment for you</p>
                </div>

                <div className="space-y-4" id="fit-breakdown-list">
                  {recommendation.breakdowns.map((breakdown) => (
                    <div key={breakdown.id} className="space-y-1">
                      <div className="flex justify-between items-center text-xs font-semibold text-slate-700">
                        <span className="flex items-center gap-1.5">
                          {getStreamIcon(breakdown.id, "h-3.5 w-3.5 text-slate-400")}
                          {breakdown.name}
                        </span>
                        <span className="text-indigo-600 font-bold">{breakdown.percentage}% Fit</span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-500 ${
                            breakdown.id === recommendation.stream.id ? 'bg-indigo-600' : 'bg-slate-400/80'
                          }`}
                          style={{ width: `${breakdown.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Key Advice / Next Steps */}
              <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xs space-y-5 flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="font-display font-bold text-lg text-slate-200 flex items-center gap-1.5">
                    <TrendingUp className="h-5 w-5 text-indigo-400" />
                    Actionable Advice
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-semibold uppercase tracking-wider">Recommended Next steps after high school</p>
                  
                  <ul className="space-y-2 text-xs text-slate-300">
                    <li className="flex gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 shrink-0 mt-1.5" />
                      <span>Review the core subjects for <strong>{recommendation.stream.name}</strong> on our <strong>Explore Streams</strong> tab to confirm your syllabus affinity.</span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 shrink-0 mt-1.5" />
                      <span>Check out the <strong>Career Catalog</strong> filtered by your match to view salary levels, education roadmaps, and key skill requirements.</span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 shrink-0 mt-1.5" />
                      <span>Discuss these findings with a professional school counselor or your parents to construct an ideal coaching preparation map.</span>
                    </li>
                  </ul>
                </div>

                <div className="border-t border-slate-800 pt-4 mt-2">
                  <p className="text-5xs text-slate-400 leading-relaxed text-center italic">
                    Remember: No algorithm can define you completely. Use this fit score as an advisory compass to start deeper self-exploration of career interests.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
