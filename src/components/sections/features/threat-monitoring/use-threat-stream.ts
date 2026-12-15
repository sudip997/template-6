"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useReducer } from "react";
import {
  threatData,
  type CountedSeverity,
  type TimedThreatEvent,
} from "@/data/threat-monitoring";

const { initialEvents, stream, rates, counts, tickMs } = threatData;
const VISIBLE = initialEvents.length;

export type LiveEvent = TimedThreatEvent & { key: string };

type StreamState = {
  tick: number;
  events: LiveEvent[];
  rates: number[];
  counts: Record<CountedSeverity, number>;
};

const initialState: StreamState = {
  tick: 0,
  events: initialEvents.map((event) => ({ ...event, key: event.id })),
  rates: rates.initial,
  counts,
};

const pad = (value: number) => String(value).padStart(2, "0");

/** Adds seconds to an "HH:MM:SS" clock string. */
function addSeconds(time: string, seconds: number) {
  const [h, m, s] = time.split(":").map(Number);
  const total = (h * 3600 + m * 60 + s + seconds) % 86400;
  return `${pad(Math.floor(total / 3600))}:${pad(Math.floor((total % 3600) / 60))}:${pad(total % 60)}`;
}

/** Brings in the next event, drops the oldest, and nudges the rate and counts. */
function advance(state: StreamState): StreamState {
  const { gap, ...event } = stream[state.tick % stream.length];

  return {
    tick: state.tick + 1,
    events: [
      {
        ...event,
        time: addSeconds(state.events[0].time, gap),
        key: `${event.id}-${state.tick}`,
      },
      ...state.events,
    ].slice(0, VISIBLE),
    rates: [
      ...state.rates.slice(1),
      rates.stream[state.tick % rates.stream.length],
    ],
    counts:
      event.severity === "info"
        ? state.counts
        : {
            ...state.counts,
            [event.severity]: state.counts[event.severity] + 1,
          },
  };
}

/**
 * Sample data for the live preview. A new event arrives every few seconds
 * while `running` is true. Reduced-motion visitors keep the static first view.
 */
export function useThreatStream(running: boolean) {
  const reduceMotion = useReducedMotion();
  const [state, next] = useReducer(advance, initialState);

  useEffect(() => {
    if (!running || reduceMotion) return;
    const id = setInterval(next, tickMs);
    return () => clearInterval(id);
  }, [running, reduceMotion]);

  return state;
}
