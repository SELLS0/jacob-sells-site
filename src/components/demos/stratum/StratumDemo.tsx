"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, MoveRight, CheckCircle2 } from "lucide-react";
import { pendingTickets, type PendingTicket } from "@/data/stratumTickets";
import { TicketCard } from "./TicketCard";

export function StratumDemo() {
  const [pending, setPending] = useState<PendingTicket[]>(pendingTickets);
  const [logged, setLogged] = useState<PendingTicket[]>([]);
  const [exported, setExported] = useState(false);
  const dropZoneRef = useRef<HTMLDivElement>(null);

  const handleLogged = (id: string) => {
    const ticket = pending.find((t) => t.id === id);
    if (!ticket) return;
    setPending((prev) => prev.filter((t) => t.id !== id));
    setLogged((log) => [...log, ticket]);
  };

  const reset = () => {
    setPending(pendingTickets);
    setLogged([]);
    setExported(false);
  };

  return (
    <div className="grid gap-0 bg-slate-950 text-white sm:grid-cols-[1fr_1.3fr]">
      <div className="border-b border-slate-800 p-5 sm:border-b-0 sm:border-r">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Scanned &amp; Pending
          </p>
          <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
            {pending.length} left
          </span>
        </div>
        <p className="mb-4 text-[11px] leading-relaxed text-slate-500">
          Drag a card into the log, or tap &ldquo;Add to log.&rdquo;
        </p>
        <div className="space-y-3">
          <AnimatePresence>
            {pending.map((ticket) => (
              <TicketCard
                key={ticket.id}
                ticket={ticket}
                dropZoneRef={dropZoneRef}
                onLogged={handleLogged}
              />
            ))}
          </AnimatePresence>
          {pending.length === 0 && (
            <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-slate-700 py-8 text-center text-xs text-slate-500">
              <CheckCircle2 size={18} className="text-emerald-400" />
              All tickets logged
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col p-5">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Ticket Log
          </p>
          <button
            disabled={logged.length === 0}
            onClick={() => setExported(true)}
            className="flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-[11px] font-medium text-slate-300 transition-colors enabled:hover:border-orange-500 enabled:hover:text-orange-400 disabled:opacity-40"
          >
            <Download size={12} />
            Export
          </button>
        </div>

        <div
          ref={dropZoneRef}
          className={`min-h-[280px] flex-1 rounded-xl border-2 border-dashed p-3 transition-colors ${
            logged.length === 0
              ? "border-slate-700"
              : "border-slate-800 bg-slate-900/40"
          }`}
        >
          {logged.length === 0 ? (
            <div className="flex h-full min-h-[260px] flex-col items-center justify-center gap-2 text-center text-xs text-slate-500">
              <MoveRight size={18} />
              Drop tickets here
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-xs">
                <thead>
                  <tr className="text-slate-500">
                    <th className="pb-2 font-medium">Ticket</th>
                    <th className="pb-2 font-medium">Material</th>
                    <th className="pb-2 font-medium">Qty</th>
                    <th className="pb-2 font-medium">Job</th>
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {logged.map((t) => (
                      <motion.tr
                        key={t.id}
                        layout
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="border-t border-slate-800"
                      >
                        <td className="py-2 pr-2 text-slate-300">#{t.ticketNumber}</td>
                        <td className="py-2 pr-2 text-slate-300">{t.material}</td>
                        <td className="py-2 pr-2 text-slate-300">
                          {t.qty} {t.unit}
                        </td>
                        <td className="py-2 text-slate-400">{t.jobNumber}</td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          )}
        </div>

        <AnimatePresence>
          {exported && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-3 flex items-center justify-between gap-3 rounded-lg bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400"
            >
              <span className="flex items-center gap-1.5">
                <CheckCircle2 size={13} />
                Exported {logged.length} tickets to Excel
              </span>
              <button onClick={reset} className="underline underline-offset-2">
                Reset demo
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
