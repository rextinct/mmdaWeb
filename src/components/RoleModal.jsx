import { Link } from "react-router-dom";
import { Info } from "lucide-react";
import Modal from "./Modal";

export default function RoleModal({ role, onClose, onSeeGuide }) {
  if (!role) return null;
  const Icon = role.icon;
  return (
    <Modal
      open
      onClose={onClose}
      icon={Icon}
      title={role.title}
      subtitle={role.eyebrow}
      footer={
        <>
          <button className="mbtn ghost" type="button" onClick={onClose}>Close</button>
          <button className="mbtn primary" type="button" onClick={onSeeGuide}>See how to apply</button>
        </>
      }
    >
      <p className="role-text">{role.text}</p>
      <dl className="role-facts">
        {["Position titles", "Eligibility & qualifications", "Assigned office", "Closing date"].map((k) => (
          <div key={k}><dt>{k}</dt><dd>To be provided in the official notice</dd></div>
        ))}
      </dl>
      <div className="mwarn role-note">
        <Info size={14} />
        <span>
          This is a design preview. It is not a vacancy and no applications are accepted. Questions are answered in the{" "}
          <Link to="/careers#resources" onClick={onClose}>applicant FAQ</Link>.
        </span>
      </div>
    </Modal>
  );
}
