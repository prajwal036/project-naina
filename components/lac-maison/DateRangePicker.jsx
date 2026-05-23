"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/* ─── helpers ─────────────────────────────────────── */
const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function startOfDay(d) {
  const c = new Date(d);
  c.setHours(0, 0, 0, 0);
  return c;
}

function sameDay(a, b) {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isBefore(a, b) {
  return startOfDay(a) < startOfDay(b);
}

/** Returns first day of given month (year,month 0-indexed) */
function firstOfMonth(year, month) {
  return new Date(year, month, 1);
}

/** All calendar cells for a given month (including overflow days) */
function buildCalendarCells(year, month) {
  const first = firstOfMonth(year, month);
  const startWeekday = first.getDay(); // 0=Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();

  const cells = [];

  // Prefix: previous month overflow
  for (let i = startWeekday - 1; i >= 0; i--) {
    cells.push({
      date: new Date(year, month - 1, prevMonthDays - i),
      overflow: true,
    });
  }

  // Current month
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ date: new Date(year, month, d), overflow: false });
  }

  // Suffix: next month overflow (fill to complete weeks)
  const remaining = 7 - (cells.length % 7);
  if (remaining < 7) {
    for (let d = 1; d <= remaining; d++) {
      cells.push({ date: new Date(year, month + 1, d), overflow: true });
    }
  }

  return cells;
}

/* ─── DateRangePicker ─────────────────────────────── */
/**
 * Props:
 *   startDate: Date | null
 *   endDate:   Date | null
 *   onChange:  ({ start, end }) => void
 *   onClose:   () => void
 *   open:      boolean
 */
export default function DateRangePicker({ startDate, endDate, onChange, onClose, open }) {
  const today = startOfDay(new Date());

  // Left calendar = current month, right = next month
  const [leftYear, setLeftYear] = useState(today.getFullYear());
  const [leftMonth, setLeftMonth] = useState(today.getMonth());

  const [hovered, setHovered] = useState(null);
  const [selecting, setSelecting] = useState(!startDate && !endDate ? "start" : null);

  const containerRef = useRef(null);

  // Derived right calendar
  const rightMonth = (leftMonth + 1) % 12;
  const rightYear = leftMonth === 11 ? leftYear + 1 : leftYear;

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    function handler(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open, onClose]);

  // Reset selecting state when opened fresh
  useEffect(() => {
    if (open) {
      if (!startDate && !endDate) setSelecting("start");
      else setSelecting(null);
    }
  }, [open]);

  function prevMonth() {
    if (leftMonth === 0) {
      setLeftMonth(11);
      setLeftYear((y) => y - 1);
    } else {
      setLeftMonth((m) => m - 1);
    }
  }

  function nextMonth() {
    if (leftMonth === 11) {
      setLeftMonth(0);
      setLeftYear((y) => y + 1);
    } else {
      setLeftMonth((m) => m + 1);
    }
  }

  function handleDayClick(date) {
    if (isBefore(date, today)) return; // past dates disabled

    if (selecting === "start" || (!startDate && !endDate)) {
      onChange({ start: date, end: null });
      setSelecting("end");
    } else if (selecting === "end") {
      if (isBefore(date, startDate)) {
        // Clicked before start — reset
        onChange({ start: date, end: null });
        setSelecting("end");
      } else if (sameDay(date, startDate)) {
        // Same day as start — treat as new start
        onChange({ start: date, end: null });
        setSelecting("end");
      } else {
        onChange({ start: startDate, end: date });
        setSelecting(null);
        // slight delay to let user see selection then close
        setTimeout(() => onClose(), 300);
      }
    } else {
      // Already have both — clicking again restarts
      onChange({ start: date, end: null });
      setSelecting("end");
    }
  }

  function getDayState(date) {
    const isPast = isBefore(date, today);
    const isStart = sameDay(date, startDate);
    const isEnd = sameDay(date, endDate);
    const isToday = sameDay(date, today);

    let isInRange = false;
    let isHoverRange = false;

    if (startDate && endDate) {
      isInRange =
        !isBefore(date, startDate) && isBefore(date, endDate);
    } else if (startDate && hovered && selecting === "end") {
      const effectiveEnd = isBefore(hovered, startDate) ? startDate : hovered;
      isHoverRange =
        !isBefore(date, startDate) && isBefore(date, effectiveEnd);
    }

    return { isPast, isStart, isEnd, isInRange, isHoverRange, isToday };
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: -12, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.97 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="datepicker-container"
        >
          {/* Header row */}
          <div className="datepicker-header">
            <button
              onClick={prevMonth}
              className="datepicker-nav-btn"
              aria-label="Previous month"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="datepicker-months-row">
              <MonthCalendar
                year={leftYear}
                month={leftMonth}
                getDayState={getDayState}
                onDayClick={handleDayClick}
                onDayHover={setHovered}
                today={today}
              />
              <div className="datepicker-divider" />
              <MonthCalendar
                year={rightYear}
                month={rightMonth}
                getDayState={getDayState}
                onDayClick={handleDayClick}
                onDayHover={setHovered}
                today={today}
              />
            </div>

            <button
              onClick={nextMonth}
              className="datepicker-nav-btn"
              aria-label="Next month"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Footer hint */}
          <div className="datepicker-footer">
            {selecting === "start" && (
              <span>Select your <strong>check-in</strong> date</span>
            )}
            {selecting === "end" && (
              <span>Now select your <strong>check-out</strong> date</span>
            )}
            {!selecting && startDate && endDate && (
              <button
                className="datepicker-clear-btn"
                onClick={() => {
                  onChange({ start: null, end: null });
                  setSelecting("start");
                }}
              >
                <X size={13} /> Clear dates
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── MonthCalendar ───────────────────────────────── */
function MonthCalendar({ year, month, getDayState, onDayClick, onDayHover, today }) {
  const cells = buildCalendarCells(year, month);

  return (
    <div className="month-calendar">
      <p className="month-title">
        {MONTHS[month]} {year}
      </p>
      <div className="day-header-row">
        {DAYS.map((d) => (
          <span key={d} className="day-header">{d}</span>
        ))}
      </div>
      <div className="days-grid">
        {cells.map((cell, idx) => {
          const { isPast, isStart, isEnd, isInRange, isHoverRange, isToday } =
            getDayState(cell.date);

          const disabled = isPast || cell.overflow;
          const inHighlight = isInRange || isHoverRange;

          let cellClass = "day-cell";
          if (disabled) cellClass += " day-disabled";
          if (isStart) cellClass += " day-start";
          if (isEnd) cellClass += " day-end";
          if (!isStart && !isEnd && inHighlight) cellClass += " day-in-range";
          if (isToday && !isStart && !isEnd) cellClass += " day-today";

          // Range strip background via inline style for reliability
          const rangeColor = "#f4a98a";
          let wrapperBg = "transparent";

          if (isStart && isEnd) {
            wrapperBg = "transparent"; // single day — no strip
          } else if (isStart && inHighlight) {
            wrapperBg = `linear-gradient(to right, transparent 50%, ${rangeColor} 50%)`;
          } else if (isEnd && !isStart) {
            wrapperBg = `linear-gradient(to left, transparent 50%, ${rangeColor} 50%)`;
          } else if (inHighlight) {
            wrapperBg = rangeColor;
          }

          return (
            <div
              key={idx}
              style={{ background: wrapperBg }}
              className="day-cell-wrapper"
            >
              <button
                className={cellClass}
                disabled={disabled}
                onClick={() => !disabled && onDayClick(cell.date)}
                onMouseEnter={() => !disabled && onDayHover(cell.date)}
                onMouseLeave={() => onDayHover(null)}
                aria-label={cell.date.toDateString()}
              >
                {cell.date.getDate()}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
