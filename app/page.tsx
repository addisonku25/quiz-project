'use client';

import Image from 'next/image';
import { useState } from 'react';

// --- Data Layer ---

type PersonalityKey = 'bold' | 'cozy' | 'social' | 'health' | 'artisan';

const PERSONALITIES: Record<
  PersonalityKey,
  { name: string; coffee: string; tagline: string; image: string }
> = {
  bold: {
    name: 'The Bold Adventurer',
    coffee: 'Double Espresso',
    tagline: 'You charge headfirst into everything. No half-measures, no decaf.',
    image: '/bold-adventurer.jpg',
  },
  cozy: {
    name: 'The Cozy Classic',
    coffee: 'Café au Lait',
    tagline: 'You find joy in simple rituals and the warmth of familiar things.',
    image: '/cozy-classic.jpg',
  },
  social: {
    name: 'The Social Butterfly',
    coffee: 'Caramel Latte',
    tagline: 'Life is better shared. You bring people together effortlessly.',
    image: '/social-butterfly.jpg',
  },
  health: {
    name: 'The Health Nut',
    coffee: 'Matcha Oat Latte',
    tagline: 'Intentional and energized — you treat your body like a temple.',
    image: '/health-nut.jpg',
  },
  artisan: {
    name: 'The Artisan Snob',
    coffee: 'Single-Origin Pour-Over',
    tagline: 'You have opinions about grind size and you are not sorry about it.',
    image: '/artisan-snob.jpg',
  },
};

const QUESTIONS: {
  question: string;
  options: { emoji: string; label: string; scores: PersonalityKey }[];
}[] = [
  {
    question: 'How do you start your morning?',
    options: [
      { emoji: '⚡', label: 'Alarm off, shoes on, out the door', scores: 'bold' },
      { emoji: '🛋️', label: 'Slow stretch, check the weather, ease in', scores: 'cozy' },
      { emoji: '📱', label: 'Scroll my feed and catch up on everything', scores: 'social' },
      { emoji: '🧘', label: 'Meditate or journal before anything else', scores: 'health' },
      { emoji: '☕', label: 'Grind beans, bloom the grounds, perfect the pour', scores: 'artisan' },
    ],
  },
  {
    question: 'Pick your ideal Saturday afternoon:',
    options: [
      { emoji: '🧗', label: 'Rock climbing or a spontaneous road trip', scores: 'bold' },
      { emoji: '📚', label: 'Reading by the window with a warm drink', scores: 'cozy' },
      { emoji: '🎉', label: 'Brunch with friends that turns into dinner', scores: 'social' },
      { emoji: '🥗', label: 'Farmers market, then meal prep for the week', scores: 'health' },
      { emoji: '🎨', label: 'Visiting a gallery or trying a new craft', scores: 'artisan' },
    ],
  },
  {
    question: 'How do you handle a stressful deadline?',
    options: [
      { emoji: '🔥', label: 'Lock in and power through — I thrive under pressure', scores: 'bold' },
      { emoji: '🍵', label: 'Make tea, take a breath, then make a list', scores: 'cozy' },
      { emoji: '🤝', label: 'Call someone — talking it out always helps', scores: 'social' },
      { emoji: '🏃', label: 'Quick walk to reset, then back at it focused', scores: 'health' },
      { emoji: '🗂️', label: 'Organize everything meticulously before starting', scores: 'artisan' },
    ],
  },
  {
    question: 'What does your ideal workspace look like?',
    options: [
      { emoji: '🌆', label: 'Standing desk with a city view and loud music', scores: 'bold' },
      { emoji: '🕯️', label: 'Soft lighting, a candle, and lo-fi beats', scores: 'cozy' },
      { emoji: '👥', label: 'Open office — I love the energy of people around me', scores: 'social' },
      { emoji: '🌿', label: 'Plants, natural light, and a clean surface', scores: 'health' },
      { emoji: '🖊️', label: 'Curated desk with quality tools I actually care about', scores: 'artisan' },
    ],
  },
  {
    question: 'Someone brings donuts to the office. You:',
    options: [
      { emoji: '🏆', label: 'Grab two — you only live once', scores: 'bold' },
      { emoji: '😊', label: 'Take one and savor every bite', scores: 'cozy' },
      { emoji: '📣', label: 'Announce it to the whole floor immediately', scores: 'social' },
      { emoji: '🤔', label: 'Check the ingredients and maybe pass', scores: 'health' },
      { emoji: '🍩', label: 'Ask where they are from and critique the glaze', scores: 'artisan' },
    ],
  },
  {
    question: 'Your coffee order at a new café:',
    options: [
      { emoji: '💥', label: 'Double shot espresso — strongest thing you have', scores: 'bold' },
      { emoji: '🥛', label: 'Medium latte with oat milk, please', scores: 'cozy' },
      { emoji: '🌟', label: 'Whatever is most popular — I trust the crowd', scores: 'social' },
      { emoji: '🌱', label: 'Matcha or adaptogen latte if you have it', scores: 'health' },
      { emoji: '🔬', label: 'What is your single origin? I will take it as a pour-over', scores: 'artisan' },
    ],
  },
];

// --- Scoring ---

function scoreAnswers(answers: PersonalityKey[]) {
  const counts: Record<PersonalityKey, number> = {
    bold: 0, cozy: 0, social: 0, health: 0, artisan: 0,
  };
  for (const a of answers) counts[a]++;

  return (Object.keys(counts) as PersonalityKey[])
    .map((key) => ({
      key,
      pct: Math.round((counts[key] / 6) * 100),
    }))
    .sort((a, b) => b.pct - a.pct);
}

// --- Sections ---

function IntroSection({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
      <div className="text-7xl mb-6">☕</div>
      <h1 className="text-4xl font-bold text-warm-espresso mb-3">
        What Coffee Are You?
      </h1>
      <p className="text-warm-muted text-lg mb-10 max-w-md">
        6 quick questions to reveal your true coffee personality.
      </p>
      <button
        onClick={onStart}
        className="bg-warm-brown text-warm-cream px-8 py-3 rounded-full text-lg font-semibold hover:bg-warm-orange transition-colors cursor-pointer"
      >
        Start the Quiz
      </button>
    </div>
  );
}

function QuestionSection({
  questionIndex,
  onAnswer,
}: {
  questionIndex: number;
  onAnswer: (key: PersonalityKey) => void;
}) {
  const q = QUESTIONS[questionIndex];
  const progressPct = (questionIndex / QUESTIONS.length) * 100;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-12">
      <div className="w-full max-w-xl">
        {/* Progress bar */}
        <div className="flex items-center gap-3 mb-8">
          <div className="flex-1 h-2 bg-warm-tan rounded-full overflow-hidden">
            <div
              className="h-full bg-warm-brown rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-warm-muted text-sm font-medium">
            {questionIndex + 1} / {QUESTIONS.length}
          </span>
        </div>

        {/* Question */}
        <h2 className="text-2xl font-bold text-warm-espresso mb-6 text-center">
          {q.question}
        </h2>

        {/* Answer options */}
        <div className="flex flex-col gap-3">
          {q.options.map((opt) => (
            <button
              key={opt.scores}
              onClick={() => onAnswer(opt.scores)}
              className="flex items-center gap-4 bg-white border-2 border-warm-sand rounded-xl px-5 py-4 text-left hover:border-warm-brown hover:bg-warm-tan/30 transition-colors cursor-pointer"
            >
              <span className="text-2xl">{opt.emoji}</span>
              <span className="text-warm-espresso font-medium">{opt.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ResultsSection({
  answers,
  onRetake,
}: {
  answers: PersonalityKey[];
  onRetake: () => void;
}) {
  const scored = scoreAnswers(answers);
  const primary = scored[0];
  const personality = PERSONALITIES[primary.key];

  return (
    <div className="flex flex-col items-center px-4 py-12 min-h-screen">
      <div className="w-full max-w-xl">
        <h2 className="text-3xl font-bold text-warm-espresso text-center mb-2">
          You are...
        </h2>
        <p className="text-warm-muted text-center mb-6">{personality.coffee}</p>

        {/* Primary result card */}
        <div className="rounded-2xl overflow-hidden border-2 border-warm-sand mb-8">
          <div className="relative h-48 w-full">
            <Image
              src={personality.image}
              alt={personality.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="bg-white p-5">
            <h3 className="text-xl font-bold text-warm-espresso mb-1">
              {personality.name}
            </h3>
            <p className="text-warm-muted">{personality.tagline}</p>
          </div>
        </div>

        {/* All personality percentage bars */}
        <h4 className="text-lg font-semibold text-warm-espresso mb-4">
          Your full breakdown:
        </h4>
        <div className="flex flex-col gap-4 mb-10">
          {scored.map(({ key, pct }) => {
            const p = PERSONALITIES[key];
            return (
              <div key={key}>
                <div className="flex justify-between text-sm font-medium mb-1">
                  <span className="text-warm-espresso">{p.name}</span>
                  <span className="text-warm-muted">{pct}%</span>
                </div>
                <div className="h-3 bg-warm-tan rounded-full overflow-hidden">
                  <div
                    className="h-full bg-warm-brown rounded-full transition-all duration-700"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Retake button */}
        <div className="text-center">
          <button
            onClick={onRetake}
            className="bg-warm-brown text-warm-cream px-8 py-3 rounded-full text-lg font-semibold hover:bg-warm-orange transition-colors cursor-pointer"
          >
            Retake Quiz
          </button>
        </div>
      </div>
    </div>
  );
}

// --- Main Page ---

export default function Home() {
  const [phase, setPhase] = useState<'intro' | 'questions' | 'results'>('intro');
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<PersonalityKey[]>([]);

  function handleStart() {
    setPhase('questions');
    setCurrentQ(0);
    setAnswers([]);
  }

  function handleAnswer(key: PersonalityKey) {
    const newAnswers = [...answers, key];
    setAnswers(newAnswers);
    if (currentQ + 1 >= QUESTIONS.length) {
      setPhase('results');
    } else {
      setCurrentQ(currentQ + 1);
    }
  }

  function handleRetake() {
    setPhase('intro');
    setCurrentQ(0);
    setAnswers([]);
  }

  return (
    <main className="bg-warm-cream min-h-screen">
      {phase === 'intro' && <IntroSection onStart={handleStart} />}
      {phase === 'questions' && (
        <QuestionSection questionIndex={currentQ} onAnswer={handleAnswer} />
      )}
      {phase === 'results' && (
        <ResultsSection answers={answers} onRetake={handleRetake} />
      )}
    </main>
  );
}
