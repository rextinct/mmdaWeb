import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { User, LayoutDashboard, Megaphone, FolderOpen, CalendarDays, Users, LifeBuoy, UserCircle, LogOut, LogIn } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const BASE = "/employee/portal";
const LINKS = [
  { to: BASE, label: "Dashboard", icon: LayoutDashboard },
  { to: `${BASE}/announcements`, label: "Announcements", icon: Megaphone },
  { to: `${BASE}/documents`, label: "Documents & Forms", icon: FolderOpen },
  { to: `${BASE}/leave`, label: "Leave", icon: CalendarDays },
  { to: `${BASE}/directory`, label: "Staff Directory", icon: Users },
  { to: `${BASE}/support`, label: "IT Support", icon: LifeBuoy },
  { to: `${BASE}/profile`, label: "My Profile", icon: UserCircle },
];

/* Profile icon in the header (top right). Opens a small dropdown with the employee portal links,
   so the portal pages can use the full page width. Signed-out visitors get a "Sign in" link instead. */
export default function ProfileMenu() {
  const { user, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  /* close after navigating to another page */
  useEffect(() => { setOpen(false); }, [pathname]);

  /* close on outside click or Escape */
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const signOut = () => {
    setOpen(false);
    logout();
    toast("You have been signed out.", { tone: "info" });
    navigate("/employee", { replace: true });
  };

  const initials = user ? user.name.split(" ").map((s) => s[0]).slice(0, 2).join("") : "";

  return (
    <div className="pm" ref={ref}>
      <button
        className={`avatar${user ? " in" : ""}`}
        aria-label={user ? `Account menu for ${user.name}` : "Employee sign in"}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {user ? initials : <User size={16} />}
      </button>

      {open && (
        <div className="pm-menu" role="menu">
          {user ? (
            <>
              <div className="pm-who">
                <div className="pt-av">{initials}</div>
                <div>
                  <b>{user.name}</b>
                  <span>{user.role === "hr" ? "HR Officer" : user.position}</span>
                </div>
              </div>
              {LINKS.map(({ to, label, icon: Icon }) => (
                <Link key={to} to={to} role="menuitem"><Icon size={14} /> {label}</Link>
              ))}
              <button role="menuitem" className="pm-out" onClick={signOut}><LogOut size={14} /> Sign out</button>
            </>
          ) : (
            <>
              <p className="pm-note">Employees can sign in to view announcements, forms, leave, and more.</p>
              <Link to="/employee" role="menuitem"><LogIn size={14} /> Employee sign in</Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}
