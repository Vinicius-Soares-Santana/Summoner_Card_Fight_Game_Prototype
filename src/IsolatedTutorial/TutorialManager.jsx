import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { fitTutorialPanel } from './tutorialGeometry';
import './TutorialManager.css';

const sameRects = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const focusableSelector = 'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]';

// This is an explanatory tour: Next advances the explanation; completing it releases play.
// Keep this component outside any inert/disabled game region.
export default function TutorialManager({
  active = true,
  steps = [],
  rootRef,
  initialStep = 0,
  allowSkip = true,
  onComplete,
  onStepChange,
  labels = {},
  theme,
}) {
  const [index, setIndex] = useState(() => Math.max(0, Math.min(initialStep, Math.max(0, steps.length - 1))));
  const [rects, setRects] = useState([]);
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const [panelSize, setPanelSize] = useState({ width: 380, height: 300 });
  const panelRef = useRef(null);
  const finishedRef = useRef(false);
  const id = useId().replaceAll(':', '');
  const step = steps[index];
  const maskId = `tutorial-mask-${id}`;
  const titleId = `tutorial-title-${id}`;

  const finish = useCallback((reason) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onComplete?.({ reason, stepIndex: index, stepId: step?.id });
  }, [index, onComplete, step?.id]);

  const next = useCallback(() => {
    if (index >= steps.length - 1) finish('finished');
    else setIndex((previous) => previous + 1);
  }, [finish, index, steps.length]);

  useEffect(() => {
    if (active) finishedRef.current = false;
  }, [active]);

  useEffect(() => {
    if (active && steps.length === 0) finish('finished');
  }, [active, finish, steps.length]);

  useEffect(() => {
    if (active && step) onStepChange?.({ stepIndex: index, step });
  }, [active, index, onStepChange, step]);

  useEffect(() => {
    if (!active || typeof document === 'undefined') return undefined;
    const previous = document.activeElement;
    panelRef.current?.focus({ preventScroll: true });
    return () => {
      if (previous?.isConnected && typeof previous.focus === 'function') previous.focus({ preventScroll: true });
    };
  }, [active]);

  useLayoutEffect(() => {
    if (!active || !step || typeof window === 'undefined') return undefined;
    let frame = 0;
    const root = rootRef?.current ?? document;
    const selectors = Array.isArray(step.target) ? step.target : step.target ? [step.target] : [];
    const getTargets = () => [...new Set(selectors.flatMap((selector) => {
      if (typeof selector !== 'string') return [];
      try { return [...root.querySelectorAll(selector)]; } catch { return []; }
    }))].filter((element) => {
      const rect = element.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    });

    const measure = () => {
      const padding = Number.isFinite(step.padding) ? Math.max(0, step.padding) : 7;
      const width = window.innerWidth;
      const height = window.innerHeight;
      const nextRects = getTargets().map((element) => {
        const rect = element.getBoundingClientRect();
        const left = Math.max(4, rect.left - padding);
        const top = Math.max(4, rect.top - padding);
        const right = Math.min(width - 4, rect.right + padding);
        const bottom = Math.min(height - 4, rect.bottom + padding);
        return { left, top, right, bottom, width: right - left, height: bottom - top };
      }).filter((rect) => rect.width > 0 && rect.height > 0);
      setRects((previous) => sameRects(previous, nextRects) ? previous : nextRects);
      setViewport((previous) => previous.width === width && previous.height === height ? previous : { width, height });
      const panel = panelRef.current?.getBoundingClientRect();
      if (panel) setPanelSize((previous) => previous.width === panel.width && previous.height === panel.height ? previous : { width: panel.width, height: panel.height });
    };
    const schedule = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(measure);
    };
    getTargets()[0]?.scrollIntoView?.({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
    measure();
    window.addEventListener('resize', schedule);
    document.addEventListener('scroll', schedule, true);
    const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule);
    if (panelRef.current) resize?.observe(panelRef.current);
    for (const target of getTargets()) resize?.observe(target);
    const mutations = typeof MutationObserver === 'undefined' ? null : new MutationObserver(schedule);
    if (root instanceof Element) mutations?.observe(root, { childList: true, subtree: true, attributes: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', schedule);
      document.removeEventListener('scroll', schedule, true);
      resize?.disconnect();
      mutations?.disconnect();
    };
  }, [active, rootRef, step]);

  if (!active || !step || typeof document === 'undefined') return null;

  const position = fitTutorialPanel({ targets: rects, viewport, panel: panelSize, placement: step.placement });
  const handleKeyDown = (event) => {
    if (event.key === 'Escape' && allowSkip) { event.preventDefault(); finish('skipped'); }
    if (event.key === 'Tab') {
      const items = [...(panelRef.current?.querySelectorAll(focusableSelector) ?? [])];
      if (!items.length) { event.preventDefault(); return; }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === panelRef.current)) {
        event.preventDefault(); first.focus();
      }
    }
  };

  return createPortal(
    <div className="LessonGuideOverlay" data-tutorial-overlay="true" data-theme={theme} data-text-only={!step.target} onKeyDown={handleKeyDown}>
      <svg className="LessonGuideScrim" width="100%" height="100%" aria-hidden="true">
        <defs><mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={viewport.width} height={viewport.height}>
          <rect width="100%" height="100%" fill="white" />
          {rects.map((rect, i) => <rect key={i} x={rect.left} y={rect.top} width={rect.width} height={rect.height} rx="12" fill="black" />)}
        </mask></defs>
        <rect width="100%" height="100%" fill="rgba(5, 8, 20, 0.80)" mask={`url(#${maskId})`} />
      </svg>
      {rects.map((rect, i) => <div key={i} className="LessonGuideSpotlight" aria-hidden="true" style={{ left: rect.left, top: rect.top, width: rect.width, height: rect.height }} />)}
      <section ref={panelRef} className="LessonGuidePanel" role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1}
        style={{ left: position.left, top: position.top }} data-step-id={step.id ?? index}>
        <div className="LessonGuidePanelTop"><span className="LessonGuideEyebrow">{step.speaker ?? labels.eyebrow ?? 'Combat guide'}</span><span>{index + 1} / {steps.length}</span></div>
        <div className="LessonGuideProgress" aria-hidden="true"><span style={{ width: `${((index + 1) / steps.length) * 100}%` }} /></div>
        <h2 id={titleId}>{step.title}</h2>
        <div className="LessonGuideCopy" aria-live="polite">{Array.isArray(step.text) ? step.text.map((text, i) => <p key={i}>{text}</p>) : <p>{step.text}</p>}</div>
        {labels.pauseNote !== '' && <p className="LessonGuidePauseNote">{labels.pauseNote ?? 'Battle paused · read at your own pace'}</p>}
        <div className="LessonGuideActions">
          <button type="button" onClick={() => setIndex((previous) => Math.max(0, previous - 1))} disabled={index === 0}>{labels.back ?? 'Back'}</button>
          <button type="button" className="LessonGuidePrimary" onClick={next}>{step.nextLabel ?? (index === steps.length - 1 ? labels.finish ?? 'Start playing' : labels.next ?? 'Next')}</button>
        </div>
        {allowSkip && <button type="button" className="LessonGuideSkip" onClick={() => finish('skipped')}>{labels.skip ?? 'Play now — skip explanation'}</button>}
      </section>
    </div>,
    document.body,
  );
}
