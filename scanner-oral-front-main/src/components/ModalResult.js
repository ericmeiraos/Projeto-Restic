import React from 'react';

const overlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100vw',
  height: '100vh',
  background: 'rgba(0,0,0,0.35)',
  zIndex: 2000,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const modalStyle = {
  background: '#fff',
  borderRadius: 12,
  boxShadow: '0 4px 32px rgba(0,0,0,0.18)',
  padding: '32px 24px 24px 24px',
  minWidth: 320,
  maxWidth: '95vw',
  width: '95vw',
  maxHeight: '95vh',
  overflowY: 'auto',
  position: 'relative',
  animation: 'modalFadeIn 0.2s',
};

const closeBtnStyle = {
  position: 'absolute',
  top: 16,
  right: 16,
  background: 'none',
  border: 'none',
  fontSize: 22,
  cursor: 'pointer',
  color: '#888',
};

export default function Modal({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <button style={closeBtnStyle} onClick={onClose} aria-label="Fechar modal">×</button>
        {children}
      </div>
    </div>
  );
}

// Animação simples (pode ser colocada no index.css se preferir)
const styleSheet = document.createElement('style');
styleSheet.innerText = `@keyframes modalFadeIn { from { opacity: 0; transform: scale(0.98);} to { opacity: 1; transform: scale(1);} }`;
document.head.appendChild(styleSheet); 