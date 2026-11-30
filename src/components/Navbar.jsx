import { NavLink } from "react-router-dom";

const NAV = [
  { label: "Services & Resources", to: "/" },
  { label: "About MMDA", to: "/about" },
  { label: "Careers", to: "/careers" },
  { label: "News & Media", to: "/news" },
  { label: "Employee Portal", to: "/employee" },
];

export default function Navbar() {
  return (
    <nav className="nav">
      {NAV.map(({ label, to }) =>
        to ? (
          <NavLink key={label} to={to} end className={({ isActive }) => (isActive ? "on" : "")}>
            {label}
          </NavLink>
        ) : (
          <a key={label} href="#" onClick={(e) => e.preventDefault()}>{label}</a>
        )
      )}
    </nav>
  );
}
