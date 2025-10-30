import React from "react";

//displays a modal popup with title and content
export default function Modal({ title, children, onClose }) {
  return (
    //dialog window that blocks interaction with background
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal" role="document">
        <header>
          <h2>{title}</h2>
          <button aria-label="Close" onClick={onClose} className="btn btn-ghost">✕</button>
        </header>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}