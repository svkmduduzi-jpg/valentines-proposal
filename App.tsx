
import React, { useState, useEffect } from 'react';
import FloatingHearts from './components/FloatingHearts';
import { getRomanticRebuttal, getCelebrationMessage } from './services/geminiService';
import { AppState } from './types';

const App: React.FC = () => {
  const [currentStage, setCurrentStage] = useState<'ENVELOPE' | 'PROPOSAL' | 'ACCEPTED'>('ENVELOPE');
  const [noCount, setNoCount] = useState(0);
  const [proposalMessage, setProposalMessage] = useState("Will you be my Valentine?");
  const [yesButtonSize, setYesButtonSize] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [finalVictoryText, setFinalVictoryText] = useState("");
  const [isMuted, setIsMuted] = useState(false);
  const [showFullLetter, setShowFullLetter] = useState(false);

  const phrases = [
    "No",
    "Are you sure?",
    "Really sure?",
    "Pookie please",
    "Don't do this to me",
    "I'm gonna cry...",
    "You're breaking my heart",
    "I'll be very sad",
    "Very very very sad",
    "Okay fine, I'll stop asking...",
    "Just kidding, PLEASE SAY YES",
    "You're being mean now ;(",
    "Is that your final answer?",
    "Think about it again!",
    "I'm not leaving until you say yes"
  ];

  const getGif = () => {
    if (currentStage === 'ACCEPTED') {
      return "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMGNueGZ4ZzB4ZzB4ZzB4ZzB4ZzB4ZzB4ZzB4ZzB4ZzB4ZzB4ZzB4JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/MDJ9IbxxvDUQM/giphy.gif"; 
    }
    if (noCount === 0) {
      return "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMzhueGZ4ZzB4ZzB4ZzB4ZzB4ZzB4ZzB4ZzB4ZzB4JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/c76IJLufpNwSULPk77/giphy.gif"; 
    }
    if (noCount < 5) {
      return "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHV4ZzB4ZzB4ZzB4ZzB4ZzB4ZzB4ZzB4ZzB4JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/L95W4MsvRKXp6/giphy.gif"; 
    }
    return "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExN3V4ZzB4ZzB4ZzB4ZzB4ZzB4ZzB4ZzB4JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/T9JtEyoJ43Kx2/giphy.gif"; 
  };

  const openEnvelope = () => {
    setCurrentStage('PROPOSAL');
  };

  const handleNo = async () => {
    const newCount = noCount + 1;
    setNoCount(newCount);
    setYesButtonSize(prev => prev + 0.35); 
    
    setIsLoading(true);
    if (newCount < phrases.length) {
      setProposalMessage(phrases[newCount]);
      setIsLoading(false);
    } else {
      const rebuttal = await getRomanticRebuttal(newCount);
      setProposalMessage(rebuttal);
      setIsLoading(false);
    }
  };

  const handleYes = async () => {
    setIsLoading(true);
    const final = await getCelebrationMessage();
    setFinalVictoryText(final);
    setCurrentStage('ACCEPTED');
    setIsLoading(false);
    
    const confetti = (await import('https://cdn.skypack.dev/canvas-confetti')).default;
    confetti({
      particleCount: 200,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#ff0000', '#ff69b4', '#ffffff', '#ffd700']
    });

    setTimeout(() => {
      setShowFullLetter(true);
    }, 2500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <FloatingHearts />

      {/* Hidden Music Player (Ezra Neethings - Merwalela) */}
      {currentStage !== 'ENVELOPE' && (
        <div className="fixed opacity-0 pointer-events-none">
          <iframe 
            width="0" 
            height="0" 
            src={`https://www.youtube.com/embed/S_8q7Cq2D0g?autoplay=1&loop=1&playlist=S_8q7Cq2D0g&mute=${isMuted ? 1 : 0}`} 
            allow="autoplay"
          ></iframe>
        </div>
      )}

      {/* Music Control */}
      {currentStage !== 'ENVELOPE' && (
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="fixed top-6 right-6 z-50 bg-white/90 backdrop-blur-sm p-4 rounded-full shadow-lg border border-pink-200 text-pink-500 hover:scale-110 transition-transform active:scale-95"
        >
          <i className={`fas ${isMuted ? 'fa-volume-mute' : 'fa-volume-up'} text-xl`}></i>
        </button>
      )}

      {/* STAGE 1: ENVELOPE (Entrance Gate) */}
      {currentStage === 'ENVELOPE' && (
        <div className="z-10 text-center animate-fade-in">
          <div 
            onClick={openEnvelope}
            className="cursor-pointer group relative flex flex-col items-center"
          >
            <div className="text-8xl md:text-9xl text-red-500 mb-6 envelope-pulse group-hover:scale-110 transition-transform">
              <i className="fas fa-envelope-open-text"></i>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-700 bg-white/50 px-6 py-2 rounded-full backdrop-blur-sm">
              You have a special message...
            </h1>
            <p className="mt-4 text-pink-400 font-semibold animate-bounce">Click to open</p>
          </div>
        </div>
      )}

      {/* STAGE 2: PROPOSAL (Interactive) */}
      {currentStage === 'PROPOSAL' && (
        <div className="z-10 w-full max-w-2xl flex flex-col items-center text-center space-y-8 animate-fade-in">
          <div className="relative w-64 h-64 md:w-80 md:h-80 overflow-hidden rounded-3xl shadow-2xl bg-white border-4 border-white p-2">
            <img 
              src={getGif()} 
              alt="Valentine GIF" 
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-[#d63031] drop-shadow-sm px-4 leading-tight">
            {proposalMessage}
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-6 w-full px-4">
            <button
              onClick={handleYes}
              disabled={isLoading}
              style={{ 
                transform: `scale(${yesButtonSize})`,
                fontSize: `${Math.min(1.25 + noCount * 0.1, 2.5)}rem`,
                padding: `${0.75 + noCount * 0.1}rem ${2 + noCount * 0.2}rem`
              }}
              className="z-50 bg-[#27ae60] hover:bg-[#2ecc71] text-white font-bold rounded-2xl shadow-xl transition-all duration-200 hover:shadow-2xl active:scale-95 whitespace-nowrap min-w-[120px]"
            >
              Yes
            </button>

            {noCount < 15 && (
              <button
                onClick={handleNo}
                disabled={isLoading}
                className="bg-[#d63031] hover:bg-[#ff7675] text-white font-bold py-4 px-10 rounded-2xl shadow-md transition-all duration-200 active:scale-90 text-xl"
              >
                {noCount === 0 ? "No" : phrases[Math.min(noCount, phrases.length - 1)]}
              </button>
            )}
          </div>
        </div>
      )}

      {/* STAGE 3: ACCEPTED & LETTER */}
      {currentStage === 'ACCEPTED' && (
        <div className="z-10 w-full flex flex-col items-center text-center animate-fade-in">
          {!showFullLetter ? (
            <div className="space-y-8 animate-bounce-in py-12">
              <div className="w-64 h-64 md:w-80 md:h-80 mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img src={getGif()} alt="Celebration" className="w-full h-full object-cover" />
              </div>
              <h1 className="text-4xl md:text-6xl font-romantic text-[#d63031] font-bold">
                Yay! ❤️ See you then!
              </h1>
              <p className="text-2xl text-gray-700 italic px-4 font-medium">
                {finalVictoryText}
              </p>
            </div>
          ) : (
            <div className="w-full max-w-2xl bg-[#fffcf5] border-t-8 border-red-500 shadow-2xl rounded-2xl p-8 md:p-12 animate-fade-in relative mx-4 my-8 text-left">
              <div className="absolute top-4 right-6 text-red-200 text-6xl opacity-50">
                <i className="fas fa-quote-right"></i>
              </div>
              
              <div className="relative z-10 space-y-6 text-gray-800">
                <h2 className="text-3xl font-romantic text-red-600 mb-6">hey mai nhanha,</h2>
                
                <div className="space-y-5 leading-relaxed text-lg md:text-xl font-medium text-gray-700 italic">
                  <p>
                    the finest, the prettiest, stubborn/annoying girl😂 but cute-and-annoying-at-the-same-time. 
                    Like her beautiful, attractive smile, her funniness, let’s say she’s everything.
                  </p>
                  
                  <p>
                    You’re funny without trying, stubborn in a way that somehow makes me smile, and honestly? 
                    You have no business being this amazing. If cuteness was a sport, you’d be undefeated.
                  </p>
                  
                  <p>
                    I love how you laugh, how you talk, how you exist. I love that you can be sweet one minute 
                    and absolutely unserious the next. You’re my favorite kind of chaos.
                  </p>
                  
                  <p>
                    So here’s to you <span className="text-red-600 font-bold">Bono</span> my headache, my smile-starter, my favorite person. 
                    Stay amazing. Stay you. And don’t forget you’re very loved. Even when you’re being stubborn 😌
                  </p>
                </div>
                
                <div className="pt-10 border-t border-red-100 text-center">
                  <p className="text-4xl font-romantic text-red-500 font-bold">Happy Valentine's Day!!!</p>
                  <div className="mt-6 flex justify-center gap-4 text-2xl text-red-400">
                    <i className="fas fa-heart animate-pulse"></i>
                    <i className="fas fa-heart animate-pulse delay-75"></i>
                    <i className="fas fa-heart animate-pulse delay-150"></i>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Website Footer */}
      <footer className="fixed bottom-4 text-pink-300 text-sm font-semibold tracking-widest uppercase">
        Made with ❤️ for Bono
      </footer>

      <style>{`
        @keyframes bounce-in {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); opacity: 0.8; }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-bounce-in {
          animation: bounce-in 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) both;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
