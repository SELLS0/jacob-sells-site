"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { QrCode, Sparkles, ArrowRight, RotateCcw } from "lucide-react";
import { coastyCharacters, trivia } from "@/data/coastyCharacters";

type Step = "scan" | "character" | "trivia" | "backend";

const baseStats = {
  scans: 482,
  profiles: 210,
  sessions: 87,
  gamesFinished: 340,
  rewardsIssued: 156,
};

const rewardBreakdown = [
  { name: "BOGO", value: 32, color: "#eab308" },
  { name: "Free Drink", value: 28, color: "#f59e0b" },
  { name: "% Off", value: 24, color: "#facc15" },
  { name: "Gift", value: 16, color: "#fde68a" },
];

function StepDots({ step }: { step: Step }) {
  const steps: Step[] = ["scan", "character", "trivia", "backend"];
  return (
    <div className="flex items-center gap-1.5">
      {steps.map((s) => (
        <span
          key={s}
          className={`h-1.5 rounded-full transition-all ${
            s === step ? "w-5 bg-amber-500" : "w-1.5 bg-slate-700"
          }`}
        />
      ))}
    </div>
  );
}

export function CoastyDemo() {
  const [step, setStep] = useState<Step>("scan");
  const [characterId, setCharacterId] = useState<string | null>(null);
  const [triviaIndex, setTriviaIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const character = coastyCharacters.find((c) => c.id === characterId) ?? null;
  const triviaDone = step === "backend";

  const liveStats = useMemo(
    () => ({
      scans: baseStats.scans + 1,
      profiles: baseStats.profiles + (characterId ? 1 : 0),
      sessions: baseStats.sessions + 1,
      gamesFinished: baseStats.gamesFinished + (triviaDone ? 1 : 0),
      rewardsIssued: baseStats.rewardsIssued + (triviaDone ? 1 : 0),
    }),
    [characterId, triviaDone]
  );

  const handleAnswer = (optionIndex: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIndex);
    const correct = optionIndex === trivia[triviaIndex].correctIndex;
    if (correct) setScore((s) => s + 1);
    setTimeout(() => {
      if (triviaIndex + 1 < trivia.length) {
        setTriviaIndex((i) => i + 1);
        setSelectedOption(null);
      } else {
        setStep("backend");
      }
    }, 700);
  };

  const reset = () => {
    setStep("scan");
    setCharacterId(null);
    setTriviaIndex(0);
    setScore(0);
    setSelectedOption(null);
  };

  return (
    <div className="min-h-[440px] bg-slate-950 text-white">
      <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3">
        <StepDots step={step} />
        {step !== "scan" && (
          <button
            onClick={reset}
            className="flex items-center gap-1 text-[11px] text-slate-500 hover:text-slate-300"
          >
            <RotateCcw size={11} />
            Restart
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {step === "scan" && (
          <motion.div
            key="scan"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center px-6 py-10 text-center"
          >
            <div className="flex h-28 w-28 items-center justify-center rounded-2xl border-2 border-dashed border-amber-500/40 bg-slate-900">
              <QrCode size={48} className="text-amber-400" />
            </div>
            <p className="mt-5 text-sm font-semibold">Table 12 · The Anchor Pub</p>
            <p className="mt-1 max-w-[240px] text-xs text-slate-400">
              Guests scan the coaster code to join a live game session, no app
              download required.
            </p>
            <button
              onClick={() => setStep("character")}
              className="mt-6 flex items-center gap-2 rounded-full bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-transform hover:scale-[1.03]"
            >
              Simulate Scan <ArrowRight size={14} />
            </button>
          </motion.div>
        )}

        {step === "character" && (
          <motion.div
            key="character"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="px-5 py-6"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Choose Your Character
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {coastyCharacters.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCharacterId(c.id)}
                  className={`flex flex-col items-center gap-1 rounded-xl border p-2 transition-colors ${
                    characterId === c.id
                      ? "border-amber-500 bg-amber-500/10"
                      : "border-slate-800 hover:border-slate-600"
                  }`}
                >
                  <div className="relative h-14 w-14">
                    <Image src={c.image} alt={c.name} fill sizes="56px" className="object-contain" />
                  </div>
                  <p className="text-[10px] font-medium leading-tight">{c.name}</p>
                </button>
              ))}
            </div>
            <button
              disabled={!characterId}
              onClick={() => setStep("trivia")}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-amber-500 py-2.5 text-sm font-semibold text-slate-950 transition-opacity disabled:opacity-30"
            >
              Play as {character?.name ?? "..."} <ArrowRight size={14} />
            </button>
          </motion.div>
        )}

        {step === "trivia" && (
          <motion.div
            key="trivia"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="px-5 py-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Bar Trivia · {triviaIndex + 1}/{trivia.length}
              </p>
              <p className="text-xs text-amber-400">Score: {score}</p>
            </div>
            <p className="text-base font-medium leading-snug">
              {trivia[triviaIndex].question}
            </p>
            <div className="mt-4 space-y-2">
              {trivia[triviaIndex].options.map((opt, i) => {
                const isCorrect = i === trivia[triviaIndex].correctIndex;
                const isSelected = selectedOption === i;
                const revealed = selectedOption !== null;
                return (
                  <button
                    key={opt}
                    onClick={() => handleAnswer(i)}
                    disabled={revealed}
                    className={`w-full rounded-lg border px-4 py-2.5 text-left text-sm transition-colors ${
                      revealed && isCorrect
                        ? "border-emerald-500 bg-emerald-500/10 text-emerald-400"
                        : revealed && isSelected
                        ? "border-red-500 bg-red-500/10 text-red-400"
                        : "border-slate-800 hover:border-slate-600"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {step === "backend" && (
          <motion.div
            key="backend"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="px-5 py-6"
          >
            <div className="mb-4 flex items-center gap-2">
              <Sparkles size={14} className="text-amber-400" />
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Venue Dashboard — The Anchor Pub
              </p>
            </div>
            <p className="mb-4 text-[11px] text-slate-500">
              You finished with {score}/{trivia.length} correct. Here&rsquo;s what the
              venue owner sees, updated live from your session.
            </p>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {[
                { label: "Scans Today", value: liveStats.scans },
                { label: "Profiles Created", value: liveStats.profiles },
                { label: "Sessions", value: liveStats.sessions },
                { label: "Games Finished", value: liveStats.gamesFinished },
                { label: "Rewards Issued", value: liveStats.rewardsIssued },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-slate-800 bg-slate-900 p-3"
                >
                  <p className="text-lg font-semibold">{stat.value.toLocaleString()}</p>
                  <p className="text-[10px] text-slate-500">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-4 rounded-lg border border-slate-800 bg-slate-900 p-3">
              <div className="h-20 w-20 shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={rewardBreakdown}
                      dataKey="value"
                      innerRadius={22}
                      outerRadius={38}
                      paddingAngle={2}
                      stroke="none"
                    >
                      {rewardBreakdown.map((d, i) => (
                        <Cell key={i} fill={d.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ fontSize: 11, borderRadius: 8 }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-1 flex-wrap gap-x-3 gap-y-1">
                {rewardBreakdown.map((d) => (
                  <span key={d.name} className="flex items-center gap-1 text-[10px] text-slate-400">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: d.color }}
                    />
                    {d.name}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
