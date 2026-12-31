"use client";

import { useEffect, useSyncExternalStore } from "react";
import { currentTotals, previewChange, sameTotals, today } from "./calculations";
import { sampleData } from "./sample-data";
import type { ChangeRequest, Data, Totals } from "./types";

export const STORAGE_KEY = "scopeguard:v1";

type Snapshot = Data & { /** Saved data was there, but could not be read. */ unreadable: boolean };
export type NewRequest = Pick<ChangeRequest, "projectId" | "title" | "clientMessage" | "receivedOn" | "scope" | "reason" | "hours" | "cost" | "extraDays">;

const has = (o: unknown, texts: string[], numbers: string[]) => {
  const r = o as Record<string, unknown> | null;
  return !!r && typeof r === "object" && texts.every((k) => typeof r[k] === "string") && numbers.every((k) => Number.isFinite(r[k]));
};

export function isData(value: unknown): value is Data {
  const v = value as Data | null;
  return (
    !!v && Array.isArray(v.projects) && Array.isArray(v.requests) &&
    v.projects.every((p) => has(p, ["id", "name", "client", "agreedDeadline"], ["agreedBudget", "hourlyRate"]) && Array.isArray(p.deliverables) && Array.isArray(p.exclusions)) &&
    v.requests.every((r) => has(r, ["id", "projectId", "title", "clientMessage", "receivedOn", "reason", "status", "scope"], ["cost", "extraDays"]))
  );
}

/** Missing data gives the samples. Damaged data gives the samples and says so. */
export function readSaved(): Snapshot {
  let text: string | null = null;
  try {
    text = localStorage.getItem(STORAGE_KEY);
  } catch {
    return { ...sampleData(), unreadable: false }; // Storage is blocked
  }
  if (text === null) return { ...sampleData(), unreadable: false };
  try {
    const value: unknown = JSON.parse(text);
    if (isData(value)) return { projects: value.projects, requests: value.requests, unreadable: false };
  } catch {}
  return { ...sampleData(), unreadable: true };
}

/* Tabs are not kept in sync on purpose. A page keeps what it opened with, and
   every save reads the saved data again first. That is how "Budget changed"
   and "Answered first" are caught (test-handoff.md, section 9). */
let snapshot: Snapshot | null = null;
const listeners = new Set<() => void>();

function show(next: Snapshot) {
  snapshot = next;
  listeners.forEach((l) => l());
}

function save({ projects, requests }: Data): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ projects, requests }));
  } catch {
    return false;
  }
  show({ projects, requests, unreadable: false });
  return true;
}

export const refresh = () => show(readSaved());

const subscribe = (l: () => void) => { listeners.add(l); return () => void listeners.delete(l); };

/** Null on the server and until the browser has read its saved data. */
export function useData(): Snapshot | null {
  const data = useSyncExternalStore(subscribe, () => snapshot, () => null);
  useEffect(refresh, []); // Reads again each time a page opens
  return data;
}

export function resetDemo() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
  refresh();
}

function newId(title: string, taken: string[]) {
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "request";
  let id: string;
  do id = `${slug}-${Math.random().toString(36).slice(2, 6)}`; while (taken.includes(id));
  return id;
}

/** Saves a request as Pending client, or as Included. Null if saving failed. */
export function createRequest(input: NewRequest): ChangeRequest | null {
  const data = readSaved();
  const included = input.scope === "in";
  const request: ChangeRequest = {
    ...input,
    id: newId(input.title, data.requests.map((r) => r.id)),
    hours: included ? null : input.hours,
    cost: included ? 0 : input.cost,
    extraDays: included ? 0 : input.extraDays,
    isRevision: false,
    status: included ? "included" : "pending",
    sentOn: included ? null : today(),
    answeredOn: null, answeredBy: null, clientComment: null,
    budgetBefore: null, budgetAfter: null, deadlineBefore: null, deadlineAfter: null,
  };
  return save({ projects: data.projects, requests: [request, ...data.requests] }) ? request : null;
}

export type Answer = { type: "approve"; name: string } | { type: "decline"; comment: string };
export type AnswerResult = "saved" | "failed" | "changed" | "closed";

/** `seen` is the budget and deadline that were on the client's screen. */
export function answerRequest(id: string, answer: Answer, seen: Totals): AnswerResult {
  const data = readSaved();
  const request = data.requests.find((r) => r.id === id);
  const project = data.projects.find((p) => p.id === request?.projectId);
  if (!request || !project || request.status !== "pending") {
    show(data);
    return "closed";
  }
  if (answer.type === "approve" && !sameTotals(currentTotals(project, data.requests), seen)) {
    show(data);
    return "changed";
  }
  const { before, after } = previewChange(seen, request.cost, request.extraDays);
  const answered: ChangeRequest = {
    ...request,
    status: answer.type === "approve" ? "approved" : "declined",
    answeredOn: today(),
    answeredBy: answer.type === "approve" ? answer.name.trim() : null,
    clientComment: answer.type === "decline" ? answer.comment.trim() || null : null,
    budgetBefore: before.budget, budgetAfter: after.budget,
    deadlineBefore: before.deadline, deadlineAfter: after.deadline,
  };
  return save({ projects: data.projects, requests: data.requests.map((r) => (r.id === id ? answered : r)) }) ? "saved" : "failed";
}

/** "closed" means the client answered first, or it was withdrawn elsewhere. */
export function withdrawRequest(id: string): Exclude<AnswerResult, "changed"> {
  const data = readSaved();
  if (data.requests.find((r) => r.id === id)?.status !== "pending") {
    show(data);
    return "closed";
  }
  const requests = data.requests.map((r) => (r.id === id ? { ...r, status: "withdrawn" as const } : r));
  return save({ projects: data.projects, requests }) ? "saved" : "failed";
}

/* The "Marked as included" message, passed from the form to the project page. */
let includedMessage: { projectId: string; title: string } | null = null;
export const setIncludedMessage = (m: typeof includedMessage) => { includedMessage = m; };
export const peekIncludedMessage = (projectId: string) => (includedMessage?.projectId === projectId ? includedMessage.title : null);
