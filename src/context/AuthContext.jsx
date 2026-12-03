import { createContext, useContext, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { USERS } from "../utils/employeePortalData";

/* PROTOTYPE AUTH: checks the sample USERS list in the browser.
   This is NOT secure. A real portal must verify credentials on a server. */
const AuthContext = createContext(null);
const KEY = "mmda.emp.session";

function readSession() {
  try {
    return window.localStorage.getItem(KEY) || window.sessionStorage.getItem(KEY) || null;
  } catch {
    return null;
  }
}

/* "Remember account" -> localStorage (stays after closing the browser); otherwise sessionStorage (cleared on close). */
function writeSession(id, remember) {
  try {
    window.localStorage.removeItem(KEY);
    window.sessionStorage.removeItem(KEY);
    if (id) (remember ? window.localStorage : window.sessionStorage).setItem(KEY, id);
  } catch {
    /* storage unavailable */
  }
}

export function AuthProvider({ children }) {
  const [userId, setUserId] = useState(readSession);
  /* Profile edits and changed passwords are saved here, on top of the sample USERS. */
  const [overrides, setOverrides] = useLocalStorage("mmda.emp.overrides", {});

  const base = USERS.find((u) => u.id === userId);
  const user = base ? { ...base, ...(overrides[base.id] || {}) } : null;

  const login = (account, password, remember) => {
    const key = account.trim().toLowerCase();
    if (!key || !password) return { ok: false, error: "Enter your employee ID or email and your password." };
    const found = USERS.find((u) => u.id.toLowerCase() === key || u.email.toLowerCase() === key);
    const expected = found ? overrides[found.id]?.password ?? found.password : null;
    if (!found || expected !== password) return { ok: false, error: "Incorrect employee ID / email or password." };
    writeSession(found.id, remember);
    setUserId(found.id);
    return { ok: true };
  };

  const logout = () => {
    writeSession(null);
    setUserId(null);
  };

  const updateProfile = (patch) => {
    if (!user) return;
    setOverrides((prev) => ({ ...prev, [user.id]: { ...(prev[user.id] || {}), ...patch } }));
  };

  const changePassword = (current, next) => {
    if (current !== user.password) return { ok: false, error: "Current password is incorrect." };
    updateProfile({ password: next });
    return { ok: true };
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile, changePassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
