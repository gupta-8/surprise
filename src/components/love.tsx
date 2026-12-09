import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { PawPrint } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { DUP_WORDS, lyricBeatAt, lyricBackgroundAt } from "./lyric-beats";
import type { LoveContent } from "@/lib/love-content";

const LoveContentContext = createContext<LoveContent | null>(null);
function useLoveContent() {
  const content = useContext(LoveContentContext);
  if (!content) throw new Error("Surprise unavailable");
  return content;
}

const pop = {
  initial: { scale: 0.3, opacity: 0, rotate: -8 },
  whileInView: { scale: 1, opacity: 1, rotate: 0 },
  transition: { type: "spring" as const, stiffness: 260, damping: 14 },
  viewport: { once: false, amount: 0.5 },
};

function Clip({ src, className = "" }: { src: string; className?: string }) {
  return <video src={src} autoPlay loop muted playsInline preload="auto" className={`object-cover ${className}`} />;
}

function Typed({ text, className = "" }: { text: string; className?: string }) {
  return (
    <motion.span className={className} initial="h" whileInView="s" viewport={{ amount: 0.6 }} transition={{ staggerChildren: 0.12 }}>
      {text.split("").map((c, i) => (
        <motion.span key={i} variants={{ h: { opacity: 0 }, s: { opacity: 1 } }} transition={{ duration: 0 }}>{c}</motion.span>
      ))}
    </motion.span>
  );
}

function Parallax({ children, className = "", speed = 120 }: { children: ReactNode; className?: string; speed?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  return <div ref={ref} className={className}><motion.div style={{ y }} className="h-full w-full">{children}</motion.div></div>;
}

function XPWindow({ children, title = "", className = "" }: { children: ReactNode; title?: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-t-lg border-2 border-xp-blue bg-cream pixel-shadow ${className}`}>
      <div className="xp-title flex items-center justify-between px-2 py-1 font-silk text-sm text-paper">
        <span>★ {title}</span>
        <span className="flex gap-1">
          {["_", "□", "×"].map((b, i) => (
            <span key={b} className={`grid h-5 w-5 place-items-center rounded-sm border border-paper text-xs ${i === 2 ? "bg-heart" : "bg-xp-blue"}`}>{b}</span>
          ))}
        </span>
      </div>
      {children}
    </div>
  );
}

function PixelHeart({ className = "" }: { className?: string }) {
  const rows = ["01100110", "11111111", "11111111", "11111111", "01111110", "00111100", "00011000"];
  return (
    <svg viewBox="0 0 8 7" className={className} shapeRendering="crispEdges">
      {rows.flatMap((r, y) => r.split("").map((v, x) => (v === "1" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" className="fill-heart" /> : null)))}
      <rect x="1" y="1" width="1" height="1" className="fill-paper" />
    </svg>
  );
}

/** Little round pixel creature from the video's rescue scene. */
function PixelBuddy({ className = "" }: { className?: string }) {
  const rows = ["0011111100", "0111111110", "1111111111", "1101111011", "1100110011", "1111111111", "1111111111", "0111111110", "0011001100", "0011001100"];
  return (
    <svg viewBox="0 0 10 10" className={className} shapeRendering="crispEdges">
      {rows.flatMap((r, y) => r.split("").map((v, x) => (v === "1" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" className="fill-ink" /> : null)))}
      <rect x="2" y="3" width="1" height="1" className="fill-paper" /><rect x="7" y="3" width="1" height="1" className="fill-paper" />
      <rect x="3" y="7" width="1" height="1" className="fill-paper" /><rect x="6" y="7" width="1" height="1" className="fill-paper" />
    </svg>
  );
}

function Bubble({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative whitespace-nowrap rounded-[28px] border-4 border-ink px-6 py-3 font-silk font-bold text-ink pixel-shadow ${className}`}>
      {children}
      <span className="absolute -bottom-4 left-10 h-5 w-5 rotate-45 border-b-4 border-r-4 border-ink bg-inherit" />
    </div>
  );
}

function Sparkles({ n = 14 }: { n?: number }) {
  return (
    <>
      {Array.from({ length: n }).map((_, i) => (
        <motion.span key={i} className="absolute font-pixel text-paper glow-soft" style={{ left: `${(i * 37) % 95}%`, top: `${(i * 53) % 90}%`, fontSize: 10 + (i % 4) * 6 }}
          animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.3, 0.8] }} transition={{ duration: 1.5 + (i % 3), repeat: Infinity, delay: i * 0.2 }}>
          {i % 3 === 0 ? "♥" : "✦"}
        </motion.span>
      ))}
    </>
  );
}

function Cloud({ className = "" }: { className?: string }) {
  return <div className={`pointer-events-none absolute -z-10 h-10 w-36 rounded-full bg-paper shadow-[20px_-14px_0_0_var(--paper),50px_0_0_0_var(--paper)] ${className}`} />;
}

function Flowers() {
  return (
    <>
      <div className="absolute -right-8 -top-8 h-32 w-32 animate-spin-slow bg-cream [clip-path:polygon(50%_0,61%_35%,98%_35%,68%_57%,79%_91%,50%_70%,21%_91%,32%_57%,2%_35%,39%_35%)]" />
      <div className="absolute left-6 top-10 h-16 w-16 animate-spin-slow bg-sun [clip-path:polygon(50%_0,58%_40%,100%_50%,58%_60%,50%_100%,42%_60%,0_50%,42%_40%)]" />
      <div className="absolute bottom-24 right-10 animate-spin-slow font-pixel text-5xl text-lilac">✿</div>
      <div className="absolute bottom-10 left-10 h-20 w-20 animate-spin-slow rounded-full border-[10px] border-dotted border-ink" />
    </>
  );
}

function Ending() {
  const { name: HER_NAME, letter, signature, signatureUrl, footer, media, showProposal: proposalSetting } = useLoveContent();
  const showProposal = proposalSetting !== false;
  const reduceMotion = useReducedMotion();
  const [yes, setYes] = useState(false);
  // The footer appears on the final section: the proposal, or the letter when the proposal is hidden.
  const lastSectionRef = useRef<HTMLElement>(null);
  const [showFooter, setShowFooter] = useState(false);
  useEffect(() => {
    const section = lastSectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      setShowFooter(Boolean(entry?.isIntersecting));
    }, { threshold: 0.5 });
    observer.observe(section);
    return () => observer.disconnect();
  }, [showProposal]);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [tries, setTries] = useState(0);
  const flee = () => {
    setNoPos({ x: (Math.random() - 0.5) * 220, y: (Math.random() - 0.5) * 260 });
    setTries((t) => t + 1);
  };
  const noText = ["no", "are you sure?", "really??", "think again", "pls 🥺", "nope, can't click"][Math.min(tries, 5)];
  return (
    <>
    <section ref={showProposal ? undefined : lastSectionRef} aria-label="Letter" className="scene hearts-bg flex-col px-5 pt-20 pb-16">
      <Sparkles n={20} />
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}
        variants={{ hidden: { opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 18 }, visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.9, ease: "easeOut", staggerChildren: reduceMotion ? 0 : 0.2, delayChildren: reduceMotion ? 0 : 0.25 } } }}
        className="letter-reveal relative z-10 w-full max-w-md">
        <XPWindow title={`for_${HER_NAME.toLowerCase()}.txt`}>
          <div className="space-y-3 p-5 text-2xl leading-tight text-ink">
            {[`Dear ${HER_NAME},`, ...letter].map((text, index) => (
              <motion.p key={index}
                variants={{ hidden: { opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 6 }, visible: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.65, ease: "easeOut" } } }}
                className={index === 0 ? "font-pixel text-sm text-hotpink" : undefined}>{text}</motion.p>
            ))}
            {signature && (
            <motion.p
              variants={{ hidden: { opacity: reduceMotion ? 1 : 0 }, visible: { opacity: 1, transition: { duration: reduceMotion ? 0 : 1 } } }}
              className="letter-signature flex items-center justify-end gap-2 pt-2 text-hotpink">
              <PawPrint aria-hidden className="h-4 w-4" />
              {signatureUrl
                ? <a href={signatureUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-hotpink/40 underline-offset-4">{signature}</a>
                : <span>{signature}</span>}
            </motion.p>
            )}
          </div>
        </XPWindow>
      </motion.div>
    </section>
    {showProposal && (
    <section ref={lastSectionRef} aria-label="Will you be mine" className="scene hearts-bg flex-col justify-start gap-10 px-5 py-20">
      <Sparkles n={20} />
      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-6">
        {yes ? (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex flex-col items-center gap-4">
            <Clip src={media.hug} className="h-48 w-64 rounded-lg border-4 border-ink pixel-shadow" />
            <p className="text-center font-pixel text-xl text-paper glow">YAAAY!!<br />UNTIL THE END</p>
          </motion.div>
        ) : (
          <>
            <motion.h2 {...pop} className="text-center font-pixel text-2xl leading-relaxed text-paper glow sm:text-3xl">Will you be mine?</motion.h2>
            <div className="relative flex h-32 w-full items-center justify-center gap-6">
              <button onClick={() => setYes(true)} className="rounded-xl border-4 border-ink bg-bubble-yellow px-8 py-3 font-pixel text-lg text-ink pixel-shadow transition-transform active:translate-y-1" style={{ transform: `scale(${1 + tries * 0.12})` }}>YES</button>
              <motion.button animate={noPos} transition={{ type: "spring", stiffness: 500, damping: 20 }} onMouseEnter={flee} onTouchStart={(e) => { e.preventDefault(); flee(); }} onClick={flee}
                className="rounded-xl border-4 border-ink bg-bubble-cyan px-5 py-3 font-pixel text-xs text-ink pixel-shadow">{noText}</motion.button>
            </div>
          </>
        )}
      </div>
      {yes && Array.from({ length: 24 }).map((_, i) => (
        <motion.div key={i} className="pointer-events-none absolute bottom-0 w-10" style={{ left: `${(i * 41) % 100}%` }}
          initial={{ y: 0, opacity: 1 }} animate={{ y: -900, opacity: 0, rotate: i * 15 }} transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: i * 0.15 }}>
          <PixelHeart />
        </motion.div>
      ))}
    </section>
    )}
      {showFooter && footer && createPortal(
        <p className="fixed inset-x-5 bottom-[max(12px,env(safe-area-inset-bottom))] z-40 text-center font-silk text-[10px] text-paper/60">
          {footer.url
            ? <a href={footer.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{footer.text}</a>
            : footer.text}
        </p>, document.body)}
    </>
  );
}

// Second in the cut song where each scene starts, in page order. Timed from the sung lyrics (word timestamps).
// The second chorus (bumblebee / fantasy / dup da) repeats the first exactly 16 beats later
// (138 BPM: 16 × 0.4348 s = 6.957 s), so its scenes are placed at the first chorus + 6.957 s.
const SCENE_TIMES = [0, 0.9, 2.6, 4.3, 4.9, 5.7, 6.5, 7.8, 11.3, 13.1, 14.8, 18.3, 22.0, 24.1, 25.1, 27.9, 29.5, 31.2, 32.8, 36.45, 38.15, 39.75, 43.2];

/** Quick eased scroll so scene changes land on the beat instead of drifting like native smooth scroll. */
function glideTo(y: number, ms = 260) {
  const from = window.scrollY, dist = y - from, t0 = performance.now();
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / ms);
    const e = 1 - Math.pow(1 - p, 3);
    window.scrollTo(0, from + dist * e);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function Music() {
  const { name: HER_NAME, media } = useLoveContent();
  const ref = useRef<HTMLAudioElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const a = ref.current; if (!a || !started) return;
    document.documentElement.style.scrollSnapType = "none";
    const secs = () => Array.from(document.querySelectorAll<HTMLElement>("main > section"));
    let current = -1, raf = 0;
    const idxAt = (t: number) => { let i = 0; SCENE_TIMES.forEach((st, k) => { if (t >= st) i = k; }); return i; };
    const tick = () => {
      const list = secs();
      const i = Math.min(idxAt(a.currentTime), list.length - 1);
      if (i !== current) {
        const jump = Math.abs(i - current) > 1;
        current = i;
        const el = list[i];
        if (el) {
          glideTo(el.offsetTop, jump ? 0 : 260);
          el.classList.remove("scene-punch"); void el.offsetWidth; el.classList.add("scene-punch");
          const f = flashRef.current; if (f) { f.classList.remove("scene-flash"); void f.offsetWidth; f.classList.add("scene-flash"); }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // Song drives the page: block her own scrolling until the final scene, unless the song is paused.
    const last = SCENE_TIMES.length - 1;
    const block = (e: Event) => { if (!a.paused && current < last) e.preventDefault(); };
    const keys = (e: KeyboardEvent) => { if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "Home", "End"].includes(e.key)) block(e); };
    window.addEventListener("wheel", block, { passive: false });
    window.addEventListener("touchmove", block, { passive: false });
    window.addEventListener("keydown", keys);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("wheel", block); window.removeEventListener("touchmove", block); window.removeEventListener("keydown", keys); };
  }, [started]);
  const start = () => {
    window.scrollTo(0, 0);
    const a = ref.current;
    if (a) { const seek = () => { a.currentTime = 0; }; if (a.readyState >= 1) seek(); else a.addEventListener("loadedmetadata", seek, { once: true }); }
    a?.play().catch(() => {}); setStarted(true); };
  return (
    <>
      <audio ref={ref} src={media.song} preload="auto" />
      <div ref={flashRef} className="pointer-events-none fixed inset-0 z-30 bg-paper opacity-0" />
      {!started && (
        <button onClick={start} className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 hearts-bg px-6">
          <Sparkles n={18} />
          <PixelHeart className="w-24 animate-floaty" />
          <span className="relative font-pixel text-lg leading-relaxed text-paper glow">for {HER_NAME} ♥</span>
          <span className="relative animate-pulse rounded-xl border-4 border-ink bg-bubble-yellow px-6 py-3 font-pixel text-sm text-ink pixel-shadow">tap to open</span>
        </button>
      )}
    </>
  );
}

/** Reveals children one by one (delays in seconds) each time the scene comes into view. */
function Seq({ items, className = "" }: { items: { d: number; node: ReactNode }[]; className?: string }) {
  return (
    <motion.div className={className} initial="h" whileInView="s" viewport={{ amount: 0.5 }}>
      {items.map((it, k) => (
        <motion.div key={k} variants={{ h: { opacity: 0, scale: 0.4, y: 20 }, s: { opacity: 1, scale: 1, y: 0, transition: { delay: it.d * 1.1, type: "spring", stiffness: 300, damping: 15 } } }}>
          {it.node}
        </motion.div>
      ))}
    </motion.div>
  );
}

function LyricStrip({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`lyric-strip ${className}`}>{children}</span>;
}

function DupDa({ at, end, start = 0 }: { at: number; end: number; start?: number }) {
  const [beat, setBeat] = useState({ i: 0, active: false });
  useEffect(() => {
    const audio = document.querySelector("audio");
    if (!audio) return;
    let raf = 0;
    const tick = () => {
      const elapsed = audio.currentTime - at;
      const next = lyricBeatAt(elapsed);
      const active = audio.currentTime >= at && audio.currentTime < end;
      setBeat((previous) => previous.i === next && previous.active === active ? previous : { i: next, active });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [at, end]);
  return (
    <section data-lyric-beat={beat.i} className={`scene ${lyricBackgroundAt(beat.i, start)}`}>
      <Flowers />
      <div key={`${beat.active}-${beat.i}`} className={beat.active ? "beat-shutter" : ""}>
        <h2 className={`beat-lettering font-pixel text-7xl text-paper glow-soft sm:text-9xl ${beat.active ? "beat-tilt" : ""}`}>{DUP_WORDS[beat.i] ?? ""}</h2>
      </div>
    </section>
  );
}

function Bumblebee({ bg, text = "text-paper" }: { bg: string; text?: string }) {
  return (
    <section className={`scene ${bg} px-4`}>
      <Seq className={`flex flex-col items-center font-pixel leading-none ${text}`} items={[
        { d: 0, node: <span className="text-6xl sm:text-8xl">SWEET</span> },
        { d: 0.5, node: <span className="text-6xl sm:text-8xl">LITTLE</span> },
        { d: 1, node: <span className="mt-2 border-4 border-current px-2 text-3xl sm:text-6xl">BUMBLEBEE</span> },
      ]} />
    </section>
  );
}

export function LovePage({ content }: { content: LoveContent }) {
  const { media } = content;
  return (
    <LoveContentContext.Provider value={content}>
    <main className="font-vt">
      <Music />

      {/* 0:00 kitten in XP window */}
      <section className="scene xp-bg px-5">
        <Cloud className="top-16 animate-drift" />
        <motion.div initial={{ scale: 0.5, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} transition={{ type: "spring", bounce: 0.4 }} className="w-full max-w-xs">
          <XPWindow>
            <div className="flex h-72 items-end justify-center bg-cream"><Clip src={media.kitten} className="h-full w-full mix-blend-multiply" /></div>
          </XPWindow>
        </motion.div>
      </section>

      {/* 0:01 My heart skips a beat */}
      <section className="scene xp-bg px-3">
        <motion.div initial={{ rotate: -14, x: 200 }} whileInView={{ rotate: -6, x: 0 }} transition={{ type: "spring" }} className="w-full max-w-md">
          <XPWindow>
            <Seq className="flex h-64 flex-wrap content-center gap-x-4 bg-cream p-6 font-silk text-5xl font-bold text-ink" items={[
              { d: 0, node: "My" }, { d: 0.35, node: <span className="text-heart">heart</span> }, { d: 0.7, node: "Skips" }, { d: 1.05, node: "a" }, { d: 1.25, node: "beat" },
            ]} />
          </XPWindow>
        </motion.div>
      </section>

      {/* 0:02.5 when you walk in the room */}
      <section className="scene xp-bg px-3">
        <motion.div initial={{ rotate: 10, scale: 0.6 }} whileInView={{ rotate: 4, scale: 1 }} transition={{ type: "spring" }} className="w-full max-w-sm">
          <XPWindow>
            <div className="relative h-80 bg-cream p-7">
              <Seq className="font-silk text-5xl font-bold leading-tight text-ink" items={[
                { d: 0, node: "when" }, { d: 0.3, node: "you walk" }, { d: 0.7, node: "in the room" },
              ]} />
              <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 1.1, type: "spring" }} className="absolute -bottom-3 -right-3 w-36"><PixelHeart className="w-full" /></motion.div>
            </div>
          </XPWindow>
        </motion.div>
      </section>

      {/* 0:04 I GO */}
      <section className="scene bg-heart">
        <motion.h2 initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ type: "spring", stiffness: 500 }} className="flex flex-col items-center gap-5 font-pixel text-paper"><span className="text-4xl sm:text-6xl">I</span><span className="text-7xl sm:text-9xl">GO</span></motion.h2>
      </section>

      {/* 0:04.5 BOOM! cat */}
      <section className="scene flex-col bg-paper">
        <Clip src={media.boom} className="h-80 w-72 animate-shake" />
      </section>

      {/* 0:05 explosion */}
      <section className="scene bg-paper">
        <motion.div initial={{ scale: 0.1, opacity: 1 }} whileInView={{ scale: 4, opacity: 0.9 }} transition={{ duration: 0.8 }}
          className="h-64 w-64 rounded-full bg-[radial-gradient(circle,var(--paper)_20%,var(--sun)_35%,var(--boom)_60%,transparent_72%)] blur-sm" />
        <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }} className="absolute font-pixel text-6xl text-boom">BOOM!</motion.h2>
      </section>

      {/* 0:06 YOU GO ZOOM x3 */}
      <section className="scene flex-col bg-paper">
        <motion.p initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ type: "spring", stiffness: 500 }}
          className="absolute top-20 z-10 font-pixel text-[11vw] leading-tight text-heart sm:text-6xl">YOU GO</motion.p>
        {[0, 1, 2].map((i) => (
          <motion.p key={i} initial={{ y: -200, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ type: "spring", delay: 0.25 + i * 0.3 }}
            className="font-pixel text-[15vw] leading-tight text-ink sm:text-8xl">ZOOM!</motion.p>
        ))}
        <motion.div initial={{ y: 300 }} whileInView={{ y: 0 }} transition={{ delay: 0.3, type: "spring" }} className="absolute flex flex-col items-center">
          <motion.div animate={{ rotate: [45, 45, 30, 45] }} transition={{ repeat: Infinity, duration: 1 }} className="grid h-24 w-24 place-items-center bg-diamond pixel-shadow">
            <span className="-rotate-45 font-pixel text-paper">˘◡˘</span>
          </motion.div>
          <div className="mt-2 h-28 w-16 bg-diamond" />
        </motion.div>
      </section>

      {/* 0:07.5 you're my playboy playtoy lover my friend */}
      <section className="scene hearts-bg px-4">
        <Sparkles />
        <Seq className="relative flex flex-col items-center gap-5" items={[
          { d: 0, node: <Bubble className="rounded-full bg-mint text-2xl">YOU'RE MY</Bubble> },
          { d: 0.5, node: <Bubble className="-rotate-3 bg-bubble-cyan text-2xl">★ PLAYGIRL ☺</Bubble> },
          { d: 1.0, node: <Bubble className="rotate-2 bg-bubble-yellow text-2xl">☻ PLAYTOY</Bubble> },
          { d: 1.6, node: <Bubble className="-rotate-2 bg-bubble-cyan text-3xl">LOVER ♥</Bubble> },
          { d: 2.4, node: <Bubble className="rotate-1 bg-heart text-2xl text-paper"><span className="mr-2 bg-paper px-1 text-base text-ink">MY</span>FRIEND ☹</Bubble> },
        ]} />
      </section>

      {/* 0:10.5 I wanna be with you */}
      <section className="scene flex-col bg-teal">
        <Parallax className="absolute inset-0 opacity-40" speed={80}><div className="h-full w-full bg-[linear-gradient(160deg,transparent_40%,var(--paper)_50%,transparent_60%)]" /></Parallax>
        <p><LyricStrip className="text-3xl text-teal"><Typed text="I WANNA BE WITH" /></LyricStrip></p>
        <motion.p initial={{ opacity: 0, scale: 2 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: 1.4 }} className="mt-3"><LyricStrip className="text-7xl text-teal">YOU</LyricStrip></motion.p>
      </section>

      {/* 0:12 until the end */}
      <section className="scene flex-col bg-[linear-gradient(180deg,var(--teal),var(--sky)_55%,var(--cream)_56%,var(--ink)_70%)]">
        <Seq className="mb-4 text-center font-pixel text-3xl leading-snug text-paper glow-soft" items={[{ d: 0, node: "UNTIL" }, { d: 0.4, node: "THE END" }]} />
        <motion.div initial={{ y: 200, scale: 0.5 }} whileInView={{ y: 0, scale: 1 }} transition={{ type: "spring", bounce: 0.3 }} className="relative">
          <Clip src={media.hug} className="h-52 w-72 rounded-xl border-4 border-ink pixel-shadow" />
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 1.5 }} className="absolute inset-0">
            <Clip src={media.hats} className="h-full w-full rounded-xl border-4 border-ink" />
          </motion.div>
        </motion.div>
      </section>

      {/* 0:14 I give my heart and my soul to you */}
      <section className="scene dots-bg flex-col gap-3">
        <Cloud className="left-4 top-20" /><Cloud className="bottom-28 right-16" />
        <PixelHeart className="w-28 animate-floaty drop-shadow-[0_0_20px_var(--heart)]" />
        <div className="-mt-2 h-10 w-60 rounded-full bg-paper" />
        <Seq className="flex flex-col items-center gap-2 font-pixel text-paper" items={[
          { d: 0, node: <LyricStrip className="text-3xl text-xp-blue">I GIVE MY HEART</LyricStrip> },
          { d: 1, node: <LyricStrip className="text-3xl text-xp-blue">AND MY SOUL TO</LyricStrip> },
          { d: 1.8, node: <div className="flex flex-col items-center"><Clip src={media.cloudcat} className="h-32 w-32 rounded-lg" /><LyricStrip className="text-3xl text-xp-blue">YOUUUUU....</LyricStrip></div> },
        ]} />
        <span className="absolute bottom-10 right-8 animate-floaty font-pixel text-4xl text-sun">♥</span>
      </section>

      {/* 0:17 to make you see it's true */}
      <section className="scene moon-scene flex-col gap-7 px-5">
        <div aria-hidden="true" className="moon-constellation absolute inset-0">
          {["left-8 top-16", "right-12 top-28", "left-14 bottom-24", "right-7 bottom-16"].map((position, i) => <span key={position} className={`absolute font-pixel text-xl ${i % 2 ? "text-candy" : "text-sun"} ${position}`}>✦</span>)}
        </div>
        <p className="relative"><LyricStrip className="-rotate-2 text-3xl text-night"><Typed text="TO MAKE YOU" /></LyricStrip></p>
        <motion.div initial={{ opacity: 0, rotate: -15 }} whileInView={{ opacity: 1, rotate: 0 }} transition={{ duration: 0.55 }} className="relative grid h-56 w-56 shrink-0 place-items-center">
          <svg aria-hidden="true" viewBox="0 0 32 32" shapeRendering="crispEdges" className="absolute inset-0 h-full w-full moon-glow">
            <path className="fill-cream" d="M10 1h12v2h4v3h3v4h2v12h-2v4h-3v3h-4v2H10v-2H6v-3H3v-4H1V10h2V6h3V3h4z" />
            <path className="fill-sun/40" d="M7 7h5v5H7zM22 19h5v5h-5zM9 24h3v3H9zM23 5h3v3h-3z" />
            <path className="fill-paper" d="M9 4h9v1H9zM5 8h2v5H5z" />
          </svg>
          <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.65 }} className="relative font-pixel text-4xl text-ink">SEE</motion.span>
        </motion.div>
        <Seq className="relative text-center" items={[{ d: 1.2, node: <LyricStrip className="rotate-2 text-4xl text-night">IT'S TRUE...</LyricStrip> }]} />
      </section>

      {/* 0:20.5 I'm confused baby */}
      <section className="scene flex-col bg-candy">
        <div className="absolute h-[60vh] w-[80vw] animate-spin-slow bg-cream [clip-path:polygon(50%_0,61%_35%,98%_35%,68%_57%,79%_91%,50%_70%,21%_91%,32%_57%,2%_35%,39%_35%)]" />
        <motion.h2 initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} className="relative font-pixel text-[24vw] leading-none text-ink sm:text-[14vw]">I'M</motion.h2>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 }} className="relative flex flex-col items-center">
          <Clip src={media.stare} className="h-28 w-64 border-4 border-ink" />
          <span className="font-pixel text-3xl text-ink">CONFUSED</span>
          <span className="mt-1 bg-hotpink px-2 font-pixel text-lg text-ink">BABY</span>
        </motion.div>
      </section>

      {/* 0:22 can't you see */}
      <section className="scene bg-cream">
        <Clip src={media.stareFull} className="absolute inset-0 h-full w-full grayscale" />
        <div className="relative flex flex-col justify-between self-stretch py-14 text-center">
          <Seq className="flex justify-center gap-4 font-silk text-5xl text-ink/80" items={[{ d: 0, node: "CAN'T" }, { d: 0.3, node: "YOU" }]} />
          <motion.p initial={{ scale: 4, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} transition={{ type: "spring", delay: 0.6 }} className="font-pixel text-7xl text-paper glow-soft">SEE</motion.p>
        </div>
      </section>

      {/* 0:23.5 please come rescue me */}
      <section className="scene bg-[linear-gradient(180deg,var(--baby),var(--sky))]">
        <Cloud className="left-6 top-14 animate-drift" />
        <Cloud className="right-10 bottom-20 scale-75" />
        <div className="relative h-[520px] w-full max-w-sm">
          <motion.div initial={{ x: -40, scale: 0.3, rotate: -20, opacity: 0 }} viewport={{ once: false }} whileInView={{ x: 0, scale: 1, rotate: -12, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 14 }} className="absolute left-2 top-24">
            <Bubble className="bg-paper text-base">PLEASE</Bubble>
          </motion.div>
          <motion.div initial={{ x: 40, scale: 0.3, rotate: 20, opacity: 0 }} whileInView={{ x: 0, scale: 1, rotate: 8, opacity: 1 }} transition={{ delay: 0.45, type: "spring", stiffness: 260, damping: 14 }} className="absolute right-2 top-40">
            <Bubble className="bg-paper text-base">COME</Bubble>
          </motion.div>
          <motion.div initial={{ scale: 0, y: 40 }} whileInView={{ scale: 1, y: 0 }} transition={{ delay: 0.9, type: "spring", stiffness: 320, damping: 12 }} className="absolute inset-x-0 top-60 flex justify-center">
            <Bubble className="bg-paper text-3xl">RESCUE</Bubble>
          </motion.div>
          <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 1.6, type: "spring", stiffness: 400, damping: 10 }} className="absolute right-8 top-[330px]">
            <Bubble className="bg-bubble-yellow text-xl">ME!</Bubble>
          </motion.div>
          <motion.div initial={{ y: 200 }} whileInView={{ y: 0 }} transition={{ delay: 0.2, type: "spring", bounce: 0.4 }} className="absolute inset-x-0 bottom-0 flex justify-center">
            <motion.div animate={{ y: [0, -14, 0], rotate: [-4, 4, -4] }} transition={{ repeat: Infinity, duration: 0.9, ease: "easeInOut" }}>
              <PixelBuddy className="w-28 drop-shadow-[4px_4px_0_var(--paper)]" />
            </motion.div>
          </motion.div>
          <Sparkles n={8} />
        </div>
      </section>

      {/* 0:25.5 dance break */}
      <section className="scene flex-col bg-lilac/50">
        <motion.p initial={{ x: -300 }} whileInView={{ x: 0 }} className="font-pixel text-6xl text-ink sm:text-8xl">DANCE</motion.p>
        <Clip src={media.dance} className="h-64 w-72 mix-blend-multiply" />
        <motion.p initial={{ x: 300 }} whileInView={{ x: 0 }} className="font-pixel text-6xl text-ink sm:text-8xl">BREAK</motion.p>
      </section>

      {/* 0:27 sweet little bumblebee */}
      <Bumblebee bg="bg-lemon" />

      {/* 0:28.5 I know what you want from me */}
      <section className="scene dots-bg flex-col gap-3">
        <Cloud className="right-6 top-8" />
        <Clip src={media.know} className="h-28 w-72 border-4 border-xp-blue" />
        <Seq className="flex flex-col items-center gap-2 text-xp-blue" items={[
          { d: 0, node: <LyricStrip className="text-6xl">I KNOW</LyricStrip> },
          { d: 0.5, node: <LyricStrip className="text-4xl">WHAT YOU WANT</LyricStrip> },
          { d: 1.0, node: <LyricStrip className="text-3xl">FROM ME</LyricStrip> },
          { d: 1.3, node: <XPWindow className="w-40"><Clip src={media.win} className="h-48 w-full" /></XPWindow> },
        ]} />
      </section>

      {/* 0:30 dup da da i dup da */}
      <DupDa at={32.8} end={36.45} />

      {/* 0:33 sweet little bumblebee */}
      <Bumblebee bg="bg-candy" />

      {/* 0:34.5 more than just a fantasy */}
      <section className="scene hearts-bg px-4">
        <Sparkles />
        <Seq className="flex w-full max-w-md flex-col items-center gap-6" items={[
          { d: 0, node: <Bubble className="bg-paper text-center text-3xl">MORE THAN<br />JUST A</Bubble> },
          { d: 0.9, node: <Bubble className="rounded-full bg-mint text-3xl">FANTASY</Bubble> },
        ]} />
        <span className="absolute bottom-10 left-6 font-pixel text-5xl text-bubble-yellow">☺</span>
      </section>

      {/* 0:36.5 i dup da dup dup da */}
      <DupDa at={39.75} end={43.2} start={3} />

      <Ending />
    </main>
    </LoveContentContext.Provider>
  );
}
