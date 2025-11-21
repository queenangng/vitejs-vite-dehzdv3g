import React, { useState, useEffect } from 'react';

// --- Icons (Inline SVGs to remove dependencies) ---
const IconGrid = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M3 9h18" /><path d="M3 15h18" /><path d="M9 3v18" /><path d="M15 3v18" /></svg>
);
const IconPlay = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10" /><polygon points="10 8 16 12 10 16 10 8" /></svg>
);
const IconBook = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
);
const IconVolume = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /></svg>
);
const IconRotate = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg>
);
const IconCheck = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="20 6 9 17 4 12" /></svg>
);
const IconX = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
);
const IconChevronRight = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m9 18 6-6-6-6" /></svg>
);
const IconAward = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg>
);
const IconSearch = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
);

// --- Data: 50 Sound Chart (Static) ---
const kanaChart = [
  { r: 'a', h: 'あ', k: 'ア' }, { r: 'i', h: 'い', k: 'イ' }, { r: 'u', h: 'う', k: 'ウ' }, { r: 'e', h: 'え', k: 'エ' }, { r: 'o', h: 'お', k: 'オ' },
  { r: 'ka', h: 'か', k: 'カ' }, { r: 'ki', h: 'き', k: 'キ' }, { r: 'ku', h: 'く', k: 'ク' }, { r: 'ke', h: 'け', k: 'ケ' }, { r: 'ko', h: 'こ', k: 'コ' },
  { r: 'sa', h: 'さ', k: 'サ' }, { r: 'shi', h: 'し', k: 'シ' }, { r: 'su', h: 'す', k: 'ス' }, { r: 'se', h: 'せ', k: 'セ' }, { r: 'so', h: 'そ', k: 'ソ' },
  { r: 'ta', h: 'た', k: 'タ' }, { r: 'chi', h: 'ち', k: 'チ' }, { r: 'tsu', h: 'つ', k: 'ツ' }, { r: 'te', h: 'て', k: 'テ' }, { r: 'to', h: 'と', k: 'ト' },
  { r: 'na', h: 'な', k: 'ナ' }, { r: 'ni', h: 'に', k: 'ニ' }, { r: 'nu', h: 'ぬ', k: 'ヌ' }, { r: 'ne', h: 'ね', k: 'ネ' }, { r: 'no', h: 'の', k: 'ノ' },
  { r: 'ha', h: 'は', k: 'ハ' }, { r: 'hi', h: 'ひ', k: 'ヒ' }, { r: 'fu', h: 'ふ', k: 'フ' }, { r: 'he', h: 'へ', k: 'ヘ' }, { r: 'ho', h: 'ほ', k: 'ホ' },
  { r: 'ma', h: 'ま', k: 'マ' }, { r: 'mi', h: 'み', k: 'ミ' }, { r: 'mu', h: 'む', k: 'ム' }, { r: 'me', h: 'め', k: 'メ' }, { r: 'mo', h: 'も', k: 'モ' },
  { r: 'ya', h: 'や', k: 'ヤ' }, { r: null, h: '', k: '' }, { r: 'yu', h: 'ゆ', k: 'ユ' }, { r: null, h: '', k: '' }, { r: 'yo', h: 'よ', k: 'ヨ' },
  { r: 'ra', h: 'ら', k: 'ラ' }, { r: 'ri', h: 'り', k: 'リ' }, { r: 'ru', h: 'る', k: 'ル' }, { r: 're', h: 'れ', k: 'レ' }, { r: 'ro', h: 'ろ', k: 'ロ' },
  { r: 'wa', h: 'わ', k: 'ワ' }, { r: null, h: '', k: '' }, { r: null, h: '', k: '' }, { r: null, h: '', k: '' }, { r: 'wo', h: 'を', k: 'ヲ' },
  { r: 'n', h: 'ん', k: 'ン' }, { r: null, h: '', k: '' }, { r: null, h: '', k: '' }, { r: null, h: '', k: '' }, { r: null, h: '', k: '' },
];

// --- Generators & Helpers ---

// 數字產生器
const generateNumbers = () => {
  const basics = [
    { j: 'ゼロ', r: 'Zero', m: '0' },
    { j: 'いち', r: 'Ichi', m: '1' }, { j: 'に', r: 'Ni', m: '2' }, { j: 'さん', r: 'San', m: '3' }, { j: 'よん', r: 'Yon', m: '4' }, { j: 'ご', r: 'Go', m: '5' },
    { j: 'ろく', r: 'Roku', m: '6' }, { j: 'なな', r: 'Nana', m: '7' }, { j: 'はち', r: 'Hachi', m: '8' }, { j: 'きゅう', r: 'Kyuu', m: '9' }, { j: 'じゅう', r: 'Juu', m: '10' }
  ];
  
  const list = [...basics];
  
  // 11-99 Logic simplified for display
  const tens = ['', 'じゅう', 'にじゅう', 'さんじゅう', 'よんじゅう', 'ごじゅう', 'ろくじゅう', 'ななじゅう', 'はちじゅう', 'きゅうじゅう'];
  const ones = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'];
  
  for (let i = 11; i <= 100; i++) {
    if (i === 100) {
      list.push({ j: 'ひゃく', r: 'Hyaku', m: '100' });
      continue;
    }
    const t = Math.floor(i / 10);
    const o = i % 10;
    const jStr = (t === 1 ? 'じゅう' : tens[t]) + (o === 0 ? '' : ones[o]);
    list.push({ j: jStr, r: i.toString(), m: i.toString() });
  }

  // Large numbers & Counters
  const extras = [
    { j: 'せん', r: 'Sen', m: '1,000' },
    { j: 'いちまん', r: 'Ichiman', m: '10,000' },
    { j: 'ひとつ', r: 'Hitotsu', m: '一個 (通用)' },
    { j: 'ふたつ', r: 'Futatsu', m: '兩個' },
    { j: 'みっつ', r: 'Mittsu', m: '三個' },
    { j: 'ひとり', r: 'Hitori', m: '一人' },
    { j: 'ふたり', r: 'Futari', m: '兩人' },
    { j: 'いっさつ', r: 'Issatsu', m: '一冊 (書)' },
    { j: 'いっぽん', r: 'Ippon', m: '一根/瓶' },
    { j: 'いちまい', r: 'Ichimai', m: '一枚 (紙/票)' },
    { j: 'いっかい', r: 'Ikkai', m: '一次 (頻率)' },
  ];
  
  return [...list, ...extras];
};

// --- Expanded Vocabulary Data ---
const expandedVocab = [
  {
    id: 'greetings',
    name: '問候與短句',
    icon: '💬',
    description: '日常、教室、緊急狀況',
    words: [
      // Basic
      { j: 'こんにちは', r: 'Konnichiwa', m: '你好 (白天)' },
      { j: 'おはようございます', r: 'Ohayou Gozaimasu', m: '早安 (敬語)' },
      { j: 'こんばんは', r: 'Konbanwa', m: '晚安 (晚上見面)' },
      { j: 'おやすみなさい', r: 'Oyasuminasai', m: '晚安 (睡前)' },
      { j: 'さようなら', r: 'Sayounara', m: '再見' },
      { j: 'またあした', r: 'Mata Ashita', m: '明天見' },
      { j: 'ありがとうございます', r: 'Arigatou Gozaimasu', m: '非常感謝' },
      { j: 'どういたしまして', r: 'Douitashimashite', m: '不客氣' },
      { j: 'すみません', r: 'Sumimasen', m: '不好意思/對不起' },
      { j: 'ごめんなさい', r: 'Gomennasai', m: '對不起' },
      
      // Introduction
      { j: 'はじめまして', r: 'Hajimemashite', m: '初次見面' },
      { j: 'どうぞよろしく', r: 'Douzo Yoroshiku', m: '請多指教' },
      { j: 'おげんきですか', r: 'Ogenki desu ka', m: '你好嗎？' },
      { j: 'はい、げんきです', r: 'Hai, genki desu', m: '是的，我很好' },
      { j: 'おなまえはなんですか', r: 'Onamae wa nan desu ka', m: '請問你叫什麼名字？' },
      { j: 'わたしは...です', r: 'Watashi wa ... desu', m: '我是...' },
      
      // Daily
      { j: 'いただきます', r: 'Itadakimasu', m: '我開動了' },
      { j: 'ごちそうさまでした', r: 'Gochisousama deshita', m: '謝謝招待' },
      { j: 'いってきます', r: 'Ittekimasu', m: '我出門了' },
      { j: 'いってらっしゃい', r: 'Itterasshai', m: '慢走 (對出門者說)' },
      { j: 'ただいま', r: 'Tadaima', m: '我回來了' },
      { j: 'おかえりなさい', r: 'Okaerinasai', m: '歡迎回來' },
      
      // Shop/Service
      { j: 'いらっしゃいませ', r: 'Irasshaimase', m: '歡迎光臨' },
      { j: 'いくらですか', r: 'Ikura desu ka', m: '請問多少錢？' },
      { j: 'これをお願いします', r: 'Kore o onegaishimasu', m: '我要這個' },
      { j: 'メニューをください', r: 'Menyuu o kudasai', m: '請給我菜單' },
      { j: 'お会計をお願いします', r: 'Okaikei o onegaishimasu', m: '麻煩結帳' },
      
      // Emergency/Useful
      { j: 'わかりません', r: 'Wakarimasen', m: '我不懂/不知道' },
      { j: 'もういちどおねがいします', r: 'Mou ichido onegaishimasu', m: '請再說一次' },
      { j: 'トイレはどこですか', r: 'Toire wa doko desu ka', m: '廁所在哪裡？' },
      { j: 'たすけて', r: 'Tasukete', m: '救命/幫幫我' },
      { j: 'やめて', r: 'Yamete', m: '住手' },
      { j: 'だいじょうぶです', r: 'Daijoubu desu', m: '沒關係/沒問題' },
    ]
  },
  {
    id: 'numbers',
    name: '數字與量詞',
    icon: '🔢',
    description: '1-100, 金額, 數量',
    words: generateNumbers()
  },
  {
    id: 'basics',
    name: '基礎單字大全',
    icon: '📚',
    description: '時間, 家庭, 身體, 食物, 顏色',
    words: [
      // Time
      { j: 'きょう', r: 'Kyou', m: '今天' },
      { j: 'あした', r: 'Ashita', m: '明天' },
      { j: 'きのう', r: 'Kinou', m: '昨天' },
      { j: 'いま', r: 'Ima', m: '現在' },
      { j: 'まいにち', r: 'Mainichi', m: '每天' },
      { j: 'あさ', r: 'Asa', m: '早上' },
      { j: 'ひる', r: 'Hiru', m: '中午' },
      { j: 'よる', r: 'Yoru', m: '晚上' },
      { j: 'げつようび', r: 'Getsuyoubi', m: '星期一' },
      { j: 'かようび', r: 'Kayoubi', m: '星期二' },
      { j: 'すいようび', r: 'Suiyoubi', m: '星期三' },
      { j: 'もくようび', r: 'Mokuyoubi', m: '星期四' },
      { j: 'きんようび', r: 'Kinyoubi', m: '星期五' },
      { j: 'どようび', r: 'Doyoubi', m: '星期六' },
      { j: 'にちようび', r: 'Nichiyoubi', m: '星期日' },
      
      // Family
      { j: 'かぞく', r: 'Kazoku', m: '家人' },
      { j: 'ちち', r: 'Chichi', m: '父親 (稱呼自己的)' },
      { j: 'はは', r: 'Haha', m: '母親 (稱呼自己的)' },
      { j: 'おとうさん', r: 'Otousan', m: '父親 (稱呼別人的)' },
      { j: 'おかあさん', r: 'Okaasan', m: '母親 (稱呼別人的)' },
      { j: 'あに', r: 'Ani', m: '哥哥' },
      { j: 'あね', r: 'Ane', m: '姊姊' },
      { j: 'おとうと', r: 'Otouto', m: '弟弟' },
      { j: 'いもうと', r: 'Imouto', m: '妹妹' },
      
      // Body
      { j: 'あたま', r: 'Atama', m: '頭' },
      { j: 'かお', r: 'Kao', m: '臉' },
      { j: 'め', r: 'Me', m: '眼睛' },
      { j: 'みみ', r: 'Mimi', m: '耳朵' },
      { j: 'くち', r: 'Kuchi', m: '嘴巴' },
      { j: 'て', r: 'Te', m: '手' },
      { j: 'あし', r: 'Ashi', m: '腳' },
      { j: 'おなか', r: 'Onaka', m: '肚子' },
      
      // Food
      { j: 'たべもの', r: 'Tabemono', m: '食物' },
      { j: 'のみもの', r: 'Nomimono', m: '飲料' },
      { j: 'みず', r: 'Mizu', m: '水' },
      { j: 'ごはん', r: 'Gohan', m: '飯' },
      { j: 'パン', r: 'Pan', m: '麵包' },
      { j: 'さかな', r: 'Sakana', m: '魚' },
      { j: 'にく', r: 'Niku', m: '肉' },
      { j: 'やさい', r: 'Yasai', m: '蔬菜' },
      { j: 'くだもの', r: 'Kudamono', m: '水果' },
      { j: 'おちゃ', r: 'Ocha', m: '茶' },
      { j: 'コーヒー', r: 'Ko-hi-', m: '咖啡' },
      
      // Nature/Places
      { j: 'やま', r: 'Yama', m: '山' },
      { j: 'うみ', r: 'Umi', m: '海' },
      { j: 'そら', r: 'Sora', m: '天空' },
      { j: 'あめ', r: 'Ame', m: '雨' },
      { j: 'ゆき', r: 'Yuki', m: '雪' },
      { j: 'はな', r: 'Hana', m: '花' },
      { j: 'いぬ', r: 'Inu', m: '狗' },
      { j: 'ねこ', r: 'Neko', m: '貓' },
      { j: 'がっこう', r: 'Gakkou', m: '學校' },
      { j: 'えき', r: 'Eki', m: '車站' },
      { j: 'いえ', r: 'Ie', m: '家' },
      
      // Colors
      { j: 'いろ', r: 'Iro', m: '顏色' },
      { j: 'あか', r: 'Aka', m: '紅色' },
      { j: 'あお', r: 'Ao', m: '藍色' },
      { j: 'しろ', r: 'Shiro', m: '白色' },
      { j: 'くろ', r: 'Kuro', m: '黑色' },
      { j: 'きいろ', r: 'Kiiro', m: '黃色' },
      { j: 'みどり', r: 'Midori', m: '綠色' },
    ]
  }
];

export default function SakuraNihongo() {
  const [activeTab, setActiveTab] = useState('chart'); // chart, practice, vocab
  const [chartMode, setChartMode] = useState('hiragana'); // hiragana, katakana

  // Fix for missing UI: Inject Tailwind CSS dynamically if not present
  useEffect(() => {
    const existingScript = document.querySelector('script[src*="tailwindcss"]');
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = "https://cdn.tailwindcss.com";
      document.head.appendChild(script);
    }
  }, []);

  // --- Audio Helper ---
  const speak = (text) => {
    if (!window.speechSynthesis) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  // --- Components ---
  
  const ChartView = () => (
    <div className="p-4 pb-24 animate-fadeIn">
      <div className="flex justify-between items-center mb-6 sticky top-0 bg-white/95 backdrop-blur-sm p-2 rounded-xl shadow-sm z-10">
        <h2 className="text-2xl font-bold text-slate-800">50音圖表</h2>
        <div className="bg-slate-100 p-1 rounded-lg flex text-sm font-medium">
          <button 
            onClick={() => setChartMode('hiragana')}
            className={`px-4 py-2 rounded-md transition-all ${chartMode === 'hiragana' ? 'bg-white text-pink-600 shadow-sm' : 'text-slate-500'}`}
          >
            平假名
          </button>
          <button 
            onClick={() => setChartMode('katakana')}
            className={`px-4 py-2 rounded-md transition-all ${chartMode === 'katakana' ? 'bg-white text-pink-600 shadow-sm' : 'text-slate-500'}`}
          >
            片假名
          </button>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-3 max-w-md mx-auto">
        {kanaChart.map((item, idx) => {
          if (!item.r) {
            return <div key={idx} className="aspect-square"></div>;
          }
          return (
            <button
              key={idx}
              onClick={() => speak(item.h)}
              className="aspect-square bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center active:scale-95 transition-transform hover:border-pink-200 hover:shadow-md group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-pink-400 opacity-0 group-hover:opacity-100 transition-opacity"/>
              <span className="text-2xl font-bold text-slate-700 mb-1">
                {chartMode === 'hiragana' ? item.h : item.k}
              </span>
              <span className="text-xs text-slate-400 font-mono uppercase tracking-wider">
                {item.r}
              </span>
              <div className="absolute bottom-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity text-pink-400">
                <IconVolume size={12} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  const PracticeView = () => {
    const [currentCard, setCurrentCard] = useState(null);
    const [isFlipped, setIsFlipped] = useState(false);
    const [score, setScore] = useState(0);
    const [total, setTotal] = useState(0);

    useEffect(() => {
      pickRandomCard();
    }, []);

    const pickRandomCard = () => {
      const validChars = kanaChart.filter(c => c.r !== null);
      const random = validChars[Math.floor(Math.random() * validChars.length)];
      setCurrentCard(random);
      setIsFlipped(false);
    };

    const handleResult = (success) => {
      if (success) setScore(s => s + 1);
      setTotal(t => t + 1);
      pickRandomCard();
    };

    if (!currentCard) return <div>Loading...</div>;

    return (
      <div className="p-6 flex flex-col h-[80vh] items-center justify-center animate-fadeIn">
        <div className="w-full max-w-xs mb-8 flex justify-between items-center text-slate-500 font-medium">
          <div className="flex items-center gap-2">
            <IconAward className="text-amber-400" size={20} />
            <span>Score: {score}</span>
          </div>
          <span>Total: {total}</span>
        </div>

        <div 
          className="w-64 h-80 perspective-1000 cursor-pointer group"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <div className={`relative w-full h-full transition-all duration-500 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
            {/* Front */}
            <div className="absolute w-full h-full bg-white rounded-3xl shadow-xl border-2 border-slate-50 flex flex-col items-center justify-center backface-hidden">
              <span className="text-sm text-slate-400 mb-4 uppercase tracking-widest">What is this?</span>
              <span className="text-8xl font-bold text-slate-800">{currentCard.h}</span>
              <span className="mt-8 text-xs text-slate-300">(Tap to flip)</span>
            </div>

            {/* Back */}
            <div className="absolute w-full h-full bg-indigo-600 rounded-3xl shadow-xl flex flex-col items-center justify-center backface-hidden rotate-y-180 text-white">
              <span className="text-6xl font-bold mb-2">{currentCard.r}</span>
              <div className="flex gap-4 text-2xl opacity-90">
                <span>{currentCard.h}</span>
                <span>/</span>
                <span>{currentCard.k}</span>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); speak(currentCard.h); }}
                className="mt-8 p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
              >
                <IconVolume size={24} />
              </button>
            </div>
          </div>
        </div>

        {isFlipped && (
          <div className="flex gap-4 mt-10 w-full max-w-xs animate-slideUp">
            <button 
              onClick={() => handleResult(false)}
              className="flex-1 py-3 rounded-xl bg-rose-100 text-rose-600 font-bold flex items-center justify-center gap-2 hover:bg-rose-200 transition-colors"
            >
              <IconX size={20} /> 忘記了
            </button>
            <button 
              onClick={() => handleResult(true)}
              className="flex-1 py-3 rounded-xl bg-emerald-100 text-emerald-600 font-bold flex items-center justify-center gap-2 hover:bg-emerald-200 transition-colors"
            >
              <IconCheck size={20} /> 記住了
            </button>
          </div>
        )}
        
        {!isFlipped && (
          <button 
            onClick={() => setIsFlipped(true)}
            className="mt-10 px-8 py-3 bg-slate-800 text-white rounded-full font-medium shadow-lg hover:bg-slate-700 transition-colors"
          >
            查看答案
          </button>
        )}
      </div>
    );
  };

  const VocabView = () => {
    const [activeCategory, setActiveCategory] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    if (activeCategory) {
      const category = expandedVocab.find(c => c.id === activeCategory);
      
      // Filter Logic
      const filteredWords = category.words.filter(word => 
        word.j.includes(searchTerm) || 
        word.r.toLowerCase().includes(searchTerm.toLowerCase()) || 
        word.m.includes(searchTerm)
      );

      return (
        <div className="p-4 pb-24 animate-fadeIn">
          <button 
            onClick={() => { setActiveCategory(null); setSearchTerm(''); }}
            className="mb-4 flex items-center text-slate-500 hover:text-slate-800 font-medium"
          >
            <IconRotate size={16} className="mr-1" /> 返回列表
          </button>
          
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
              <span>{category.icon}</span>
              {category.name}
            </h2>
            <p className="text-slate-500 text-sm mt-1">{category.description}</p>
          </div>

          <div className="sticky top-4 z-20 mb-4">
            <div className="relative">
              <div className="absolute left-3 top-3 text-slate-400">
                <IconSearch size={18} />
              </div>
              <input 
                type="text" 
                placeholder="搜尋單字..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white/95 backdrop-blur-sm"
              />
            </div>
          </div>

          <div className="space-y-3">
            {filteredWords.length > 0 ? (
              filteredWords.map((word, idx) => (
                <div 
                  key={idx} 
                  onClick={() => speak(word.j)}
                  className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex justify-between items-center active:scale-[0.99] transition-transform cursor-pointer group hover:border-indigo-100"
                >
                  <div>
                    <div className="text-xl font-bold text-slate-800 mb-1">{word.j}</div>
                    <div className="text-xs text-indigo-500 font-mono mb-1">{word.r}</div>
                    <div className="text-slate-500 text-sm">{word.m}</div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-500 transition-colors">
                    <IconVolume size={20} />
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-slate-400">
                沒有找到相關單字
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="p-4 pb-24 animate-fadeIn">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 px-2">詞彙庫</h2>
        <div className="grid gap-4">
          {expandedVocab.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 text-left hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-pink-50 text-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                {cat.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-slate-800">{cat.name}</h3>
                <p className="text-sm text-slate-400">{cat.words.length} 個單字 • {cat.description}</p>
              </div>
              <div className="text-slate-300">
                <IconChevronRight size={24} />
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  };

  // --- Main Layout ---
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-safe">
      {/* Header (only for some views) */}
      <div className="bg-indigo-600 text-white p-4 pt-12 rounded-b-[2.5rem] shadow-lg mb-2 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/shigley-drops.png')] opacity-20"></div>
        <div className="relative z-10 flex items-center justify-between px-2">
          <div>
            <h1 className="text-xl font-bold">U Lifestyle 日語50音+新手詞彙庫</h1>
            <p className="text-indigo-200 text-xs">快樂學日語</p>
          </div>
          <div className="bg-white/20 backdrop-blur-md p-2 rounded-lg">
            <span className="text-2xl">🌸</span>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-md mx-auto min-h-[60vh]">
        {activeTab === 'chart' && <ChartView />}
        {activeTab === 'practice' && <PracticeView />}
        {activeTab === 'vocab' && <VocabView />}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-100 px-6 py-3 pb-6 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] z-50">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <NavButton 
            active={activeTab === 'chart'} 
            onClick={() => setActiveTab('chart')} 
            icon={<IconGrid size={24} />} 
            label="50音" 
          />
          <NavButton 
            active={activeTab === 'practice'} 
            onClick={() => setActiveTab('practice')} 
            icon={<IconPlay size={24} />} 
            label="練習" 
          />
          <NavButton 
            active={activeTab === 'vocab'} 
            onClick={() => setActiveTab('vocab')} 
            icon={<IconBook size={24} />} 
            label="詞彙" 
          />
        </div>
      </div>
      
      <style>{`
        .pb-safe { padding-bottom: env(safe-area-inset-bottom); }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
        .perspective-1000 { perspective: 1000px; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
        .animate-slideUp { animation: slideUp 0.4s ease-out; }
      `}</style>
    </div>
  );
}

const NavButton = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all duration-300 ${
      active ? 'text-indigo-600 scale-110' : 'text-slate-400 hover:text-slate-600'
    }`}
  >
    <div className={`p-1 rounded-full transition-colors ${active ? 'bg-indigo-50' : 'bg-transparent'}`}>
      {icon}
    </div>
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);