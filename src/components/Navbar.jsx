

const NAV = ["Services & Resources", "About MMDA", "Careers", "News & Media", "Employee Portal"];

export default function Navbar() {
  return (
    <nav className="nav">
      {NAV.map((n, i) => (
        <a key={n} href="#" className={i === 0 ? "on" : ""} onClick={(e) => e.preventDefault()}>
          {n}
        </a>
      ))}
    </nav>
  );
}
