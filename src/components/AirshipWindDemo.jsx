import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../localization/LanguageProvider.jsx';
import { motionAllowed } from '../motion.js';
import './AirshipWindDemo.css';

export function AirshipWindDemo() {
  const { t } = useLanguage();
  const stage = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [scene, setScene] = useState(null);

  useEffect(() => {
    if (!isOpen) return;

    const motion = window.matchMedia(motionAllowed);
    const mount = stage.current;
    let request;
    let activeScene;

    function showSchematic() {
      activeScene?.dispose();
      activeScene = null;
      setScene(null);
    }

    async function syncMotion() {
      const pending = {};
      request = pending;
      showSchematic();
      if (!motion.matches) return;

      try {
        const { createAirshipWindScene } = await import('./AirshipWindScene.js');
        if (request !== pending) return;
        activeScene = createAirshipWindScene(mount, showSchematic);
        setScene(activeScene);
      } catch {
        // The diagram is already visible if the renderer cannot start.
      }
    }

    syncMotion();
    motion.addEventListener('change', syncMotion);
    return () => {
      request = null;
      activeScene?.dispose();
      motion.removeEventListener('change', syncMotion);
    };
  }, [isOpen]);

  return (
    <details
      className="airship-wind"
      onToggle={(event) => {
        const isOpen = event.currentTarget.open;
        setIsOpen(isOpen);
        if (!isOpen) setScene(null);
      }}
    >
      <summary>{t('Ver o vento na arena')}</summary>
      <div className="airship-wind-content">
        <figure>
          <div className="airship-wind-stage" aria-hidden="true">
            <div className="airship-wind-schematic" hidden={Boolean(scene)}>
              <span className="airship-wind-schematic-wind" />
              <span className="airship-wind-schematic-safe" />
              <span className="airship-wind-schematic-wind" />
            </div>
            <div className="airship-wind-renderer" ref={stage} />
          </div>
          <figcaption className="airship-wind-caption">
            <span className="airship-wind-legend airship-wind-legend-wind">
              {t('Vento nas faixas superior e inferior')}
            </span>
            <span className="airship-wind-legend airship-wind-legend-safe">{t('Faixa central segura')}</span>
            <span className="airship-wind-note">{t('Esquema ilustrativo')}</span>
          </figcaption>
        </figure>
        {scene && (
          <button type="button" className="airship-wind-replay" onClick={scene.replay}>
            <span aria-hidden="true">↻</span> {t('Repetir animação')}
          </button>
        )}
      </div>
    </details>
  );
}
