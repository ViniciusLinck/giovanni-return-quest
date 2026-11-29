import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '../analytics.js';

export function CopyCoordinates({ coordinates }) {
  const [status, setStatus] = useState('idle');
  const text = useRef(null);
  const reset = useRef(null);

  useEffect(() => () => window.clearTimeout(reset.current), []);

  async function copy() {
    window.clearTimeout(reset.current);

    try {
      await navigator.clipboard.writeText(coordinates);
      setStatus('copied');
      reset.current = window.setTimeout(() => setStatus('idle'), 2200);
    } catch {
      setStatus('failed');
      const selection = window.getSelection();
      if (selection && text.current) {
        const range = document.createRange();
        range.selectNodeContents(text.current);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      return;
    }

    trackEvent('copiar-coordenadas');
  }

  const copied = status === 'copied';

  return (
    <span className="copy-coordinates">
      <span className="coordinates-label">Coordenadas</span>
      <code ref={text}>{coordinates}</code>
      <button
        className="copy-coordinates-button"
        type="button"
        data-copied={copied}
        aria-label={copied ? `Copiado: ${coordinates}` : `Copiar coordenadas ${coordinates}`}
        onClick={copy}
      >
        {copied ? 'Copiado' : 'Copiar'}
      </button>
      <span className={status === 'failed' ? 'copy-coordinates-note' : 'sr-only'} role="status">
        {copied && 'Coordenadas copiadas.'}
        {status === 'failed' && 'Cópia bloqueada. Copie a coordenada manualmente.'}
      </span>
    </span>
  );
}
