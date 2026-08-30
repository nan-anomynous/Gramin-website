import { FiX } from "react-icons/fi";
export default function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onMouseDown={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><FiX /></button>
        <h3>{title}</h3>
        <div>{children}</div>
      </div>
    </div>
  );
}
