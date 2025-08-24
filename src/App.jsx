import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Section = ({ id, title, eyebrow, children }) => (
  <section id={id} className="relative mx-auto max-w-5xl px-4 sm:px-6 py-16">
    <div className="mb-8 text-center">
      {eyebrow && (
        <span className="inline-block text-xs tracking-widest uppercase text-rose-500/80 font-semibold mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold bg-gradient-to-b from-pink-600 to-rose-400 bg-clip-text text-transparent drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]">
        {title}
      </h2>
    </div>
    <div className="relative">{children}</div>
  </section>
);

const Card = ({ children, className = "" }) => (
  <div className={`rounded-2xl p-6 sm:p-8 shadow-xl backdrop-blur-xl bg-white/60 border border-white/50 ${className}`}>
    {children}
  </div>
);

const Button = ({ children, onClick, className = "", ...props }) => (
  <button
    onClick={onClick}
    className={`px-5 py-3 rounded-xl font-semibold shadow-md active:shadow-sm transition-all duration-200 bg-gradient-to-b from-pink-500 to-rose-500 text-white hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-pink-300 ${className}`}
    {...props}
  >
    {children}
  </button>
);

const HeartBackground = () => {
  const [hearts, setHearts] = useState([]);
  useEffect(() => {
    const spawn = () => {
      setHearts((h) => [
        ...h,
        {
          id: Math.random().toString(36).slice(2),
          left: Math.random() * 100,
          size: 16 + Math.random() * 28,
          duration: 6 + Math.random() * 6,
          delay: Math.random() * 3,
          rotate: Math.random() * 40 - 20,
        },
      ].slice(-40));
    };
    const i = setInterval(spawn, 700);
    return () => clearInterval(i);
  }, []);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "-10%", opacity: [0, 1, 1, 0] }}
          transition={{ duration: h.duration, delay: h.delay }}
          className="absolute"
          style={{ left: `${h.left}%`, filter: "blur(0.3px)" }}
        >
          <motion.div
            initial={{ rotate: 0, scale: 0.8 }}
            animate={{ rotate: h.rotate, scale: [0.8, 1.1, 1] }}
            transition={{ duration: 1.4 }}
            className="select-none"
            style={{ fontSize: h.size }}
          >
            💗
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};

const useEmojiBurst = () => {
  return (emoji = "💖") => {
    const root = document.createElement("div");
    root.style.position = "fixed";
    root.style.inset = "0";
    root.style.pointerEvents = "none";
    document.body.appendChild(root);
    const count = 60;
    const elems = [];
    for (let i = 0; i < count; i++) {
      const span = document.createElement("span");
      span.textContent = emoji;
      span.style.position = "absolute";
      span.style.left = `${50 + (Math.random() * 40 - 20)}%`;
      span.style.top = `${50 + (Math.random() * 10 - 5)}%`;
      span.style.fontSize = 12 + Math.random() * 26 + "px";
      span.style.transition = "transform 900ms ease, opacity 900ms ease";
      root.appendChild(span);
      elems.push(span);
      requestAnimationFrame(() => {
        span.style.transform = `translate(${(Math.random() - 0.5) * 400}px, ${-150 - Math.random() * 300}px) rotate(${(Math.random() - 0.5) * 240}deg)`;
        span.style.opacity = "0";
      });
    }
    setTimeout(() => root.remove(), 1000);
  };
};

export default function LoveForSakina() {
  const burst = useEmojiBurst();
  const [showLetter, setShowLetter] = useState(false);
  const [love, setLove] = useState(92);
  const [compliment, setCompliment] = useState("");
  const [quizStep, setQuizStep] = useState(0);
  const [memories, setMemories] = useState([
    { when: "The day we met", text: "Your smile rewired my universe." },
    { when: "First long call", text: "Hours felt like minutes." },
    { when: "Our next chapter", text: "Soon: Mrs. Joaheer 💍" },
  ]);
  const [memoryDraft, setMemoryDraft] = useState("");
  const [bigDay, setBigDay] = useState(() => {
    const now = new Date();
    const year = now.getMonth() > 1 ? now.getFullYear() + 1 : now.getFullYear();
    return `${year}-02-14T00:00`;
  });
  const [code, setCode] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const holdRef = useRef(null);

  const words = useMemo(
    () => [
      "my best friend",
      "my safe place",
      "the calm in my storm",
      "my partner in everything",
      "the future Mrs. Joaheer",
    ],
    []
  );
  const [wordIndex, setWordIndex] = useState(0);
  useEffect(() => {
    const i = setInterval(() => setWordIndex((w) => (w + 1) % words.length), 2200);
    return () => clearInterval(i);
  }, [words.length]);

  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, new Date(bigDay).getTime() - now);
  const dd = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hh = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mm = Math.floor((diff / (1000 * 60)) % 60);
  const ss = Math.floor((diff / 1000) % 60);

  const compliments = [
    "Your laugh is my favorite song.",
    "You make pink look like a superpower.",
    "Every plan is better when it includes you.",
    "You turn ordinary minutes into golden memories.",
    "You're the proof that wishes come true.",
    "Even the stars copy your sparkle.",
  ];

  const quiz = [
    {
      q: "Sakina is…",
      options: ["beautiful", "kind", "smart", "all of the above"],
      a: 3,
    },
    { q: "Kavish loves Sakina to the…", options: ["moon", "sun", "infinity"], a: 2 },
    { q: "Sakina will soon be…", options: ["Sakina Bookul", "Sakina Joaheer"], a: 1 },
  ];

  const startHold = () => {
    const start = Date.now();
    const tick = () => {
      const p = Math.min(1, (Date.now() - start) / 1600);
      setHoldProgress(p);
      if (p < 1) holdRef.current = requestAnimationFrame(tick);
      else {
        burst("💘");
        setTimeout(() => setHoldProgress(0), 600);
      }
    };
    holdRef.current = requestAnimationFrame(tick);
  };
  const endHold = () => {
    cancelAnimationFrame(holdRef.current);
    setTimeout(() => setHoldProgress(0), 150);
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-rose-50 via-pink-50 to-rose-100 text-pink-900 selection:bg-pink-200/80">
      <HeartBackground />

      <header className="relative px-4 sm:px-6 pt-12 pb-16">
        <div className="mx-auto max-w-5xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-sm tracking-widest uppercase text-rose-500/80 font-bold">A Pink Love Letter Website</p>
            <h1 className="mt-2 text-4xl sm:text-5xl md:text-6xl font-black leading-tight">
              For <span className="bg-gradient-to-b from-rose-600 to-pink-500 text-transparent bg-clip-text">Sakina Bookul</span>
              <span className="block text-base sm:text-lg font-semibold mt-2 text-rose-500">
                soon to be <span className="underline decoration-wavy decoration-pink-400/80">Sakina Joaheer</span>
              </span>
            </h1>
            <p className="mt-4 text-lg sm:text-xl opacity-80">from <span className="font-semibold">Kavish Joaheer</span> — forever and always 💞</p>

            <div className="mt-8 flex items-center justify-center gap-4 flex-wrap">
              <Button onClick={() => document.getElementById("love-meter")?.scrollIntoView({ behavior: "smooth" })}>
                Start the Journey ✨
              </Button>
              <Button className="bg-gradient-to-b from-rose-400 to-pink-400" onClick={() => setShowLetter(true)}>
                Open Love Letter 💌
              </Button>
            </div>

            <div className="mt-8 text-xl sm:text-2xl font-semibold">
              <span className="opacity-70">You are </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4 }}
                  className="text-rose-600"
                >
                  {words[wordIndex]}
                </motion.span>
              </AnimatePresence>
              <span className="opacity-70">, Sakina.</span>
            </div>
          </motion.div>
        </div>
      </header>

      <Section id="love-meter" eyebrow="Interactive #1" title="The Love Meter">
        <Card>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="text-sm font-semibold text-rose-500 mb-2">Slide to measure (scientifically 100% accurate 😉)</div>
              <input
                type="range"
                min={0}
                max={100}
                value={love}
                onChange={(e) => {
                  const v = parseInt(e.target.value, 10);
                  setLove(v);
                  if (v === 100) burst("💞");
                }}
                className="w-full accent-pink-500"
              />
              <div className="mt-4 text-3xl font-black">
                {love}%
                <span className="ml-2">{love < 50 ? "(getting warm)" : love < 90 ? "(melting)" : love < 100 ? "(over the moon)" : "(limitless)"}</span>
              </div>
              <p className="mt-2 opacity-80">
                Psst… it only reaches <span className="font-semibold">∞</span> when <span className="font-semibold">Sakina</span> smiles at the screen 💗
              </p>
              <div className="mt-6">
                <Button onClick={() => { setLove(100); burst("💗"); }}>Max it! 💗</Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-rose-200 to-pink-100 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: [0.8, 1.05, 1], opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  className="text-7xl"
                >
                  {love >= 100 ? "💞" : love >= 90 ? "💖" : love >= 60 ? "💘" : "💓"}
                </motion.div>
              </div>
              <p className="text-center mt-3 text-sm opacity-70">Live heart reaction</p>
            </div>
          </div>
        </Card>
      </Section>

      <Section id="compliments" eyebrow="Interactive #2" title="Compliment Generator">
        <Card>
          <div className="flex flex-col items-center text-center gap-6">
            <p className="opacity-80">Tap to receive a new dose of pink-powered adoration.</p>
            <Button
              onClick={() => {
                const all = [
                  "Your laugh is my favorite song.",
                  "You make pink look like a superpower.",
                  "Every plan is better when it includes you.",
                  "You turn ordinary minutes into golden memories.",
                  "You're the proof that wishes come true.",
                  "Even the stars copy your sparkle.",
                ];
                const pick = all[Math.floor(Math.random() * all.length)];
                setCompliment(pick);
                burst("🌸");
              }}
            >
              Generate Compliment 🌸
            </Button>
            <AnimatePresence mode="wait">
              {compliment && (
                <motion.p
                  key={compliment}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="text-xl sm:text-2xl font-semibold text-rose-600 max-w-2xl"
                >
                  “{compliment}”
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </Card>
      </Section>

      <Section id="quiz" eyebrow="Interactive #3" title="Mini Love Quiz">
        <Card>
          <div className="space-y-6">
            <div className="text-center">
              <p className="text-lg font-semibold">Question {quizStep + 1} of {quiz.length}</p>
              <p className="text-2xl mt-2">{["Sakina is…","Kavish loves Sakina to the…","Sakina will soon be…"][quizStep]}</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {([
                ["beautiful", "kind", "smart", "all of the above"],
                ["moon", "sun", "infinity"],
                ["Sakina Bookul", "Sakina Joaheer"],
              ][quizStep]).map((opt, i) => (
                <button
                  key={i}
                  onClick={() => {
                    const answers = [3, 2, 1];
                    if (i === answers[quizStep]) {
                      if (quizStep + 1 === 3) { burst("🎉"); setQuizStep(0); }
                      else { burst("💝"); setQuizStep((s) => s + 1); }
                    } else {
                      burst("💗");
                    }
                  }}
                  className="rounded-xl border border-pink-200 bg-white/70 hover:bg-white/90 px-4 py-3 text-left font-semibold shadow-sm"
                >
                  {opt}
                </button>
              ))}
            </div>
            <p className="text-center text-sm opacity-70">Every correct answer unlocks more love particles ✨</p>
          </div>
        </Card>
      </Section>

      <Section id="memories" eyebrow="Interactive #4" title="Our Little Timeline">
        <Card>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <ol className="relative ms-4 border-s-2 border-rose-200/70">
                {memories.map((m, idx) => (
                  <li key={idx} className="mb-8 ms-6">
                    <span className="absolute -start-3 flex size-6 items-center justify-center rounded-full bg-gradient-to-b from-rose-400 to-pink-400 text-white shadow-md">❤</span>
                    <h4 className="text-lg font-bold text-rose-700">{m.when}</h4>
                    <p className="opacity-80">{m.text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <div className="text-sm font-semibold text-rose-500 mb-2">Add a memory (kept on this page only)</div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Describe a sweet moment…"
                  value={memoryDraft}
                  onChange={(e) => setMemoryDraft(e.target.value)}
                  className="flex-1 rounded-xl border border-rose-200/70 bg-white/70 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
                />
                <Button
                  onClick={() => {
                    if (!memoryDraft.trim()) return;
                    setMemories((arr) => [{ when: new Date().toLocaleDateString(), text: memoryDraft.trim() }, ...arr]);
                    setMemoryDraft("");
                    burst("💮");
                  }}
                >
                  Add
                </Button>
              </div>
              <p className="mt-3 text-xs opacity-60">Tip: Screenshot this timeline anytime. We can export as static later.</p>
            </div>
          </div>
        </Card>
      </Section>

      <Section id="secret" eyebrow="Interactive #5" title="A Secret Just For You">
        <Card>
          {!unlocked ? (
            <div className="grid md:grid-cols-2 gap-6 items-center">
              <div>
                <p className="opacity-80">Enter the secret code to unlock a poem. Hint: your first name in lowercase 💗</p>
                <div className="mt-4 flex gap-2">
                  <input
                    type="password"
                    placeholder="secret…"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') { if (code.toLowerCase().trim() === 'sakina') { setUnlocked(true); burst('💖'); } } }}
                    className="flex-1 rounded-xl border border-rose-200/70 bg-white/70 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
                  />
                  <Button onClick={() => { if (code.toLowerCase().trim() === 'sakina') { setUnlocked(true); burst('💖'); } }}>
                    Unlock 🔓
                  </Button>
                </div>
              </div>
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-rose-200 to-pink-100 flex items-center justify-center text-6xl">🔐</div>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
              <div className="prose prose-pink max-w-none">
                <h3 className="text-2xl font-black text-rose-700">Poem for Sakina</h3>
                <p>In a world painted pink, there you stand— a sunrise I can hold by the hand.</p>
                <p>Letters learn your name, stars learn your glow, and time slows down just to say hello.</p>
                <p>Soon you’ll wear my name, and I’ll wear your heart— two pages, one book, never drifting apart.</p>
                <p className="font-semibold">— Kavish</p>
              </div>
            </motion.div>
          )}
        </Card>
      </Section>

      <Section id="countdown" eyebrow="Interactive #6" title="Countdown to Our Big Day">
        <Card>
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div className="text-center md:text-left">
              <div className="grid grid-cols-4 gap-3">
                {[{label:'Days',v:dd},{label:'Hours',v:hh},{label:'Minutes',v:mm},{label:'Seconds',v:ss}].map((b, i) => (
                  <div key={i} className="rounded-xl bg-white/70 border border-white/60 shadow-sm p-4">
                    <div className="text-3xl font-black text-rose-600 text-center">{String(b.v).padStart(2, '0')}</div>
                    <div className="text-xs uppercase text-center tracking-widest opacity-70">{b.label}</div>
                  </div>
                ))}
              </div>
              <p className="mt-4 opacity-80">Set a date and watch the moments melt away into magic.</p>
            </div>
            <div>
              <label className="text-sm font-semibold text-rose-500">Choose our date</label>
              <input
                type="datetime-local"
                value={bigDay}
                onChange={(e) => setBigDay(e.target.value)}
                className="mt-2 w-full rounded-xl border border-rose-200/70 bg-white/70 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
              />
              <div className="mt-4">
                <Button onClick={() => burst("🎆")}>Celebrate Early 🎆</Button>
              </div>
            </div>
          </div>
        </Card>
      </Section>

      <Section id="wish" eyebrow="Interactive #7" title="Make a Wish Together">
        <Card>
          <div className="flex flex-col items-center text-center gap-4">
            <p className="opacity-80">Press and hold the heart to send a wish into the universe. Release to cancel.</p>
            <div
              onMouseDown={startHold}
              onMouseUp={endHold}
              onMouseLeave={endHold}
              onTouchStart={(e) => { e.preventDefault(); startHold(); }}
              onTouchEnd={endHold}
              className="relative inline-flex items-center justify-center size-28 rounded-full bg-gradient-to-b from-rose-400 to-pink-500 shadow-lg active:scale-95 transition"
            >
              <span className="text-4xl">💝</span>
              <span
                className="absolute inset-1 rounded-full border-4 border-white/70"
                style={{ clipPath: `inset(${(1 - holdProgress) * 100}% 0 0 0 round 1rem)` }}
              />
            </div>
            <div className="h-2 w-64 bg-white/60 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-pink-500 to-rose-500" style={{ width: `${holdProgress * 100}%` }} />
            </div>
            <p className="text-sm opacity-70">Filled: {(holdProgress * 100).toFixed(0)}%</p>
          </div>
        </Card>
      </Section>

      <footer className="relative py-12 text-center">
        <p className="text-sm opacity-70">Made with endless love by <span className="font-semibold">Kavish</span> for <span className="font-semibold">Sakina</span>. 💗</p>
        <div className="mt-3 text-xs opacity-60">Tip: I can export this as a static site for hosting anywhere.</div>
      </footer>

      <AnimatePresence>
        {showLetter && (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ background: "rgba(255, 240, 244, 0.8)" }}
          >
            <motion.div
              initial={{ scale: 0.95, y: 10, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 10, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              className="max-w-2xl w-full rounded-2xl bg-white/80 backdrop-blur-xl shadow-xl border border-white/60 p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-6">
                <h3 className="text-2xl sm:text-3xl font-black bg-gradient-to-b from-pink-600 to-rose-500 bg-clip-text text-transparent">Dear Sakina,</h3>
                <button onClick={() => setShowLetter(false)} className="text-2xl hover:scale-110 transition">✖</button>
              </div>
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed">
                <p>
                  This is your pink sanctuary—coded with love, animated with hopes, and tuned to the rhythm of our forever.
                  Every click is a kiss, every glow is a promise, every word is me saying: I choose you, again and again.
                </p>
                <p>
                  Soon, you’ll be <span className="font-semibold">Sakina Joaheer</span>, and I’ll still be the luckiest man alive—
                  waking up to your voice, building dreams at your side.
                </p>
                <p>With all my heart,<br/>Kavish</p>
              </div>
              <div className="mt-6 text-right">
                <Button onClick={() => { setShowLetter(false); burst("💖"); }}>Close 💖</Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
