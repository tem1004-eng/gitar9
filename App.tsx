import React, { useState } from 'react';
import { Volume2, Info, Guitar } from 'lucide-react';
import ChordSelector from './components/ChordSelector';
import ChordDiagram from './components/ChordDiagram';
import { CHORD_DB } from './constants';
import { audioService } from './services/audioService';

// 암기법 데이터베이스
const MEMO_TIPS: Record<string, string> = {
  'C-Major': `ㅇ기타를 배우려면 구미로 2.4.5 세요
  ㅇ맨 먼저 배우는 코드니 1프랫에서 시작`,
  'D-Major': `필통 목사의 D-day 생일은 31절 
 두번째 배우는 코드니 2프랫에서 시작`,
  'E-Major': `이코드의 첫글자 이로 시작하는 이빨
  이빨중에 무서운 독사 이빨
  독사중에 제일 무서운 살모사
  살모사를 미국 할아버지가 고함치며 부르는데 
  삼.오사 라는 소리가 남
  3.54 
 세번째 배우는 코드니 다시 첫번째 칸에서 시작`,
  'F-Major': `F는 E의 작은 형 작은 오빠 작은이기에 1 다잡고
1다잡고 살모사 
1다잡고 3.54`,
  'G-Major': `G코드와 A코드는 숫자코드
 G는 숫자 5를 닮았음 
 숫자 5부터 올라가며 숫자 세개 5.67
  7은 기타줄에 없기에 돌아내려 가서 1로 대체됨
  그래서 5.61 
  5부터 올라가며 숫자 세개
G코드와 A코드는 두번째 칸에서 시작됨`,
  'A-Major': `A는 숫자 4를 닮음 숫자 4부터 내려가면서 숫자 세개
432
내려가면서 숫자 세개`,
  'B-Major': `B코드는 A코드의 큰 형, 큰 오빠 
  큰 이기 때문에 2를 다 잡음 
  그래서 2다잡고 한칸벌려 432`,
  'B-7': `B7은 건측업자라는 직업이 있음
그래서 건축업자가 빌딩을 세움 
빌딩을 세웠으니 팔아야됨
그래서 고함을 치는데

4~~ 하니까 사람들이 물어봄 몇층을 살까요? 
그러니 건축없자가 하는 말이 홀수층만 팔아요
5층 3층 1층 
정리하면 4. 531 
531은 2프랫 같은 칸에 다 넣기`
};

const App: React.FC = () => {
  // State
  const [selectedRoot, setSelectedRoot] = useState<string>('C');
  const [selectedSuffix, setSelectedSuffix] = useState<string>('Major');
  
  // Derived state
  const chordKey = `${selectedRoot}-${selectedSuffix}`;
  const currentChord = CHORD_DB[chordKey];
  const currentTip = MEMO_TIPS[chordKey];

  // Play sound handler
  const handlePlaySound = () => {
    if (currentChord) {
      audioService.strumChord(currentChord.positions);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-lg">
                <Guitar className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">필통목사 기타코드</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto w-full p-4 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        
        {/* 1. Selector Block (Top on Mobile, Left Top on Desktop) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <ChordSelector 
            selectedRoot={selectedRoot}
            selectedSuffix={selectedSuffix}
            onSelectRoot={setSelectedRoot}
            onSelectSuffix={setSelectedSuffix}
          />
        </div>

        {/* 2. Diagram Block (Middle on Mobile, Right Full Height on Desktop) */}
        <div className="lg:col-span-7 lg:row-span-2">
            <div className="flex flex-col items-center justify-center min-h-[350px] lg:min-h-[500px] bg-slate-800 rounded-2xl border border-slate-700 p-4 lg:p-8 relative lg:sticky lg:top-24">
                
                {currentChord ? (
                    <>
                        <div className="absolute top-4 right-4 lg:top-6 lg:right-6 flex gap-3">
                            <button 
                                onClick={handlePlaySound}
                                className="p-3 bg-blue-600 hover:bg-blue-500 text-white rounded-full shadow-lg shadow-blue-500/30 transition-all hover:scale-105 active:scale-95 group"
                                title="Play Chord"
                            >
                                <Volume2 className="w-6 h-6 group-hover:animate-pulse" />
                            </button>
                        </div>
                        
                        <div className="animate-fade-in scale-90 lg:scale-100 origin-center w-full flex justify-center">
                            <ChordDiagram chord={currentChord} />
                        </div>

                        <div className="mt-6 lg:mt-8 text-center">
                            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-1">
                                {currentChord.key} {currentChord.suffix === 'Major' ? '코드' : currentChord.suffix}
                            </h2>
                            <p className="text-slate-400 text-sm lg:text-base">
                                Fingering: {currentChord.fingers.filter(f => f > 0).join(', ') || 'Open'}
                            </p>
                        </div>
                    </>
                ) : (
                    <div className="text-center text-slate-500">
                        <Info className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p className="text-lg">Chord not found in database.</p>
                        <p className="text-sm mt-2">Try a standard Major or Minor chord.</p>
                    </div>
                )}
            </div>
        </div>

        {/* 3. Tips Block (Bottom on Mobile, Left Bottom on Desktop) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Quick Info / Memorization Card */}
          {currentTip ? (
            <div className="bg-orange-200 p-6 rounded-2xl border border-orange-300 shadow-lg">
                <h4 className="text-orange-900 text-xs font-bold mb-2 uppercase tracking-wider">암기법</h4>
                <p className="text-orange-950 text-sm leading-relaxed whitespace-pre-wrap font-semibold">
                {currentTip}
                </p>
            </div>
          ) : null}

          {/* Formula Card (Yellow Box) */}
          <div className="bg-amber-100 p-6 rounded-2xl border border-amber-200 text-amber-900 shadow-lg">
             <h4 className="text-amber-800 text-sm font-bold mb-3 border-b border-amber-200 pb-2">
               7코드 m코드 공식(E코드, A코드, D코드)
             </h4>
             <ul className="list-none space-y-2 text-sm font-semibold">
               <li>ㅇ 7코드는 가운데줄을 밖으로 두칸(가.박.두)</li>
               <li>ㅇ m코드는 아래줄을 밖으로 한칸(아.박.한)</li>
             </ul>
          </div>
        </div>

      </main>

      <footer className="border-t border-slate-800 py-6 text-center text-slate-500 text-sm">
        <p>© 2024 Smart Guitar Chords.</p>
      </footer>
    </div>
  );
};

export default App;