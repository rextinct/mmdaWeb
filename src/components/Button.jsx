import { Link } from "react-router-dom";

/* Yellow (or variant="dark" navy) call-to-action. Renders a router <Link> when `to` is set, otherwise a <button>. */
export default function Button({ to, icon: Icon, iconFirst = false, size, variant, block, children, ...rest }) {
  const cls = `btn${size === "lg" ? " lg" : ""}${variant === "dark" ? " dark" : ""}${block ? " block" : ""}`;
  const content = (
    <>
      {iconFirst && Icon && <Icon size={13} />}
      {children}
      {!iconFirst && Icon && <Icon size={14} />}
    </>
  );
  return to ? (
    <Link to={to} className={cls} {...rest}>{content}</Link>
  ) : (
    <button className={cls} {...rest}>{content}</button>
  );
}
