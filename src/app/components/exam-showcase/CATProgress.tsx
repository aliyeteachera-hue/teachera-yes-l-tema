import { motion } from 'motion/react';

/* ─── CEFR Seviyeleri ───────────────────────────────────────────────────── */
const cefrLevels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;

const cefrColors: Record<string, string> = {
  A1: '#4CAF50',
  A2: '#8BC34A',
  B1: '#FFC107',
  B2: '#FF9800',
  C1: '#F44336',
  C2: '#9C27B0',
};

const cefrLabels: Record<string, string> = {
  A1: 'Başlangıç',
  A2: 'Temel',
  B1: 'Orta',
  B2: 'Orta Üstü',
  C1: 'İleri',
  C2: 'Yetkin',
};

interface CATProgressProps {
  currentQuestion: number;
  totalQuestions: number;
  estimatedLevel: string;
  confidence: number; // 0-100
  difficulty: number; // 0-5 mapped to CEFR
  answeredCorrect: number;
  answeredWrong: number;
  variant: 'child' | 'teen' | 'adult';
}

export default function CATProgress({
  currentQuestion,
  totalQuestions,
  estimatedLevel,
  confidence,
  difficulty,
  answeredCorrect,
  answeredWrong,
  variant,
}: CATProgressProps) {
  const progressPct = (currentQuestion / totalQuestions) * 100;

  if (variant === 'child') {
    return (
      <div className="flex flex-col gap-3">
        {/* Star progress */}
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            {Array.from({ length: totalQuestions }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: i < currentQuestion ? 1 : 0.6 }}
                className="text-lg"
              >
                {i < currentQuestion ? (
                  <span role="img" aria-label="Tamamlandı">&#11088;</span>
                ) : (
                  <span className="opacity-30" role="img" aria-label="Bekliyor">&#9734;</span>
                )}
              </motion.div>
            ))}
          </div>
          <span className="font-['Neutraface_2_Text:Demi',sans-serif] text-[13px] text-[#324D47]">
            {currentQuestion}/{totalQuestions}
          </span>
        </div>

        {/* Colorful progress bar */}
        <div className="h-4 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
          <motion.div
            className="h-full rounded-full"
            style={{
              background: 'linear-gradient(90deg, #4CAF50, #FFC107, #FF9800)',
            }}
            initial={{ width: '0%' }}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>

        {/* Level badge */}
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div
            className="px-3 py-1 rounded-full text-white text-[12px] font-['Neutraface_2_Text:Demi',sans-serif]"
            style={{ backgroundColor: cefrColors[estimatedLevel] || '#324D47' }}
          >
            {estimatedLevel}
          </div>
          <span className="text-[11px] text-gray-500 font-['Neutraface_2_Text:Book',sans-serif]">
            Tahmini Seviye
          </span>
        </motion.div>
      </div>
    );
  }

  if (variant === 'teen') {
    return (
      <div className="flex flex-col gap-3">
        {/* Top row */}
        <div className="flex items-center justify-between">
          <span className="font-['Neutraface_2_Text:Demi',sans-serif] text-[13px] text-[#00000B]">
            Soru {currentQuestion} / {totalQuestions}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-green-600 font-['Neutraface_2_Text:Demi',sans-serif]">
              {answeredCorrect} Dogru
            </span>
            <span className="text-[11px] text-red-500 font-['Neutraface_2_Text:Demi',sans-serif]">
              {answeredWrong} Yanlis
            </span>
          </div>
        </div>

        {/* Progress bar with CEFR markers */}
        <div className="relative">
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-[#324D47]"
              initial={{ width: '0%' }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          {/* CEFR level markers */}
          <div className="flex justify-between mt-1">
            {cefrLevels.map((level) => (
              <span
                key={level}
                className={`text-[9px] font-['Neutraface_2_Text:Demi',sans-serif] ${
                  estimatedLevel === level ? 'text-[#324D47]' : 'text-gray-300'
                }`}
              >
                {level}
              </span>
            ))}
          </div>
        </div>

        {/* Estimated level + confidence */}
        <div className="flex items-center gap-3">
          <div
            className="px-3 py-1.5 rounded-lg text-white text-[12px] font-['Neutraface_2_Text:Demi',sans-serif]"
            style={{ backgroundColor: cefrColors[estimatedLevel] || '#324D47' }}
          >
            {estimatedLevel} - {cefrLabels[estimatedLevel]}
          </div>
          <div className="flex-1">
            <div className="text-[10px] text-gray-400 font-['Neutraface_2_Text:Book',sans-serif] mb-0.5">
              Güven: %{confidence}
            </div>
            <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-[#324D47]/60"
                animate={{ width: `${confidence}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        </div>

        {/* Difficulty */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-gray-400 font-['Neutraface_2_Text:Book',sans-serif]">Zorluk:</span>
          <div className="flex gap-0.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-3 h-3 rounded-sm"
                style={{
                  backgroundColor: i <= difficulty ? cefrColors[cefrLevels[Math.min(difficulty, 5)]] : '#e5e7eb',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ─── Adult variant ─────────────────────────────────────────────────────── */
  return (
    <div className="flex flex-col gap-4">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <div>
          <span className="font-['Neutraface_2_Text:Demi',sans-serif] text-[14px] text-[#00000B]">
            Soru {currentQuestion}/{totalQuestions}
          </span>
          <span className="text-[11px] text-gray-400 ml-2 font-['Neutraface_2_Text:Book',sans-serif]">
            CAT Adaptif Test
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-['Neutraface_2_Text:Demi',sans-serif]">
          <span className="text-green-600">{answeredCorrect} Dogru</span>
          <span className="text-red-500">{answeredWrong} Yanlis</span>
        </div>
      </div>

      {/* Main progress bar */}
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-[#324D47]"
          animate={{ width: `${progressPct}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* CEFR Level estimation */}
      <div className="flex items-center gap-1">
        {cefrLevels.map((level) => {
          const isEstimated = estimatedLevel === level;
          return (
            <motion.div
              key={level}
              className={`flex-1 h-8 rounded flex items-center justify-center text-[11px] font-['Neutraface_2_Text:Demi',sans-serif] transition-all ${
                isEstimated
                  ? 'text-white shadow-md'
                  : 'bg-gray-50 text-gray-400 border border-gray-100'
              }`}
              style={isEstimated ? { backgroundColor: cefrColors[level] } : {}}
              animate={isEstimated ? { scale: [1, 1.05, 1] } : {}}
              transition={{ duration: 0.5 }}
            >
              {level}
            </motion.div>
          );
        })}
      </div>

      {/* Confidence meter */}
      <div className="flex items-center gap-3">
        <span className="text-[11px] text-gray-500 font-['Neutraface_2_Text:Book',sans-serif] whitespace-nowrap">
          Tahmin Dogruluğu
        </span>
        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              background: `linear-gradient(90deg, ${cefrColors[estimatedLevel] || '#324D47'}80, ${cefrColors[estimatedLevel] || '#324D47'})`,
            }}
            animate={{ width: `${confidence}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <span className="text-[11px] font-['Neutraface_2_Text:Demi',sans-serif] text-[#324D47]">
          %{confidence}
        </span>
      </div>
    </div>
  );
}
