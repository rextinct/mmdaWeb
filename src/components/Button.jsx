import { Link } from "react-router-dom";

const isExternal = (to) => typeof to === "string" && /^https?:\/\//i.test(to);

/* Yellow (or variant="dark" navy) call-to-action. Renders a router <Link> when `to` is set,
   a normal <a> (new tab) when `to` is a full http(s) URL, otherwise a <button>. */
export default function Button({ to, icon: Icon, iconFirst = false, size, variant, block, children, ...rest }) {
  const cls = `btn${size === "lg" ? " lg" : ""}${variant === "dark" ? " dark" : ""}${block ? " block" : ""}`;
  const content = (
    <>
      {iconFirst && Icon && <Icon size={13} />}
      {children}
      {!iconFirst && Icon && <Icon size={14} />}
    </>
  );
  if (!to) return <button className={cls} {...rest}>{content}</button>;
  if (isExternal(to)) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>{content}</a>
    );
  }
  return <Link to={to} className={cls} {...rest}>{content}</Link>;
}