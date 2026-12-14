import { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const archetypes = {
  nightOwl: {
    name: 'The Midnight Maker',
    emoji: '🌙',
    color: 'lavender',
    tagline: 'Somehow your best ideas arrive after everyone logs off.',
    description:
      'You turn “one last thing” into a tiny masterpiece at an hour that should not exist. The internet is your studio, your notes app is a maze, and sleep is a soft suggestion.',
    superpower: 'Making something out of absolutely nothing at 1:47 a.m.',
    friendlyRival: 'The Early Bird',
    shareLine: 'I got The Midnight Maker 🌙. My best ideas have a bedtime problem.',
  },
  curator: {
    name: 'The Chaos Curator',
    emoji: '🌀',
    color: 'peach',
    tagline: 'Your group chat’s unofficial director of internet culture.',
    description:
      'You don’t just find the good stuff—you know exactly who needs to see it and when. Your camera roll is an archive, your tabs are a gallery, and “this reminded me of you” is your love language.',
    superpower: 'Finding the one post that explains the entire week.',
    friendlyRival: 'The Lurker',
    shareLine: 'I got The Chaos Curator 🌀. I know exactly which group chat needs this.',
  },
  tabGoblin: {
    name: 'The Tab Goblin',
    emoji: '🧌',
    color: 'mint',
    tagline: 'There are 38 tabs open and every single one is important.',
    description:
      'You contain multitudes, browser windows, and several “read this later” lists. Curiosity is your operating system. Closing a tab feels like making a promise you’re not ready to keep.',
    superpower: 'Keeping 12 side quests in the air with suspicious confidence.',
    friendlyRival: 'The Minimalist',
    shareLine: 'I got The Tab Goblin 🧌. Yes, all 38 tabs are essential.',
  },
  softLaunch: {
    name: 'The Soft-Launch Specialist',
    emoji: '🪩',
    color: 'blue',
    tagline: 'You make the internet feel a little more like a living room.',
    description:
      'You show up with good taste, gentle energy, and a link that somehow makes everyone’s day better. You can turn a tiny moment into a whole vibe without making a big deal about it.',
    superpower: 'Making people feel included without even trying.',
    friendlyRival: 'The Main Character',
    shareLine: 'I got The Soft-Launch Specialist 🪩. Good vibes, low volume.',
  },
};

const questions = [
  {
    prompt: 'It’s 11:38 p.m. and you finally have a free hour. What happens?',
    options: [
      { text: 'Start a project I will absolutely finish tonight.', icon: '✳', type: 'nightOwl' },
      { text: 'Send three extremely specific links to the group chat.', icon: '↗', type: 'curator' },
      { text: 'Open a new tab to look up one tiny thing.', icon: '⌘', type: 'tabGoblin' },
      { text: 'Make a snack and find a cozy corner of the internet.', icon: '☾', type: 'softLaunch' },
    ],
  },
  {
    prompt: 'Pick the notification that would make you smile.',
    options: [
      { text: '“Wait, did you make this?”', icon: '✳', type: 'nightOwl' },
      { text: '“This is so you. How did you find it?”', icon: '↗', type: 'curator' },
      { text: '“You still have that link, right?”', icon: '⌘', type: 'tabGoblin' },
      { text: '“I saw this and thought of you.”', icon: '☾', type: 'softLaunch' },
    ],
  },
  {
    prompt: 'Your camera roll is mostly…',
    options: [
      { text: 'Screenshots of ideas that could become something.', icon: '✳', type: 'nightOwl' },
      { text: 'Memes with names like “send to Sam immediately.”', icon: '↗', type: 'curator' },
      { text: 'A confusingly useful collection of references.', icon: '⌘', type: 'tabGoblin' },
      { text: 'Little moments I wanted to keep around.', icon: '☾', type: 'softLaunch' },
    ],
  },
  {
    prompt: 'Choose your ideal corner of the internet.',
    options: [
      { text: 'A quiet place to make something weird and wonderful.', icon: '✳', type: 'nightOwl' },
      { text: 'A feed where every post is somehow a perfect find.', icon: '↗', type: 'curator' },
      { text: 'A rabbit hole with no visible bottom.', icon: '⌘', type: 'tabGoblin' },
      { text: 'A small community that feels like your people.', icon: '☾', type: 'softLaunch' },
    ],
  },
  {
    prompt: 'What’s your most powerful internet move?',
    options: [
      { text: 'Making a thing when inspiration finally hits.', icon: '✳', type: 'nightOwl' },
      { text: 'Sending the exact right thing at the exact right time.', icon: '↗', type: 'curator' },
      { text: 'Remembering where you saw that one thing three weeks ago.', icon: '⌘', type: 'tabGoblin' },
      { text: 'Making the online world feel a bit more human.', icon: '☾', type: 'softLaunch' },
    ],
  },
];

function getSharedResult() {
  const result = new URLSearchParams(window.location.search).get('result');
  return Object.hasOwn(archetypes, result) ? result : null;
}

function App() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [resultType, setResultType] = useState(getSharedResult);
  const [copied, setCopied] = useState(false);

  const result = resultType ? archetypes[resultType] : null;
  const progress = ((step + 1) / questions.length) * 100;

  const winner = useMemo(() => {
    const scores = Object.fromEntries(Object.keys(archetypes).map((type) => [type, 0]));
    answers.forEach((type) => {
      scores[type] += 1;
    });
    const highest = Math.max(...Object.values(scores));
    const tied = Object.keys(scores).filter((type) => scores[type] === highest);
    return tied[answers.length % tied.length];
  }, [answers]);

  function chooseAnswer(type) {
    const nextAnswers = [...answers];
    nextAnswers[step] = type;
    setAnswers(nextAnswers);
  }

  function goNext() {
    if (!answers[step]) return;
    if (step === questions.length - 1) {
      setResultType(winner);
      const url = new URL(window.location.href);
      url.searchParams.set('result', winner);
      window.history.replaceState({}, '', url);
      return;
    }
    setStep(step + 1);
  }

  function goBack() {
    if (step > 0) setStep(step - 1);
  }

  function restart() {
    setStep(0);
    setAnswers([]);
    setResultType(null);
    setCopied(false);
    const url = new URL(window.location.href);
    url.searchParams.delete('result');
    window.history.replaceState({}, '', url);
  }

  async function shareResult() {
    const url = new URL(window.location.href);
    url.searchParams.set('result', resultType);
    const shareData = {
      title: 'What’s Your Internet Archetype?',
      text: result.shareLine,
      url: url.toString(),
    };

    if (navigator.share) {
      await navigator.share(shareData);
      return;
    }

    await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="./" onClick={restart} aria-label="Internet Archetype home">
          <span className="brand-mark">i.</span>
          <span>internet archetype</span>
        </a>
        <span className="topbar-note"><span className="sparkle">✳</span> A VERY UNOFFICIAL QUIZ</span>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> FIVE QUESTIONS, ONE VIBE</p>
          <h1>What’s your<br /><span>internet archetype?</span></h1>
          <p className="intro">
            A tiny personality quiz for your very specific corner of the internet. No wrong answers.
            Several open tabs, probably.
          </p>
          {!result && (
            <div className="tiny-proof">
              <span className="avatar-stack" aria-hidden="true">
                <i>☻</i><i>✳</i><i>↗</i>
              </span>
              <span>Made for sending to the group chat</span>
            </div>
          )}
        </div>
        <div className="hero-doodle" aria-hidden="true">
          <span className="doodle-sun">✳</span>
          <span className="doodle-scribble">your<br />online<br />self</span>
          <span className="doodle-star star-one">✦</span>
          <span className="doodle-star star-two">✷</span>
          <span className="doodle-circle" />
        </div>
      </section>

      <section className={`quiz-card ${result ? 'result-mode' : ''}`} aria-live="polite">
        {result ? (
          <div className="result-content">
            <div className="result-topline">
              <span className="result-label"><span className="label-dot" /> YOUR INTERNET ARCHETYPE</span>
              <button className="text-button" onClick={restart}>↺ Take it again</button>
            </div>
            <div className={`result-panel ${result.color}`}>
              <div className="result-emoji" aria-hidden="true">{result.emoji}</div>
              <div className="result-copy">
                <p className="result-kicker">OFFICIALLY, ACCORDING TO THIS WEBSITE</p>
                <h2>{result.name}</h2>
                <p className="result-tagline">{result.tagline}</p>
                <p className="result-description">{result.description}</p>
                <div className="result-facts">
                  <div><span>YOUR SUPERPOWER</span><strong>{result.superpower}</strong></div>
                  <div><span>FRIENDLY RIVAL</span><strong>{result.friendlyRival}</strong></div>
                </div>
              </div>
              <span className="panel-sticker" aria-hidden="true">100%<br />vibes</span>
            </div>
            <div className="result-actions">
              <p>Now send this to the person who will absolutely disagree.</p>
              <button className="share-button" onClick={shareResult}>
                <span aria-hidden="true">↗</span> {copied ? 'Copied to clipboard!' : 'Share your result'}
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="quiz-meta">
              <span className="question-count">QUESTION <strong>{String(step + 1).padStart(2, '0')}</strong><span className="count-slash">/</span>{String(questions.length).padStart(2, '0')}</span>
              <span className="no-pressure">Go with your first instinct <span>↴</span></span>
            </div>
            <div
              className="progress-track"
              role="progressbar"
              aria-label="Quiz progress"
              aria-valuenow={step + 1}
              aria-valuemin="1"
              aria-valuemax={questions.length}
            >
              <span style={{ width: `${progress}%` }} />
            </div>
            <h2 className="question-title" key={step}>{questions[step].prompt}</h2>
            <div className="answer-list">
              {questions[step].options.map((option, index) => (
                <button
                  className={`answer-option ${answers[step] === option.type ? 'selected' : ''}`}
                  key={option.text}
                  onClick={() => chooseAnswer(option.type)}
                  aria-pressed={answers[step] === option.type}
                >
                  <span className={`option-icon icon-${index}`} aria-hidden="true">{option.icon}</span>
                  <span>{option.text}</span>
                  <span className="option-arrow" aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
            <div className="quiz-footer">
              <button className="back-button" onClick={goBack} disabled={step === 0}>← Back</button>
              <span className="progress-caption">{step + 1} of {questions.length}</span>
              <button className="next-button" onClick={goNext} disabled={!answers[step]}>
                {step === questions.length - 1 ? 'Reveal my vibe' : 'Next question'} <span aria-hidden="true">→</span>
              </button>
            </div>
          </>
        )}
      </section>

      <footer className="page-footer">
        <span>NO DATA COLLECTED. JUST VIBES.</span>
        <span>BE NICE TO YOUR TABS <span aria-hidden="true">♡</span></span>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
