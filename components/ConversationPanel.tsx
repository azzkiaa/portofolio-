"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { conversations, ConversationItem, FollowUpItem } from "../data/conversation";

export default function ConversationPanel() {
  const [isConversationMode, setIsConversationMode] = useState(true);
  const [isVoiceMode, setIsVoiceMode] = useState(true);
  const [activeQuestion, setActiveQuestion] = useState<string | null>(null);
  const [activeFollowUp, setActiveFollowUp] = useState<string | null>(null);
  const [speechAvailable, setSpeechAvailable] = useState(true);

  const synthRef = useRef<SpeechSynthesis | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      synthRef.current = window.speechSynthesis;
    } else {
      setSpeechAvailable(false);
    }

    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  const currentConvo = conversations.find((c) => c.id === activeQuestion);
  const currentFollowUp = currentConvo?.followUps.find((f) => f.id === activeFollowUp);

  const getCurrentAnswerText = () => {
    if (activeFollowUp && currentFollowUp) {
      return currentFollowUp.answer;
    }
    if (currentConvo) {
      return isConversationMode ? currentConvo.answer : currentConvo.shortAnswer;
    }
    return "";
  };

  const speak = (text: string) => {
    if (!synthRef.current || !speechAvailable) return;
    synthRef.current.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.volume = 1;
    synthRef.current.speak(utterance);
  };

  const stopSpeaking = () => {
    if (synthRef.current) {
      synthRef.current.cancel();
    }
  };

  const handleQuestionClick = (id: string) => {
    if (activeQuestion !== id) {
      setActiveQuestion(id);
      setActiveFollowUp(null);

      if (isVoiceMode) {
        const convo = conversations.find((c) => c.id === id);
        if (convo) {
          const textToSpeak = isConversationMode ? convo.answer : convo.shortAnswer;
          speak(textToSpeak);
        }
      } else {
        stopSpeaking();
      }
    }
  };

  const handleFollowUpClick = (id: string) => {
    setActiveFollowUp(id);
    
    if (isVoiceMode && currentConvo) {
      const followUp = currentConvo.followUps.find((f) => f.id === id);
      if (followUp) {
        speak(followUp.answer);
      }
    } else {
      stopSpeaking();
    }
  };

  const handleBackToOptions = () => {
    setActiveFollowUp(null);
    stopSpeaking();
  };

  const handleBackToMain = () => {
    setActiveQuestion(null);
    setActiveFollowUp(null);
    stopSpeaking();
  };

  const handleReplay = () => {
    const textToSpeak = getCurrentAnswerText();
    if (textToSpeak) speak(textToSpeak);
  };

  // Typewriter effect variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.015 },
    },
    exit: { opacity: 0, transition: { duration: 0.2 } },
  };

  const charVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  return (
    <section className="max-w-4xl mx-auto px-4 py-16">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 border-b border-white/10 pb-4 gap-4">
        <h3 className="text-sm uppercase tracking-widest text-neutral-500 font-medium">Interactions</h3>
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => setIsConversationMode(!isConversationMode)}
            className="text-xs font-mono uppercase tracking-wider text-neutral-400 hover:text-white transition-colors flex items-center gap-2 group relative overflow-hidden px-3 py-1.5 rounded-full border border-white/10"
          >
            <span className="relative z-10 flex items-center gap-2">
              Conv Mode 
              <span className={isConversationMode ? "text-green-400" : "text-neutral-500"}>
                {isConversationMode ? "ON" : "OFF"}
              </span>
            </span>
          </button>
          
          <button
            onClick={() => {
              setIsVoiceMode(!isVoiceMode);
              if (isVoiceMode) stopSpeaking();
            }}
            className="text-xs font-mono uppercase tracking-wider text-neutral-400 hover:text-white transition-colors flex items-center gap-2 group relative overflow-hidden px-3 py-1.5 rounded-full border border-white/10"
          >
            <span className="relative z-10 flex items-center gap-2">
              Voice Mode 
              <span className={isVoiceMode ? "text-green-400" : "text-neutral-500"}>
                {isVoiceMode ? "ON" : "OFF"}
              </span>
            </span>
          </button>
        </div>
      </div>

      {!speechAvailable && (
        <div className="mb-6 text-xs text-red-400 font-mono text-center">
          Voice output is not available in this browser.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Questions List (Hidden on mobile if a question is active to focus on the output) */}
        <div className={`lg:col-span-5 space-y-1 ${activeQuestion ? "hidden lg:block" : "block"}`}>
          {conversations.map((convo, i) => (
            <motion.button
              key={convo.id}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              onClick={() => handleQuestionClick(convo.id)}
              className={`block w-full text-left px-4 py-3.5 rounded-lg text-sm md:text-base transition-all ${
                activeQuestion === convo.id
                  ? "bg-white/10 text-white font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
                  : "text-neutral-400 hover:text-neutral-200 hover:bg-white/5"
              }`}
            >
              <span className="opacity-50 mr-2 text-xs font-mono">{(i + 1).toString().padStart(2, '0')}</span>
              {convo.question}
            </motion.button>
          ))}
        </div>

        {/* Answer Panel */}
        <div className={`lg:col-span-7 ${!activeQuestion ? "hidden lg:block" : "block"}`}>
          <div className="relative h-full min-h-[400px] bg-neutral-950 border border-white/10 rounded-2xl p-6 md:p-8 overflow-hidden flex flex-col shadow-2xl">
            {/* Terminal Top Bar */}
            <div className="flex items-center justify-between gap-2 mb-6 border-b border-white/5 pb-4">
              <div className="flex gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
              </div>
              <div className="text-[10px] uppercase font-mono text-neutral-600 tracking-widest flex gap-4">
                {activeQuestion && (
                  <button onClick={handleBackToMain} className="hover:text-white lg:hidden">
                    ← Back to Questions
                  </button>
                )}
                <span>Output.exe</span>
              </div>
            </div>
            
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white/[0.015] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar relative z-10 flex flex-col">
              <AnimatePresence mode="wait">
                {!activeQuestion ? (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.1 } }}
                    className="h-full flex flex-col items-center justify-center text-neutral-600 font-mono text-sm"
                  >
                    <div className="w-8 h-8 border border-neutral-800 border-t-neutral-500 rounded-full animate-spin mb-4"></div>
                    Awaiting prompt...
                  </motion.div>
                ) : (
                  <motion.div
                    key={activeQuestion}
                    className="space-y-8"
                  >
                    {currentConvo && (
                      <>
                        {/* Voice Controls when Mode is OFF */}
                        {!isVoiceMode && speechAvailable && (
                          <div className="flex gap-3 mb-4 border-b border-white/5 pb-4">
                            <button onClick={() => speak(getCurrentAnswerText())} className="text-[10px] uppercase font-mono bg-white/5 hover:bg-white/10 px-2 py-1 rounded text-neutral-400 hover:text-white transition-colors">Speak</button>
                            <button onClick={stopSpeaking} className="text-[10px] uppercase font-mono bg-white/5 hover:bg-white/10 px-2 py-1 rounded text-neutral-400 hover:text-white transition-colors">Stop</button>
                            <button onClick={handleReplay} className="text-[10px] uppercase font-mono bg-white/5 hover:bg-white/10 px-2 py-1 rounded text-neutral-400 hover:text-white transition-colors">Replay</button>
                          </div>
                        )}

                        {/* Breadcrumbs */}
                        <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider mb-2">
                          Main Question {activeFollowUp && " → Follow-up"}
                        </div>

                        {/* Main Question & Answer */}
                        <div className="space-y-6">
                          <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-start gap-3"
                          >
                            <div className="w-6 h-6 rounded bg-white/10 flex items-center justify-center text-[10px] font-mono shrink-0 mt-0.5">USR</div>
                            <p className="text-neutral-300 font-medium">{currentConvo.question}</p>
                          </motion.div>

                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 rounded bg-white text-black flex items-center justify-center text-[10px] font-bold font-mono shrink-0 mt-0.5">SYS</div>
                            
                            {isConversationMode ? (
                              <motion.p
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                                className="text-neutral-400 leading-relaxed md:text-base"
                              >
                                {currentConvo.answer.split("").map((char, index) => (
                                  <motion.span key={index} variants={charVariants}>
                                    {char}
                                  </motion.span>
                                ))}
                              </motion.p>
                            ) : (
                              <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.3 }}
                                className="text-neutral-400 leading-relaxed md:text-base"
                              >
                                {currentConvo.shortAnswer}
                              </motion.p>
                            )}
                          </div>
                        </div>

                        {/* Follow-up Section */}
                        <div className="pt-6 mt-6 border-t border-white/5">
                          {!activeFollowUp ? (
                            <motion.div 
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="space-y-3"
                            >
                              <p className="text-xs font-mono text-neutral-500 uppercase tracking-widest mb-4">Follow-up questions:</p>
                              {currentConvo.followUps.map((followUp) => (
                                <button
                                  key={followUp.id}
                                  onClick={() => handleFollowUpClick(followUp.id)}
                                  className="block w-full text-left px-4 py-3 rounded-lg text-sm bg-white/5 border border-white/10 text-neutral-300 hover:text-white hover:bg-white/10 transition-colors"
                                >
                                  {followUp.question}
                                </button>
                              ))}
                            </motion.div>
                          ) : (
                            <motion.div 
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="space-y-6"
                            >
                              <div className="flex items-start gap-3">
                                <div className="w-6 h-6 rounded bg-white/10 flex items-center justify-center text-[10px] font-mono shrink-0 mt-0.5">USR</div>
                                <p className="text-neutral-300 font-medium">{currentFollowUp?.question}</p>
                              </div>

                              <div className="flex items-start gap-3">
                                <div className="w-6 h-6 rounded bg-white text-black flex items-center justify-center text-[10px] font-bold font-mono shrink-0 mt-0.5">SYS</div>
                                <motion.p
                                  variants={containerVariants}
                                  initial="hidden"
                                  animate="visible"
                                  className="text-neutral-400 leading-relaxed md:text-base"
                                >
                                  {currentFollowUp?.answer.split("").map((char, index) => (
                                    <motion.span key={index} variants={charVariants}>
                                      {char}
                                    </motion.span>
                                  ))}
                                </motion.p>
                              </div>
                              
                              <button
                                onClick={handleBackToOptions}
                                className="mt-4 text-xs font-mono text-neutral-500 hover:text-white uppercase tracking-wider flex items-center gap-2 transition-colors"
                              >
                                ← Back to follow-up options
                              </button>
                            </motion.div>
                          )}
                        </div>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
