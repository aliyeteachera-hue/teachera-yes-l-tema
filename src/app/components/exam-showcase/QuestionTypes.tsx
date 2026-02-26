import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, X, Volume2, Mic, MicOff, GripVertical, ArrowRight, RotateCcw } from 'lucide-react';

/* ═══════════════════════════════════════════════════════════════════════════
   SHARED TYPES
   ═══════════════════════════════════════════════════════════════════════════ */
type Variant = 'child' | 'teen' | 'adult';

interface BaseProps {
  variant: Variant;
  onAnswer?: (correct: boolean) => void;
}

/* Variant based styling helpers */
const variantStyles = {
  child: {
    card: 'bg-white rounded-3xl border-2 border-dashed border-[#4CAF50]/30 shadow-lg p-6',
    title: "font-['Neutraface_2_Text:Demi',sans-serif] text-[18px] text-[#324D47] mb-4",
    badge: 'bg-[#4CAF50]/10 text-[#4CAF50] px-3 py-1 rounded-full text-[11px]',
    correctBg: 'bg-green-100 border-green-400',
    wrongBg: 'bg-red-100 border-red-400',
  },
  teen: {
    card: 'bg-white rounded-2xl border border-gray-200 shadow-md p-5',
    title: "font-['Neutraface_2_Text:Demi',sans-serif] text-[16px] text-[#00000B] mb-3",
    badge: 'bg-[#324D47]/10 text-[#324D47] px-3 py-1 rounded-lg text-[11px]',
    correctBg: 'bg-green-50 border-green-300',
    wrongBg: 'bg-red-50 border-red-300',
  },
  adult: {
    card: 'bg-white rounded-xl border border-gray-100 shadow-sm p-5',
    title: "font-['Neutraface_2_Text:Demi',sans-serif] text-[15px] text-[#00000B] mb-3",
    badge: 'bg-gray-100 text-gray-600 px-2.5 py-0.5 rounded text-[10px]',
    correctBg: 'bg-green-50 border-green-200',
    wrongBg: 'bg-red-50 border-red-200',
  },
};

/* ═══════════════════════════════════════════════════════════════════════════
   1. MULTIPLE CHOICE (Seçmeli)
   ═══════════════════════════════════════════════════════════════════════════ */
interface MultipleChoiceProps extends BaseProps {
  question: string;
  options: string[];
  correctIndex: number;
  image?: string;
}

export function MultipleChoice({ question, options, correctIndex, image, variant, onAnswer }: MultipleChoiceProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const s = variantStyles[variant];

  const handleSelect = (idx: number) => {
    if (revealed) return;
    setSelected(idx);
    setRevealed(true);
    onAnswer?.(idx === correctIndex);
  };

  return (
    <div className={s.card}>
      <div className="flex items-center justify-between mb-3">
        <h4 className={s.title}>{question}</h4>
        <span className={`${s.badge} font-['Neutraface_2_Text:Demi',sans-serif]`}>Secmeli</span>
      </div>
      {image && (
        <div className={`mb-4 rounded-xl overflow-hidden ${variant === 'child' ? 'border-4 border-yellow-200' : ''}`}>
          <img src={image} alt="" className="w-full h-40 object-cover" />
        </div>
      )}
      <div className={`grid ${variant === 'child' ? 'grid-cols-2 gap-3' : 'grid-cols-1 gap-2'}`}>
        {options.map((opt, i) => {
          const isCorrect = i === correctIndex;
          const isSelected = i === selected;
          let cls = '';
          if (revealed && isSelected && isCorrect) cls = s.correctBg;
          else if (revealed && isSelected && !isCorrect) cls = s.wrongBg;
          else if (revealed && isCorrect) cls = s.correctBg;

          return (
            <motion.button
              key={i}
              whileHover={!revealed ? { scale: 1.02 } : {}}
              whileTap={!revealed ? { scale: 0.98 } : {}}
              onClick={() => handleSelect(i)}
              className={`relative w-full text-left px-4 py-3 rounded-xl border-2 transition-all font-['Neutraface_2_Text:Book',sans-serif] text-[14px] ${
                cls
                  ? cls
                  : isSelected
                  ? 'border-[#324D47] bg-[#324D47]/5'
                  : 'border-gray-200 hover:border-[#324D47]/40'
              } ${!revealed ? 'cursor-pointer' : 'cursor-default'}`}
              aria-label={`Secenek ${String.fromCharCode(65 + i)}: ${opt}`}
            >
              <span className="flex items-center gap-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-[12px] font-['Neutraface_2_Text:Demi',sans-serif] ${
                  revealed && isCorrect ? 'bg-green-500 text-white' : revealed && isSelected ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-500'
                }`}>
                  {revealed && isCorrect ? <Check size={14} /> : revealed && isSelected ? <X size={14} /> : String.fromCharCode(65 + i)}
                </span>
                {opt}
              </span>
            </motion.button>
          );
        })}
      </div>
      {revealed && (
        <motion.button
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => { setSelected(null); setRevealed(false); }}
          className="mt-3 flex items-center gap-1.5 text-[12px] text-[#324D47] font-['Neutraface_2_Text:Demi',sans-serif]"
        >
          <RotateCcw size={12} /> Tekrar Dene
        </motion.button>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   2. FILL IN THE BLANK (Bosluk Doldurma / Cloze Test)
   ═══════════════════════════════════════════════════════════════════════════ */
interface FillBlankProps extends BaseProps {
  sentence: string; // Use ___ for blank
  correctAnswer: string;
  hint?: string;
}

export function FillInTheBlank({ sentence, correctAnswer, hint, variant, onAnswer }: FillBlankProps) {
  const [answer, setAnswer] = useState('');
  const [checked, setChecked] = useState(false);
  const isCorrect = answer.trim().toLowerCase() === correctAnswer.toLowerCase();
  const s = variantStyles[variant];

  const parts = sentence.split('___');

  return (
    <div className={s.card}>
      <div className="flex items-center justify-between mb-3">
        <h4 className={s.title}>Boslugu doldurunuz</h4>
        <span className={`${s.badge} font-['Neutraface_2_Text:Demi',sans-serif]`}>Bosluk Doldurma</span>
      </div>
      <p className="font-['Neutraface_2_Text:Book',sans-serif] text-[15px] text-[#00000B] leading-relaxed mb-4">
        {parts[0]}
        <span className="inline-block mx-1 relative">
          <input
            type="text"
            value={answer}
            onChange={(e) => { setAnswer(e.target.value); setChecked(false); }}
            placeholder="..."
            className={`w-32 px-3 py-1 rounded-lg border-2 text-center text-[14px] font-['Neutraface_2_Text:Demi',sans-serif] outline-none transition-all ${
              checked
                ? isCorrect
                  ? 'border-green-400 bg-green-50 text-green-700'
                  : 'border-red-400 bg-red-50 text-red-700'
                : 'border-[#324D47]/30 focus:border-[#324D47]'
            }`}
            aria-label="Cevap girin"
          />
        </span>
        {parts[1]}
      </p>
      {hint && !checked && (
        <p className="text-[11px] text-gray-400 font-['Neutraface_2_Text:Book',sans-serif] mb-3">
          Ipucu: {hint}
        </p>
      )}
      <div className="flex items-center gap-3">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => { setChecked(true); onAnswer?.(isCorrect); }}
          disabled={!answer.trim()}
          className={`px-5 py-2 rounded-xl text-[13px] font-['Neutraface_2_Text:Demi',sans-serif] text-white transition-all ${
            answer.trim() ? 'bg-[#324D47] hover:bg-[#3d5e56] cursor-pointer' : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          Kontrol Et
        </motion.button>
        {checked && (
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className={`text-[13px] font-['Neutraface_2_Text:Demi',sans-serif] ${isCorrect ? 'text-green-600' : 'text-red-500'}`}
          >
            {isCorrect ? 'Dogru!' : `Yanlis. Dogru cevap: ${correctAnswer}`}
          </motion.span>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   3. MATCHING (Eslestirme)
   ═══════════════════════════════════════════════════════════════════════════ */
interface MatchingProps extends BaseProps {
  leftItems: string[];
  rightItems: string[];
  correctPairs: Record<number, number>;
}

export function Matching({ leftItems, rightItems, correctPairs, variant, onAnswer }: MatchingProps) {
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [matches, setMatches] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const s = variantStyles[variant];

  const handleRightClick = (rightIdx: number) => {
    if (checked || selectedLeft === null) return;
    setMatches({ ...matches, [selectedLeft]: rightIdx });
    setSelectedLeft(null);
  };

  const allMatched = Object.keys(matches).length === leftItems.length;

  const checkAnswers = () => {
    setChecked(true);
    const allCorrect = Object.entries(matches).every(
      ([l, r]) => correctPairs[Number(l)] === r
    );
    onAnswer?.(allCorrect);
  };

  const getMatchColor = (leftIdx: number) => {
    const colors = ['#4CAF50', '#2196F3', '#FF9800', '#9C27B0', '#F44336', '#00BCD4'];
    return colors[leftIdx % colors.length];
  };

  return (
    <div className={s.card}>
      <div className="flex items-center justify-between mb-4">
        <h4 className={s.title}>Eslestirin</h4>
        <span className={`${s.badge} font-['Neutraface_2_Text:Demi',sans-serif]`}>Eslestirme</span>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {/* Left column */}
        <div className="flex flex-col gap-2">
          {leftItems.map((item, i) => {
            const isMatched = i in matches;
            const isSelected = selectedLeft === i;
            return (
              <motion.button
                key={`l-${i}`}
                whileTap={{ scale: 0.97 }}
                onClick={() => !checked && setSelectedLeft(i)}
                className={`w-full px-4 py-2.5 rounded-xl border-2 text-left text-[13px] font-['Neutraface_2_Text:Book',sans-serif] transition-all ${
                  checked && correctPairs[i] === matches[i]
                    ? 'border-green-400 bg-green-50'
                    : checked && isMatched
                    ? 'border-red-400 bg-red-50'
                    : isMatched
                    ? `bg-opacity-10`
                    : isSelected
                    ? 'border-[#324D47] bg-[#324D47]/5'
                    : 'border-gray-200 hover:border-[#324D47]/40'
                }`}
                style={isMatched && !checked ? {
                  borderColor: getMatchColor(i),
                  backgroundColor: `${getMatchColor(i)}10`,
                } : {}}
              >
                <span className="flex items-center gap-2">
                  {isMatched && (
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: getMatchColor(i) }}
                    />
                  )}
                  {item}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-2">
          {rightItems.map((item, i) => {
            const matchedBy = Object.entries(matches).find(([, r]) => r === i);
            const isMatched = !!matchedBy;
            return (
              <motion.button
                key={`r-${i}`}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleRightClick(i)}
                className={`w-full px-4 py-2.5 rounded-xl border-2 text-left text-[13px] font-['Neutraface_2_Text:Book',sans-serif] transition-all ${
                  isMatched && !checked ? '' : selectedLeft !== null && !isMatched ? 'border-[#324D47]/30 hover:border-[#324D47] cursor-pointer' : 'border-gray-200'
                } ${checked && matchedBy && correctPairs[Number(matchedBy[0])] === i ? 'border-green-400 bg-green-50' : checked && matchedBy ? 'border-red-400 bg-red-50' : ''}`}
                style={isMatched && !checked && matchedBy ? {
                  borderColor: getMatchColor(Number(matchedBy[0])),
                  backgroundColor: `${getMatchColor(Number(matchedBy[0]))}10`,
                } : {}}
                disabled={checked || (isMatched && !checked)}
              >
                <span className="flex items-center gap-2">
                  {isMatched && matchedBy && (
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: getMatchColor(Number(matchedBy[0])) }}
                    />
                  )}
                  {item}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-3 mt-4">
        {allMatched && !checked && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileTap={{ scale: 0.97 }}
            onClick={checkAnswers}
            className="px-5 py-2 rounded-xl bg-[#324D47] text-white text-[13px] font-['Neutraface_2_Text:Demi',sans-serif]"
          >
            Kontrol Et
          </motion.button>
        )}
        {(checked || Object.keys(matches).length > 0) && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => { setMatches({}); setSelectedLeft(null); setChecked(false); }}
            className="flex items-center gap-1.5 text-[12px] text-[#324D47] font-['Neutraface_2_Text:Demi',sans-serif]"
          >
            <RotateCcw size={12} /> Sifirla
          </motion.button>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   4. WORD ORDERING / DRAG-DROP (Kelime Siralama)
   ═══════════════════════════════════════════════════════════════════════════ */
interface WordOrderProps extends BaseProps {
  words: string[];
  correctOrder: string[];
}

export function WordOrdering({ words, correctOrder, variant, onAnswer }: WordOrderProps) {
  const [available, setAvailable] = useState([...words]);
  const [placed, setPlaced] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const s = variantStyles[variant];

  const addWord = (word: string, idx: number) => {
    if (checked) return;
    setPlaced([...placed, word]);
    const newAvailable = [...available];
    newAvailable.splice(idx, 1);
    setAvailable(newAvailable);
  };

  const removeWord = (idx: number) => {
    if (checked) return;
    const word = placed[idx];
    const newPlaced = [...placed];
    newPlaced.splice(idx, 1);
    setPlaced(newPlaced);
    setAvailable([...available, word]);
  };

  const isCorrect = placed.join(' ') === correctOrder.join(' ');

  return (
    <div className={s.card}>
      <div className="flex items-center justify-between mb-4">
        <h4 className={s.title}>Kelimeleri dogru siraya diziniz</h4>
        <span className={`${s.badge} font-['Neutraface_2_Text:Demi',sans-serif]`}>Siralama</span>
      </div>

      {/* Drop zone */}
      <div
        className={`min-h-[52px] p-3 rounded-xl border-2 border-dashed mb-4 flex flex-wrap gap-2 ${
          checked
            ? isCorrect
              ? 'border-green-400 bg-green-50'
              : 'border-red-400 bg-red-50'
            : 'border-[#324D47]/30 bg-[#324D47]/5'
        }`}
        role="list"
        aria-label="Cevap alani"
      >
        {placed.length === 0 && (
          <span className="text-[13px] text-gray-400 font-['Neutraface_2_Text:Book',sans-serif]">
            Kelimelere tıklayarak buraya ekleyin...
          </span>
        )}
        <AnimatePresence>
          {placed.map((word, i) => (
            <motion.button
              key={`${word}-${i}`}
              layout
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => removeWord(i)}
              className={`px-3 py-1.5 rounded-lg text-[13px] font-['Neutraface_2_Text:Demi',sans-serif] cursor-pointer transition-all ${
                variant === 'child'
                  ? 'bg-[#324D47] text-white shadow-md'
                  : 'bg-[#324D47] text-white'
              }`}
              aria-label={`${word} kelimesini kaldir`}
            >
              {word}
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      {/* Available words */}
      <div className="flex flex-wrap gap-2 mb-4" role="list" aria-label="Mevcut kelimeler">
        <AnimatePresence>
          {available.map((word, i) => (
            <motion.button
              key={`avail-${word}-${i}`}
              layout
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => addWord(word, i)}
              className={`px-3 py-1.5 rounded-lg border-2 text-[13px] font-['Neutraface_2_Text:Book',sans-serif] cursor-pointer transition-all ${
                variant === 'child'
                  ? 'border-[#4CAF50] bg-[#4CAF50]/10 text-[#324D47] hover:bg-[#4CAF50]/20'
                  : 'border-gray-300 bg-white text-[#00000B] hover:border-[#324D47]'
              }`}
              aria-label={`${word} kelimesini ekle`}
            >
              <GripVertical size={12} className="inline mr-1 opacity-40" />
              {word}
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-3">
        {placed.length === correctOrder.length && !checked && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => { setChecked(true); onAnswer?.(isCorrect); }}
            className="px-5 py-2 rounded-xl bg-[#324D47] text-white text-[13px] font-['Neutraface_2_Text:Demi',sans-serif]"
          >
            Kontrol Et
          </motion.button>
        )}
        <motion.button
          onClick={() => { setAvailable([...words]); setPlaced([]); setChecked(false); }}
          className="flex items-center gap-1.5 text-[12px] text-[#324D47] font-['Neutraface_2_Text:Demi',sans-serif]"
        >
          <RotateCcw size={12} /> Sifirla
        </motion.button>
        {checked && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`text-[13px] font-['Neutraface_2_Text:Demi',sans-serif] ${isCorrect ? 'text-green-600' : 'text-red-500'}`}
          >
            {isCorrect ? 'Mukemmel!' : 'Yanlis. Tekrar deneyin.'}
          </motion.span>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   5. TRUE/FALSE (Dogru/Yanlis)
   ═══════════════════════════════════════════════════════════════════════════ */
interface TrueFalseProps extends BaseProps {
  statement: string;
  isTrue: boolean;
  context?: string;
}

export function TrueFalse({ statement, isTrue, context, variant, onAnswer }: TrueFalseProps) {
  const [answer, setAnswer] = useState<boolean | null>(null);
  const s = variantStyles[variant];
  const revealed = answer !== null;
  const correct = answer === isTrue;

  return (
    <div className={s.card}>
      <div className="flex items-center justify-between mb-3">
        <h4 className={s.title}>Dogru mu Yanlis mi?</h4>
        <span className={`${s.badge} font-['Neutraface_2_Text:Demi',sans-serif]`}>Dogru/Yanlis</span>
      </div>
      {context && (
        <div className="bg-gray-50 rounded-xl p-4 mb-4 border border-gray-100">
          <p className="text-[13px] font-['Neutraface_2_Text:Book',sans-serif] text-gray-600 leading-relaxed italic">
            "{context}"
          </p>
        </div>
      )}
      <p className="font-['Neutraface_2_Text:Demi',sans-serif] text-[15px] text-[#00000B] mb-4">
        {statement}
      </p>
      <div className="flex gap-3">
        {[true, false].map((val) => (
          <motion.button
            key={String(val)}
            whileTap={{ scale: 0.95 }}
            onClick={() => { if (!revealed) { setAnswer(val); onAnswer?.(val === isTrue); } }}
            className={`flex-1 py-3 rounded-xl border-2 text-[14px] font-['Neutraface_2_Text:Demi',sans-serif] transition-all ${
              revealed && val === isTrue
                ? 'border-green-400 bg-green-50 text-green-700'
                : revealed && answer === val && !correct
                ? 'border-red-400 bg-red-50 text-red-600'
                : answer === val
                ? 'border-[#324D47] bg-[#324D47]/5 text-[#324D47]'
                : 'border-gray-200 hover:border-[#324D47]/40 text-gray-600'
            } ${!revealed ? 'cursor-pointer' : 'cursor-default'}`}
          >
            {val ? 'Dogru (True)' : 'Yanlis (False)'}
          </motion.button>
        ))}
      </div>
      {revealed && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setAnswer(null)}
          className="mt-3 flex items-center gap-1.5 text-[12px] text-[#324D47] font-['Neutraface_2_Text:Demi',sans-serif]"
        >
          <RotateCcw size={12} /> Tekrar Dene
        </motion.button>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   6. LISTENING COMPREHENSION (Dinleme)
   ═══════════════════════════════════════════════════════════════════════════ */
interface ListeningProps extends BaseProps {
  audioLabel: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export function ListeningComprehension({ audioLabel, question, options, correctIndex, variant, onAnswer }: ListeningProps) {
  const [playing, setPlaying] = useState(false);
  const [playCount, setPlayCount] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const s = variantStyles[variant];

  const simulatePlay = () => {
    if (playing) return;
    setPlaying(true);
    setPlayCount((c) => c + 1);
    setTimeout(() => setPlaying(false), 3000);
  };

  return (
    <div className={s.card}>
      <div className="flex items-center justify-between mb-4">
        <h4 className={s.title}>Dinleme</h4>
        <span className={`${s.badge} font-['Neutraface_2_Text:Demi',sans-serif]`}>Dinleme</span>
      </div>

      {/* Audio player */}
      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={simulatePlay}
        className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 mb-4 transition-all ${
          playing ? 'border-[#324D47] bg-[#324D47]/5' : 'border-gray-200 hover:border-[#324D47]/40'
        } cursor-pointer`}
        aria-label="Sesi oynat"
      >
        <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
          playing ? 'bg-[#324D47] text-white' : 'bg-gray-100 text-gray-500'
        }`}>
          <Volume2 size={20} />
        </div>
        <div className="flex-1 text-left">
          <p className="font-['Neutraface_2_Text:Demi',sans-serif] text-[13px] text-[#00000B]">{audioLabel}</p>
          <p className="text-[11px] text-gray-400 font-['Neutraface_2_Text:Book',sans-serif]">
            {playing ? 'Caliniyor...' : `Dinlemek icin tiklayin (${playCount}/2 dinleme)`}
          </p>
        </div>
        {playing && (
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                className="w-1 bg-[#324D47] rounded-full"
                animate={{ height: [8, 20, 8] }}
                transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
              />
            ))}
          </div>
        )}
      </motion.button>

      {/* Question */}
      <p className="font-['Neutraface_2_Text:Demi',sans-serif] text-[14px] text-[#00000B] mb-3">{question}</p>
      <div className="flex flex-col gap-2">
        {options.map((opt, i) => {
          const isCorrect = i === correctIndex;
          const isSelected = i === selected;
          return (
            <motion.button
              key={i}
              whileTap={{ scale: 0.98 }}
              onClick={() => { if (!revealed) { setSelected(i); setRevealed(true); onAnswer?.(i === correctIndex); } }}
              className={`w-full text-left px-4 py-2.5 rounded-xl border-2 text-[13px] font-['Neutraface_2_Text:Book',sans-serif] transition-all ${
                revealed && isCorrect ? 'border-green-400 bg-green-50' : revealed && isSelected ? 'border-red-400 bg-red-50' : 'border-gray-200 hover:border-[#324D47]/40'
              } ${!revealed ? 'cursor-pointer' : 'cursor-default'}`}
            >
              {opt}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   7. AUDIO RECORDING (Ses Kaydi)
   ═══════════════════════════════════════════════════════════════════════════ */
interface AudioRecordProps extends BaseProps {
  prompt: string;
  exampleAnswer?: string;
}

export function AudioRecording({ prompt, exampleAnswer, variant }: AudioRecordProps) {
  const [recording, setRecording] = useState(false);
  const [recorded, setRecorded] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval>>(null);
  const s = variantStyles[variant];

  const toggleRecording = () => {
    if (recording) {
      setRecording(false);
      setRecorded(true);
      if (timerRef.current) clearInterval(timerRef.current);
    } else {
      setRecording(true);
      setRecorded(false);
      setSeconds(0);
      timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    }
  };

  return (
    <div className={s.card}>
      <div className="flex items-center justify-between mb-4">
        <h4 className={s.title}>Sesli Yanit</h4>
        <span className={`${s.badge} font-['Neutraface_2_Text:Demi',sans-serif]`}>Ses Kaydi</span>
      </div>

      <p className="font-['Neutraface_2_Text:Book',sans-serif] text-[14px] text-[#00000B] mb-4 leading-relaxed">
        {prompt}
      </p>

      {exampleAnswer && (
        <div className="bg-[#324D47]/5 rounded-xl p-3 mb-4 border border-[#324D47]/10">
          <p className="text-[11px] text-[#324D47] font-['Neutraface_2_Text:Demi',sans-serif] mb-1">Ornek Yanit:</p>
          <p className="text-[13px] text-gray-600 font-['Neutraface_2_Text:Book',sans-serif] italic">{exampleAnswer}</p>
        </div>
      )}

      <div className="flex items-center gap-4">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={toggleRecording}
          className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all ${
            recording
              ? 'bg-red-500 hover:bg-red-600'
              : 'bg-[#324D47] hover:bg-[#3d5e56]'
          }`}
          aria-label={recording ? 'Kaydi durdur' : 'Kayda basla'}
        >
          {recording ? (
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: Infinity }}>
              <MicOff size={24} className="text-white" />
            </motion.div>
          ) : (
            <Mic size={24} className="text-white" />
          )}
        </motion.button>

        <div className="flex-1">
          {recording && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <p className="font-['Neutraface_2_Text:Demi',sans-serif] text-[14px] text-red-500">
                Kayit yapiliyor... {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
              </p>
              <div className="flex items-center gap-0.5 mt-1">
                {Array.from({ length: 20 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-1 bg-red-400 rounded-full"
                    animate={{ height: [4, Math.random() * 20 + 4, 4] }}
                    transition={{ duration: 0.3, repeat: Infinity, delay: i * 0.05 }}
                  />
                ))}
              </div>
            </motion.div>
          )}
          {recorded && !recording && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <p className="font-['Neutraface_2_Text:Demi',sans-serif] text-[13px] text-green-600">
                Kayit tamamlandi ({seconds}s)
              </p>
              <p className="text-[11px] text-gray-400 font-['Neutraface_2_Text:Book',sans-serif]">
                Demo ortaminda ses islenmemektedir
              </p>
            </motion.div>
          )}
          {!recording && !recorded && (
            <p className="text-[13px] text-gray-400 font-['Neutraface_2_Text:Book',sans-serif]">
              Kayda baslamak icin mikrofon butonuna tiklayin
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   8. IMAGE SELECTION (Gorsel Secme) - Especially for children
   ═══════════════════════════════════════════════════════════════════════════ */
interface ImageSelectionProps extends BaseProps {
  question: string;
  images: { url: string; label: string }[];
  correctIndex: number;
}

export function ImageSelection({ question, images, correctIndex, variant, onAnswer }: ImageSelectionProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const s = variantStyles[variant];

  const handleSelect = (idx: number) => {
    if (revealed) return;
    setSelected(idx);
    setRevealed(true);
    onAnswer?.(idx === correctIndex);
  };

  return (
    <div className={s.card}>
      <div className="flex items-center justify-between mb-4">
        <h4 className={s.title}>{question}</h4>
        <span className={`${s.badge} font-['Neutraface_2_Text:Demi',sans-serif]`}>Gorsel</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {images.map((img, i) => {
          const isCorrect = i === correctIndex;
          const isSelected = i === selected;
          return (
            <motion.button
              key={i}
              whileHover={!revealed ? { scale: 1.03 } : {}}
              whileTap={!revealed ? { scale: 0.97 } : {}}
              onClick={() => handleSelect(i)}
              className={`relative rounded-2xl overflow-hidden border-4 transition-all ${
                revealed && isCorrect
                  ? 'border-green-400 shadow-lg shadow-green-200'
                  : revealed && isSelected
                  ? 'border-red-400'
                  : isSelected
                  ? 'border-[#324D47]'
                  : variant === 'child'
                  ? 'border-yellow-200 hover:border-[#4CAF50]'
                  : 'border-gray-200 hover:border-[#324D47]'
              } ${!revealed ? 'cursor-pointer' : 'cursor-default'}`}
              aria-label={img.label}
            >
              <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                <span className="text-4xl">{img.url}</span>
              </div>
              <div className="p-2 bg-white text-center">
                <span className="text-[12px] font-['Neutraface_2_Text:Demi',sans-serif] text-[#00000B]">{img.label}</span>
              </div>
              {revealed && isCorrect && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-2 right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-md"
                >
                  <Check size={16} className="text-white" />
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   9. USE OF ENGLISH - Word Transformation (Kelime Donusumu)
   ═══════════════════════════════════════════════════════════════════════════ */
interface WordTransformProps extends BaseProps {
  sentence: string;
  baseWord: string;
  correctAnswer: string;
}

export function WordTransformation({ sentence, baseWord, correctAnswer, variant, onAnswer }: WordTransformProps) {
  const [answer, setAnswer] = useState('');
  const [checked, setChecked] = useState(false);
  const isCorrect = answer.trim().toLowerCase() === correctAnswer.toLowerCase();
  const s = variantStyles[variant];

  const parts = sentence.split('___');

  return (
    <div className={s.card}>
      <div className="flex items-center justify-between mb-3">
        <h4 className={s.title}>Use of English - Kelime Donusumu</h4>
        <span className={`${s.badge} font-['Neutraface_2_Text:Demi',sans-serif]`}>Word Formation</span>
      </div>

      <div className="bg-[#324D47]/5 rounded-xl p-4 mb-4 border border-[#324D47]/10">
        <p className="text-[11px] text-[#324D47] font-['Neutraface_2_Text:Demi',sans-serif] mb-2">
          Verilen kelimeyi uygun bicimde donusturunuz:
        </p>
        <div className="inline-block px-4 py-2 bg-white rounded-lg border-2 border-[#324D47]/20">
          <span className="font-['Neutraface_2_Text:Demi',sans-serif] text-[16px] text-[#324D47] tracking-wide">
            {baseWord.toUpperCase()}
          </span>
        </div>
      </div>

      <p className="font-['Neutraface_2_Text:Book',sans-serif] text-[15px] text-[#00000B] leading-relaxed mb-4">
        {parts[0]}
        <span className="inline-block mx-1">
          <input
            type="text"
            value={answer}
            onChange={(e) => { setAnswer(e.target.value); setChecked(false); }}
            placeholder={baseWord}
            className={`w-36 px-3 py-1 rounded-lg border-2 text-center text-[14px] font-['Neutraface_2_Text:Demi',sans-serif] outline-none transition-all ${
              checked
                ? isCorrect
                  ? 'border-green-400 bg-green-50 text-green-700'
                  : 'border-red-400 bg-red-50 text-red-700'
                : 'border-[#324D47]/30 focus:border-[#324D47]'
            }`}
            aria-label="Donusturulmus kelimeyi girin"
          />
        </span>
        {parts[1]}
      </p>

      <div className="flex items-center gap-3">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => { setChecked(true); onAnswer?.(isCorrect); }}
          disabled={!answer.trim()}
          className={`px-5 py-2 rounded-xl text-[13px] font-['Neutraface_2_Text:Demi',sans-serif] text-white transition-all ${
            answer.trim() ? 'bg-[#324D47] hover:bg-[#3d5e56] cursor-pointer' : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          Kontrol Et
        </motion.button>
        {checked && (
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className={`text-[13px] font-['Neutraface_2_Text:Demi',sans-serif] ${isCorrect ? 'text-green-600' : 'text-red-500'}`}
          >
            {isCorrect ? 'Dogru!' : `Dogru cevap: ${correctAnswer}`}
          </motion.span>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   10. ERROR CORRECTION (Hata Duzeltme)
   ═══════════════════════════════════════════════════════════════════════════ */
interface ErrorCorrectionProps extends BaseProps {
  sentence: string;
  words: { text: string; hasError: boolean; correction?: string }[];
}

export function ErrorCorrection({ sentence, words, variant, onAnswer }: ErrorCorrectionProps) {
  const [selectedWord, setSelectedWord] = useState<number | null>(null);
  const [correction, setCorrection] = useState('');
  const [corrections, setCorrections] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const s = variantStyles[variant];

  const handleCorrect = () => {
    if (selectedWord === null || !correction.trim()) return;
    setCorrections({ ...corrections, [selectedWord]: correction });
    setSelectedWord(null);
    setCorrection('');
  };

  const checkAll = () => {
    setChecked(true);
    const errorWords = words.filter((w) => w.hasError);
    const allFixed = errorWords.every((w, _) => {
      const idx = words.indexOf(w);
      return corrections[idx]?.toLowerCase() === w.correction?.toLowerCase();
    });
    onAnswer?.(allFixed);
  };

  return (
    <div className={s.card}>
      <div className="flex items-center justify-between mb-3">
        <h4 className={s.title}>Hatali kelimeleri bulun ve duzeltin</h4>
        <span className={`${s.badge} font-['Neutraface_2_Text:Demi',sans-serif]`}>Hata Duzeltme</span>
      </div>

      <div className="bg-gray-50 rounded-xl p-4 mb-4 border border-gray-100">
        <div className="flex flex-wrap gap-1">
          {words.map((word, i) => {
            const isCorrected = i in corrections;
            const isSelected = selectedWord === i;
            return (
              <motion.button
                key={i}
                whileTap={{ scale: 0.95 }}
                onClick={() => { if (!checked) { setSelectedWord(i); setCorrection(corrections[i] || ''); } }}
                className={`px-2 py-1 rounded-md text-[14px] font-['Neutraface_2_Text:Book',sans-serif] transition-all ${
                  checked && word.hasError && corrections[i]?.toLowerCase() === word.correction?.toLowerCase()
                    ? 'bg-green-100 text-green-700 border border-green-300'
                    : checked && word.hasError
                    ? 'bg-red-100 text-red-700 border border-red-300 line-through'
                    : isCorrected
                    ? 'bg-yellow-100 text-yellow-800 border border-yellow-300'
                    : isSelected
                    ? 'bg-[#324D47]/10 border border-[#324D47]'
                    : 'hover:bg-gray-100 cursor-pointer'
                }`}
              >
                {isCorrected && !checked ? corrections[i] : word.text}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Correction input */}
      <AnimatePresence>
        {selectedWord !== null && !checked && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mb-4"
          >
            <div className="flex items-center gap-2 p-3 bg-[#324D47]/5 rounded-xl border border-[#324D47]/10">
              <span className="text-[12px] text-[#324D47] font-['Neutraface_2_Text:Demi',sans-serif] whitespace-nowrap">
                "{words[selectedWord]?.text}" →
              </span>
              <input
                type="text"
                value={correction}
                onChange={(e) => setCorrection(e.target.value)}
                placeholder="Dogru halini yazin..."
                className="flex-1 px-3 py-1.5 rounded-lg border border-[#324D47]/20 text-[13px] font-['Neutraface_2_Text:Book',sans-serif] outline-none focus:border-[#324D47]"
                aria-label="Duzeltme girin"
              />
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleCorrect}
                className="px-3 py-1.5 bg-[#324D47] text-white rounded-lg text-[12px] font-['Neutraface_2_Text:Demi',sans-serif]"
              >
                Onayla
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-3">
        {Object.keys(corrections).length > 0 && !checked && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileTap={{ scale: 0.97 }}
            onClick={checkAll}
            className="px-5 py-2 rounded-xl bg-[#324D47] text-white text-[13px] font-['Neutraface_2_Text:Demi',sans-serif]"
          >
            Kontrol Et
          </motion.button>
        )}
        <motion.button
          onClick={() => { setCorrections({}); setSelectedWord(null); setCorrection(''); setChecked(false); }}
          className="flex items-center gap-1.5 text-[12px] text-[#324D47] font-['Neutraface_2_Text:Demi',sans-serif]"
        >
          <RotateCcw size={12} /> Sifirla
        </motion.button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   11. READING COMPREHENSION (Okudugunu Anlama)
   ═══════════════════════════════════════════════════════════════════════════ */
interface ReadingCompProps extends BaseProps {
  passage: string;
  questions: {
    question: string;
    options: string[];
    correctIndex: number;
  }[];
}

export function ReadingComprehension({ passage, questions, variant, onAnswer }: ReadingCompProps) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const s = variantStyles[variant];

  const handleSelect = (qIdx: number, optIdx: number) => {
    if (checked) return;
    setAnswers({ ...answers, [qIdx]: optIdx });
  };

  const checkAll = () => {
    setChecked(true);
    const allCorrect = questions.every((q, i) => answers[i] === q.correctIndex);
    onAnswer?.(allCorrect);
  };

  return (
    <div className={s.card}>
      <div className="flex items-center justify-between mb-4">
        <h4 className={s.title}>Okudugunu Anlama</h4>
        <span className={`${s.badge} font-['Neutraface_2_Text:Demi',sans-serif]`}>Reading</span>
      </div>

      {/* Passage */}
      <div className="bg-gray-50 rounded-xl p-4 mb-5 border border-gray-100 max-h-48 overflow-y-auto">
        <p className="text-[13px] font-['Neutraface_2_Text:Book',sans-serif] text-gray-700 leading-relaxed whitespace-pre-line">
          {passage}
        </p>
      </div>

      {/* Questions */}
      <div className="flex flex-col gap-4">
        {questions.map((q, qIdx) => (
          <div key={qIdx}>
            <p className="font-['Neutraface_2_Text:Demi',sans-serif] text-[13px] text-[#00000B] mb-2">
              {qIdx + 1}. {q.question}
            </p>
            <div className="flex flex-col gap-1.5">
              {q.options.map((opt, oIdx) => {
                const isCorrect = oIdx === q.correctIndex;
                const isSelected = answers[qIdx] === oIdx;
                return (
                  <motion.button
                    key={oIdx}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelect(qIdx, oIdx)}
                    className={`w-full text-left px-3 py-2 rounded-lg border text-[12px] font-['Neutraface_2_Text:Book',sans-serif] transition-all ${
                      checked && isCorrect
                        ? 'border-green-400 bg-green-50'
                        : checked && isSelected && !isCorrect
                        ? 'border-red-400 bg-red-50'
                        : isSelected
                        ? 'border-[#324D47] bg-[#324D47]/5'
                        : 'border-gray-200 hover:border-[#324D47]/30'
                    } ${!checked ? 'cursor-pointer' : 'cursor-default'}`}
                  >
                    <span className="font-['Neutraface_2_Text:Demi',sans-serif] mr-2 text-gray-400">
                      {String.fromCharCode(65 + oIdx)})
                    </span>
                    {opt}
                  </motion.button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-3 mt-4">
        {Object.keys(answers).length === questions.length && !checked && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileTap={{ scale: 0.97 }}
            onClick={checkAll}
            className="px-5 py-2 rounded-xl bg-[#324D47] text-white text-[13px] font-['Neutraface_2_Text:Demi',sans-serif]"
          >
            Kontrol Et
          </motion.button>
        )}
        {checked && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => { setAnswers({}); setChecked(false); }}
            className="flex items-center gap-1.5 text-[12px] text-[#324D47] font-['Neutraface_2_Text:Demi',sans-serif]"
          >
            <RotateCcw size={12} /> Tekrar Dene
          </motion.button>
        )}
      </div>
    </div>
  );
}
