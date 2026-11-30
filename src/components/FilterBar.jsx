import { Search } from "lucide-react";
import Button from "./Button";

/* Static search row: text input + select + yellow button. */
export default function FilterBar({ placeholder, options, buttonLabel }) {
  return (
    <div className="fbar">
      <input className="fbar-in" placeholder={placeholder} />
      <select className="fbar-sel" defaultValue={options[0]}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      <Button icon={Search} size="lg">{buttonLabel}</Button>
    </div>
  );
}
