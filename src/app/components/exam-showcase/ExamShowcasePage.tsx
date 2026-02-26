import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft, Sparkles, BookOpen, GraduationCap, Briefcase,
  ChevronRight, Monitor, Brain,
  Zap, Target, LayoutGrid, ChevronUp,
  MousePointerClick, Headphones, Image, PenTool,
  ListChecks, Shuffle, Type, CircleDot, AlertTriangle,
  BookOpenCheck, Mic, GripVertical, Home,
} from 'lucide-react';
import { Link } from 'react-router';
import CATProgress from './CATProgress';
import {
  MultipleChoice,
  FillInTheBlank,
  Matching,
  WordOrdering,
  TrueFalse,
  ListeningComprehension,
  AudioRecording,
  ImageSelection,
  WordTransformation,
  ErrorCorrection,
  ReadingComprehension,
} from './QuestionTypes';

/* ═══════════════════════════════════════════════════════════════════════════
   AGE GROUP DATA
   ═══════════════════════════════════════════════════════════════════════════ */
type AgeGroup = 'child' | 'teen' | 'adult';

const ageGroups = [
  {
    key: 'child' as AgeGroup,
    label: '7–12 Yas',
    shortLabel: '7–12',
    subtitle: 'Cambridge YLE',
    desc: 'Starters / Movers / Flyers formatinda gorsel ve oyunsu ogeler on planda',
    icon: Sparkles,
    color: '#4CAF50',
    gradient: 'from-green-400 to-emerald-500',
    bgLight: 'bg-green-50',
    image: 'https://images.unsplash.com/photo-1557734864-c78b6dfef1b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGNoaWxkJTIwbGVhcm5pbmclMjBjb2xvcmZ1bCUyMGNsYXNzcm9vbXxlbnwxfHx8fDE3NzIwMTkxNzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    key: 'teen' as AgeGroup,
    label: '13–17 Yas',
    shortLabel: '13–17',
    subtitle: 'Cambridge & IELTS',
    desc: 'FCE/CAE soru cesitliligi ve Use of English bolumu dahil',
    icon: BookOpen,
    color: '#2196F3',
    gradient: 'from-blue-400 to-indigo-500',
    bgLight: 'bg-blue-50',
    image: 'https://images.unsplash.com/photo-1764720572930-eb63afd14b06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWVuYWdlciUyMHN0dWRlbnQlMjBzdHVkeWluZyUyMG1vZGVybnxlbnwxfHx8fDE3NzIwMTkxNzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    key: 'adult' as AgeGroup,
    label: '18+ Yas',
    shortLabel: '18+',
    subtitle: 'IELTS / FCE / CAE',
    desc: 'Profesyonel ve akademik seviye tespiti, Use of English + Speaking',
    icon: Briefcase,
    color: '#324D47',
    gradient: 'from-[#324D47] to-[#1a2e2a]',
    bgLight: 'bg-gray-50',
    image: 'https://images.unsplash.com/photo-1758691737182-d42aefd6dee8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhZHVsdCUyMHN0dWR5aW5nJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzcyMDE5MTc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
];

/* ═══════════════════════════════════════════════════════════════════════════
   RICH QUESTION TYPE CATALOG
   ═══════════════════════════════════════════════════════════════════════════ */
const questionTypeCatalog = [
  {
    id: 'multiple-choice',
    name: 'Secmeli Soru',
    icon: MousePointerClick,
    color: '#324D47',
    bgColor: 'bg-[#324D47]/8',
    desc: 'Klasik A/B/C/D formatinda secmeli sorular. Gramer, kelime bilgisi ve anlama olcumu icin ideal.',
    interaction: 'Tikla & Sec',
    formats: ['Cambridge YLE', 'IELTS', 'FCE/CAE'],
    skills: ['Gramer', 'Kelime', 'Anlama'],
    difficulty: 'Tum Seviyeler',
    example: 'If I ___ you, I would study harder. → A) am  B) was  C) were  D) be',
  },
  {
    id: 'fill-blank',
    name: 'Bosluk Doldurma',
    icon: Type,
    color: '#2196F3',
    bgColor: 'bg-blue-50',
    desc: 'Cumle icindeki eksik kelimeyi yazarak tamamlama. Cloze test ve open cloze formatlarina uygun.',
    interaction: 'Klavye Giris',
    formats: ['IELTS', 'FCE', 'CAE'],
    skills: ['Kelime', 'Gramer', 'Baglam'],
    difficulty: 'A2–C2',
    example: 'The government has ___ a new policy. → implemented',
  },
  {
    id: 'matching',
    name: 'Eslestirme',
    icon: Shuffle,
    color: '#9C27B0',
    bgColor: 'bg-purple-50',
    desc: 'Sol ve sag sutundaki ogeleri renk kodlu eslesme ile birbirine baglama. Kelime ve kavram eslestirme.',
    interaction: 'Tikla & Bagla',
    formats: ['Cambridge YLE', 'FCE', 'CAE'],
    skills: ['Kelime', 'Anlam', 'Esleme'],
    difficulty: 'A1–C1',
    example: 'Mitigate ↔ Reduce | Exacerbate ↔ Worsen',
  },
  {
    id: 'word-order',
    name: 'Kelime Siralama',
    icon: GripVertical,
    color: '#FF9800',
    bgColor: 'bg-orange-50',
    desc: 'Karisik kelimeleri tikleyerek dogru cumle sirasina dizme. Cumle yapisi ve sentaks bilgisi olcumu.',
    interaction: 'Tikla & Sirala',
    formats: ['Cambridge Movers', 'FCE', 'CAE'],
    skills: ['Sentaks', 'Gramer', 'Cumle Yapisi'],
    difficulty: 'A1–C2',
    example: '[been] [she] [for] [studying] [has] → She has been studying for...',
  },
  {
    id: 'true-false',
    name: 'Dogru / Yanlis',
    icon: CircleDot,
    color: '#F44336',
    bgColor: 'bg-red-50',
    desc: 'Verilen ifadenin dogru veya yanlis oldugunu belirleme. Baglam metniyle birlikte kullanilabilir.',
    interaction: 'Iki Secenekli',
    formats: ['IELTS Reading', 'Cambridge'],
    skills: ['Anlama', 'Cikarim', 'Analiz'],
    difficulty: 'A2–C2',
    example: '"Dogs can fly." → True / False',
  },
  {
    id: 'listening',
    name: 'Dinleme Anlama',
    icon: Headphones,
    color: '#00BCD4',
    bgColor: 'bg-cyan-50',
    desc: 'Ses kaydini dinleyip sorulari yanıtlama. IELTS Listening Section formatina uygun, sinirli dinleme hakki.',
    interaction: 'Dinle & Cevapla',
    formats: ['IELTS Listening', 'Cambridge'],
    skills: ['Dinleme', 'Anlama', 'Not Tutma'],
    difficulty: 'A1–C2',
    example: 'Section 4: University Lecture → "What is the primary challenge...?"',
  },
  {
    id: 'audio-record',
    name: 'Ses Kaydi (Speaking)',
    icon: Mic,
    color: '#E91E63',
    bgColor: 'bg-pink-50',
    desc: 'Ogrencinin konusmasini kaydetme. IELTS Speaking Part 1-3 formatinda serbest konusma degerlendirmesi.',
    interaction: 'Kaydet & Gonder',
    formats: ['IELTS Speaking', 'Cambridge Speaking'],
    skills: ['Akicilik', 'Telaffuz', 'Kelime'],
    difficulty: 'A1–C2',
    example: 'Describe a significant change in your city. Speak for 2 minutes.',
  },
  {
    id: 'image-select',
    name: 'Gorsel Secme',
    icon: Image,
    color: '#4CAF50',
    bgColor: 'bg-green-50',
    desc: 'Gorsel kartlar arasından dogru olanı secme. Ozellikle cocuklar icin kelime ogretiminde etkili.',
    interaction: 'Gorsel Tikla',
    formats: ['Cambridge YLE Starters', 'Movers'],
    skills: ['Kelime', 'Gorsel Esleme'],
    difficulty: 'Pre-A1–A2',
    example: 'Which animal says "Meow"? → [&#128054;] [&#128049;] [&#128038;] [&#128031;]',
  },
  {
    id: 'word-transform',
    name: 'Kelime Donusumu',
    icon: PenTool,
    color: '#673AB7',
    bgColor: 'bg-violet-50',
    desc: 'Verilen kok kelimeyi cumleye uygun bicimde donusturme. Use of English Part 3 (Word Formation) formati.',
    interaction: 'Kok → Turev',
    formats: ['FCE Part 3', 'CAE Part 3'],
    skills: ['Morfoloji', 'Kelime Turevi', 'Baglam'],
    difficulty: 'B1–C2',
    example: 'DEVELOP → "The ___ of the new centre..." → development',
  },
  {
    id: 'error-correct',
    name: 'Hata Duzeltme',
    icon: AlertTriangle,
    color: '#FF5722',
    bgColor: 'bg-orange-50',
    desc: 'Cumledeki hatali kelimeyi bulup dogrusunu yazma. Gramer ve kelime kullanim hatalarina odakli.',
    interaction: 'Bul & Duzelt',
    formats: ['FCE Part 4', 'CAE'],
    skills: ['Gramer', 'Duzeltme', 'Dikkat'],
    difficulty: 'B1–C2',
    example: '"...will effect the entire..." → affect (effect → affect)',
  },
  {
    id: 'reading-comp',
    name: 'Okuma Anlama',
    icon: BookOpenCheck,
    color: '#3F51B5',
    bgColor: 'bg-indigo-50',
    desc: 'Uzun metin pasajini okuyup coklu secenekli sorulari yanıtlama. IELTS Academic Reading formatinda.',
    interaction: 'Oku & Cevapla',
    formats: ['IELTS Academic', 'FCE Reading', 'CAE Reading'],
    skills: ['Okuma', 'Analiz', 'Cikarim'],
    difficulty: 'B1–C2',
    example: 'Read the passage about neuroplasticity... Answer 3 comprehension questions.',
  },
];

/* ═══════════════════════════════════════════════════════════════════════════
   BOTTOM NAVIGATION COMPONENT
   ═══════════════════════════════════════════════════════════════════════════ */
function BottomNavigation({
  selectedGroup,
  onSelectGroup,
  onBackToOverview,
}: {
  selectedGroup: AgeGroup | null;
  onSelectGroup: (g: AgeGroup) => void;
  onBackToOverview: () => void;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 z-50 pb-[env(safe-area-inset-bottom)]"
        >
          {/* Frosted glass bar */}
          <div className="bg-[#00000B]/90 backdrop-blur-xl border-t border-white/10 shadow-[0_-4px_30px_rgba(0,0,11,0.3)]">
            <div className="max-w-7xl mx-auto px-3 sm:px-6">
              <div className="flex items-center justify-between h-16 md:h-[60px] gap-1">
                {/* Left: Back / Home */}
                {selectedGroup ? (
                  <button
                    onClick={onBackToOverview}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                    aria-label="Genel bakisa don"
                  >
                    <LayoutGrid size={16} />
                    <span className="hidden sm:inline font-['Neutraface_2_Text:Demi',sans-serif] text-[12px]">
                      Genel Bakis
                    </span>
                  </button>
                ) : (
                  <Link
                    to="/"
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition-all"
                    aria-label="Ana sayfaya don"
                  >
                    <Home size={16} />
                    <span className="hidden sm:inline font-['Neutraface_2_Text:Demi',sans-serif] text-[12px]">
                      Ana Sayfa
                    </span>
                  </Link>
                )}

                {/* Center: Age group tabs */}
                <div className="flex items-center gap-1 bg-white/5 rounded-xl p-1">
                  {ageGroups.map((g) => {
                    const isActive = selectedGroup === g.key;
                    return (
                      <button
                        key={g.key}
                        onClick={() => {
                          onSelectGroup(g.key);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`relative flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg text-[12px] font-['Neutraface_2_Text:Demi',sans-serif] transition-all cursor-pointer ${
                          isActive
                            ? 'text-white'
                            : 'text-white/50 hover:text-white/80'
                        }`}
                        aria-label={`${g.label} soru ornekleri`}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="bottomNavActive"
                            className="absolute inset-0 rounded-lg"
                            style={{ backgroundColor: g.color }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                          />
                        )}
                        <span className="relative z-10 flex items-center gap-1.5">
                          <g.icon size={14} />
                          <span className="hidden sm:inline">{g.label}</span>
                          <span className="sm:hidden">{g.shortLabel}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Right: Scroll to top */}
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={scrollToTop}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                  aria-label="Sayfa basina don"
                >
                  <ChevronUp size={16} />
                  <span className="hidden sm:inline font-['Neutraface_2_Text:Demi',sans-serif] text-[12px]">
                    Yukari
                  </span>
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   QUESTION TYPE DETAIL CARD
   ═══════════════════════════════════════════════════════════════════════════ */
function QuestionTypeCard({ qt, idx }: { qt: typeof questionTypeCatalog[0]; idx: number }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = qt.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.04 }}
      className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
    >
      {/* Header */}
      <div className="p-5">
        <div className="flex items-start gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${qt.color}12` }}
          >
            <Icon size={22} style={{ color: qt.color }} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-['Neutraface_2_Text:Demi',sans-serif] text-[15px] text-[#00000B]">
                {qt.name}
              </h4>
              <span
                className="text-[10px] font-['Neutraface_2_Text:Demi',sans-serif] px-2 py-0.5 rounded-full text-white"
                style={{ backgroundColor: qt.color }}
              >
                {idx + 1}
              </span>
            </div>
            <p className="font-['Neutraface_2_Text:Book',sans-serif] text-[13px] text-gray-500 leading-relaxed">
              {qt.desc}
            </p>
          </div>
        </div>

        {/* Tags row */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-50 rounded-md border border-gray-100 text-[10px] font-['Neutraface_2_Text:Demi',sans-serif] text-gray-500">
            <MousePointerClick size={10} />
            {qt.interaction}
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-50 rounded-md border border-gray-100 text-[10px] font-['Neutraface_2_Text:Demi',sans-serif] text-gray-500">
            <Target size={10} />
            {qt.difficulty}
          </span>
          {qt.skills.map((s) => (
            <span
              key={s}
              className="px-2 py-1 rounded-md text-[10px] font-['Neutraface_2_Text:Demi',sans-serif]"
              style={{ backgroundColor: `${qt.color}10`, color: qt.color }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Expandable section */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-5 py-3 bg-gray-50/80 border-t border-gray-100 hover:bg-gray-100/80 transition-colors cursor-pointer"
        aria-expanded={expanded}
      >
        <span className="text-[11px] font-['Neutraface_2_Text:Demi',sans-serif] text-gray-400">
          {expanded ? 'Detaylari Gizle' : 'Detaylari Goster'}
        </span>
        <motion.div
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronUp size={14} className="text-gray-400" />
        </motion.div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-5 py-4 bg-gray-50/50 border-t border-gray-100">
              {/* Formats */}
              <div className="mb-3">
                <span className="text-[10px] font-['Neutraface_2_Text:Demi',sans-serif] text-gray-400 uppercase tracking-wider">
                  Desteklenen Formatlar
                </span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {qt.formats.map((f) => (
                    <span
                      key={f}
                      className="px-2 py-0.5 bg-white rounded border border-gray-200 text-[11px] font-['Neutraface_2_Text:Book',sans-serif] text-gray-600"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* Example */}
              <div>
                <span className="text-[10px] font-['Neutraface_2_Text:Demi',sans-serif] text-gray-400 uppercase tracking-wider">
                  Ornek Soru
                </span>
                <div
                  className="mt-1.5 p-3 rounded-lg border-l-4 bg-white"
                  style={{ borderLeftColor: qt.color }}
                >
                  <p className="font-['Neutraface_2_Text:Book',sans-serif] text-[12px] text-gray-600 leading-relaxed">
                    {qt.example}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════════════════════════ */
export default function ExamShowcasePage() {
  const [selectedGroup, setSelectedGroup] = useState<AgeGroup | null>(null);
  const [catState, setCatState] = useState({
    currentQuestion: 3,
    totalQuestions: 15,
    estimatedLevel: 'B1',
    confidence: 62,
    difficulty: 2,
    answeredCorrect: 2,
    answeredWrong: 1,
  });

  const handleAnswer = useCallback((correct: boolean) => {
    setCatState((prev) => ({
      ...prev,
      currentQuestion: Math.min(prev.currentQuestion + 1, prev.totalQuestions),
      answeredCorrect: prev.answeredCorrect + (correct ? 1 : 0),
      answeredWrong: prev.answeredWrong + (correct ? 0 : 1),
      confidence: Math.min(prev.confidence + (correct ? 5 : -2), 98),
      difficulty: correct ? Math.min(prev.difficulty + 1, 5) : Math.max(prev.difficulty - 1, 0),
      estimatedLevel: correct
        ? ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'][Math.min(prev.difficulty + 1, 5)]
        : ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'][Math.max(prev.difficulty - 1, 0)],
    }));
  }, []);

  const handleSelectGroup = useCallback((group: AgeGroup) => {
    setSelectedGroup(group);
    setCatState({
      currentQuestion: 3,
      totalQuestions: 15,
      estimatedLevel: 'B1',
      confidence: 62,
      difficulty: 2,
      answeredCorrect: 2,
      answeredWrong: 1,
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAF8] pb-20">
      {/* Hero header */}
      <div className="bg-[#00000B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white text-[13px] font-['Neutraface_2_Text:Book',sans-serif] mb-6 transition-colors"
          >
            <ArrowLeft size={16} />
            Ana Sayfaya Don
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[#324D47] flex items-center justify-center">
                  <Brain size={20} className="text-white" />
                </div>
                <span className="text-[11px] text-white/50 font-['Neutraface_2_Text:Demi',sans-serif] tracking-[0.2em] uppercase">
                  Online Seviye Tespit
                </span>
              </div>
              <h1 className="font-['Neutraface_2_Text:Demi',sans-serif] text-[28px] md:text-[38px] text-white leading-tight mb-3">
                Interaktif Sinav Tasarim Ornekleri
              </h1>
              <p className="font-['Neutraface_2_Text:Book',sans-serif] text-[14px] md:text-[16px] text-white/60 max-w-2xl leading-relaxed">
                Her yas grubuna ozel, adaptif test (CAT) yaklasimli, 11 farkli interaktif soru tipi iceren
                online seviye tespit sinav tasarimlari. Cambridge YLE, IELTS ve FCE/CAE formatlarina uygun.
              </p>
            </div>

            {/* Feature badges */}
            <div className="flex flex-wrap gap-2">
              {[
                { icon: Zap, label: 'CAT Adaptif', desc: 'Zorluk otomatik ayarlanir' },
                { icon: Monitor, label: 'Responsive', desc: 'Tum cihazlarda calisir' },
                { icon: Brain, label: 'WCAG 2.1', desc: 'Erisebilirlik uyumlu' },
              ].map((f) => (
                <div
                  key={f.label}
                  className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-xl border border-white/10"
                >
                  <f.icon size={14} className="text-[#324D47] shrink-0" />
                  <div>
                    <p className="text-[11px] font-['Neutraface_2_Text:Demi',sans-serif] text-white">{f.label}</p>
                    <p className="text-[9px] text-white/40 font-['Neutraface_2_Text:Book',sans-serif]">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <AnimatePresence mode="wait">
          {!selectedGroup ? (
            <motion.div
              key="selection"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {/* ── Age Group Selection ─────────────────────────────── */}
              <div className="text-center mb-8">
                <h2 className="font-['Neutraface_2_Text:Demi',sans-serif] text-[22px] md:text-[28px] text-[#00000B] mb-2">
                  Yas Grubunu Secin
                </h2>
                <p className="font-['Neutraface_2_Text:Book',sans-serif] text-[14px] text-gray-500">
                  Her gruba ozel tasarim ve soru tiplerini inceleyin
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                {ageGroups.map((group, idx) => (
                  <motion.button
                    key={group.key}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ y: -4, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelectGroup(group.key)}
                    className="text-left bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all group cursor-pointer"
                  >
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={group.image}
                        alt={group.label}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${group.gradient} opacity-60`} />
                      <div className="absolute bottom-4 left-4 right-4">
                        <span className="text-[11px] text-white/80 font-['Neutraface_2_Text:Demi',sans-serif] tracking-wider uppercase">
                          {group.subtitle}
                        </span>
                        <h3 className="font-['Neutraface_2_Text:Demi',sans-serif] text-[24px] text-white">
                          {group.label}
                        </h3>
                      </div>
                    </div>
                    <div className="p-5">
                      <p className="font-['Neutraface_2_Text:Book',sans-serif] text-[13px] text-gray-500 leading-relaxed mb-4">
                        {group.desc}
                      </p>
                      <div className="flex items-center gap-2 text-[13px] font-['Neutraface_2_Text:Demi',sans-serif]" style={{ color: group.color }}>
                        Tasarimlari Incele
                        <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* ── 11 Question Types Detailed ──────────────────────── */}
              <div className="mb-16" id="question-types">
                <div className="text-center mb-10">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#324D47]/8 rounded-full mb-4">
                    <ListChecks size={14} className="text-[#324D47]" />
                    <span className="text-[11px] font-['Neutraface_2_Text:Demi',sans-serif] text-[#324D47] tracking-wider uppercase">
                      Soru Bankasi
                    </span>
                  </div>
                  <h2 className="font-['Neutraface_2_Text:Demi',sans-serif] text-[22px] md:text-[28px] text-[#00000B] mb-2">
                    11 Interaktif Soru Tipi
                  </h2>
                  <p className="font-['Neutraface_2_Text:Book',sans-serif] text-[14px] text-gray-500 max-w-xl mx-auto">
                    Soru bankasinda yer alan tum interaktif soru formatlari, destekledikleri sinav
                    tipleri ve ornek sorularla birlikte
                  </p>
                </div>

                {/* Quick overview bar */}
                <div className="flex flex-wrap justify-center gap-2 mb-8">
                  {questionTypeCatalog.map((qt) => {
                    const Icon = qt.icon;
                    return (
                      <div
                        key={qt.id}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-full border border-gray-200 shadow-sm"
                      >
                        <Icon size={12} style={{ color: qt.color }} />
                        <span className="font-['Neutraface_2_Text:Demi',sans-serif] text-[11px] text-gray-600">
                          {qt.name}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Detailed cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {questionTypeCatalog.map((qt, idx) => (
                    <QuestionTypeCard key={qt.id} qt={qt} idx={idx} />
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            /* ═══════════════════════════════════════════════════════
               AGE GROUP DETAIL VIEW
               ═══════════════════════════════════════════════════════ */
            <motion.div
              key={`detail-${selectedGroup}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {/* Back button */}
              <motion.button
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                onClick={() => setSelectedGroup(null)}
                className="flex items-center gap-2 text-[13px] text-[#324D47] font-['Neutraface_2_Text:Demi',sans-serif] mb-6 hover:text-[#00000B] transition-colors cursor-pointer"
              >
                <ArrowLeft size={16} />
                Tum Yas Gruplari
              </motion.button>

              {/* Group header */}
              <GroupHeader group={ageGroups.find((g) => g.key === selectedGroup)!} />

              {/* CAT Progress Demo */}
              <div className="bg-white rounded-2xl border border-gray-200 p-5 md:p-6 shadow-sm mb-8">
                <h3 className="font-['Neutraface_2_Text:Demi',sans-serif] text-[16px] text-[#00000B] mb-4 flex items-center gap-2">
                  <Target size={18} className="text-[#324D47]" />
                  CAT Adaptif Ilerleme Gostergesi
                </h3>
                <CATProgress
                  {...catState}
                  variant={selectedGroup}
                />
              </div>

              {/* Question Type Demos */}
              <h3 className="font-['Neutraface_2_Text:Demi',sans-serif] text-[18px] text-[#00000B] mb-6">
                Interaktif Soru Ornekleri
              </h3>

              <div className="flex flex-col gap-6 pb-4">
                {selectedGroup === 'child' && <ChildQuestions onAnswer={handleAnswer} />}
                {selectedGroup === 'teen' && <TeenQuestions onAnswer={handleAnswer} />}
                {selectedGroup === 'adult' && <AdultQuestions onAnswer={handleAnswer} />}
              </div>

              {/* End-of-page: navigate to other groups */}
              <div className="mt-12 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h4 className="font-['Neutraface_2_Text:Demi',sans-serif] text-[15px] text-[#00000B] mb-4 text-center">
                  Diger Yas Gruplarini Inceleyin
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ageGroups
                    .filter((g) => g.key !== selectedGroup)
                    .map((g) => (
                      <motion.button
                        key={g.key}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          handleSelectGroup(g.key);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer text-left"
                      >
                        <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0">
                          <img src={g.image} alt={g.label} className="w-full h-full object-cover" />
                          <div className={`absolute inset-0 bg-gradient-to-br ${g.gradient} opacity-50`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-['Neutraface_2_Text:Demi',sans-serif] text-[14px] text-[#00000B]">
                            {g.label}
                          </p>
                          <p className="font-['Neutraface_2_Text:Book',sans-serif] text-[11px] text-gray-400">
                            {g.subtitle}
                          </p>
                        </div>
                        <ChevronRight size={16} className="text-gray-300 shrink-0" />
                      </motion.button>
                    ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation
        selectedGroup={selectedGroup}
        onSelectGroup={handleSelectGroup}
        onBackToOverview={() => {
          setSelectedGroup(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   GROUP HEADER
   ═══════════════════════════════════════════════════════════════════════════ */
function GroupHeader({ group }: { group: typeof ageGroups[0] }) {
  return (
    <div className="relative bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm mb-8">
      <div className="relative h-32 md:h-44">
        <img src={group.image} alt={group.label} className="w-full h-full object-cover" />
        <div className={`absolute inset-0 bg-gradient-to-r ${group.gradient} opacity-70`} />
        <div className="absolute inset-0 flex items-center px-6 md:px-10">
          <div>
            <span className="text-[11px] text-white/80 font-['Neutraface_2_Text:Demi',sans-serif] tracking-wider uppercase">
              {group.subtitle}
            </span>
            <h2 className="font-['Neutraface_2_Text:Demi',sans-serif] text-[28px] md:text-[36px] text-white">
              {group.label}
            </h2>
            <p className="font-['Neutraface_2_Text:Book',sans-serif] text-[14px] text-white/80 mt-1">
              {group.desc}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   CHILD QUESTIONS (7-12) - Cambridge YLE Style
   ═══════════════════════════════════════════════════════════════════════════ */
function ChildQuestions({ onAnswer }: { onAnswer: (c: boolean) => void }) {
  return (
    <>
      {/* Intro card */}
      <div className="bg-green-50 rounded-2xl border-2 border-dashed border-green-300 p-5 md:p-6">
        <div className="flex items-start gap-3">
          <div className="text-3xl">&#127891;</div>
          <div>
            <h4 className="font-['Neutraface_2_Text:Demi',sans-serif] text-[15px] text-[#324D47] mb-1">
              Cambridge YLE Formati
            </h4>
            <p className="font-['Neutraface_2_Text:Book',sans-serif] text-[13px] text-gray-600 leading-relaxed">
              Starters, Movers ve Flyers seviyelerine uygun gorsel agirlikli,
              eglenceliyken ogretici soru formatlari. Buyuk tiklanabilir alanlar
              ve animasyonlu geri bildirimler ile cocuk dostu tasarim.
            </p>
          </div>
        </div>
      </div>

      {/* 1. Image Selection */}
      <ImageSelection
        variant="child"
        question="Which animal says 'Meow'?"
        images={[
          { url: '&#128054;', label: 'Dog' },
          { url: '&#128049;', label: 'Cat' },
          { url: '&#128038;', label: 'Bird' },
          { url: '&#128031;', label: 'Fish' },
        ]}
        correctIndex={1}
        onAnswer={onAnswer}
      />

      {/* 2. Multiple Choice */}
      <MultipleChoice
        variant="child"
        question="What colour is the sun?"
        options={['Blue', 'Yellow', 'Green', 'Pink']}
        correctIndex={1}
        onAnswer={onAnswer}
      />

      {/* 3. Word Ordering */}
      <WordOrdering
        variant="child"
        words={['cat', 'The', 'is', 'big']}
        correctOrder={['The', 'cat', 'is', 'big']}
        onAnswer={onAnswer}
      />

      {/* 4. Matching */}
      <Matching
        variant="child"
        leftItems={['Apple', 'Sun', 'Sea']}
        rightItems={['Blue', 'Yellow', 'Red']}
        correctPairs={{ 0: 2, 1: 1, 2: 0 }}
        onAnswer={onAnswer}
      />

      {/* 5. True/False */}
      <TrueFalse
        variant="child"
        statement="Dogs can fly."
        isTrue={false}
        onAnswer={onAnswer}
      />

      {/* 6. Listening */}
      <ListeningComprehension
        variant="child"
        audioLabel="Listen to the animal sound"
        question="What animal did you hear?"
        options={['A cat', 'A dog', 'A bird', 'A lion']}
        correctIndex={1}
        onAnswer={onAnswer}
      />

      {/* 7. Fill in the blank */}
      <FillInTheBlank
        variant="child"
        sentence="I have two ___ and two legs."
        correctAnswer="arms"
        hint="Think about your body"
        onAnswer={onAnswer}
      />

      {/* 8. Audio Recording */}
      <AudioRecording
        variant="child"
        prompt="Say the sentence: 'My name is ... and I am ... years old.'"
        exampleAnswer="My name is Ali and I am 9 years old."
      />

      {/* 9. Error Correction - simple */}
      <ErrorCorrection
        variant="child"
        sentence="She have a red ball."
        words={[
          { text: 'She', hasError: false },
          { text: 'have', hasError: true, correction: 'has' },
          { text: 'a', hasError: false },
          { text: 'red', hasError: false },
          { text: 'ball.', hasError: false },
        ]}
        onAnswer={onAnswer}
      />

      {/* 10. Reading Comprehension - simple */}
      <ReadingComprehension
        variant="child"
        passage="Tom has a dog. The dog is brown. Tom and his dog play in the park every day. The dog likes to run and catch the ball."
        questions={[
          {
            question: 'What colour is the dog?',
            options: ['White', 'Brown', 'Black', 'Yellow'],
            correctIndex: 1,
          },
          {
            question: 'Where do they play?',
            options: ['At home', 'At school', 'In the park', 'In the garden'],
            correctIndex: 2,
          },
        ]}
        onAnswer={onAnswer}
      />

      {/* 11. Word Transformation - simple */}
      <WordTransformation
        variant="child"
        sentence="My sister is a very good ___."
        baseWord="sing"
        correctAnswer="singer"
        onAnswer={onAnswer}
      />
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   TEEN QUESTIONS (13-17) - Cambridge FCE + IELTS Hybrid
   ═══════════════════════════════════════════════════════════════════════════ */
function TeenQuestions({ onAnswer }: { onAnswer: (c: boolean) => void }) {
  return (
    <>
      {/* Intro card */}
      <div className="bg-blue-50 rounded-2xl border border-blue-200 p-5 md:p-6">
        <div className="flex items-start gap-3">
          <BookOpen size={24} className="text-blue-600 mt-0.5 shrink-0" />
          <div>
            <h4 className="font-['Neutraface_2_Text:Demi',sans-serif] text-[15px] text-[#00000B] mb-1">
              Cambridge FCE/CAE + IELTS Hibrit Format
            </h4>
            <p className="font-['Neutraface_2_Text:Book',sans-serif] text-[13px] text-gray-600 leading-relaxed">
              Genc ogrenciler icin Use of English, Reading Comprehension ve Speaking
              bolumlerini iceren kapsamli seviye tespit sinavi. Interaktif ve motive edici arayuz.
            </p>
          </div>
        </div>
      </div>

      {/* 1. Multiple Choice - Grammar */}
      <MultipleChoice
        variant="teen"
        question="Choose the correct form: 'If I ___ you, I would study harder.'"
        options={['am', 'was', 'were', 'be']}
        correctIndex={2}
        onAnswer={onAnswer}
      />

      {/* 2. Use of English - Word Transformation */}
      <WordTransformation
        variant="teen"
        sentence="The ___ of the new shopping centre has changed the town completely."
        baseWord="develop"
        correctAnswer="development"
        onAnswer={onAnswer}
      />

      {/* 3. Fill in the blank - Vocabulary */}
      <FillInTheBlank
        variant="teen"
        sentence="She couldn't hide her ___ when she received the award."
        correctAnswer="excitement"
        hint="An emotion you feel when something good happens"
        onAnswer={onAnswer}
      />

      {/* 4. Error Correction */}
      <ErrorCorrection
        variant="teen"
        sentence="She don't like swimming in cold water."
        words={[
          { text: 'She', hasError: false },
          { text: "don't", hasError: true, correction: "doesn't" },
          { text: 'like', hasError: false },
          { text: 'swimming', hasError: false },
          { text: 'in', hasError: false },
          { text: 'cold', hasError: false },
          { text: 'water.', hasError: false },
        ]}
        onAnswer={onAnswer}
      />

      {/* 5. Reading Comprehension */}
      <ReadingComprehension
        variant="teen"
        passage={`The internet has changed the way we communicate. Twenty years ago, people mainly used letters and phone calls to stay in touch with friends and family. Today, social media platforms allow us to connect instantly with people around the world. However, some experts argue that this constant connectivity has actually made us feel more isolated than ever before.`}
        questions={[
          {
            question: 'According to the passage, how did people mainly communicate 20 years ago?',
            options: ['Through social media', 'Through letters and phone calls', 'Through video calls', 'Through text messages'],
            correctIndex: 1,
          },
          {
            question: 'What do some experts believe about constant connectivity?',
            options: ['It has improved relationships', 'It has made people feel more isolated', 'It has no effect', 'It has reduced communication'],
            correctIndex: 1,
          },
        ]}
        onAnswer={onAnswer}
      />

      {/* 6. Matching - Phrasal Verbs */}
      <Matching
        variant="teen"
        leftItems={['Look up', 'Give up', 'Put off', 'Turn down']}
        rightItems={['Reject', 'Postpone', 'Search', 'Quit']}
        correctPairs={{ 0: 2, 1: 3, 2: 1, 3: 0 }}
        onAnswer={onAnswer}
      />

      {/* 7. Word Ordering */}
      <WordOrdering
        variant="teen"
        words={['been', 'she', 'for', 'studying', 'has', 'hours', 'three']}
        correctOrder={['she', 'has', 'been', 'studying', 'for', 'three', 'hours']}
        onAnswer={onAnswer}
      />

      {/* 8. True/False with context */}
      <TrueFalse
        variant="teen"
        statement="The author believes social media has only positive effects on communication."
        isTrue={false}
        context="Some experts argue that this constant connectivity has actually made us feel more isolated than ever before."
        onAnswer={onAnswer}
      />

      {/* 9. Listening */}
      <ListeningComprehension
        variant="teen"
        audioLabel="IELTS Listening - Section 2"
        question="What time does the museum close on weekdays?"
        options={['5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM']}
        correctIndex={1}
        onAnswer={onAnswer}
      />

      {/* 10. Audio Recording */}
      <AudioRecording
        variant="teen"
        prompt="Describe your favourite hobby and explain why you enjoy it. Speak for about 1 minute."
        exampleAnswer="My favourite hobby is reading. I enjoy it because it allows me to explore different worlds and perspectives..."
      />

      {/* 11. Image Selection */}
      <ImageSelection
        variant="teen"
        question="Which image best represents 'renewable energy'?"
        images={[
          { url: '&#9889;', label: 'Lightning' },
          { url: '&#127774;', label: 'Solar Panel' },
          { url: '&#127971;', label: 'Factory' },
          { url: '&#128663;', label: 'Car' },
        ]}
        correctIndex={1}
        onAnswer={onAnswer}
      />
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   ADULT QUESTIONS (18+) - IELTS / Cambridge FCE/CAE Professional
   ═══════════════════════════════════════════════════════════════════════════ */
function AdultQuestions({ onAnswer }: { onAnswer: (c: boolean) => void }) {
  return (
    <>
      {/* Intro card */}
      <div className="bg-gray-50 rounded-xl border border-gray-200 p-5 md:p-6">
        <div className="flex items-start gap-3">
          <GraduationCap size={24} className="text-[#324D47] mt-0.5 shrink-0" />
          <div>
            <h4 className="font-['Neutraface_2_Text:Demi',sans-serif] text-[15px] text-[#00000B] mb-1">
              IELTS / Cambridge FCE-CAE Profesyonel Format
            </h4>
            <p className="font-['Neutraface_2_Text:Book',sans-serif] text-[13px] text-gray-600 leading-relaxed">
              Yetiskin ogrenciler icin akademik ve profesyonel duzeyde seviye tespiti.
              Use of English, Academic Reading, Listening ve Speaking modullerini icerir.
              Sade, profesyonel ve dikkat dagitmayan arayuz.
            </p>
          </div>
        </div>
      </div>

      {/* 1. Use of English - Word Transformation */}
      <WordTransformation
        variant="adult"
        sentence="Despite his ___ , he managed to complete the marathon in under four hours."
        baseWord="exhaust"
        correctAnswer="exhaustion"
        onAnswer={onAnswer}
      />

      {/* 2. Multiple Choice - Advanced Grammar */}
      <MultipleChoice
        variant="adult"
        question="Select the correct option: 'Had I ___ about the delay, I would have taken an earlier flight.'"
        options={['know', 'knew', 'known', 'knowing']}
        correctIndex={2}
        onAnswer={onAnswer}
      />

      {/* 3. Reading Comprehension - Academic */}
      <ReadingComprehension
        variant="adult"
        passage={`Recent research in cognitive neuroscience has shed new light on the mechanisms underlying language acquisition in adults. Contrary to the long-held belief that the critical period for language learning ends in early adolescence, studies using functional magnetic resonance imaging (fMRI) have demonstrated that adult brains retain significant neuroplasticity in regions associated with language processing.

A landmark study conducted at the University of Edinburgh found that intensive language training over a period of just three months produced measurable changes in white matter connectivity between the frontal and temporal lobes. These structural changes were positively correlated with improvements in both receptive and productive language skills.

However, researchers caution that while adults can achieve high levels of proficiency, the neural pathways they develop differ qualitatively from those established during childhood acquisition. This may explain why adult learners often struggle with aspects such as phonological accuracy, even when they achieve near-native competence in grammar and vocabulary.`}
        questions={[
          {
            question: 'What did the Edinburgh study demonstrate about intensive language training?',
            options: [
              'It is ineffective for adults over 30',
              'It produced measurable changes in brain connectivity',
              'It only improved listening skills',
              'It required a minimum of six months',
            ],
            correctIndex: 1,
          },
          {
            question: 'Why do adult learners often struggle with phonological accuracy?',
            options: [
              'They lack motivation',
              'Their neural pathways differ from childhood-acquired ones',
              'They do not practise enough',
              'Their brains cannot change after adolescence',
            ],
            correctIndex: 1,
          },
          {
            question: 'What does "neuroplasticity" in this context refer to?',
            options: [
              'The inability to learn new languages',
              'A type of brain surgery',
              'The brain\'s ability to reorganise and form new connections',
              'Memory loss associated with ageing',
            ],
            correctIndex: 2,
          },
        ]}
        onAnswer={onAnswer}
      />

      {/* 4. Error Correction - Advanced */}
      <ErrorCorrection
        variant="adult"
        sentence="The committee have been informed that their decision will effect the entire organisation."
        words={[
          { text: 'The', hasError: false },
          { text: 'committee', hasError: false },
          { text: 'have', hasError: false },
          { text: 'been', hasError: false },
          { text: 'informed', hasError: false },
          { text: 'that', hasError: false },
          { text: 'their', hasError: false },
          { text: 'decision', hasError: false },
          { text: 'will', hasError: false },
          { text: 'effect', hasError: true, correction: 'affect' },
          { text: 'the', hasError: false },
          { text: 'entire', hasError: false },
          { text: 'organisation.', hasError: false },
        ]}
        onAnswer={onAnswer}
      />

      {/* 5. Fill in the blank - Collocations */}
      <FillInTheBlank
        variant="adult"
        sentence="The government has ___ a new policy to address climate change."
        correctAnswer="implemented"
        hint="A formal verb meaning 'to put into action'"
        onAnswer={onAnswer}
      />

      {/* 6. Matching - Academic Vocabulary */}
      <Matching
        variant="adult"
        leftItems={['Mitigate', 'Corroborate', 'Exacerbate', 'Ameliorate']}
        rightItems={['Confirm', 'Worsen', 'Improve', 'Reduce']}
        correctPairs={{ 0: 3, 1: 0, 2: 1, 3: 2 }}
        onAnswer={onAnswer}
      />

      {/* 7. Word Ordering - Complex Sentence */}
      <WordOrdering
        variant="adult"
        words={['circumstances', 'under', 'no', 'should', 'confidential', 'this', 'be', 'information', 'disclosed']}
        correctOrder={['under', 'no', 'circumstances', 'should', 'this', 'confidential', 'information', 'be', 'disclosed']}
        onAnswer={onAnswer}
      />

      {/* 8. True/False - Formal Register */}
      <TrueFalse
        variant="adult"
        statement="According to the passage, adult learners cannot achieve near-native competence in any area of language."
        isTrue={false}
        context="Adult learners often struggle with aspects such as phonological accuracy, even when they achieve near-native competence in grammar and vocabulary."
        onAnswer={onAnswer}
      />

      {/* 9. Listening - IELTS Academic */}
      <ListeningComprehension
        variant="adult"
        audioLabel="IELTS Academic Listening - Section 4: University Lecture"
        question="According to the speaker, what is the primary challenge of sustainable urban development?"
        options={[
          'Lack of financial resources',
          'Balancing economic growth with environmental preservation',
          'Insufficient government support',
          'Public resistance to change',
        ]}
        correctIndex={1}
        onAnswer={onAnswer}
      />

      {/* 10. Speaking - IELTS Part 2 */}
      <AudioRecording
        variant="adult"
        prompt="IELTS Speaking Part 2: Describe a significant change that has occurred in your city or town. You should say: what the change was, when it happened, how it affected people, and explain whether you think it was a positive or negative change. You have 2 minutes."
        exampleAnswer="One of the most significant changes in my city was the construction of a new metro system three years ago. It dramatically reduced commuting times and traffic congestion..."
      />

      {/* 11. Image Selection - Professional context */}
      <ImageSelection
        variant="adult"
        question="Which symbol best represents 'sustainability' in a corporate context?"
        images={[
          { url: '&#9851;', label: 'Recycling' },
          { url: '&#127793;', label: 'Growth' },
          { url: '&#127758;', label: 'Global' },
          { url: '&#128176;', label: 'Profit' },
        ]}
        correctIndex={0}
        onAnswer={onAnswer}
      />
    </>
  );
}