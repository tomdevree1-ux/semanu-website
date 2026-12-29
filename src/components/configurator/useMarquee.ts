import { useCallback, useEffect, useRef, type RefObject } from 'react';

const SPEED = 42; // px per second, calm enough to read a card
const SETTLE = 0.45; // seconds in which the band slows down or gets going again
const FRICTION = 0.5; // seconds a thrown band keeps gliding
const CLICK_SLOP = 6; // px a pointer may move and still be a click

/**
 * Endless band that drifts from right to left. `track` holds `count` cards several times over,
 * with one copy in front, so it can wrap without a jump. It moves with a transform (whole
 * and half pixels alike, on the GPU) and stops softly on hover, on keyboard focus, when
 * paused and off screen. It can be dragged, thrown, scrolled sideways and stepped.
 */
export function useMarquee(track: RefObject<HTMLUListElement | null>, count: number, paused: boolean) {
  const stopped = useRef(paused);
  const glide = useRef<(to: { by?: number; index?: number }) => void>(() => {});

  useEffect(() => {
    stopped.current = paused;
  }, [paused]);

  useEffect(() => {
    const el = track.current;
    const frame = el?.parentElement;
    if (!el || !frame) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let set = 0;
    let x = 0; // how far the band has moved, 0 up to the width of one set
    let v = 0;
    let goal: number | null = null; // distance left to glide after a step
    let hover = false;
    let focus = false;
    let visible = false;
    let drag: { id: number; startX: number; lastX: number; lastT: number; v: number; moved: boolean } | null = null;
    let blockClick = false;
    let last = 0;
    let raf = 0;

    const place = () => {
      if (!set) return;
      x = ((x % set) + set) % set;
      if (set - x < 0.5) x = 0; // a rounding error must not send the real cards a full lap away
      el.style.transform = `translate3d(${-set - x}px,0,0)`;
    };
    const measure = () => {
      const [a, b] = [el.children[0], el.children[count]] as HTMLElement[];
      const next = a && b ? b.offsetLeft - a.offsetLeft : 0;
      if (set && next) x *= next / set;
      set = next;
      place();
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!drag) {
        if (goal !== null) {
          const step = goal * (1 - Math.exp(-dt / 0.16));
          x += step;
          goal -= step;
          v = 0;
          if (Math.abs(goal) < 0.5) {
            x += goal;
            goal = null;
          }
        } else {
          const target = hover || focus || stopped.current || still.matches ? 0 : SPEED;
          v = target + (v - target) * Math.exp(-dt / (Math.abs(v) > SPEED * 1.5 ? FRICTION : SETTLE));
          if (!target && Math.abs(v) < 0.5) v = 0;
          x += v * dt;
        }
        place();
      }
      raf = visible ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (raf || !visible) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    glide.current = ({ by, index }) => {
      if (!set) return;
      const card = set / count;
      if (index !== undefined) {
        // Shortest way round to this card.
        const d = index * card - x;
        goal = ((((d + set / 2) % set) + set) % set) - set / 2;
      } else {
        const from = x + (goal ?? 0);
        const at = from / card;
        goal = ((by ?? 0) > 0 ? Math.floor(at + 0.05) + 1 : Math.ceil(at - 0.05) - 1) * card - x;
      }
      if (still.matches) {
        x += goal;
        goal = null;
        place();
      }
    };

    const enter = (e: PointerEvent) => { if (e.pointerType === 'mouse') hover = true; };
    const leave = () => { hover = false; };
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      blockClick = false;
      drag = { id: e.pointerId, startX: e.clientX, lastX: e.clientX, lastT: e.timeStamp, v: 0, moved: false };
      goal = null;
      v = 0;
    };
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.moved) {
        if (Math.abs(e.clientX - drag.startX) < CLICK_SLOP) return;
        drag.moved = true;
        drag.lastX = e.clientX;
        frame.setPointerCapture(e.pointerId);
        frame.dataset.dragging = '';
      }
      const dx = drag.lastX - e.clientX;
      const dt = Math.max((e.timeStamp - drag.lastT) / 1000, 0.001);
      drag.v = drag.v * 0.6 + (dx / dt) * 0.4;
      drag.lastX = e.clientX;
      drag.lastT = e.timeStamp;
      x += dx;
      place();
    };
    const up = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (drag.moved) {
        blockClick = e.type === 'pointerup';
        const held = e.timeStamp - drag.lastT > 90;
        v = held || still.matches ? 0 : Math.max(-2400, Math.min(2400, drag.v));
      }
      delete frame.dataset.dragging;
      drag = null;
    };
    const click = (e: MouseEvent) => {
      if (!blockClick) return;
      blockClick = false;
      e.preventDefault();
      e.stopPropagation();
    };
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      goal = null;
      v = 0;
      x += e.deltaX;
      place();
    };
    const focusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      if (!target.matches(':focus-visible')) return;
      focus = true;
      frame.scrollLeft = 0; // the browser scrolls a focused link into view by itself
      const i = [...el.children].indexOf(target.closest('li')!);
      if (i >= 0) glide.current({ index: i % count });
    };
    const focusOut = () => { focus = false; };
    const noScroll = () => { frame.scrollLeft = 0; };
    const noDrag = (e: Event) => e.preventDefault();

    measure();
    const size = new ResizeObserver(measure);
    size.observe(el);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    seen.observe(frame);
    frame.addEventListener('pointerenter', enter);
    frame.addEventListener('pointerleave', leave);
    frame.addEventListener('pointerdown', down);
    frame.addEventListener('pointermove', move);
    frame.addEventListener('pointerup', up);
    frame.addEventListener('pointercancel', up);
    window.addEventListener('pointerup', up); // let go outside the band before it started to drag
    frame.addEventListener('click', click, true);
    frame.addEventListener('wheel', wheel, { passive: false });
    frame.addEventListener('focusin', focusIn);
    frame.addEventListener('focusout', focusOut);
    frame.addEventListener('scroll', noScroll);
    frame.addEventListener('dragstart', noDrag);
    return () => {
      visible = false;
      cancelAnimationFrame(raf);
      size.disconnect();
      seen.disconnect();
      frame.removeEventListener('pointerenter', enter);
      frame.removeEventListener('pointerleave', leave);
      frame.removeEventListener('pointerdown', down);
      frame.removeEventListener('pointermove', move);
      frame.removeEventListener('pointerup', up);
      frame.removeEventListener('pointercancel', up);
      window.removeEventListener('pointerup', up);
      frame.removeEventListener('click', click, true);
      frame.removeEventListener('wheel', wheel);
      frame.removeEventListener('focusin', focusIn);
      frame.removeEventListener('focusout', focusOut);
      frame.removeEventListener('scroll', noScroll);
      frame.removeEventListener('dragstart', noDrag);
    };
  }, [track, count]);

  return useCallback((by: number) => glide.current({ by }), []);
}
