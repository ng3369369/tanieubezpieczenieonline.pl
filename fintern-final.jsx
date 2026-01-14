import React, { useState, useRef, useEffect } from 'react';
import { ChevronRight, Check, X, AlertTriangle, Lock, Users, Building, Zap, BookOpen, Mail, ArrowRight, Star, CheckCircle2, ChevronDown, Phone, Globe, ShieldAlert, Clock, Target, Copy, CheckCheck, Sparkles } from 'lucide-react';

// Logo FINTERN jako komponent SVG (odtworzony z obrazka)
const FINTERNLogo = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="47" stroke="#29ABE2" strokeWidth="3" fill="white"/>
    {/* Koncentryczne koła na górze */}
    <circle cx="50" cy="18" r="8" stroke="#29ABE2" strokeWidth="2.5" fill="white"/>
    <circle cx="50" cy="18" r="4" stroke="#29ABE2" strokeWidth="2" fill="white"/>
    <circle cx="50" cy="18" r="1.5" fill="#29ABE2"/>
    {/* Dłoń wskazująca */}
    <path d="M42 75 L42 55 L38 55 L38 75 L42 75 Z" fill="#29ABE2"/>
    <path d="M46 75 L46 55 L42 55 L42 75 L46 75 Z" fill="#29ABE2"/>
    <path d="M50 75 L50 55 L46 55 L46 75 L50 75 Z" fill="#29ABE2"/>
    <path d="M54 75 L54 60 L50 60 L50 75 L54 75 Z" fill="#29ABE2"/>
    <path d="M58 75 L58 60 L54 60 L54 75 L58 75 Z" fill="#29ABE2"/>
    <path d="M62 75 L62 60 L58 60 L58 75 L62 75 Z" fill="#29ABE2"/>
    {/* Palec wskazujący */}
    <path d="M46 55 L46 32 L54 32 L54 55 Z" fill="#29ABE2"/>
    {/* Podstawa dłoni */}
    <path d="M38 75 L38 80 L62 80 L62 75 Z" fill="#29ABE2"/>
  </svg>
);

// Kolor z logo FINTERN
const FINTERN_BLUE = '#29ABE2';

// 6 strategicznych pytań
const questions = [
  {
    id: 1,
    category: "Hasła",
    question: "Czy używasz menedżera haseł do wszystkich swoich kont?",
    weight: 20,
    insight: "81% włamań następuje przez słabe lub powtórzone hasła.",
    source: "Verizon DBIR 2025"
  },
  {
    id: 2,
    category: "Weryfikacja",
    question: "Czy masz włączone uwierzytelnianie dwuskładnikowe na email i banku?",
    weight: 20,
    insight: "MFA blokuje 99.9% automatycznych ataków.",
    source: "Microsoft Security 2024"
  },
  {
    id: 3,
    category: "AI Security",
    question: "Czy masz ustalone hasło rodzinne do weryfikacji pilnych telefonów?",
    weight: 20,
    insight: "3 sekundy głosu wystarczą do sklonowania z 85% dokładnością.",
    source: "McAfee 2024"
  },
  {
    id: 4,
    category: "Backup",
    question: "Czy regularnie tworzysz kopie zapasowe ważnych danych?",
    weight: 15,
    insight: "Ransomware sprawia, że backup to jedyna droga odzyskania danych.",
    source: "NIST CSF 2.0"
  },
  {
    id: 5,
    category: "Sieć",
    question: "Czy Twoja sieć domowa jest odpowiednio zabezpieczona?",
    weight: 10,
    insight: "Domyślne hasła routerów są publicznie dostępne.",
    source: "CIS Controls v8.1"
  },
  {
    id: 6,
    category: "Reakcja",
    question: "Czy wiesz co robić w przypadku cyberataku?",
    weight: 15,
    insight: "Szybka reakcja radykalnie zmniejsza straty.",
    source: "CERT Polska 2024"
  }
];

// Produkt główny
const mainProduct = {
  name: 'Osobista Ochrona Online',
  subtitle: 'Krok po kroku',
  price: 89.99,
  currency: 'PLN',
  checkoutUrl: 'https://finternnet.lemonsqueezy.com/checkout/buy/50d318cc-adb8-412a-9d70-560c46d20333',
  features: [
    'Kompletna instrukcja ochrony',
    'Checklisty do wydruku',
    'Protokoły bezpieczeństwa',
    'Aktualizacje dożywotnio'
  ]
};

// Kontakty alarmowe
const emergencyContacts = [
  { name: 'CERT Polska', desc: 'Zgłaszanie incydentów', contact: 'incydent.cert.pl', type: 'web' },
  { name: 'Policja', desc: 'Numer alarmowy', contact: '112', type: 'phone' },
  { name: 'NASK', desc: 'Infolinia bezpieczeństwa', contact: '801 008 888', type: 'phone' },
  { name: 'Dyzurnet.pl', desc: 'Nielegalne treści', contact: 'dyzurnet.pl', type: 'web' },
  { name: 'Telefon Zaufania', desc: 'Dla dzieci i młodzieży', contact: '116 111', type: 'phone' }
];

// FAQ
const faqs = [
  { q: "Czym FINTERN różni się od darmowych poradników?", a: "Darmowe poradniki dają informacje. FINTERN daje system — instrukcje krok po kroku, protokoły rodzinne i plany reakcji, które możesz natychmiast wdrożyć." },
  { q: "Ile czasu zajmuje ukończenie kursu?", a: "Nauka aktywna zajmuje 2-3 godziny. Wdrożenie zaleceń to dodatkowe 1-2 godziny w zależności od Twojej sytuacji." },
  { q: "Czy moje dane są bezpieczne?", a: "Test działa całkowicie w Twojej przeglądarce. Nie przechowujemy żadnych danych. Nie zbieramy informacji osobowych." },
  { q: "Jakie źródła wykorzystujecie?", a: "Opieramy się na NIST CSF 2.0, CIS Controls v8.1, standardach OWASP i raportach CERT Polska. Każda statystyka ma cytowanie." },
  { q: "Czy mogę otrzymać zwrot?", a: "Tak. 30-dniowa gwarancja zwrotu bez pytań. Jeśli kurs nie spełni oczekiwań, zwrócimy pełną kwotę." },
  { q: "Czy kursy są aktualizowane?", a: "Kwartalnie. Wszystkie aktualizacje są bezpłatne. Zagrożenia ewoluują — nasze materiały też." }
];

export default function FINTERNApple() {
  const [view, setView] = useState('hero');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(0);
  const [showSOS, setShowSOS] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [copied, setCopied] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const calculateScore = (ans) => {
    return questions.reduce((total, q, i) => {
      if (ans[i] === 'yes') return total + q.weight;
      if (ans[i] === 'partial') return total + q.weight * 0.5;
      return total;
    }, 0);
  };

  const handleAnswer = (answer) => {
    const newAnswers = { ...answers, [questionIndex]: answer };
    setAnswers(newAnswers);
    
    if (questionIndex < questions.length - 1) {
      setTimeout(() => setQuestionIndex(questionIndex + 1), 200);
    } else {
      setScore(Math.round(calculateScore(newAnswers)));
      setTimeout(() => setView('results'), 300);
    }
  };

  const getRisk = (s) => {
    if (s <= 30) return { level: 'Krytyczny', color: '#ef4444', bg: 'rgba(239,68,68,0.1)' };
    if (s <= 50) return { level: 'Wysokie ryzyko', color: '#f97316', bg: 'rgba(249,115,22,0.1)' };
    if (s <= 70) return { level: 'Umiarkowany', color: '#eab308', bg: 'rgba(234,179,8,0.1)' };
    if (s <= 85) return { level: 'Dobry', color: '#22c55e', bg: 'rgba(34,197,94,0.1)' };
    return { level: 'Doskonały', color: '#10b981', bg: 'rgba(16,185,129,0.1)' };
  };

  const getMessage = (s) => {
    if (s <= 30) return "Twoje zabezpieczenia wymagają natychmiastowej uwagi. Dobra wiadomość — jesteś tutaj i możemy to naprawić.";
    if (s <= 50) return "Masz podstawy, ale pozostają istotne luki. Skupmy się na tym, co najważniejsze.";
    if (s <= 70) return "Jesteś lepiej przygotowany niż większość osób. Czas zamknąć pozostałe luki.";
    if (s <= 85) return "Solidne fundamenty. Teraz chodzi o wyprzedzenie nowych zagrożeń.";
    return "Doskonały poziom świadomości. Utrzymuj wiedzę aktualną.";
  };

  const copyContact = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const resetTest = () => {
    setView('hero');
    setQuestionIndex(0);
    setAnswers({});
    setScore(0);
  };

  // ========== COMPONENTS ==========

  // SOS Modal
  const SOSModal = () => (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(20px)' }}
    >
      <div 
        className="w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl"
        style={{ animation: 'slideUp 0.3s ease-out' }}
      >
        <div className="bg-gradient-to-r from-red-500 to-red-600 px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                <ShieldAlert className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">Zgłoś incydent</h2>
                <p className="text-red-100 text-sm">Kontakty alarmowe</p>
              </div>
            </div>
            <button 
              onClick={() => setShowSOS(false)}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-3">
          {emergencyContacts.map((c, i) => (
            <div 
              key={i}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.type === 'phone' ? 'bg-green-100' : 'bg-blue-100'}`}>
                  {c.type === 'phone' ? (
                    <Phone className="w-5 h-5 text-green-600" />
                  ) : (
                    <Globe className="w-5 h-5 text-blue-600" />
                  )}
                </div>
                <div>
                  <div className="font-medium text-gray-900">{c.name}</div>
                  <div className="text-sm text-gray-500">{c.desc}</div>
                </div>
              </div>
              <button
                onClick={() => copyContact(c.contact, i)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-gray-200 hover:border-gray-300 transition-colors"
              >
                <span className={`text-sm font-medium ${c.type === 'phone' ? 'text-green-600' : 'text-blue-600'}`}>
                  {c.contact}
                </span>
                {copied === i ? (
                  <CheckCheck className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4 text-gray-400" />
                )}
              </button>
            </div>
          ))}
        </div>

        <div className="px-6 pb-6">
          <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
            <p className="text-sm text-amber-800">
              <strong>Pamiętaj:</strong> Bank nigdy nie prosi o hasło przez telefon. 
              Policja nigdy nie żąda przelewu na „bezpieczne konto".
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  // Navigation z logo FINTERN
  const Nav = () => (
    <nav className="fixed top-0 left-0 right-0 z-40 px-6 py-4" style={{ backgroundColor: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <button onClick={resetTest} className="flex items-center gap-2 group">
          <FINTERNLogo size={36} />
          <span className="text-lg font-semibold text-gray-900 tracking-tight">FINTERN</span>
        </button>
        
        <div className="hidden md:flex items-center gap-8">
          <button onClick={resetTest} className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Test</button>
          <button onClick={() => setView('product')} className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Kurs</button>
          <span className="text-sm text-gray-600 hover:text-gray-900 transition-colors cursor-pointer">FAQ</span>
          <span className="text-sm text-gray-600 hover:text-gray-900 transition-colors cursor-pointer">Kontakt</span>
        </div>

        <button
          onClick={() => setShowSOS(true)}
          className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 rounded-full text-white text-sm font-medium transition-colors"
        >
          <ShieldAlert className="w-4 h-4" />
          <span>SOS</span>
        </button>
      </div>
    </nav>
  );

  // Hero z przyciskiem w kolorze logo
  const Hero = () => (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-24 pb-16 bg-white">
      <div 
        className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full mb-8">
          <Sparkles className="w-4 h-4 text-gray-600" />
          <span className="text-sm text-gray-600">Oparte na standardach NIST, CIS i OWASP</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-semibold text-gray-900 tracking-tight mb-6 leading-tight">
          Sprawdź swoje
          <br />
          <span style={{ color: FINTERN_BLUE }}>
            bezpieczeństwo
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
          6 pytań. 2 minuty. Spersonalizowane rekomendacje
          oparte na rzeczywistych zagrożeniach.
        </p>

        {/* CTA - kolor z logo */}
        <button
          onClick={() => setView('assessment')}
          className="group inline-flex items-center gap-3 px-8 py-4 rounded-full text-lg font-medium text-white transition-all duration-300 hover:scale-105 hover:shadow-xl"
          style={{ backgroundColor: FINTERN_BLUE, boxShadow: `0 10px 40px ${FINTERN_BLUE}40` }}
        >
          Rozpocznij test
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>

        {/* Trust */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4" />
            <span>Bez zbierania danych</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Cytowane źródła</span>
          </div>
          <div className="flex items-center gap-2">
            <FINTERNLogo size={16} />
            <span>Edukacja, nie straszenie</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-4xl mx-auto mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { value: '$200M+', label: 'Strat deepfake Q1 2025', color: '#ef4444' },
          { value: '91%', label: 'Ataków zaczyna phishing', color: '#f97316' },
          { value: '3 sek', label: 'Do sklonowania głosu', color: FINTERN_BLUE },
          { value: '80%', label: 'Ataków blokuje podstawa', color: '#10b981' }
        ].map((stat, i) => (
          <div key={i} className="text-center">
            <div className="text-3xl md:text-4xl font-semibold mb-2" style={{ color: stat.color }}>{stat.value}</div>
            <div className="text-sm text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );

  // Assessment
  const Assessment = () => {
    const q = questions[questionIndex];
    const progress = (questionIndex / questions.length) * 100;

    return (
      <section className="min-h-screen flex items-center justify-center px-6 py-24 bg-gray-50">
        <div className="w-full max-w-2xl">
          {/* Progress */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-400">Pytanie {questionIndex + 1} z {questions.length}</span>
              <span className="text-sm font-medium text-gray-600">{q.category}</span>
            </div>
            <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full transition-all duration-500 ease-out rounded-full"
                style={{ width: `${progress}%`, backgroundColor: FINTERN_BLUE }}
              />
            </div>
          </div>

          {/* Question */}
          <div className="bg-white rounded-3xl p-10 shadow-sm border border-gray-100 mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-8 leading-relaxed">
              {q.question}
            </h2>
            
            <div className="flex items-start gap-3 p-5 bg-gray-50 rounded-2xl">
              <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                <Sparkles className="w-4 h-4 text-amber-600" />
              </div>
              <div>
                <p className="text-gray-600">{q.insight}</p>
                <p className="text-sm text-gray-400 mt-2">{q.source}</p>
              </div>
            </div>
          </div>

          {/* Answers */}
          <div className="space-y-4">
            {[
              { key: 'yes', label: 'Tak', desc: 'Mam to wdrożone', icon: Check, color: '#10b981' },
              { key: 'partial', label: 'Częściowo', desc: 'Mam to, ale nie wszędzie', icon: AlertTriangle, color: '#f59e0b' },
              { key: 'no', label: 'Nie', desc: 'Tego nie mam', icon: X, color: '#ef4444' }
            ].map((opt) => (
              <button
                key={opt.key}
                onClick={() => handleAnswer(opt.key)}
                className="w-full flex items-center gap-5 p-6 bg-white border border-gray-200 rounded-2xl hover:border-gray-300 hover:shadow-sm transition-all group"
              >
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors"
                  style={{ backgroundColor: `${opt.color}15` }}
                >
                  <opt.icon className="w-5 h-5" style={{ color: opt.color }} />
                </div>
                <div className="text-left">
                  <div className="text-lg font-medium text-gray-900">{opt.label}</div>
                  <div className="text-sm text-gray-500">{opt.desc}</div>
                </div>
              </button>
            ))}
          </div>

          {questionIndex > 0 && (
            <button
              onClick={() => setQuestionIndex(questionIndex - 1)}
              className="mt-8 text-sm text-gray-400 hover:text-gray-600 transition-colors"
            >
              ← Poprzednie pytanie
            </button>
          )}
        </div>
      </section>
    );
  };

  // Results z linkiem do LemonSqueezy
  const Results = () => {
    const risk = getRisk(score);

    return (
      <section className="min-h-screen px-6 py-24 bg-white">
        <div className="max-w-4xl mx-auto">
          {/* Score */}
          <div className="text-center mb-16">
            <div className="inline-block mb-8">
              <div className="relative w-48 h-48">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="96" cy="96" r="88" fill="none" stroke="#f3f4f6" strokeWidth="8" />
                  <circle 
                    cx="96" cy="96" r="88" 
                    fill="none" 
                    stroke={FINTERN_BLUE}
                    strokeWidth="8" 
                    strokeLinecap="round"
                    strokeDasharray={`${score * 5.53} 553`}
                    style={{ transition: 'stroke-dasharray 1s ease-out' }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-semibold text-gray-900">{score}</span>
                  <span className="text-lg text-gray-400">/ 100</span>
                </div>
              </div>
            </div>
            
            <div 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{ backgroundColor: risk.bg }}
            >
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: risk.color }} />
              <span className="text-sm font-medium" style={{ color: risk.color }}>{risk.level}</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">Twój wynik</h2>
            <p className="text-xl text-gray-500 max-w-xl mx-auto leading-relaxed">
              {getMessage(score)}
            </p>
          </div>

          {/* Recommended Product - Osobista Ochrona Online */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <Target className="w-4 h-4 text-gray-400" />
              <span className="text-sm font-medium text-gray-400 uppercase tracking-wider">Rekomendacja</span>
            </div>
            
            <div className="bg-gray-50 rounded-3xl p-8 md:p-10 border border-gray-100">
              <div className="flex flex-col md:flex-row gap-8">
                <div 
                  className="w-20 h-20 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: FINTERN_BLUE }}
                >
                  <FINTERNLogo size={48} />
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="text-2xl font-semibold text-gray-900">{mainProduct.name}</h3>
                    <span 
                      className="px-3 py-1 text-xs font-medium rounded-full text-white"
                      style={{ backgroundColor: FINTERN_BLUE }}
                    >
                      Dopasowany
                    </span>
                  </div>
                  <p className="text-gray-500 mb-6">{mainProduct.subtitle}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                    {mainProduct.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 shrink-0" style={{ color: FINTERN_BLUE }} />
                        <span className="text-gray-600">{f}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-4">
                    <a 
                      href={mainProduct.checkoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-medium transition-all hover:scale-105 hover:shadow-xl"
                      style={{ backgroundColor: FINTERN_BLUE, boxShadow: `0 10px 40px ${FINTERN_BLUE}40` }}
                    >
                      Kup teraz za {mainProduct.price} {mainProduct.currency}
                      <ArrowRight className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button onClick={resetTest} className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
              ← Wykonaj test ponownie
            </button>
          </div>
        </div>
      </section>
    );
  };

  // Product Page
  const ProductPage = () => (
    <section className="min-h-screen px-6 py-24 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-8">
            <FINTERNLogo size={80} />
          </div>
          <h1 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">{mainProduct.name}</h1>
          <p className="text-xl text-gray-500">{mainProduct.subtitle}</p>
        </div>

        <div className="bg-gray-50 rounded-3xl p-10 border border-gray-100 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            {mainProduct.features.map((f, i) => (
              <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-2xl">
                <CheckCircle2 className="w-6 h-6 shrink-0" style={{ color: FINTERN_BLUE }} />
                <span className="text-gray-700 font-medium">{f}</span>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <div className="mb-6">
              <span className="text-5xl font-semibold text-gray-900">{mainProduct.price}</span>
              <span className="text-2xl text-gray-400 ml-2">{mainProduct.currency}</span>
            </div>
            
            <a 
              href={mainProduct.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-10 py-5 rounded-full text-white text-lg font-medium transition-all hover:scale-105 hover:shadow-xl"
              style={{ backgroundColor: FINTERN_BLUE, boxShadow: `0 10px 40px ${FINTERN_BLUE}40` }}
            >
              Kup teraz
              <ArrowRight className="w-6 h-6" />
            </a>
            
            <p className="mt-6 text-sm text-gray-400">30-dniowa gwarancja zwrotu • Dożywotni dostęp</p>
          </div>
        </div>

        <div className="text-center">
          <button onClick={resetTest} className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
            ← Wróć do testu
          </button>
        </div>
      </div>
    </section>
  );

  // FAQ
  const FAQ = () => (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">Często zadawane pytania</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <button
                onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-medium text-gray-900 pr-4">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${expandedFaq === i ? 'rotate-180' : ''}`} />
              </button>
              {expandedFaq === i && (
                <div className="px-6 pb-6 text-gray-500 border-t border-gray-100 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  // Contact
  const Contact = () => (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-xl mx-auto text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-8">
          <Mail className="w-8 h-8 text-gray-600" />
        </div>
        <h2 className="text-3xl font-semibold text-gray-900 mb-4">Masz pytania?</h2>
        <p className="text-gray-500 mb-8">Średni czas odpowiedzi: 4 godziny</p>
        <a 
          href="mailto:support@fintern.net" 
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-medium transition-colors hover:opacity-90"
          style={{ backgroundColor: FINTERN_BLUE }}
        >
          <Mail className="w-4 h-4" />
          support@fintern.net
        </a>
      </div>
    </section>
  );

  // Footer
  const Footer = () => (
    <footer className="py-12 px-6 border-t border-gray-100">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-2">
            <FINTERNLogo size={32} />
            <span className="font-semibold text-gray-900">FINTERN</span>
          </div>
          <div className="flex items-center gap-8 text-sm text-gray-500">
            <a href="#" className="hover:text-gray-900 transition-colors">Prywatność</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Regulamin</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Źródła</a>
          </div>
        </div>
        
        <div className="text-center pt-8 border-t border-gray-100">
          <p className="text-sm text-gray-400 mb-2">
            Wiedza • Szacunek • Transparentność
          </p>
          <p className="text-xs text-gray-300">
            © 2026 FINTERN. Oparte na standardach NIST, CIS i OWASP.
          </p>
        </div>
      </div>
    </footer>
  );

  // ========== MAIN RENDER ==========
  return (
    <div className="min-h-screen bg-white text-gray-900" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif' }}>
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {showSOS && <SOSModal />}
      <Nav />

      <main>
        {view === 'hero' && (
          <>
            <Hero />
            <FAQ />
            <Contact />
          </>
        )}
        {view === 'assessment' && <Assessment />}
        {view === 'results' && (
          <>
            <Results />
            <FAQ />
            <Contact />
          </>
        )}
        {view === 'product' && (
          <>
            <ProductPage />
            <FAQ />
            <Contact />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
