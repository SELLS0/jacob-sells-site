"use client";

import { motion, useDragControls, type PanInfo } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import type { PendingTicket } from "@/data/stratumTickets";
import type { RefObject } from "react";

export function TicketCard({
  ticket,
  dropZoneRef,
  onLogged,
}: {
  ticket: PendingTicket;
  dropZoneRef: RefObject<HTMLDivElement | null>;
  onLogged: (id: string) => void;
}) {
  const controls = useDragControls();

  const handleDragEnd = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const zone = dropZoneRef.current?.getBoundingClientRect();
    if (!zone) return;
    const { x, y } = info.point;
    if (x >= zone.left && x <= zone.right && y >= zone.top && y <= zone.bottom) {
      onLogged(ticket.id);
    }
  };

  return (
    <motion.div
      layout
      drag
      dragControls={controls}
      dragSnapToOrigin
      dragElastic={0.15}
      onDragEnd={handleDragEnd}
      whileDrag={{ scale: 1.04, zIndex: 20, boxShadow: "0 12px 30px rgba(0,0,0,0.18)" }}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.25 }}
      className="cursor-grab select-none rounded-xl border border-slate-700 bg-slate-900 p-4 text-slate-100 shadow-sm active:cursor-grabbing"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <FileText size={13} />
          Ticket #{ticket.ticketNumber}
        </div>
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
            ticket.confidence >= 95
              ? "bg-emerald-500/15 text-emerald-400"
              : "bg-amber-500/15 text-amber-400"
          }`}
        >
          {ticket.confidence}% match
        </span>
      </div>
      <p className="mt-2 text-sm font-semibold">{ticket.material}</p>
      <p className="text-xs text-slate-400">
        {ticket.qty} {ticket.unit} · {ticket.vendor}
      </p>
      <div className="mt-3 flex items-center justify-between border-t border-slate-700 pt-2 text-[11px] text-slate-400">
        <span>
          Job #{ticket.jobNumber} — {ticket.jobName}
        </span>
        <span>{ticket.date}</span>
      </div>
      <button
        onPointerDown={(e) => {
          e.stopPropagation();
        }}
        onClick={() => onLogged(ticket.id)}
        className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-orange-500 py-1.5 text-xs font-medium text-white transition-colors hover:bg-orange-600"
      >
        Add to log <ArrowRight size={12} />
      </button>
    </motion.div>
  );
}
