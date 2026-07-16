import { useEffect } from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timeout = setTimeout(onClose, 2600);
    return () => clearTimeout(timeout);
  }, [toast, onClose]);

  if (!toast) return null;

  return (
    <div className={`toast ${toast.type ?? 'success'}`}>
      {toast.type === 'info' ? <Info size={20} /> : <CheckCircle2 size={20} />}
      <span>{toast.message}</span>
      <button onClick={onClose} aria-label="Close notification"><X size={17} /></button>
    </div>
  );
}
