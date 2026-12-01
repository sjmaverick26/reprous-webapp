"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Flame,
  Gamepad2,
  GripVertical,
  HeartHandshake,
  Lightbulb,
  RotateCcw,
  Shield,
  ShieldCheck,
  Shuffle,
  Sparkles,
  Star,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
} from "lucide-react";

export type PurposeBucketId = "pregnancy" | "sti" | "both";

export interface ContraceptionCard {
  id: string;
  name: string;
  subtitle: string;
  tagline: string;
  clue: string;
  correctBucket: PurposeBucketId;
  explanation: string;
  proTip: string;
  artwork:
    | "external-condom"
    | "iud"
    | "dental-dam"
    | "pill"
    | "internal-condom"
    | "prep"
    | "implant"
    | "dual"
    | "emergency"
    | "hpv";
}

interface PurposeBucket {
  id: PurposeBucketId;
  hotkey: string;
  label: string;
  shortLabel: string;
  subtitle: string;
  accentBg: string;
  accentText: string;
  borderIdle: string;
  borderActive: string;
  surfaceHover: string;
  chipClass: string;
  badgeClass: string;
  icon: "shield" | "heart" | "both";
}

const PURPOSE_BUCKETS: PurposeBucket[] = [
  {
    id: "pregnancy",
    hotkey: "1",
    label: "Pregnancy prevention",
    shortLabel: "Pregnancy only",
    subtitle: "Prevents fertilization or implantation — does not block STIs",
    accentBg: "bg-deep-teal",
    accentText: "text-deep-teal",
    borderIdle: "border-deep-teal/25",
    borderActive: "border-deep-teal bg-light-teal/70 ring-4 ring-light-teal",
    surfaceHover: "hover:border-deep-teal hover:bg-light-teal-light",
    chipClass: "bg-light-teal text-deep-teal border-deep-teal/25",
    badgeClass: "bg-deep-teal text-white",
    icon: "shield",
  },
  {
    id: "sti",
    hotkey: "2",
    label: "STI risk reduction",
    shortLabel: "STI reduction only",
    subtitle: "Lowers infection transmission — does not prevent pregnancy",
    accentBg: "bg-coral",
    accentText: "text-coral-dark",
    borderIdle: "border-coral/40",
    borderActive: "border-coral-dark bg-warm-cream-dark ring-4 ring-coral/30",
    surfaceHover: "hover:border-coral-dark hover:bg-warm-cream",
    chipClass: "bg-warm-cream-dark text-charcoal border-coral/40",
    badgeClass: "bg-coral text-charcoal",
    icon: "heart",
  },
  {
    id: "both",
    hotkey: "3",
    label: "Both",
    shortLabel: "Pregnancy + STIs",
    subtitle: "Protects against unintended pregnancy AND lowers STI risk",
    accentBg: "bg-raspberry",
    accentText: "text-raspberry",
    borderIdle: "border-raspberry/30",
    borderActive: "border-raspberry bg-soft-pink/70 ring-4 ring-soft-pink",
    surfaceHover: "hover:border-raspberry hover:bg-soft-pink-light",
    chipClass: "bg-soft-pink-light text-raspberry-dark border-raspberry/30",
    badgeClass: "bg-raspberry text-white",
    icon: "both",
  },
];

const CONTRACEPTION_DECK: ContraceptionCard[] = [
  {
    id: "external-condom",
    name: "External Condom",
    subtitle: "Latex or Polyisoprene",
    tagline: "Single-use barrier worn over the penis during sex",
    clue: "Creates a non-porous physical barrier that blocks both sperm and fluid exchange.",
    correctBucket: "both",
    explanation:
      "External latex or polyisoprene condoms block sperm from entering the body AND create a physical barrier against fluid-borne STIs including HIV, chlamydia, and gonorrhea.",
    proTip:
      "Heads up: Lambskin (natural membrane) condoms have tiny pores that block sperm but NOT STIs — pick latex, polyisoprene, or polyurethane for dual protection.",
    artwork: "external-condom",
  },
  {
    id: "iud",
    name: "Hormonal or Copper IUD",
    subtitle: "Long-Acting Reversible (LARC)",
    tagline: "Tiny T-shaped device placed in the uterus (3–12 years)",
    clue: "Sits inside the uterus to stop fertilization — leaves vaginal and skin contact uncovered.",
    correctBucket: "pregnancy",
    explanation:
      "IUDs are over 99% effective at preventing pregnancy for years without daily reminders, but because they work inside the uterus, they provide zero barrier against STIs.",
    proTip:
      "Pairing a set-and-forget IUD with condoms gives you the strongest possible dual protection.",
    artwork: "iud",
  },
  {
    id: "dental-dam",
    name: "Dental Dam",
    subtitle: "Oral Barrier Sheet",
    tagline: "Ultra-thin latex or polyurethane sheet used during oral sex",
    clue: "Used for oral-genital or oral-anal contact, not vaginal intercourse.",
    correctBucket: "sti",
    explanation:
      "Dental dams reduce skin-to-skin and fluid transmission of STIs (like herpes, HPV, gonorrhea, and syphilis) during oral sex, and are not used for pregnancy prevention.",
    proTip:
      "Add a drop of water- or silicone-based lube on the side touching the body for extra comfort and sensation.",
    artwork: "dental-dam",
  },
  {
    id: "birth-control-pill",
    name: "Birth Control Pill",
    subtitle: "Daily Oral Hormonal Method",
    tagline: "Taken daily to prevent ovulation and thicken cervical mucus",
    clue: "Works internally through hormones rather than blocking direct bodily fluid contact.",
    correctBucket: "pregnancy",
    explanation:
      "Oral contraceptive pills prevent pregnancy by stopping egg release and thickening cervical mucus, but hormones cannot stop viruses or bacteria that cause STIs.",
    proTip:
      "Setting a daily phone alarm keeps typical effectiveness much closer to its 99% perfect-use rate.",
    artwork: "pill",
  },
  {
    id: "internal-condom",
    name: "Internal Condom (FC2)",
    subtitle: "Soft Nitrile Barrier Pouch",
    tagline: "Flexible pouch placed inside the vagina before sex",
    clue: "Lines the vaginal canal with a synthetic barrier that traps sperm and fluids.",
    correctBucket: "both",
    explanation:
      "Internal condoms are latex-free nitrile barriers that block sperm AND significantly reduce STI and HIV transmission — plus they can be inserted hours ahead of time.",
    proTip:
      "Never wear an internal condom and an external condom at the exact same time; friction between the two can cause tearing.",
    artwork: "internal-condom",
  },
  {
    id: "prep",
    name: "PrEP (HIV Prevention)",
    subtitle: "Daily Pill or Periodic Injection",
    tagline: "Antiretroviral medicine taken by HIV-negative people before exposure",
    clue: "Specifically blocks HIV from establishing an infection in the bloodstream.",
    correctBucket: "sti",
    explanation:
      "PrEP reduces the risk of getting HIV from sex by about 99% when taken as prescribed, making it a breakthrough STI risk-reduction tool — though it does not prevent pregnancy or other STIs.",
    proTip:
      "Youth and adults can access confidential PrEP counseling through Title X clinics and primary care providers.",
    artwork: "prep",
  },
  {
    id: "arm-implant",
    name: "Contraceptive Implant",
    subtitle: "Nexplanon · Matchstick-Sized Rod",
    tagline: "Flexible progestin rod placed under the skin of the upper arm",
    clue: "Releases steady progestin for up to 5 years with >99.9% pregnancy efficacy.",
    correctBucket: "pregnancy",
    explanation:
      "The arm implant is one of the most effective reversible birth control methods available (>99%), working entirely through progestin — it does not protect against STIs.",
    proTip:
      "It is discreet, takes only minutes to place with numbing medicine, and fertility returns rapidly after removal.",
    artwork: "implant",
  },
  {
    id: "dual-method",
    name: "Dual Method Combo",
    subtitle: "IUD / Implant / Pill + Condom",
    tagline: "Combining a high-efficacy pregnancy method with a barrier method",
    clue: "Clinicians call this the gold-standard two-layer safety strategy.",
    correctBucket: "both",
    explanation:
      "Stacking a hormonal or LARC method with a condom delivers >99% pregnancy prevention alongside strong STI risk reduction — covering both bases simultaneously.",
    proTip:
      "If a condom ever slips or breaks, your backup contraceptive method still keeps pregnancy risk near zero.",
    artwork: "dual",
  },
  {
    id: "emergency-contraception",
    name: "Emergency Contraception",
    subtitle: "Plan B (Levonorgestrel) / ella",
    tagline: "Backup pill taken after unprotected sex or a broken condom",
    clue: "Delays or stops ovulation before fertilization can happen — available OTC.",
    correctBucket: "pregnancy",
    explanation:
      "Emergency contraception works by temporarily pausing ovulation to prevent pregnancy after sex. It does not end an existing pregnancy and offers zero protection against STIs.",
    proTip:
      "Anyone of any age can buy Plan B (levonorgestrel) over the counter with no prescription and no ID required.",
    artwork: "emergency",
  },
  {
    id: "hpv-vaccine",
    name: "HPV Vaccine (Gardasil 9)",
    subtitle: "Preventive Immunization",
    tagline: "Routine vaccine series protecting against high-risk HPV strains",
    clue: "Trains the immune system to block the most common sexually transmitted virus.",
    correctBucket: "sti",
    explanation:
      "The HPV vaccine prevents over 90% of HPV-related cancers and most genital warts by blocking high-risk strains of this STI — it has no effect on fertility or pregnancy prevention.",
    proTip:
      "Recommended routinely at ages 11–12 and available for catch-up vaccination through age 26 (and beyond with a clinician).",
    artwork: "hpv",
  },
];

const WIN_HEADLINES = [
  "Spot on!",
  "Nailed it!",
  "Sharp instinct!",
  "Real Talk pro!",
  "Clean match!",
];

interface MatchResult {
  card: ContraceptionCard;
  chosenBucket: PurposeBucketId;
  isCorrect: boolean;
  usedClue: boolean;
  pointsEarned: number;
}

function playFeedbackTone(type: "correct" | "wrong" | "complete", muted: boolean): void {
  if (muted || typeof window === "undefined") return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const playNote = (freq: number, start: number, duration: number, gainPeak: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type === "wrong" ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + duration + 0.02);
    };

    if (type === "correct") {
      playNote(523.25, now, 0.14, 0.08); // C5
      playNote(659.25, now + 0.08, 0.18, 0.09); // E5
      playNote(783.99, now + 0.16, 0.24, 0.08); // G5
    } else if (type === "wrong") {
      playNote(311.13, now, 0.16, 0.06); // Eb4
      playNote(261.63, now + 0.11, 0.22, 0.05); // C4
    } else {
      playNote(523.25, now, 0.14, 0.08);
      playNote(659.25, now + 0.1, 0.14, 0.08);
      playNote(783.99, now + 0.2, 0.16, 0.09);
      playNote(1046.5, now + 0.3, 0.34, 0.1);
    }

    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 900);
  } catch {
    // Audio playback is strictly optional enhancement
  }
}

function shuffleCards(cards: ContraceptionCard[]): ContraceptionCard[] {
  const copy = [...cards];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function MethodArtwork({ type }: { type: ContraceptionCard["artwork"] }) {
  switch (type) {
    case "external-condom":
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <rect x="10" y="10" width="28" height="28" rx="6" fill="#FAF0F2" stroke="#B83F68" strokeWidth="2.5" />
          <circle cx="24" cy="24" r="8" stroke="#B83F68" strokeWidth="2.5" />
          <circle cx="24" cy="24" r="3" fill="#F47A6A" />
        </svg>
      );
    case "iud":
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <path d="M13 15C17 13 31 13 35 15" stroke="#175B5C" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M24 14V33" stroke="#175B5C" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="24" cy="35" r="2.5" stroke="#F47A6A" strokeWidth="2" />
          <path d="M22.5 37.5L20 42M25.5 37.5L28 42" stroke="#175B5C" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "dental-dam":
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <path
            d="M11 16C17 12 31 19 37 15V33C31 37 17 30 11 34V16Z"
            fill="#FFF8F0"
            stroke="#DE5E4D"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M18 22L22 26L30 19" stroke="#175B5C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "pill":
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <rect x="9" y="13" width="30" height="22" rx="5" fill="#EDF8F7" stroke="#175B5C" strokeWidth="2.2" />
          {[16, 24, 32].map((cx) => (
            <React.Fragment key={cx}>
              <circle cx={cx} cy="20" r="2.6" fill="#B83F68" />
              <circle cx={cx} cy="28" r="2.6" fill="#F47A6A" />
            </React.Fragment>
          ))}
        </svg>
      );
    case "internal-condom":
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <ellipse cx="24" cy="14" rx="11" ry="4" fill="#FAF0F2" stroke="#B83F68" strokeWidth="2.4" />
          <path d="M14 15L17 34C17.5 37 20.5 39 24 39C27.5 39 30.5 37 31 34L34 15" stroke="#B83F68" strokeWidth="2.4" />
          <ellipse cx="24" cy="33" rx="5.5" ry="2.5" stroke="#175B5C" strokeWidth="2" />
        </svg>
      );
    case "prep":
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <path
            d="M24 8L37 13V24C37 32 31.4 38 24 41C16.6 38 11 32 11 24V13L24 8Z"
            fill="#FFF8F0"
            stroke="#DE5E4D"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <rect x="18" y="21" width="12" height="6" rx="3" fill="#175B5C" />
          <rect x="24" y="21" width="6" height="6" rx="3" fill="#F47A6A" />
        </svg>
      );
    case "implant":
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <path d="M12 34L36 14" stroke="#175B5C" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M12 34L36 14" stroke="#D8EFED" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 5" />
          <circle cx="36" cy="14" r="3" fill="#F47A6A" />
        </svg>
      );
    case "dual":
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <path
            d="M19 10L29 14V23C29 29 24.8 33.8 19 36C13.2 33.8 9 29 9 23V14L19 10Z"
            fill="#EDF8F7"
            stroke="#175B5C"
            strokeWidth="2.3"
          />
          <path
            d="M29 13L39 17V26C39 32 34.8 36.8 29 39C23.2 36.8 19 32 19 26V17L29 13Z"
            fill="#FAF0F2"
            stroke="#B83F68"
            strokeWidth="2.3"
          />
          <path d="M25 26L28 29L34 22.5" stroke="#B83F68" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "emergency":
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="14" fill="#EDF8F7" stroke="#175B5C" strokeWidth="2.4" />
          <path d="M24 16V24L29.5 27" stroke="#B83F68" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="35" cy="13" r="4.5" fill="#F47A6A" />
        </svg>
      );
    case "hpv":
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none" aria-hidden="true">
          <path d="M16 32L31 17" stroke="#175B5C" strokeWidth="6" strokeLinecap="round" />
          <path d="M31 17L36 12M33 10L38 15" stroke="#DE5E4D" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M12 36L16 32" stroke="#DE5E4D" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M21 21L27 27" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

function BucketIcon({ icon, className }: { icon: PurposeBucket["icon"]; className?: string }) {
  if (icon === "shield") return <Shield className={className} aria-hidden="true" />;
  if (icon === "heart") return <HeartHandshake className={className} aria-hidden="true" />;
  return <ShieldCheck className={className} aria-hidden="true" />;
}

export function ContraceptionMatchGame() {
  const [deck, setDeck] = useState<ContraceptionCard[]>(() => [...CONTRACEPTION_DECK]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);
  const [showClue, setShowClue] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [hoveredBucket, setHoveredBucket] = useState<PurposeBucketId | null>(null);
  const [activeFeedback, setActiveFeedback] = useState<MatchResult | null>(null);
  const [results, setResults] = useState<MatchResult[]>([]);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [soundMuted, setSoundMuted] = useState<boolean>(false);
  const [celebrationPulse, setCelebrationPulse] = useState<number>(0);
  const [isRetryRound, setIsRetryRound] = useState<boolean>(false);

  const nextButtonRef = useRef<HTMLButtonElement>(null);

  const currentCard = deck[currentIndex];
  const totalCards = deck.length;
  const correctCount = results.filter((r) => r.isCorrect).length;
  const missedCards = results.filter((r) => !r.isCorrect).map((r) => r.card);

  const handleChooseBucket = useCallback(
    (bucketId: PurposeBucketId) => {
      if (isFinished || activeFeedback || !currentCard) return;

      const isCorrect = bucketId === currentCard.correctBucket;
      const nextStreak = isCorrect ? streak + 1 : 0;
      const basePoints = showClue ? 75 : 100;
      const streakBonus = isCorrect && nextStreak >= 2 ? (nextStreak - 1) * 25 : 0;
      const pointsEarned = isCorrect ? basePoints + streakBonus : 0;

      const result: MatchResult = {
        card: currentCard,
        chosenBucket: bucketId,
        isCorrect,
        usedClue: showClue,
        pointsEarned,
      };

      setActiveFeedback(result);
      setResults((prev) => [...prev, result]);
      setStreak(nextStreak);
      if (nextStreak > bestStreak) {
        setBestStreak(nextStreak);
      }
      if (isCorrect) {
        setScore((prev) => prev + pointsEarned);
        setCelebrationPulse((p) => p + 1);
        playFeedbackTone("correct", soundMuted);
      } else {
        playFeedbackTone("wrong", soundMuted);
      }
      setIsDragging(false);
      setHoveredBucket(null);
    },
    [activeFeedback, bestStreak, currentCard, isFinished, showClue, soundMuted, streak]
  );

  const handleNextCard = useCallback(() => {
    if (!activeFeedback) return;
    setActiveFeedback(null);
    setShowClue(false);

    if (currentIndex + 1 < totalCards) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsFinished(true);
      playFeedbackTone("complete", soundMuted);
    }
  }, [activeFeedback, currentIndex, soundMuted, totalCards]);

  const handleRestart = (cardsToPlay?: ContraceptionCard[], retryMode = false) => {
    const nextDeck = cardsToPlay ? shuffleCards(cardsToPlay) : shuffleCards(CONTRACEPTION_DECK);
    setDeck(nextDeck);
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setShowClue(false);
    setActiveFeedback(null);
    setResults([]);
    setIsFinished(false);
    setIsDragging(false);
    setHoveredBucket(null);
    setIsRetryRound(retryMode);
  };

  // Keyboard shortcuts: 1, 2, 3 to sort; Enter/Space to advance when feedback is showing
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isFinished) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;

      if (!activeFeedback) {
        if (e.key === "1") {
          e.preventDefault();
          handleChooseBucket("pregnancy");
        } else if (e.key === "2") {
          e.preventDefault();
          handleChooseBucket("sti");
        } else if (e.key === "3") {
          e.preventDefault();
          handleChooseBucket("both");
        }
      } else if ((e.key === "Enter" || e.key === " ") && !(target instanceof HTMLButtonElement)) {
        e.preventDefault();
        handleNextCard();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeFeedback, handleChooseBucket, handleNextCard, isFinished]);

  const accuracy = totalCards > 0 ? Math.round((correctCount / totalCards) * 100) : 0;
  const starCount = accuracy >= 90 ? 3 : accuracy >= 70 ? 2 : 1;
  const rankTitle =
    accuracy === 100
      ? "Dual-Protection Legend"
      : accuracy >= 80
      ? "Real Talk Strategist"
      : accuracy >= 60
      ? "Safer Sex Navigator"
      : "Curious Explorer";

  const bucketMatches = (bucketId: PurposeBucketId) =>
    results.filter((r) => r.card.correctBucket === bucketId);

  return (
    <div className="space-y-6 font-sans">
      {/* Intro Banner */}
      <div className="rounded-2xl bg-light-teal-light border border-light-teal-dark p-4 sm:p-5 flex items-start justify-between gap-4 flex-wrap">
        <div className="flex items-start gap-3 min-w-0">
          <span className="w-10 h-10 rounded-full bg-raspberry text-white flex items-center justify-center shrink-0">
            <Gamepad2 className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="text-xs font-bold uppercase tracking-wider text-raspberry mb-0.5">
              Real Talk Card Match Challenge
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-deep-teal m-0 leading-tight">
              Match the Method to Its Primary Purpose
            </h3>
            <p className="text-sm sm:text-base text-charcoal-light m-0 mt-1 max-w-2xl leading-relaxed">
              Drag each contraception or safer-sex card into its purpose zone — or tap a bucket (keys{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-white border border-deep-teal/20 text-xs font-bold text-deep-teal">
                1
              </kbd>
              ,{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-white border border-deep-teal/20 text-xs font-bold text-deep-teal">
                2
              </kbd>
              ,{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-white border border-deep-teal/20 text-xs font-bold text-deep-teal">
                3
              </kbd>
              ) to build your streak.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSoundMuted((m) => !m)}
          aria-label={soundMuted ? "Unmute game sound effects" : "Mute game sound effects"}
          className="inline-flex items-center gap-2 min-h-10 px-3.5 rounded-full border border-deep-teal/25 bg-white text-deep-teal text-xs sm:text-sm font-semibold hover:bg-light-teal transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-teal focus-visible:ring-offset-2"
        >
          {soundMuted ? (
            <>
              <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Sound Off</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Sound On</span>
            </>
          )}
        </button>
      </div>

      {/* Main Game Board */}
      <div className="rounded-3xl border-2 border-deep-teal/20 bg-white p-5 sm:p-7 shadow-card space-y-6">
        {/* Live Scoreboard HUD */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E1DC]">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-deep-teal text-white text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-coral-light" aria-hidden="true" />
              <span>{score} pts</span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-teal text-deep-teal text-xs font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {correctCount} / {results.length} matched
              </span>
            </span>

            {streak >= 2 && !isFinished && (
              <span
                key={`streak-${celebrationPulse}`}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-coral text-charcoal text-xs font-bold shadow-sm motion-panel"
              >
                <Flame className="w-3.5 h-3.5 text-raspberry-dark fill-raspberry-dark" aria-hidden="true" />
                <span>{streak}x Streak! (+{(streak - 1) * 25} bonus)</span>
              </span>
            )}

            {isRetryRound && !isFinished && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-soft-pink text-raspberry-dark text-xs font-bold">
                <span>Quick Rematch</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs sm:text-sm font-semibold text-charcoal-light">
              {isFinished
                ? `Deck Complete · ${totalCards} Cards`
                : `Card ${currentIndex + 1} of ${totalCards}`}
            </span>
            {!isFinished && results.length > 0 && (
              <button
                type="button"
                onClick={() => handleRestart()}
                className="inline-flex items-center gap-1 text-xs font-semibold text-deep-teal hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-teal rounded-md px-1.5 py-1"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Deck Progress Pills */}
        <div className="flex items-center gap-1.5" aria-label={`Progress: ${results.length} of ${totalCards} cards played`}>
          {deck.map((card, idx) => {
            const done = results[idx];
            const isCurrent = !isFinished && idx === currentIndex;
            return (
              <div
                key={card.id}
                className={`h-2 flex-1 rounded-full transition-all duration-200 ${
                  done
                    ? done.isCorrect
                      ? "bg-deep-teal"
                      : "bg-coral"
                    : isCurrent
                    ? "bg-raspberry scale-y-125"
                    : "bg-warm-cream-dark"
                }`}
              />
            );
          })}
        </div>

        {!isFinished && currentCard ? (
          <div className="space-y-6">
            {/* Active Playing Card Stage */}
            <div className="relative flex flex-col items-center justify-center pt-2 pb-1">
              {/* Visual card stack layers underneath */}
              {totalCards - currentIndex > 2 && (
                <div
                  aria-hidden="true"
                  className="w-[88%] max-w-md h-6 -mb-4 rounded-t-3xl bg-warm-cream-dark border border-[#E5E1DC] translate-y-1 opacity-70"
                />
              )}
              {totalCards - currentIndex > 1 && (
                <div
                  aria-hidden="true"
                  className="w-[94%] max-w-md h-6 -mb-4 rounded-t-3xl bg-light-teal-light border border-deep-teal/15"
                />
              )}

              {/* The Draggable Contraception Card */}
              <div
                key={currentCard.id}
                draggable={!activeFeedback}
                onDragStart={(e) => {
                  e.dataTransfer.setData("text/plain", currentCard.id);
                  e.dataTransfer.effectAllowed = "move";
                  setIsDragging(true);
                }}
                onDragEnd={() => {
                  setIsDragging(false);
                  setHoveredBucket(null);
                }}
                className={`motion-panel relative w-full max-w-lg rounded-3xl border-2 p-6 sm:p-7 text-center transition-all duration-200 select-none ${
                  activeFeedback
                    ? activeFeedback.isCorrect
                      ? "border-deep-teal bg-light-teal-light shadow-md"
                      : "border-coral bg-soft-pink-light shadow-md"
                    : isDragging
                    ? "border-raspberry bg-soft-pink-light/60 scale-[0.98] opacity-75 cursor-grabbing shadow-lg"
                    : "border-deep-teal/30 bg-gradient-to-b from-white via-warm-cream-light to-light-teal-light/40 shadow-card hover:shadow-hover hover:-translate-y-0.5 cursor-grab"
                }`}
              >
                {/* Card top strip */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-deep-teal bg-white/90 border border-deep-teal/15 px-2.5 py-1 rounded-full">
                    {!activeFeedback && (
                      <GripVertical className="w-3.5 h-3.5 text-charcoal-muted" aria-hidden="true" />
                    )}
                    <span>Method Card #{currentIndex + 1}</span>
                  </span>
                  <span className="text-xs font-semibold text-charcoal-light">
                    {currentCard.subtitle}
                  </span>
                </div>

                {/* Emblem artwork */}
                <div className="w-16 h-16 mx-auto mb-3.5 rounded-2xl bg-white border border-[#E5E1DC] shadow-sm flex items-center justify-center">
                  <MethodArtwork type={currentCard.artwork} />
                </div>

                {/* Card Title & Tagline */}
                <h4 className="font-serif text-2xl sm:text-3xl font-normal text-deep-teal m-0 mb-1.5 leading-tight">
                  {currentCard.name}
                </h4>
                <p className="text-sm sm:text-base text-charcoal-light m-0 max-w-md mx-auto leading-relaxed">
                  {currentCard.tagline}
                </p>

                {/* Optional Clue Flipper */}
                {!activeFeedback && (
                  <div className="mt-4 pt-3.5 border-t border-deep-teal/10 flex flex-col items-center">
                    {showClue ? (
                      <div className="motion-panel inline-flex items-start gap-2 text-left bg-warm-cream border border-coral/40 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-charcoal max-w-md">
                        <Lightbulb className="w-4 h-4 text-coral-dark shrink-0 mt-0.5" aria-hidden="true" />
                        <span>
                          <strong className="font-semibold text-deep-teal">Clue:</strong> {currentCard.clue}
                        </span>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowClue(true)}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-deep-teal hover:text-raspberry transition-colors cursor-pointer px-3 py-1 rounded-full hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-teal"
                      >
                        <Lightbulb className="w-4 h-4" aria-hidden="true" />
                        <span>Need a hint? Peek how it works</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Instant Match Feedback Panel OR 3 Drop Buckets */}
            {activeFeedback ? (
              <div
                role="status"
                aria-live="polite"
                className={`motion-panel rounded-2xl border-2 p-5 sm:p-6 space-y-4 ${
                  activeFeedback.isCorrect
                    ? "bg-light-teal-light border-deep-teal"
                    : "bg-soft-pink-light border-coral"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    {activeFeedback.isCorrect ? (
                      <CheckCircle2 className="w-6 h-6 text-deep-teal shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <XCircle className="w-6 h-6 text-raspberry shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <div>
                      <div className="text-base sm:text-lg font-bold text-deep-teal">
                        {activeFeedback.isCorrect
                          ? WIN_HEADLINES[currentIndex % WIN_HEADLINES.length]
                          : "Close one — here’s the Real Talk!"}
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-charcoal-light mt-0.5">
                        Primary purpose:{" "}
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white border border-deep-teal/20 text-deep-teal font-bold">
                          {PURPOSE_BUCKETS.find((b) => b.id === activeFeedback.card.correctBucket)?.label}
                        </span>
                      </div>
                    </div>
                  </div>

                  {activeFeedback.isCorrect && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-deep-teal text-white text-xs font-bold">
                      <Sparkles className="w-3.5 h-3.5 text-coral-light" aria-hidden="true" />
                      <span>+{activeFeedback.pointsEarned} pts</span>
                    </span>
                  )}
                </div>

                <p className="text-sm sm:text-base text-charcoal leading-relaxed m-0">
                  {activeFeedback.card.explanation}
                </p>

                <div className="rounded-xl bg-white/90 border border-[#E5E1DC] p-3.5 text-xs sm:text-sm text-charcoal-light flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-raspberry shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-deep-teal">Good to know:</strong>{" "}
                    {activeFeedback.card.proTip}
                  </span>
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    ref={nextButtonRef}
                    type="button"
                    onClick={handleNextCard}
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-6 rounded-full bg-raspberry text-white text-sm sm:text-base font-semibold hover:bg-raspberry-dark transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-teal focus-visible:ring-offset-2"
                  >
                    <span>
                      {currentIndex + 1 < totalCards ? "Deal Next Card" : "See My Score & Cheat Sheet"}
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="text-center text-xs font-bold uppercase tracking-wider text-charcoal-light">
                  {isDragging
                    ? "Drop the card into its matching primary purpose!"
                    : "Choose or drop into the primary purpose bucket:"}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {PURPOSE_BUCKETS.map((bucket) => {
                    const isHovered = hoveredBucket === bucket.id;
                    const collected = bucketMatches(bucket.id);

                    return (
                      <button
                        key={bucket.id}
                        type="button"
                        onClick={() => handleChooseBucket(bucket.id)}
                        onDragOver={(e) => {
                          e.preventDefault();
                          e.dataTransfer.dropEffect = "move";
                          if (hoveredBucket !== bucket.id) setHoveredBucket(bucket.id);
                        }}
                        onDragLeave={() => {
                          if (hoveredBucket === bucket.id) setHoveredBucket(null);
                        }}
                        onDrop={(e) => {
                          e.preventDefault();
                          handleChooseBucket(bucket.id);
                        }}
                        className={`motion-lift group relative rounded-2xl border-2 border-dashed p-5 text-left flex flex-col justify-between gap-3 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-teal focus-visible:ring-offset-2 ${
                          isHovered
                            ? `${bucket.borderActive} scale-[1.02] border-solid shadow-md`
                            : `bg-white ${bucket.borderIdle} ${bucket.surfaceHover}`
                        }`}
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${bucket.badgeClass}`}
                            >
                              <BucketIcon icon={bucket.icon} className="w-5 h-5" />
                            </span>
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-warm-cream text-xs font-bold text-charcoal-light border border-[#E5E1DC]">
                              {bucket.hotkey}
                            </span>
                          </div>

                          <div>
                            <div className={`text-lg font-bold leading-snug ${bucket.accentText}`}>
                              {bucket.label}
                            </div>
                            <p className="text-xs sm:text-sm text-charcoal-light m-0 mt-1 leading-snug">
                              {bucket.subtitle}
                            </p>
                          </div>
                        </div>

                        {/* Collected mini-chips inside each bucket */}
                        <div className="pt-2.5 border-t border-[#E5E1DC] min-h-[2.25rem] flex flex-wrap items-center gap-1.5">
                          {collected.length === 0 ? (
                            <span className="text-xs text-charcoal-muted italic">
                              Drop or tap to match here
                            </span>
                          ) : (
                            collected.map((item) => (
                              <span
                                key={item.card.id}
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-semibold ${bucket.chipClass}`}
                              >
                                {item.isCorrect ? (
                                  <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
                                ) : (
                                  <Sparkles className="w-3 h-3 shrink-0" aria-hidden="true" />
                                )}
                                <span>{item.card.name}</span>
                              </span>
                            ))
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* End-of-Game Celebration & Visual Cheat Sheet */
          <div className="motion-panel space-y-7">
            <div className="rounded-3xl bg-gradient-to-b from-light-teal-light via-white to-soft-pink-light/60 border border-deep-teal/20 p-6 sm:p-8 text-center space-y-4">
              <div className="flex items-center justify-center gap-2">
                {[1, 2, 3].map((idx) => (
                  <Star
                    key={idx}
                    className={`w-8 h-8 sm:w-9 sm:h-9 transition-all ${
                      idx <= starCount
                        ? "text-coral fill-coral drop-shadow-sm"
                        : "text-[#E5E1DC] fill-warm-cream-dark"
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>

              <div className="w-14 h-14 rounded-2xl bg-deep-teal text-white flex items-center justify-center mx-auto shadow-sm">
                <Trophy className="w-7 h-7 text-coral-light" aria-hidden="true" />
              </div>

              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-raspberry mb-1">
                  Round Complete · {rankTitle}
                </div>
                <h4 className="font-serif text-2xl sm:text-3xl font-normal text-deep-teal m-0">
                  You matched {correctCount} of {totalCards} cards!
                </h4>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-deep-teal/20 text-sm font-bold text-deep-teal">
                  <Sparkles className="w-4 h-4 text-raspberry" aria-hidden="true" />
                  <span>{score} points</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-deep-teal/20 text-sm font-bold text-deep-teal">
                  <CheckCircle2 className="w-4 h-4 text-deep-teal" aria-hidden="true" />
                  <span>{accuracy}% accuracy</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-deep-teal/20 text-sm font-bold text-deep-teal">
                  <Flame className="w-4 h-4 text-coral-dark" aria-hidden="true" />
                  <span>Best streak: {bestStreak}x</span>
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleRestart()}
                  className="inline-flex items-center justify-center gap-2 min-h-11 px-6 rounded-full bg-raspberry text-white text-sm font-semibold hover:bg-raspberry-dark transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-teal focus-visible:ring-offset-2"
                >
                  <Shuffle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Shuffle &amp; Play Again</span>
                </button>

                {missedCards.length > 0 && (
                  <button
                    type="button"
                    onClick={() => handleRestart(missedCards, true)}
                    className="inline-flex items-center justify-center gap-2 min-h-11 px-5 rounded-full border border-deep-teal bg-white text-deep-teal text-sm font-semibold hover:bg-light-teal transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-teal focus-visible:ring-offset-2"
                  >
                    <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      Practice {missedCards.length} Missed {missedCards.length === 1 ? "Card" : "Cards"}
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Completed 3-Column Reference Cheat Sheet */}
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-2 flex-wrap">
                <h5 className="font-serif text-xl sm:text-2xl font-normal text-deep-teal m-0">
                  Your Contraception &amp; Protection Cheat Sheet
                </h5>
                <span className="text-xs sm:text-sm font-semibold text-charcoal-light">
                  Sorted by Primary Purpose
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {PURPOSE_BUCKETS.map((bucket) => {
                  const items = bucketMatches(bucket.id);
                  return (
                    <div
                      key={bucket.id}
                      className="rounded-2xl border border-[#E5E1DC] bg-warm-cream-light p-4 space-y-3"
                    >
                      <div className="flex items-center gap-2.5 pb-2 border-b border-[#E5E1DC]">
                        <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${bucket.badgeClass}`}>
                          <BucketIcon icon={bucket.icon} className="w-4 h-4" />
                        </span>
                        <div>
                          <div className={`text-sm font-bold ${bucket.accentText}`}>{bucket.label}</div>
                          <div className="text-xs text-charcoal-light">{items.length} methods</div>
                        </div>
                      </div>

                      <ul className="m-0 p-0 list-none space-y-2">
                        {items.map((entry) => (
                          <li
                            key={entry.card.id}
                            className="rounded-xl bg-white border border-[#E5E1DC] p-3 text-left"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-semibold text-deep-teal">
                                {entry.card.name}
                              </span>
                              <span
                                className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full ${
                                  entry.isCorrect
                                    ? "bg-light-teal text-deep-teal"
                                    : "bg-soft-pink text-raspberry-dark"
                                }`}
                              >
                                {entry.isCorrect ? "Nailed" : "Learned"}
                              </span>
                            </div>
                            <p className="text-xs text-charcoal-light m-0 mt-1 leading-snug">
                              {entry.card.subtitle}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
