import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { useAuth } from "./AuthContext";
import { useToast } from "./ToastContext";
import { ANNOUNCEMENTS, INITIAL_LEAVE, INITIAL_TICKETS, LEAVE_TYPES } from "../utils/employeePortalData";
import { countBusinessDays, nextId, todayISO } from "../utils/portalDates";

/* Holds the portal's data (leave, tickets, read announcements) and the actions that change it.
   Saved in localStorage - swap these functions for real API calls when a backend exists. */
const DataContext = createContext(null);

export function PortalDataProvider({ children }) {
  const { user } = useAuth();
  const toast = useToast();
  const [leave, setLeave] = useLocalStorage("mmda.emp.leave", INITIAL_LEAVE);
  const [tickets, setTickets] = useLocalStorage("mmda.emp.tickets", INITIAL_TICKETS);
  const [readMap, setReadMap] = useLocalStorage("mmda.emp.read", {});

  /* ---------- derived values ---------- */
  const myLeave = leave.filter((r) => r.userId === user.id).sort((a, b) => b.from.localeCompare(a.from));
  const myTickets = tickets.filter((t) => t.userId === user.id).sort((a, b) => b.id.localeCompare(a.id));
  const readIds = readMap[user.id] || [];
  const isRead = (id) => readIds.includes(id);
  const unreadCount = ANNOUNCEMENTS.filter((a) => !isRead(a.id)).length;
  const pendingApprovals = user.role === "hr" ? leave.filter((r) => r.status === "pending" && r.userId !== user.id) : [];

  const balances = LEAVE_TYPES.map((type) => {
    const total = user.credits[type] ?? 0;
    const sum = (status) => myLeave.filter((r) => r.type === type && r.status === status).reduce((n, r) => n + r.days, 0);
    const used = sum("approved");
    const pending = sum("pending");
    return { type, total, used, pending, remaining: total - used - pending };
  });

  /* ---------- leave ---------- */
  const submitLeave = ({ type, from, to, reason }) => {
    if (!from || !to) return { ok: false, error: "Choose a start date and an end date." };
    if (to < from) return { ok: false, error: "The end date cannot be earlier than the start date." };
    if (from < todayISO()) return { ok: false, error: "The start date cannot be in the past." };
    if (reason.trim().length < 5) return { ok: false, error: "Add a short reason (at least 5 characters)." };
    const days = countBusinessDays(from, to);
    if (days < 1) return { ok: false, error: "The selected dates only cover a weekend." };
    const bal = balances.find((b) => b.type === type);
    if (days > bal.remaining) return { ok: false, error: `Not enough ${type.toLowerCase()} credits. Remaining: ${bal.remaining} day(s).` };
    const clash = myLeave.find((r) => ["pending", "approved"].includes(r.status) && from <= r.to && to >= r.from);
    if (clash) return { ok: false, error: `These dates overlap with request ${clash.id}.` };

    const record = { id: nextId("LV", leave), userId: user.id, type, from, to, days, reason: reason.trim(), status: "pending", filedOn: todayISO() };
    setLeave((list) => [...list, record]);
    toast(`${days} day(s) of ${type.toLowerCase()} leave sent for approval.`, { title: `Request ${record.id} filed` });
    return { ok: true };
  };

  const cancelLeave = (id) => {
    setLeave((list) => list.map((r) => (r.id === id && r.userId === user.id && r.status === "pending" ? { ...r, status: "cancelled" } : r)));
    toast("Leave request cancelled.", { tone: "info" });
  };

  const decideLeave = (id, status) => {
    if (user.role !== "hr") return;
    setLeave((list) => list.map((r) => (r.id === id && r.status === "pending" && r.userId !== user.id ? { ...r, status, decidedBy: user.name, decidedOn: todayISO() } : r)));
    toast(`Request ${id} ${status}.`, { tone: status === "approved" ? "ok" : "info" });
  };

  /* ---------- IT support tickets ---------- */
  const submitTicket = ({ category, priority, subject, description }) => {
    if (subject.trim().length < 4) return { ok: false, error: "Add a short subject (at least 4 characters)." };
    if (description.trim().length < 10) return { ok: false, error: "Describe the problem in a few words (at least 10 characters)." };
    const record = { id: nextId("IT", tickets), userId: user.id, category, priority, subject: subject.trim(), description: description.trim(), status: "Open", createdOn: todayISO() };
    setTickets((list) => [...list, record]);
    toast("The IT help desk will review your ticket.", { title: `Ticket ${record.id} created` });
    return { ok: true };
  };

  const closeTicket = (id) => {
    setTickets((list) => list.map((t) => (t.id === id && t.userId === user.id ? { ...t, status: "Closed" } : t)));
    toast(`Ticket ${id} closed.`, { tone: "info" });
  };

  /* ---------- announcements ---------- */
  const markRead = (id) => {
    if (isRead(id)) return;
    setReadMap((m) => ({ ...m, [user.id]: [...(m[user.id] || []), id] }));
  };
  const markAllRead = () => setReadMap((m) => ({ ...m, [user.id]: ANNOUNCEMENTS.map((a) => a.id) }));

  const value = {
    leave, myLeave, balances, submitLeave, cancelLeave, decideLeave, pendingApprovals,
    myTickets, submitTicket, closeTicket,
    isRead, unreadCount, markRead, markAllRead,
  };
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function usePortalData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("usePortalData must be used inside <PortalDataProvider>");
  return ctx;
}
