export default function Button({ children, href, onClick, variant = "primary", type = "button" }) {
  const className = `btn btn--${variant}`;
  if (href) return <a className={className} href={href}>{children}</a>;
  return <button type={type} className={className} onClick={onClick}>{children}</button>;
}
