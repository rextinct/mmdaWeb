import { useCallback, useState } from "react";
import { Landmark, Link2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import DirectoryTile from "./DirectoryTile";
import DirectoryModal from "./DirectoryModal";
import { COUNCIL, AGENCIES } from "../utils/orgDirectory";
import "../styles/directory.css";

const TILES = [
  { tone: "council", dir: COUNCIL, icon: Landmark, cta: "View members",
    text: "Mayors, league presidents, national officials, and congressional representatives who sit with MMDA." },
  { tone: "agencies", dir: AGENCIES, icon: Link2, cta: "View agencies",
    text: "Local government units and national agencies that coordinate with MMDA." },
];

export default function CouncilAgencies() {
  const [open, setOpen] = useState(null); // "council" | "agencies" | null
  const close = useCallback(() => setOpen(null), []);
  const current = TILES.find((t) => t.dir.key === open);

  return (
    <section className="pg alt" id="organization">
      <div className="cw">
        <SectionHeading
          tag="PEOPLE & ACCOUNTABILITY"
          title="MM Council and Link Agencies"
          sub="Select a side to meet the Metro Manila Council or browse MMDA's partner agencies."
        />
        <div className="dir mt">
          {TILES.map((t) => (
            <DirectoryTile key={t.tone} {...t} onOpen={() => setOpen(t.dir.key)} />
          ))}
        </div>
      </div>
      {current && <DirectoryModal dir={current.dir} icon={current.icon} onClose={close} />}
    </section>
  );
}
