'use client';

import { useState } from 'react';

export default function Home() {
  const [transInput, setTransInput] = useState('');
  const [transResult, setTransResult] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);

  // --- 섹션 2: 스텝형 TTS 상태 ---
  // 기본적으로 하나의 빈 입력창을 가지고 시작합니다.
  const [ttsSteps, setTtsSteps] = useState(['']);

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [ttsSettings, setTtsSettings] = useState({
    rate: 1.0,
    pitch: 1.0,
  });

  const playTTS = (text, lang = 'en-US') => {
    if (!text) return;
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = lang;
    speech.rate = ttsSettings.rate;
    speech.pitch = ttsSettings.pitch;
    window.speechSynthesis.speak(speech);
  };

  const handleTranslate = async () => {
    if (!transInput) return;
    setIsTranslating(true);
    try {
      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: transInput }),
      });
      const data = await res.json();
      setTransResult(data.translated);
    } catch (err) {
      alert('번역 중 오류가 발생했습니다.');
    } finally {
      setIsTranslating(false);
    }
  };

  // --- 섹션 2 제어 함수 ---
  const addTtsStep = () => {
    if (ttsSteps.length >= 5) {
      alert('최대 5개 스텝까지만 추가 가능합니다.');
      return;
    }
    setTtsSteps([...ttsSteps, '']);
  };

  const removeTtsStep = (index) => {
    if (ttsSteps.length <= 1) return;
    const newSteps = ttsSteps.filter((_, i) => i !== index);
    setTtsSteps(newSteps);
  };

  const updateTtsStep = (index, value) => {
    const newSteps = [...ttsSteps];
    newSteps[index] = value;
    setTtsSteps(newSteps);
  };

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 flex flex-col items-center relative font-sans text-gray-900">
      
      {/* --- 설정 아이콘 및 모달 (기존과 동일) --- */}
      <div className="absolute top-6 right-6 z-10">
        <button onClick={() => setIsSettingsOpen(true)} className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition text-gray-600 border border-gray-100">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
        </button>
      </div>

      {isSettingsOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm">
            <div className="flex justify-between items-center mb-6 text-gray-800"><h3 className="text-xl font-bold">TTS 음성 설정</h3><button onClick={() => setIsSettingsOpen(false)}><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button></div>
            <div className="space-y-6">
              <div><div className="flex justify-between mb-2"><label className="text-sm font-medium">속도 (Rate)</label><span className="text-sm font-bold text-blue-600">{ttsSettings.rate}x</span></div><input type="range" min="0.5" max="2.0" step="0.1" value={ttsSettings.rate} onChange={(e) => setTtsSettings({...ttsSettings, rate: parseFloat(e.target.value)})} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600" /></div>
              <div><div className="flex justify-between mb-2"><label className="text-sm font-medium">높낮이 (Pitch)</label><span className="text-sm font-bold text-blue-600">{ttsSettings.pitch}</span></div><input type="range" min="0.5" max="2.0" step="0.1" value={ttsSettings.pitch} onChange={(e) => setTtsSettings({...ttsSettings, pitch: parseFloat(e.target.value)})} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600" /></div>
            </div>
            <button onClick={() => setIsSettingsOpen(false)} className="w-full mt-8 py-3 bg-gray-900 text-white rounded-lg font-bold">적용 완료</button>
          </div>
        </div>
      )}

      <div className="w-full max-w-5xl space-y-12">
        {/* --- 로고 섹션 --- */}
        <div className="flex flex-col items-center justify-center space-y-2 mb-10">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-tr from-blue-600 to-[#00d369] p-2 rounded-xl shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
            </div>
            <h1 className="text-5xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900">AutoTTS</h1>
          </div>
          <p className="text-gray-400 font-medium text-sm tracking-widest uppercase">Smart Translation & Speech</p>
        </div>

        {/* --- 섹션 1: 번역 (기존 동일) --- */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-gray-700 ml-1 flex items-center gap-2"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span> 1. 실시간 번역</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 shadow-2xl rounded-2xl overflow-hidden border border-gray-100">
            <div className="bg-white p-6 border-b md:border-b-0 md:border-r border-gray-100 relative">
              <div className="text-xs font-black text-blue-600 mb-3 uppercase tracking-wider">Korean</div>
              <textarea className="w-full h-64 p-0 border-none focus:ring-0 text-xl text-gray-800 placeholder-gray-300 resize-none font-medium" placeholder="번역할 내용을 입력하세요" value={transInput} onChange={(e) => setTransInput(e.target.value)} />
              <div className="flex justify-between items-center mt-4"><span className="text-[10px] font-bold text-gray-300 tracking-widest">{transInput.length} / 3000</span><button onClick={handleTranslate} disabled={isTranslating} className="px-8 py-2.5 bg-[#00d369] text-white font-bold rounded-xl hover:bg-[#00ba5c] transition-all hover:shadow-lg disabled:bg-gray-200">{isTranslating ? 'Translating...' : '번역하기'}</button></div>
            </div>
            <div className="bg-[#fcfdfe] p-6 relative flex flex-col">
              <div className="text-xs font-black text-gray-400 mb-3 uppercase tracking-wider">English</div>
              <div className="flex-1 text-xl text-gray-800 leading-relaxed min-h-[16rem] font-medium">{transResult || <span className="text-gray-300 italic font-light">The translation will appear here...</span>}</div>
              <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100">
                <button onClick={() => playTTS(transResult, 'en-US')} className="p-2.5 bg-white text-gray-400 hover:text-blue-500 hover:shadow-md rounded-xl transition-all border border-gray-100"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg></button>
                <button onClick={() => { navigator.clipboard.writeText(transResult); alert('복사되었습니다.'); }} className="p-2.5 bg-white text-gray-400 hover:text-blue-500 hover:shadow-md rounded-xl transition-all border border-gray-100"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" /></svg></button>
              </div>
            </div>
          </div>
        </section>

        {/* --- 섹션 2: 스텝형 TTS (수정됨) --- */}
        <section className="space-y-4">
          <div className="flex justify-between items-end ml-1 mr-1">
            <h2 className="text-lg font-bold text-gray-700 flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> 2. 스텝형 텍스트 읽어주기
            </h2>
            <button 
              onClick={addTtsStep}
              className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-blue-600 font-bold text-sm hover:shadow-md transition-all flex items-center gap-1"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" /></svg>
              스텝 추가
            </button>
          </div>

          <div className="space-y-6">
            {ttsSteps.map((step, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 relative animate-in fade-in slide-in-from-top-2 duration-300">
                {/* 삭제 버튼 (스텝이 2개 이상일 때만 표시) */}
                {ttsSteps.length > 1 && (
                  <button 
                    onClick={() => removeTtsStep(index)}
                    className="absolute -top-3 -right-3 bg-white border border-gray-200 text-gray-400 hover:text-red-500 p-1.5 rounded-full shadow-sm hover:shadow-md transition-all z-10"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                )}
                
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-gray-100 text-gray-500 text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-tighter">Step {index + 1}</span>
                </div>

                <textarea 
                  className="w-full p-4 border border-gray-100 rounded-xl text-black focus:ring-2 focus:ring-blue-500 outline-none mb-4 text-lg resize-none h-32 bg-gray-50/50 font-medium" 
                  placeholder={`Step ${index + 1}의 내용을 입력하세요...`} 
                  value={step} 
                  onChange={(e) => updateTtsStep(index, e.target.value)} 
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button onClick={() => playTTS(step, 'en-US')} className="py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-all shadow-md hover:-translate-y-0.5 flex items-center justify-center gap-3">
                    <span className="text-xl">🇺🇸</span> 영어 음성
                  </button>
                  <button onClick={() => playTTS(step, 'ko-KR')} className="py-3 bg-[#00d369] text-white rounded-xl font-bold hover:bg-[#00ba5c] transition-all shadow-md hover:-translate-y-0.5 flex items-center justify-center gap-3">
                    <span className="text-xl">🇰🇷</span> 한국어 음성
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}