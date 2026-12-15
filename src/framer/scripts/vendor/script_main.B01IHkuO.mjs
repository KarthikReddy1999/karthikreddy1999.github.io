import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import {
  A as t,
  C as n,
  D as r,
  I as i,
  L as a,
  M as o,
  N as s,
  O as c,
  P as l,
  R as u,
  _ as d,
  a as f,
  c as p,
  f as m,
  g as h,
  h as g,
  i as _,
  j as v,
  k as y,
  l as b,
  m as x,
  n as S,
  o as C,
  p as w,
  r as T,
  s as E,
  t as D,
  u as O,
  v as k,
  w as A,
  x as j,
} from "./react.D20wc1Tc.mjs";
import { S as M, a as N, r as P, t as F } from "./motion.dIZRJ3xm.mjs";
import {
  $ as ee,
  B as I,
  Ct as te,
  E as L,
  G as R,
  J as ne,
  K as z,
  L as B,
  Q as re,
  R as ie,
  S as ae,
  T as oe,
  U as se,
  W as ce,
  X as le,
  _t as ue,
  a as de,
  at as fe,
  b as pe,
  c as me,
  ct as he,
  d as ge,
  dt as _e,
  f as ve,
  g as ye,
  gt as be,
  h as xe,
  ht as Se,
  i as V,
  j as Ce,
  k as H,
  l as we,
  lt as Te,
  nt as Ee,
  o as U,
  ot as De,
  p as Oe,
  pt as ke,
  rt as Ae,
  s as je,
  st as Me,
  tt as Ne,
  u as Pe,
  v as Fe,
  vt as Ie,
  w as W,
  wt as Le,
  x as Re,
  yt as G,
  z as ze,
} from "./framer.9TKoOL6R.mjs";
import { a as Be, c as Ve, l as He, o as Ue, s as We, u as Ge } from "./shared-lib.CsLclAem.mjs";
import { i as Ke, n as qe, r as Je, t as Ye } from "./Xx_sbLkzD.Cj2-m2Bg.mjs";
import { i as Xe, n as Ze, r as Qe, t as $e } from "./sOCr7f6uI.-6hdbs0Q.mjs";
import { i as et, n as tt, r as nt, t as rt } from "./VcC5rCsZs.W3pIGocE.mjs";
function K(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
      : (e[t] = n),
    e
  );
}
function it(e, t, n) {
  return Math.max(e, Math.min(t, n));
}
function at(e, t, n) {
  return (1 - n) * e + n * t;
}
function ot(e, t, n, r) {
  return at(e, t, 1 - Math.exp(-n * r));
}
function st(e, t) {
  return ((e % t) + t) % t;
}
function ct(e, t) {
  let n;
  return function (...r) {
    (clearTimeout(n),
      (n = setTimeout(() => {
        ((n = void 0), e.apply(this, r));
      }, t)));
  };
}
function lt(e, t) {
  return e === 1 ? St : e === 2 ? t : 1;
}
function ut(e) {
  (getComputedStyle(e).position === `sticky` &&
    (e.style.setProperty(`position`, `static`), (e.dataset.sticky = `true`)),
    e.offsetParent && ut(e.offsetParent));
}
function dt(e) {
  (e?.dataset?.sticky === `true` && (e.style.removeProperty(`position`), delete e.dataset.sticky),
    e.offsetParent && dt(e.offsetParent));
}
function ft(e, t = 0) {
  let n = t + e.offsetTop;
  return e.offsetParent ? ft(e.offsetParent, n) : n;
}
function pt(e, t = 0) {
  let n = t + e.offsetLeft;
  return e.offsetParent ? pt(e.offsetParent, n) : n;
}
function mt(e, t = 0) {
  let n = t + e.scrollTop;
  return e.offsetParent ? mt(e.offsetParent, n) : n + u.scrollY;
}
function ht(e, t = 0) {
  let n = t + e.scrollLeft;
  return e.offsetParent ? ht(e.offsetParent, n) : n + u.scrollX;
}
function gt() {
  return Dt++;
}
function _t({ smooth: e, infinite: t, orientation: n, intensity: i, children: a, snap: s }) {
  let l = r(),
    d = r(),
    f = r(),
    h = Te();
  return (
    o(() => {
      if (h || (a && (!l.current || !d.current))) return;
      l.current &&
        d.current &&
        (n === `horizontal`
          ? l.current.style.setProperty(`overflowX`, `auto`)
          : l.current.style.setProperty(`overflowY`, `auto`));
      let r = new Tt({
        smoothWheel: e,
        duration: i / 10,
        infinite: t,
        orientation: n,
        gestureOrientation: n === `horizontal` ? `both` : `vertical`,
        autoRaf: !0,
        autoToggle: !0,
        anchors: !0,
        allowNestedScroll: !0,
        wrapper: l.current,
        content: d.current,
        syncTouch: !!t || n === `horizontal`,
        stopInertiaOnNavigate: !0,
      });
      f.current = r;
      let o;
      return (
        s &&
          s.snaps.length > 0 &&
          ((o = new Ot(r, { type: s.type, distanceThreshold: s.threshold + `%` })),
          s.snaps.forEach((e) => {
            if (!e.target?.current) return;
            let t = e.target.current.id;
            r.rootElement.querySelectorAll(`#${t}`).forEach((t) => {
              o.addElement(t, { align: e.align });
            });
          })),
        (u.lenis = r),
        (u.lenisSnap = s),
        () => {
          (r && r.destroy(), o && o.destroy());
        }
      );
    }, [e, t, n, i, a, s, h]),
    b(E, {
      children: [
        p(`style`, {
          children: `html.lenis,
html.lenis body {
  height: auto;
}

.lenis:not(.lenis-autoToggle).lenis-stopped {
  overflow: clip;
}

.lenis [data-lenis-prevent],
.lenis [data-lenis-prevent-wheel],
.lenis [data-lenis-prevent-touch],
.lenis [data-lenis-prevent-vertical],
.lenis [data-lenis-prevent-horizontal] {
  overscroll-behavior: contain;
}

.lenis.lenis-smooth iframe {
  pointer-events: none;
}

.lenis.lenis-autoToggle {
  transition-property: overflow;
  transition-duration: 1ms;
  transition-behavior: allow-discrete;
}`,
        }),
        a &&
          p(E, {
            children: p(`div`, {
              ref: l,
              style:
                n === `horizontal`
                  ? { overflowX: `auto`, width: `100%` }
                  : { overflowY: `auto`, height: `100%` },
              children: p(`div`, {
                ref: d,
                style: { width: `100%` },
                children: A.map(a, (e) =>
                  m(e) ? c(e, { style: { ...e.props.style, width: `100%` } }) : e
                ),
              }),
            }),
          }),
      ],
    })
  );
}
var vt,
  yt,
  bt,
  xt,
  St,
  q,
  Ct,
  wt,
  Tt,
  Et,
  Dt,
  Ot,
  kt = e(() => {
    (i(),
      C(),
      R(),
      n(),
      (vt = `1.3.25`),
      (yt = class {
        advance(e) {
          if (!this.isRunning) return;
          let t = !1;
          if (this.duration && this.easing) {
            this.currentTime += e;
            let n = it(0, this.currentTime / this.duration, 1);
            t = n >= 1;
            let r = t ? 1 : this.easing(n);
            this.value = this.from + (this.to - this.from) * r;
          } else
            this.lerp
              ? ((this.value = ot(this.value, this.to, this.lerp * 60, e)),
                Math.round(this.value) === Math.round(this.to) &&
                  ((this.value = this.to), (t = !0)))
              : ((this.value = this.to), (t = !0));
          (t && this.stop(), this.onUpdate?.(this.value, t));
        }
        stop() {
          this.isRunning = !1;
        }
        fromTo(e, t, { lerp: n, duration: r, easing: i, onStart: a, onUpdate: o }) {
          ((this.from = this.value = e),
            (this.to = t),
            (this.lerp = n),
            (this.duration = r),
            (this.easing = i),
            (this.currentTime = 0),
            (this.isRunning = !0),
            a?.(),
            (this.onUpdate = o));
        }
        constructor() {
          (K(this, `isRunning`, !1),
            K(this, `value`, 0),
            K(this, `from`, 0),
            K(this, `to`, 0),
            K(this, `currentTime`, 0),
            K(this, `lerp`, void 0),
            K(this, `duration`, void 0),
            K(this, `easing`, void 0),
            K(this, `onUpdate`, void 0));
        }
      }),
      (bt = class {
        destroy() {
          (this.wrapperResizeObserver?.disconnect(),
            this.contentResizeObserver?.disconnect(),
            this.wrapper === u &&
              this.debouncedResize &&
              u.removeEventListener(`resize`, this.debouncedResize));
        }
        get limit() {
          return { x: this.scrollWidth - this.width, y: this.scrollHeight - this.height };
        }
        constructor(e, t, { autoResize: n = !0, debounce: r = 250 } = {}) {
          (K(this, `width`, 0),
            K(this, `height`, 0),
            K(this, `scrollHeight`, 0),
            K(this, `scrollWidth`, 0),
            K(this, `debouncedResize`, void 0),
            K(this, `wrapperResizeObserver`, void 0),
            K(this, `contentResizeObserver`, void 0),
            K(this, `resize`, () => {
              (this.onWrapperResize(), this.onContentResize());
            }),
            K(this, `onWrapperResize`, () => {
              this.wrapper instanceof Window
                ? ((this.width = u.innerWidth), (this.height = u.innerHeight))
                : ((this.width = this.wrapper.clientWidth),
                  (this.height = this.wrapper.clientHeight));
            }),
            K(this, `onContentResize`, () => {
              this.wrapper instanceof Window
                ? ((this.scrollHeight = this.content.scrollHeight),
                  (this.scrollWidth = this.content.scrollWidth))
                : ((this.scrollHeight = this.wrapper.scrollHeight),
                  (this.scrollWidth = this.wrapper.scrollWidth));
            }),
            (this.wrapper = e),
            (this.content = t),
            n &&
              ((this.debouncedResize = ct(this.resize, r)),
              this.wrapper instanceof Window
                ? u.addEventListener(`resize`, this.debouncedResize)
                : ((this.wrapperResizeObserver = new ResizeObserver(this.debouncedResize)),
                  this.wrapperResizeObserver.observe(this.wrapper)),
              (this.contentResizeObserver = new ResizeObserver(this.debouncedResize)),
              this.contentResizeObserver.observe(this.content)),
            this.resize());
        }
      }),
      (xt = class {
        emit(e, ...t) {
          let n = this.events[e] || [];
          for (let e = 0, r = n.length; e < r; e++) n[e]?.(...t);
        }
        on(e, t) {
          return (
            this.events[e] ? this.events[e].push(t) : (this.events[e] = [t]),
            () => {
              this.events[e] = this.events[e]?.filter((e) => t !== e);
            }
          );
        }
        off(e, t) {
          this.events[e] = this.events[e]?.filter((e) => t !== e);
        }
        destroy() {
          this.events = {};
        }
        constructor() {
          K(this, `events`, {});
        }
      }),
      (St = 100 / 6),
      (q = { passive: !1 }),
      (Ct = class {
        on(e, t) {
          return this.emitter.on(e, t);
        }
        destroy() {
          (this.emitter.destroy(),
            u.removeEventListener(`resize`, this.onWindowResize),
            this.element.removeEventListener(`wheel`, this.onWheel, q),
            this.element.removeEventListener(`touchstart`, this.onTouchStart, q),
            this.element.removeEventListener(`touchmove`, this.onTouchMove, q),
            this.element.removeEventListener(`touchend`, this.onTouchEnd, q));
        }
        constructor(e, t = { wheelMultiplier: 1, touchMultiplier: 1 }) {
          (K(this, `touchStart`, { x: 0, y: 0 }),
            K(this, `lastDelta`, { x: 0, y: 0 }),
            K(this, `window`, { width: 0, height: 0 }),
            K(this, `emitter`, new xt()),
            K(this, `onTouchStart`, (e) => {
              let { clientX: t, clientY: n } = e.targetTouches ? e.targetTouches[0] : e;
              ((this.touchStart.x = t),
                (this.touchStart.y = n),
                (this.lastDelta = { x: 0, y: 0 }),
                this.emitter.emit(`scroll`, { deltaX: 0, deltaY: 0, event: e }));
            }),
            K(this, `onTouchMove`, (e) => {
              let { clientX: t, clientY: n } = e.targetTouches ? e.targetTouches[0] : e,
                r = -(t - this.touchStart.x) * this.options.touchMultiplier,
                i = -(n - this.touchStart.y) * this.options.touchMultiplier;
              ((this.touchStart.x = t),
                (this.touchStart.y = n),
                (this.lastDelta = { x: r, y: i }),
                this.emitter.emit(`scroll`, { deltaX: r, deltaY: i, event: e }));
            }),
            K(this, `onTouchEnd`, (e) => {
              this.emitter.emit(`scroll`, {
                deltaX: this.lastDelta.x,
                deltaY: this.lastDelta.y,
                event: e,
              });
            }),
            K(this, `onWheel`, (e) => {
              let { deltaX: t, deltaY: n, deltaMode: r } = e,
                i = lt(r, this.window.width),
                a = lt(r, this.window.height);
              ((t *= i),
                (n *= a),
                (t *= this.options.wheelMultiplier),
                (n *= this.options.wheelMultiplier),
                this.emitter.emit(`scroll`, { deltaX: t, deltaY: n, event: e }));
            }),
            K(this, `onWindowResize`, () => {
              this.window = { width: u.innerWidth, height: u.innerHeight };
            }),
            (this.element = e),
            (this.options = t),
            u.addEventListener(`resize`, this.onWindowResize),
            this.onWindowResize(),
            this.element.addEventListener(`wheel`, this.onWheel, q),
            this.element.addEventListener(`touchstart`, this.onTouchStart, q),
            this.element.addEventListener(`touchmove`, this.onTouchMove, q),
            this.element.addEventListener(`touchend`, this.onTouchEnd, q));
        }
      }),
      (wt = (e) => Math.min(1, 1.001 - 2 ** (-10 * e))),
      (Tt = class {
        destroy() {
          (this.emitter.destroy(),
            this.options.wrapper.removeEventListener(`scroll`, this.onNativeScroll),
            this.options.wrapper.removeEventListener(`scrollend`, this.onScrollEnd, {
              capture: !0,
            }),
            this.options.wrapper.removeEventListener(`pointerdown`, this.onPointerDown),
            (this.options.anchors || this.options.stopInertiaOnNavigate) &&
              this.options.wrapper.removeEventListener(`click`, this.onClick),
            this.virtualScroll.destroy(),
            this.dimensions.destroy(),
            this.cleanUpClassName(),
            this._rafId && cancelAnimationFrame(this._rafId));
        }
        on(e, t) {
          return this.emitter.on(e, t);
        }
        off(e, t) {
          return this.emitter.off(e, t);
        }
        get overflow() {
          let e = this.isHorizontal ? `overflow-x` : `overflow-y`;
          return getComputedStyle(this.rootElement)[e];
        }
        checkOverflow() {
          [`hidden`, `clip`].includes(this.overflow) ? this.internalStop() : this.internalStart();
        }
        setScroll(e) {
          this.isHorizontal
            ? this.options.wrapper.scrollTo({ left: e, behavior: `instant` })
            : this.options.wrapper.scrollTo({ top: e, behavior: `instant` });
        }
        isTouchOnSelectionHandle(e) {
          let t = u.getSelection();
          if (!t || t.isCollapsed || t.rangeCount === 0) return !1;
          let n = e.targetTouches[0] ?? e.changedTouches[0];
          if (!n) return !1;
          let r = t.getRangeAt(0).getClientRects();
          if (r.length === 0) return !1;
          let i = r[0],
            a = r[r.length - 1],
            o = Math.hypot(n.clientX - i.left, n.clientY - i.top) <= 40,
            s = Math.hypot(n.clientX - a.right, n.clientY - a.bottom) <= 40;
          return o || s;
        }
        resize() {
          (this.dimensions.resize(),
            (this.animatedScroll = this.targetScroll = this.actualScroll),
            this.emit());
        }
        emit() {
          this.emitter.emit(`scroll`, this);
        }
        reset() {
          ((this.isLocked = !1),
            (this.isScrolling = !1),
            (this.animatedScroll = this.targetScroll = this.actualScroll),
            (this.lastVelocity = this.velocity = 0),
            this.animate.stop());
        }
        start() {
          if (this.isStopped) {
            if (this.options.autoToggle) {
              this.rootElement.style.removeProperty(`overflow`);
              return;
            }
            this.internalStart();
          }
        }
        internalStart() {
          this.isStopped && (this.reset(), (this.isStopped = !1), this.emit());
        }
        stop() {
          if (!this.isStopped) {
            if (this.options.autoToggle) {
              this.rootElement.style.setProperty(`overflow`, `clip`);
              return;
            }
            this.internalStop();
          }
        }
        internalStop() {
          this.isStopped || (this.reset(), (this.isStopped = !0), this.emit());
        }
        scrollTo(
          e,
          {
            offset: t = 0,
            immediate: n = !1,
            lock: r = !1,
            programmatic: i = !0,
            lerp: a = i ? this.options.lerp : void 0,
            duration: o = i ? this.options.duration : void 0,
            easing: s = i ? this.options.easing : void 0,
            onStart: c,
            onComplete: l,
            force: d = !1,
            userData: f,
          } = {}
        ) {
          if ((this.isStopped || this.isLocked) && !d) return;
          let p = e,
            m = t;
          if (typeof p == `string` && [`top`, `left`, `start`, `#`].includes(p)) p = 0;
          else if (typeof p == `string` && [`bottom`, `right`, `end`].includes(p)) p = this.limit;
          else {
            let e = null;
            if (
              (typeof p == `string`
                ? ((e = p.startsWith(`#`)
                    ? document.getElementById(p.slice(1))
                    : document.querySelector(p)),
                  e || (p === `#top` ? (p = 0) : console.warn(`Lenis: Target not found`, p)))
                : p instanceof HTMLElement && p?.nodeType && (e = p),
              e)
            ) {
              if (this.options.wrapper !== u) {
                let e = this.rootElement.getBoundingClientRect();
                m -= this.isHorizontal ? e.left : e.top;
              }
              let t = e.getBoundingClientRect(),
                n = getComputedStyle(e),
                r = this.isHorizontal
                  ? Number.parseFloat(n.scrollMarginLeft)
                  : Number.parseFloat(n.scrollMarginTop),
                i = getComputedStyle(this.rootElement),
                a = this.isHorizontal
                  ? Number.parseFloat(i.scrollPaddingLeft)
                  : Number.parseFloat(i.scrollPaddingTop);
              p =
                (this.isHorizontal ? t.left : t.top) +
                this.animatedScroll -
                (Number.isNaN(r) ? 0 : r) -
                (Number.isNaN(a) ? 0 : a);
            }
          }
          if (typeof p == `number`) {
            if (((p += m), this.options.infinite)) {
              if (i) {
                this.targetScroll = this.animatedScroll = this.scroll;
                let e = p - this.animatedScroll;
                e > this.limit / 2 ? (p -= this.limit) : e < -this.limit / 2 && (p += this.limit);
              }
            } else p = it(0, p, this.limit);
            if (p === this.targetScroll) {
              (c?.(this), l?.(this));
              return;
            }
            if (((this.userData = f ?? {}), n)) {
              ((this.animatedScroll = this.targetScroll = p),
                this.setScroll(this.scroll),
                this.reset(),
                this.preventNextNativeScrollEvent(),
                this.emit(),
                l?.(this),
                (this.userData = {}),
                requestAnimationFrame(() => {
                  this.dispatchScrollendEvent();
                }));
              return;
            }
            (i || (this.targetScroll = p),
              typeof o == `number` && typeof s != `function`
                ? (s = wt)
                : typeof s == `function` && typeof o != `number` && (o = 1),
              this.animate.fromTo(this.animatedScroll, p, {
                duration: o,
                easing: s,
                lerp: a,
                onStart: () => {
                  (r && (this.isLocked = !0), (this.isScrolling = `smooth`), c?.(this));
                },
                onUpdate: (e, t) => {
                  ((this.isScrolling = `smooth`),
                    (this.lastVelocity = this.velocity),
                    (this.velocity = e - this.animatedScroll),
                    (this.direction = Math.sign(this.velocity)),
                    (this.animatedScroll = e),
                    this.setScroll(this.scroll),
                    i && (this.targetScroll = e),
                    t || this.emit(),
                    t &&
                      (this.reset(),
                      this.emit(),
                      l?.(this),
                      (this.userData = {}),
                      requestAnimationFrame(() => {
                        this.dispatchScrollendEvent();
                      }),
                      this.preventNextNativeScrollEvent()));
                },
              }));
          }
        }
        preventNextNativeScrollEvent() {
          ((this._preventNextNativeScrollEvent = !0),
            requestAnimationFrame(() => {
              this._preventNextNativeScrollEvent = !1;
            }));
        }
        hasNestedScroll(e, { deltaX: t, deltaY: n }) {
          let r = Date.now();
          e._lenis ||= {};
          let i = e._lenis,
            a,
            o,
            s,
            c,
            l,
            d,
            f,
            p,
            m,
            h;
          if (r - (i.time ?? 0) > 2e3) {
            i.time = Date.now();
            let t = u.getComputedStyle(e);
            if (
              ((i.computedStyle = t),
              (a = [`auto`, `overlay`, `scroll`].includes(t.overflowX)),
              (o = [`auto`, `overlay`, `scroll`].includes(t.overflowY)),
              (l = [`auto`].includes(t.overscrollBehaviorX)),
              (d = [`auto`].includes(t.overscrollBehaviorY)),
              (i.hasOverflowX = a),
              (i.hasOverflowY = o),
              !(a || o))
            )
              return !1;
            ((f = e.scrollWidth),
              (p = e.scrollHeight),
              (m = e.clientWidth),
              (h = e.clientHeight),
              (s = f > m),
              (c = p > h),
              (i.isScrollableX = s),
              (i.isScrollableY = c),
              (i.scrollWidth = f),
              (i.scrollHeight = p),
              (i.clientWidth = m),
              (i.clientHeight = h),
              (i.hasOverscrollBehaviorX = l),
              (i.hasOverscrollBehaviorY = d));
          } else
            ((s = i.isScrollableX),
              (c = i.isScrollableY),
              (a = i.hasOverflowX),
              (o = i.hasOverflowY),
              (f = i.scrollWidth),
              (p = i.scrollHeight),
              (m = i.clientWidth),
              (h = i.clientHeight),
              (l = i.hasOverscrollBehaviorX),
              (d = i.hasOverscrollBehaviorY));
          if (!((a && s) || (o && c))) return !1;
          let g = Math.abs(t) >= Math.abs(n) ? `horizontal` : `vertical`,
            _,
            v,
            y,
            b,
            x,
            S;
          if (g === `horizontal`)
            ((_ = Math.round(e.scrollLeft)), (v = f - m), (y = t), (b = a), (x = s), (S = l));
          else if (g === `vertical`)
            ((_ = Math.round(e.scrollTop)), (v = p - h), (y = n), (b = o), (x = c), (S = d));
          else return !1;
          return (!S && (_ >= v || _ <= 0)) || ((y > 0 ? _ < v : _ > 0) && b && x);
        }
        get rootElement() {
          return this.options.wrapper === u ? document.documentElement : this.options.wrapper;
        }
        get limit() {
          return this.options.naiveDimensions
            ? this.isHorizontal
              ? this.rootElement.scrollWidth - this.rootElement.clientWidth
              : this.rootElement.scrollHeight - this.rootElement.clientHeight
            : this.dimensions.limit[this.isHorizontal ? `x` : `y`];
        }
        get isHorizontal() {
          return this.options.orientation === `horizontal`;
        }
        get actualScroll() {
          let e = this.options.wrapper;
          return this.isHorizontal ? (e.scrollX ?? e.scrollLeft) : (e.scrollY ?? e.scrollTop);
        }
        get scroll() {
          return this.options.infinite ? st(this.animatedScroll, this.limit) : this.animatedScroll;
        }
        get progress() {
          return this.limit === 0 ? 1 : this.scroll / this.limit;
        }
        get isScrolling() {
          return this._isScrolling;
        }
        set isScrolling(e) {
          this._isScrolling !== e && ((this._isScrolling = e), this.updateClassName());
        }
        get isStopped() {
          return this._isStopped;
        }
        set isStopped(e) {
          this._isStopped !== e && ((this._isStopped = e), this.updateClassName());
        }
        get isLocked() {
          return this._isLocked;
        }
        set isLocked(e) {
          this._isLocked !== e && ((this._isLocked = e), this.updateClassName());
        }
        get isSmooth() {
          return this.isScrolling === `smooth`;
        }
        get className() {
          let e = `lenis`;
          return (
            this.options.autoToggle && (e += ` lenis-autoToggle`),
            this.isStopped && (e += ` lenis-stopped`),
            this.isLocked && (e += ` lenis-locked`),
            this.isScrolling && (e += ` lenis-scrolling`),
            this.isScrolling === `smooth` && (e += ` lenis-smooth`),
            e
          );
        }
        updateClassName() {
          (this.cleanUpClassName(),
            this.className.split(` `).forEach((e) => {
              this.rootElement.classList.add(e);
            }));
        }
        cleanUpClassName() {
          for (let e of Array.from(this.rootElement.classList))
            (e === `lenis` || e.startsWith(`lenis-`)) && this.rootElement.classList.remove(e);
        }
        constructor({
          wrapper: e = u,
          content: t = document.documentElement,
          eventsTarget: n = e,
          smoothWheel: r = !0,
          syncTouch: i = !1,
          syncTouchLerp: o = 0.075,
          touchInertiaExponent: s = 1.7,
          duration: c,
          easing: l,
          lerp: d = 0.1,
          infinite: f = !1,
          orientation: p = `vertical`,
          gestureOrientation: m = p === `horizontal` ? `both` : `vertical`,
          touchMultiplier: h = 1,
          wheelMultiplier: g = 1,
          autoResize: _ = !0,
          prevent: v,
          virtualScroll: y,
          overscroll: b = !0,
          autoRaf: x = !1,
          anchors: S = !1,
          autoToggle: C = !1,
          allowNestedScroll: w = !1,
          __experimental__naiveDimensions: T = !1,
          naiveDimensions: E = T,
          stopInertiaOnNavigate: D = !1,
        } = {}) {
          (K(this, `_isScrolling`, !1),
            K(this, `_isStopped`, !1),
            K(this, `_isLocked`, !1),
            K(this, `_preventNextNativeScrollEvent`, !1),
            K(this, `_resetVelocityTimeout`, null),
            K(this, `_rafId`, null),
            K(this, `_isDraggingSelection`, !1),
            K(this, `isTouching`, void 0),
            K(this, `isIos`, void 0),
            K(this, `time`, 0),
            K(this, `userData`, {}),
            K(this, `lastVelocity`, 0),
            K(this, `velocity`, 0),
            K(this, `direction`, 0),
            K(this, `options`, void 0),
            K(this, `targetScroll`, void 0),
            K(this, `animatedScroll`, void 0),
            K(this, `animate`, new yt()),
            K(this, `emitter`, new xt()),
            K(this, `dimensions`, void 0),
            K(this, `virtualScroll`, void 0),
            K(this, `onScrollEnd`, (e) => {
              e instanceof CustomEvent ||
                ((this.isScrolling === `smooth` || this.isScrolling === !1) && e.stopPropagation());
            }),
            K(this, `dispatchScrollendEvent`, () => {
              this.options.wrapper.dispatchEvent(
                new CustomEvent(`scrollend`, {
                  bubbles: this.options.wrapper === u,
                  detail: { lenisScrollEnd: !0 },
                })
              );
            }),
            K(this, `onTransitionEnd`, (e) => {
              e.propertyName?.includes(`overflow`) &&
                e.target === this.rootElement &&
                this.checkOverflow();
            }),
            K(this, `onClick`, (e) => {
              let t = e
                  .composedPath()
                  .filter((e) => e instanceof HTMLAnchorElement && e.href)
                  .map((e) => new URL(e.href)),
                n = new URL(u.location.href);
              if (this.options.anchors) {
                let e = t.find((e) => n.host === e.host && n.pathname === e.pathname && e.hash);
                if (e) {
                  let t =
                      typeof this.options.anchors == `object` && this.options.anchors
                        ? this.options.anchors
                        : void 0,
                    n = decodeURIComponent(e.hash);
                  this.scrollTo(n, t);
                  return;
                }
              }
              if (
                this.options.stopInertiaOnNavigate &&
                t.some((e) => n.host === e.host && n.pathname !== e.pathname)
              ) {
                this.reset();
                return;
              }
            }),
            K(this, `onPointerDown`, (e) => {
              e.button === 1 && this.reset();
            }),
            K(this, `onVirtualScroll`, (e) => {
              if (
                typeof this.options.virtualScroll == `function` &&
                this.options.virtualScroll(e) === !1
              )
                return;
              let { deltaX: t, deltaY: n, event: r } = e;
              if (
                (this.emitter.emit(`virtual-scroll`, { deltaX: t, deltaY: n, event: r }),
                r.ctrlKey || r.lenisStopPropagation)
              )
                return;
              let i = r.type.includes(`touch`),
                a = r.type.includes(`wheel`);
              if (
                i &&
                this.isIos &&
                (r.type === `touchstart` &&
                  (this._isDraggingSelection = this.isTouchOnSelectionHandle(r)),
                this._isDraggingSelection)
              ) {
                r.type === `touchend` && (this._isDraggingSelection = !1);
                return;
              }
              this.isTouching = r.type === `touchstart` || r.type === `touchmove`;
              let o = t === 0 && n === 0;
              if (
                this.options.syncTouch &&
                i &&
                r.type === `touchstart` &&
                o &&
                !this.isStopped &&
                !this.isLocked
              ) {
                this.reset();
                return;
              }
              let s =
                (this.options.gestureOrientation === `vertical` && n === 0) ||
                (this.options.gestureOrientation === `horizontal` && t === 0);
              if (o || s) return;
              let c = r.composedPath();
              c = c.slice(0, c.indexOf(this.rootElement));
              let l = this.options.prevent,
                d = Math.abs(t) >= Math.abs(n) ? `horizontal` : `vertical`;
              if (
                c.find(
                  (e) =>
                    e instanceof HTMLElement &&
                    ((typeof l == `function` && l?.(e)) ||
                      e.hasAttribute?.(`data-lenis-prevent`) ||
                      (d === `vertical` && e.hasAttribute?.(`data-lenis-prevent-vertical`)) ||
                      (d === `horizontal` && e.hasAttribute?.(`data-lenis-prevent-horizontal`)) ||
                      (i && e.hasAttribute?.(`data-lenis-prevent-touch`)) ||
                      (a && e.hasAttribute?.(`data-lenis-prevent-wheel`)) ||
                      (this.options.allowNestedScroll &&
                        this.hasNestedScroll(e, { deltaX: t, deltaY: n })))
                )
              )
                return;
              if (this.isStopped || this.isLocked) {
                r.cancelable && r.preventDefault();
                return;
              }
              if (!((this.options.syncTouch && i) || (this.options.smoothWheel && a))) {
                ((this.isScrolling = `native`), this.animate.stop(), (r.lenisStopPropagation = !0));
                return;
              }
              let f = n;
              (this.options.gestureOrientation === `both`
                ? (f = Math.abs(n) > Math.abs(t) ? n : t)
                : this.options.gestureOrientation === `horizontal` && (f = t),
                (!this.options.overscroll ||
                  this.options.infinite ||
                  (this.options.wrapper !== u &&
                    this.limit > 0 &&
                    ((this.animatedScroll > 0 && this.animatedScroll < this.limit) ||
                      (this.animatedScroll === 0 && n > 0) ||
                      (this.animatedScroll === this.limit && n < 0)))) &&
                  (r.lenisStopPropagation = !0),
                r.cancelable && r.preventDefault());
              let p = i && this.options.syncTouch,
                m = i && r.type === `touchend`;
              (m &&
                (f = Math.sign(f) * Math.abs(this.velocity) ** this.options.touchInertiaExponent),
                this.scrollTo(this.targetScroll + f, {
                  programmatic: !1,
                  ...(p
                    ? { lerp: m ? this.options.syncTouchLerp : 1 }
                    : {
                        lerp: this.options.lerp,
                        duration: this.options.duration,
                        easing: this.options.easing,
                      }),
                }));
            }),
            K(this, `onNativeScroll`, () => {
              if (
                (this._resetVelocityTimeout !== null &&
                  (clearTimeout(this._resetVelocityTimeout), (this._resetVelocityTimeout = null)),
                this._preventNextNativeScrollEvent)
              ) {
                this._preventNextNativeScrollEvent = !1;
                return;
              }
              if (this.isScrolling === !1 || this.isScrolling === `native`) {
                let e = this.animatedScroll;
                ((this.animatedScroll = this.targetScroll = this.actualScroll),
                  (this.lastVelocity = this.velocity),
                  (this.velocity = this.animatedScroll - e),
                  (this.direction = Math.sign(this.animatedScroll - e)),
                  this.isStopped || (this.isScrolling = `native`),
                  this.emit(),
                  this.velocity !== 0 &&
                    (this._resetVelocityTimeout = setTimeout(() => {
                      ((this.lastVelocity = this.velocity),
                        (this.velocity = 0),
                        (this.isScrolling = !1),
                        this.emit());
                    }, 400)));
              }
            }),
            K(this, `raf`, (e) => {
              let t = e - (this.time || e);
              ((this.time = e),
                this.animate.advance(t * 0.001),
                this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf)));
            }),
            (u.lenisVersion = vt),
            (u.lenis ||= {}),
            (u.lenis.version = vt),
            p === `horizontal` && (u.lenis.horizontal = !0),
            i === !0 && (u.lenis.touch = !0),
            (this.isIos = /(iPad|iPhone|iPod)/g.test(a.userAgent)),
            (!e || e === document.documentElement) && (e = u),
            typeof c == `number` && typeof l != `function`
              ? (l = wt)
              : typeof l == `function` && typeof c != `number` && (c = 1),
            (this.options = {
              wrapper: e,
              content: t,
              eventsTarget: n,
              smoothWheel: r,
              syncTouch: i,
              syncTouchLerp: o,
              touchInertiaExponent: s,
              duration: c,
              easing: l,
              lerp: d,
              infinite: f,
              gestureOrientation: m,
              orientation: p,
              touchMultiplier: h,
              wheelMultiplier: g,
              autoResize: _,
              prevent: v,
              virtualScroll: y,
              overscroll: b,
              autoRaf: x,
              anchors: S,
              autoToggle: C,
              allowNestedScroll: w,
              naiveDimensions: E,
              stopInertiaOnNavigate: D,
            }),
            (this.dimensions = new bt(e, t, { autoResize: _ })),
            this.updateClassName(),
            (this.targetScroll = this.animatedScroll = this.actualScroll),
            this.options.wrapper.addEventListener(`scroll`, this.onNativeScroll),
            this.options.wrapper.addEventListener(`scrollend`, this.onScrollEnd, { capture: !0 }),
            (this.options.anchors || this.options.stopInertiaOnNavigate) &&
              this.options.wrapper.addEventListener(`click`, this.onClick),
            this.options.wrapper.addEventListener(`pointerdown`, this.onPointerDown),
            (this.virtualScroll = new Ct(n, { touchMultiplier: h, wheelMultiplier: g })),
            this.virtualScroll.on(`scroll`, this.onVirtualScroll),
            this.options.autoToggle &&
              (this.checkOverflow(),
              this.rootElement.addEventListener(`transitionend`, this.onTransitionEnd)),
            this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf)));
        }
      }),
      (Et = class {
        destroy() {
          (this.wrapperResizeObserver.disconnect(), this.resizeObserver.disconnect());
        }
        setRect({ top: e, left: t, width: n, height: r, element: i } = {}) {
          ((e ??= this.rect.top),
            (t ??= this.rect.left),
            (n ??= this.rect.width),
            (r ??= this.rect.height),
            (i ??= this.rect.element),
            !(
              e === this.rect.top &&
              t === this.rect.left &&
              n === this.rect.width &&
              r === this.rect.height &&
              i === this.rect.element
            ) &&
              ((this.rect.top = e),
              (this.rect.y = e),
              (this.rect.width = n),
              (this.rect.height = r),
              (this.rect.left = t),
              (this.rect.x = t),
              (this.rect.bottom = e + r),
              (this.rect.right = t + n)));
        }
        constructor(
          e,
          { align: t = [`start`], ignoreSticky: n = !0, ignoreTransform: r = !1 } = {}
        ) {
          (K(this, `element`, void 0),
            K(this, `options`, void 0),
            K(this, `align`, void 0),
            K(this, `rect`, {}),
            K(this, `wrapperResizeObserver`, void 0),
            K(this, `resizeObserver`, void 0),
            K(this, `debouncedWrapperResize`, void 0),
            K(this, `onWrapperResize`, () => {
              let e, t;
              if ((this.options.ignoreSticky && ut(this.element), this.options.ignoreTransform))
                ((e = ft(this.element)), (t = pt(this.element)));
              else {
                let n = this.element.getBoundingClientRect();
                ((e = n.top + mt(this.element)), (t = n.left + ht(this.element)));
              }
              (this.options.ignoreSticky && dt(this.element), this.setRect({ top: e, left: t }));
            }),
            K(this, `onResize`, ([e]) => {
              if (!e?.borderBoxSize[0]) return;
              let t = e.borderBoxSize[0].inlineSize,
                n = e.borderBoxSize[0].blockSize;
              this.setRect({ width: t, height: n });
            }),
            (this.element = e),
            (this.options = { align: t, ignoreSticky: n, ignoreTransform: r }),
            (this.align = [t].flat()),
            (this.debouncedWrapperResize = ct(this.onWrapperResize, 500)),
            (this.wrapperResizeObserver = new ResizeObserver(this.debouncedWrapperResize)),
            this.wrapperResizeObserver.observe(document.body),
            this.onWrapperResize(),
            (this.resizeObserver = new ResizeObserver(this.onResize)),
            this.resizeObserver.observe(this.element),
            this.setRect({ width: this.element.offsetWidth, height: this.element.offsetHeight }));
        }
      }),
      (Dt = 0),
      (Ot = class {
        destroy() {
          (this.lenis.off(`virtual-scroll`, this.onSnapDebounced),
            u.removeEventListener(`resize`, this.onWindowResize),
            this.elements.forEach((e) => {
              e.destroy();
            }));
        }
        start() {
          this.isStopped = !1;
        }
        stop() {
          this.isStopped = !0;
        }
        add(e) {
          let t = gt();
          return (this.snaps.set(t, { value: e }), () => this.snaps.delete(t));
        }
        addElement(e, t = {}) {
          let n = gt();
          return (this.elements.set(n, new Et(e, t)), () => this.elements.delete(n));
        }
        addElements(e, t = {}) {
          let n = [...e].map((e) => this.addElement(e, t));
          return () => {
            n.forEach((e) => {
              e();
            });
          };
        }
        previous() {
          this.goTo((this.currentSnapIndex ?? 0) - 1);
        }
        next() {
          this.goTo((this.currentSnapIndex ?? 0) + 1);
        }
        goTo(e) {
          let t = this.computeSnaps();
          if (t.length === 0) return;
          this.currentSnapIndex = Math.max(0, Math.min(e, t.length - 1));
          let n = t[this.currentSnapIndex];
          n !== void 0 &&
            this.lenis.scrollTo(n.value, {
              duration: this.options.duration,
              easing: this.options.easing,
              lerp: this.options.lerp,
              lock: this.options.type === `lock`,
              userData: { initiator: `snap` },
              onStart: () => {
                this.options.onSnapStart?.({ index: this.currentSnapIndex, ...n });
              },
              onComplete: () => {
                this.options.onSnapComplete?.({ index: this.currentSnapIndex, ...n });
              },
            });
        }
        get distanceThreshold() {
          let e = 1 / 0;
          if (this.options.type === `mandatory`) return 1 / 0;
          let { isHorizontal: t } = this.lenis,
            n = t ? `width` : `height`;
          return (
            (e =
              typeof this.options.distanceThreshold == `string` &&
              this.options.distanceThreshold.endsWith(`%`)
                ? (Number(this.options.distanceThreshold.replace(`%`, ``)) / 100) * this.viewport[n]
                : typeof this.options.distanceThreshold == `number`
                  ? this.options.distanceThreshold
                  : this.viewport[n]),
            e
          );
        }
        resize() {
          this.elements.forEach((e) => {
            e.onWrapperResize();
          });
        }
        constructor(
          e,
          {
            type: t = `proximity`,
            lerp: n,
            easing: r,
            duration: i,
            distanceThreshold: a = `50%`,
            debounce: o = 500,
            onSnapStart: s,
            onSnapComplete: c,
          } = {}
        ) {
          (K(this, `options`, void 0),
            K(this, `elements`, new Map()),
            K(this, `snaps`, new Map()),
            K(this, `viewport`, { width: u.innerWidth, height: u.innerHeight }),
            K(this, `isStopped`, !1),
            K(this, `onSnapDebounced`, void 0),
            K(this, `currentSnapIndex`, void 0),
            K(this, `onWindowResize`, () => {
              ((this.viewport.width = u.innerWidth), (this.viewport.height = u.innerHeight));
            }),
            K(this, `computeSnaps`, () => {
              let { isHorizontal: e } = this.lenis,
                t = [...this.snaps.values()];
              return (
                this.elements.forEach(({ rect: n, align: r }) => {
                  let i;
                  r.forEach((r) => {
                    (r === `start`
                      ? (i = n.top)
                      : r === `center`
                        ? (i = e
                            ? n.left + n.width / 2 - this.viewport.width / 2
                            : n.top + n.height / 2 - this.viewport.height / 2)
                        : r === `end` &&
                          (i = e
                            ? n.left + n.width - this.viewport.width
                            : n.top + n.height - this.viewport.height),
                      typeof i == `number` && t.push({ value: Math.ceil(i) }));
                  });
                }),
                (t = t.sort((e, t) => Math.abs(e.value) - Math.abs(t.value))),
                t
              );
            }),
            K(this, `onSnap`, (e) => {
              if (
                this.isStopped ||
                e.event.type === `touchmove` ||
                (this.options.type === `lock` && this.lenis.userData?.initiator === `snap`)
              )
                return;
              let { scroll: t, isHorizontal: n } = this.lenis,
                r = n ? e.deltaX : e.deltaY;
              t = Math.ceil(this.lenis.scroll + r);
              let i = this.computeSnaps();
              if (i.length === 0) return;
              let a,
                o = i.findLastIndex(({ value: e }) => e < t),
                s = i.findIndex(({ value: e }) => e > t);
              if (this.options.type === `lock`) r > 0 ? (a = s) : r < 0 && (a = o);
              else {
                let e = i[o],
                  n = e ? Math.abs(t - e.value) : 1 / 0,
                  r = i[s];
                a = n < (r ? Math.abs(t - r.value) : 1 / 0) ? o : s;
              }
              if (a === void 0 || a === -1) return;
              a = Math.max(0, Math.min(a, i.length - 1));
              let c = i[a];
              Math.abs(t - c.value) <= this.distanceThreshold && this.goTo(a);
            }),
            (this.lenis = e),
            (u.lenis ||= {}),
            (u.lenis.snap = !0),
            (this.options = {
              type: t,
              lerp: n,
              easing: r,
              duration: i,
              distanceThreshold: a,
              debounce: o,
              onSnapStart: s,
              onSnapComplete: c,
            }),
            this.onWindowResize(),
            u.addEventListener(`resize`, this.onWindowResize),
            (this.onSnapDebounced = ct(this.onSnap, this.options.debounce)),
            this.lenis.on(`virtual-scroll`, this.onSnapDebounced));
        }
      }),
      (_t.displayName = `Lenis`),
      L(_t, {
        smooth: { type: U.Boolean, title: `Smooth`, defaultValue: !0 },
        intensity: {
          type: U.Number,
          title: `Intensity`,
          defaultValue: 12,
          step: 1,
          min: 1,
          max: 100,
          hidden(e) {
            return e.smooth === !1;
          },
          description: `This will be ignored on mobile.`,
        },
        infinite: {
          type: U.Boolean,
          title: `Infinite`,
          defaultValue: !1,
          hidden(e) {
            return e.smooth === !1;
          },
        },
        orientation: {
          type: U.Enum,
          defaultValue: `vertical`,
          displaySegmentedControl: !0,
          options: [`vertical`, `horizontal`],
          optionTitles: [`Vertical`, `Horizontal`],
          hidden(e) {
            return e.smooth === !1;
          },
        },
        children: { type: U.ComponentInstance, title: `Content` },
        snap: {
          type: U.Object,
          optional: !0,
          description: `Cooked and served by [darkroom.engineering](https://darkroom.engineering).`,
          controls: {
            type: {
              type: U.Enum,
              defaultValue: `proximity`,
              displaySegmentedControl: !0,
              segmentedControlDirection: `vertical`,
              options: [`proximity`, `mandatory`, `lock`],
              optionTitles: [`Proximity`, `Mandatory`, `Lock`],
            },
            threshold: {
              type: U.Number,
              defaultValue: 50,
              min: 0,
              max: 100,
              unit: `%`,
              hidden: (e) => e.snap.type === `mandatory`,
            },
            snaps: {
              type: U.Array,
              control: {
                type: U.Object,
                controls: {
                  target: { title: `Target`, type: U.ScrollSectionRef },
                  align: {
                    type: U.Enum,
                    defaultValue: `center`,
                    displaySegmentedControl: !0,
                    segmentedControlDirection: `horizontal`,
                    options: [`start`, `center`, `end`],
                    optionIcons: [`align-top`, `align-middle`, `align-bottom`],
                  },
                },
              },
            },
          },
        },
      }));
  }),
  At,
  jt,
  Mt,
  Nt,
  Pt = e(() => {
    (C(),
      R(),
      n(),
      (At = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 7 L 9 0 L 18 7 L 18 18 C 18 19.105 17.105 20 16 20 L 2 20 C 0.895 20 0 19.105 0 18 Z" fill="transparent" height="20px" id="Yetgf1hLA" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--43q7um, rgb(0,0,0))" transform="translate(3 2)" width="18px"/><path d="M 0 10 L 0 0 L 6 0 L 6 10" fill="transparent" height="10px" id="OVUvGI3xg" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--43q7um, rgb(0,0,0))" transform="translate(9 12)" width="6px"/></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`),
      (jt = h((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n ? p(M.div, { ...a, layoutId: r, ref: t }) : p(`div`, { ...a, ref: t });
      })),
      (Mt = ({ height: e, id: t, stroke: n, width: r, ...i }) => ({
        ...i,
        UO5clYVeQ: n ?? i.UO5clYVeQ ?? `rgb(0, 0, 0)`,
      })),
      (Nt = G(
        h(function (e, t) {
          let { style: n, className: r, layoutId: i, variant: a, UO5clYVeQ: o, ...s } = Mt(e);
          return p(jt, {
            ...s,
            className: H(`framer-dcMSq`, r),
            layoutId: i,
            ref: t,
            style: { "--43q7um": o, ...n },
          });
        }),
        [
          `.framer-dcMSq { -webkit-mask: ${At}; aspect-ratio: 1; background-color: var(--43q7um); mask: ${At}; width: 24px; }`,
        ],
        `framer-dcMSq`
      )),
      (Nt.displayName = `Home`),
      L(Nt, {
        UO5clYVeQ: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Stroke`, type: U.Color },
      }));
  }),
  Ft,
  It,
  Lt,
  Rt,
  zt = e(() => {
    (C(),
      R(),
      n(),
      (Ft = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 10 C 0 4.477 4.477 0 10 0 C 15.523 0 20 4.477 20 10 C 20 15.523 15.523 20 10 20 C 4.477 20 0 15.523 0 10 Z" fill="transparent" height="20px" id="UnQ0m64xO" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--43q7um, rgb(0,0,0))" transform="translate(2 2)" width="20px"/><path d="M 0 0 L 4 4 L 8 0" fill="transparent" height="4px" id="ZmloCJ8X5" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--43q7um, rgb(0,0,0))" transform="translate(8 12)" width="8px"/><path d="M 0 0 L 0 8" fill="transparent" height="8px" id="bEGHdCGeb" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--43q7um, rgb(0,0,0))" transform="translate(12 8)" width="1px"/></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`),
      (It = h((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n ? p(M.div, { ...a, layoutId: r, ref: t }) : p(`div`, { ...a, ref: t });
      })),
      (Lt = ({ height: e, id: t, stroke: n, width: r, ...i }) => ({
        ...i,
        UO5clYVeQ: n ?? i.UO5clYVeQ ?? `rgb(0, 0, 0)`,
      })),
      (Rt = G(
        h(function (e, t) {
          let { style: n, className: r, layoutId: i, variant: a, UO5clYVeQ: o, ...s } = Lt(e);
          return p(It, {
            ...s,
            className: H(`framer-m5pZK`, r),
            layoutId: i,
            ref: t,
            style: { "--43q7um": o, ...n },
          });
        }),
        [
          `.framer-m5pZK { -webkit-mask: ${Ft}; aspect-ratio: 1; background-color: var(--43q7um); mask: ${Ft}; width: 24px; }`,
        ],
        `framer-m5pZK`
      )),
      (Rt.displayName = `Arrow Down Circle`),
      L(Rt, {
        UO5clYVeQ: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Stroke`, type: U.Color },
      }));
  }),
  Bt,
  Vt,
  Ht,
  Ut,
  Wt = e(() => {
    (C(),
      R(),
      n(),
      (Bt = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 16 6 L 16 4 C 16 1.791 14.209 0 12 0 L 4 0 C 1.791 0 0 1.791 0 4 L 0 6" fill="transparent" height="6px" id="CL5MVPs1p" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--43q7um, rgb(0,0,0))" transform="translate(4 15)" width="16px"/><path d="M 0 4 C 0 1.791 1.791 0 4 0 C 6.209 0 8 1.791 8 4 C 8 6.209 6.209 8 4 8 C 1.791 8 0 6.209 0 4 Z" fill="transparent" height="8px" id="p09VpxiHj" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--43q7um, rgb(0,0,0))" transform="translate(8 3)" width="8px"/></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`),
      (Vt = h((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n ? p(M.div, { ...a, layoutId: r, ref: t }) : p(`div`, { ...a, ref: t });
      })),
      (Ht = ({ height: e, id: t, stroke: n, width: r, ...i }) => ({
        ...i,
        UO5clYVeQ: n ?? i.UO5clYVeQ ?? `rgb(0, 0, 0)`,
      })),
      (Ut = G(
        h(function (e, t) {
          let { style: n, className: r, layoutId: i, variant: a, UO5clYVeQ: o, ...s } = Ht(e);
          return p(Vt, {
            ...s,
            className: H(`framer-SwQj8`, r),
            layoutId: i,
            ref: t,
            style: { "--43q7um": o, ...n },
          });
        }),
        [
          `.framer-SwQj8 { -webkit-mask: ${Bt}; aspect-ratio: 1; background-color: var(--43q7um); mask: ${Bt}; width: 24px; }`,
        ],
        `framer-SwQj8`
      )),
      (Ut.displayName = `User`),
      L(Ut, {
        UO5clYVeQ: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Stroke`, type: U.Color },
      }));
  }),
  Gt,
  Kt,
  qt,
  Jt,
  Yt = e(() => {
    (C(),
      R(),
      n(),
      (Gt = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 0 L 13 0" fill="transparent" height="1px" id="i9f8eXr1_" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--43q7um, rgb(0,0,0))" transform="translate(8 6)" width="13px"/><path d="M 0 0 L 13 0" fill="transparent" height="1px" id="N6Qhl0Ah5" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--43q7um, rgb(0,0,0))" transform="translate(8 12)" width="13px"/><path d="M 0 0 L 13 0" fill="transparent" height="1px" id="KOd9g02Vc" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--43q7um, rgb(0,0,0))" transform="translate(8 18)" width="13px"/><path d="M 0 0 L 0.01 0" fill="transparent" height="1px" id="xB1iUeU3C" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--43q7um, rgb(0,0,0))" transform="translate(3 6)" width="1px"/><path d="M 0 0 L 0.01 0" fill="transparent" height="1px" id="fgje2UL4p" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--43q7um, rgb(0,0,0))" transform="translate(3 12)" width="1px"/><path d="M 0 0 L 0.01 0" fill="transparent" height="1px" id="cSanNf9Cf" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--43q7um, rgb(0,0,0))" transform="translate(3 18)" width="1px"/></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`),
      (Kt = h((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n ? p(M.div, { ...a, layoutId: r, ref: t }) : p(`div`, { ...a, ref: t });
      })),
      (qt = ({ height: e, id: t, stroke: n, width: r, ...i }) => ({
        ...i,
        UO5clYVeQ: n ?? i.UO5clYVeQ ?? `rgb(0, 0, 0)`,
      })),
      (Jt = G(
        h(function (e, t) {
          let { style: n, className: r, layoutId: i, variant: a, UO5clYVeQ: o, ...s } = qt(e);
          return p(Kt, {
            ...s,
            className: H(`framer-BRx8O`, r),
            layoutId: i,
            ref: t,
            style: { "--43q7um": o, ...n },
          });
        }),
        [
          `.framer-BRx8O { -webkit-mask: ${Gt}; aspect-ratio: 1; background-color: var(--43q7um); mask: ${Gt}; width: 24px; }`,
        ],
        `framer-BRx8O`
      )),
      (Jt.displayName = `List`),
      L(Jt, {
        UO5clYVeQ: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Stroke`, type: U.Color },
      }));
  });
function Xt(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Zt,
  Qt,
  $t,
  en,
  tn,
  nn,
  rn,
  an,
  on,
  sn,
  cn,
  J,
  ln = e(() => {
    (C(),
      R(),
      F(),
      n(),
      Pt(),
      Ge(),
      (Zt = { DXlBoubX1: { hover: !0 } }),
      (Qt = [`DXlBoubX1`, `mSGLLfMj2`]),
      ($t = `framer-ux18V`),
      (en = { DXlBoubX1: `framer-v-tickgc`, mSGLLfMj2: `framer-v-47hvj9` }),
      (tn = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (nn = (e, t) => `translateX(-50%) ${t}`),
      (rn = ({ value: e, children: n }) => {
        let r = y(N),
          i = e ?? r.transition,
          a = t(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return p(N.Provider, { value: a, children: n });
      }),
      (an = { Active: `mSGLLfMj2`, Inactive: `DXlBoubX1` }),
      (on = M.create(s)),
      (sn = ({
        activeColor: e,
        click: t,
        height: n,
        hoverColor: r,
        icon: i,
        id: a,
        link: o,
        normalColor: s,
        tooltip2: c,
        width: l,
        ...u
      }) => ({
        ...u,
        c7GsnMeF8:
          r ?? u.c7GsnMeF8 ?? `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
        h6vpTGLDT:
          e ?? u.h6vpTGLDT ?? `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
        JeXhVUdvt: o ?? u.JeXhVUdvt,
        MCDBVobXq: i ?? u.MCDBVobXq ?? Nt,
        pCxcTweHA: c ?? u.pCxcTweHA ?? `Label`,
        variant: an[u.variant] ?? u.variant ?? `DXlBoubX1`,
        vorbW_KX9: t ?? u.vorbW_KX9,
        yVydie63z:
          s ??
          u.yVydie63z ??
          `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
      })),
      (cn = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (J = G(
        h(function (e, t) {
          let n = r(null),
            i = t ?? n,
            a = k(),
            { activeLocale: o, setLocale: c } = _e();
          Ae();
          let {
              style: l,
              className: u,
              layoutId: d,
              variant: f,
              yVydie63z: m,
              c7GsnMeF8: h,
              MCDBVobXq: g,
              h6vpTGLDT: _,
              vorbW_KX9: v,
              JeXhVUdvt: y,
              pCxcTweHA: x,
              ...S
            } = sn(e),
            {
              baseVariant: C,
              classNames: w,
              clearLoadingGesture: T,
              gestureHandlers: E,
              gestureVariant: D,
              isLoading: O,
              setGestureState: A,
              setVariant: j,
              variants: N,
            } = Ie({
              cycleOrder: Qt,
              defaultVariant: `DXlBoubX1`,
              enabledGestures: Zt,
              ref: i,
              variant: f,
              variantClassNames: en,
            }),
            F = cn(e, N),
            { activeVariantCallback: ee, delay: I } = Ee(C),
            te = ee(async (...e) => {
              if ((A({ isPressed: !1 }), v && (await v(...e)) === !1)) return !1;
            }),
            L = H($t, We),
            R = () => C === `mSGLLfMj2`;
          return p(P, {
            id: d ?? a,
            children: p(on, {
              animate: N,
              initial: !1,
              children: p(rn, {
                value: tn,
                children: p(Oe, {
                  href: y,
                  motionChild: !0,
                  nodeId: `DXlBoubX1`,
                  openInNewTab: !1,
                  scopeId: `BHBkfIN9z`,
                  smoothScroll: !0,
                  children: b(M.a, {
                    ...S,
                    ...E,
                    className: `${H(L, `framer-tickgc`, u, w)} framer-ndh6oy`,
                    "data-framer-name": `Inactive`,
                    "data-highlight": !0,
                    layoutDependency: F,
                    layoutId: `DXlBoubX1`,
                    onTap: te,
                    ref: i,
                    style: {
                      backgroundColor: `rgba(0, 0, 0, 0)`,
                      borderBottomLeftRadius: 8,
                      borderBottomRightRadius: 8,
                      borderTopLeftRadius: 8,
                      borderTopRightRadius: 8,
                      boxShadow: `none`,
                      ...l,
                    },
                    variants: {
                      "DXlBoubX1-hover": {
                        backgroundColor: `rgba(255, 255, 255, 0.1)`,
                        boxShadow: `none`,
                      },
                      mSGLLfMj2: {
                        backgroundColor: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                        boxShadow: `1px 1px 2px 0px rgba(0, 0, 0, 0.25)`,
                      },
                    },
                    ...Xt(
                      {
                        "DXlBoubX1-hover": { "data-framer-name": void 0 },
                        mSGLLfMj2: { "data-framer-name": `Active` },
                      },
                      C,
                      D
                    ),
                    children: [
                      p(ge, {
                        animated: !0,
                        className: `framer-nn5mc5`,
                        Component: g,
                        layoutDependency: F,
                        layoutId: `yfGxRgsx8`,
                        style: { "--43q7um": m },
                        variants: {
                          "DXlBoubX1-hover": { "--43q7um": h },
                          mSGLLfMj2: { "--43q7um": _ },
                        },
                      }),
                      R() &&
                        p(M.div, {
                          className: `framer-bcx4hc`,
                          "data-border": !0,
                          "data-framer-name": `Border frame`,
                          layoutDependency: F,
                          layoutId: `ao875ceWp`,
                          style: {
                            "--border-bottom-width": `1px`,
                            "--border-color": `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                            "--border-left-width": `1px`,
                            "--border-right-width": `1px`,
                            "--border-style": `solid`,
                            "--border-top-width": `1px`,
                            borderBottomLeftRadius: 8,
                            borderBottomRightRadius: 8,
                            borderTopLeftRadius: 8,
                            borderTopRightRadius: 8,
                            mask: `linear-gradient(0deg, rgba(0,0,0,0) 59%, rgba(0, 0, 0, 0.4) 92%) add`,
                            WebkitMask: `linear-gradient(0deg, rgba(0,0,0,0) 59%, rgba(0, 0, 0, 0.4) 92%) add`,
                          },
                        }),
                      p(M.div, {
                        className: `framer-xxzy16`,
                        "data-framer-name": `Text container`,
                        layoutDependency: F,
                        layoutId: `yeAHgtZvD`,
                        style: {
                          backgroundColor: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                          borderBottomLeftRadius: 1e3,
                          borderBottomRightRadius: 1e3,
                          borderTopLeftRadius: 1e3,
                          borderTopRightRadius: 1e3,
                          opacity: 0,
                        },
                        transformTemplate: nn,
                        variants: { "DXlBoubX1-hover": { opacity: 1 } },
                        children: p(ae, {
                          __fromCanvasComponent: !0,
                          children: p(s, {
                            children: p(M.p, {
                              className: `framer-styles-preset-1qbs4qm`,
                              "data-styles-preset": `sKHwX187d`,
                              dir: `auto`,
                              style: {
                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255)))`,
                              },
                              children: `Label`,
                            }),
                          }),
                          className: `framer-155z00y`,
                          fonts: [`Inter`],
                          layoutDependency: F,
                          layoutId: `j4LHHXPvE`,
                          style: {
                            "--extracted-r6o4lv": `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                            "--framer-link-text-color": `rgb(0, 153, 255)`,
                            "--framer-link-text-decoration": `underline`,
                          },
                          text: x,
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                      }),
                    ],
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `.framer-ux18V.framer-ndh6oy, .framer-ux18V .framer-ndh6oy { display: block; }`,
          `.framer-ux18V.framer-tickgc { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 36px; justify-content: center; overflow: visible; padding: 6px; position: relative; text-decoration: none; width: 36px; }`,
          `.framer-ux18V .framer-nn5mc5 { aspect-ratio: 1 / 1; flex: 1 0 0px; height: auto; position: relative; width: 1px; }`,
          `.framer-ux18V .framer-bcx4hc { bottom: 0px; flex: none; left: 0px; overflow: var(--overflow-clip-fallback, clip); position: absolute; right: 0px; top: 0px; will-change: var(--framer-will-change-override, transform); z-index: 1; }`,
          `.framer-ux18V .framer-xxzy16 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; left: 47%; overflow: var(--overflow-clip-fallback, clip); padding: 4px 10px 4px 10px; position: absolute; top: -32px; width: min-content; will-change: var(--framer-will-change-override, transform); z-index: 1; }`,
          `.framer-ux18V .framer-155z00y { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-ux18V.framer-v-47hvj9 .framer-nn5mc5 { z-index: 2; }`,
          `.framer-ux18V.framer-v-tickgc.hover .framer-xxzy16 { top: -44px; }`,
          ...Ve,
          `.framer-ux18V[data-border="true"]::after, .framer-ux18V [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-ux18V`
      )),
      (J.displayName = `Icon Container`),
      (J.defaultProps = { height: 36, width: 36 }),
      L(J, {
        variant: {
          options: [`DXlBoubX1`, `mSGLLfMj2`],
          optionTitles: [`Inactive`, `Active`],
          title: `Variant`,
          type: U.Enum,
        },
        yVydie63z: {
          defaultValue: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255)) /* {"name":"Pure white"} */`,
          title: `Normal color`,
          type: U.Color,
        },
        c7GsnMeF8: {
          defaultValue: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0)) /* {"name":"Pure dark"} */`,
          title: `Hover color`,
          type: U.Color,
        },
        MCDBVobXq: {
          defaultValue: {
            identifier: `module:3lkdhee81jUSTW6RHOMv/e7mANpUGyte0G5Z3ppW8/uc9A39LmK.js:default`,
            moduleId: `3lkdhee81jUSTW6RHOMv`,
          },
          setModuleId: `fiHEoJwBMFnT6QLOcpPz`,
          title: `Icon`,
          type: U.VectorSetItem,
        },
        h6vpTGLDT: {
          defaultValue: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0)) /* {"name":"Pure dark"} */`,
          title: `Active color`,
          type: U.Color,
        },
        vorbW_KX9: { title: `Click`, type: U.EventHandler },
        JeXhVUdvt: { title: `Link`, type: U.Link },
        pCxcTweHA: {
          defaultValue: `Label`,
          displayTextArea: !1,
          title: `Tooltip 2`,
          type: U.String,
        },
        onpCxcTweHAChange: { changes: `pCxcTweHA`, type: U.ChangeHandler },
      }),
      oe(
        J,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...ie(He),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function un(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var dn,
  fn,
  pn,
  mn,
  hn,
  Y,
  gn,
  _n,
  vn,
  yn,
  bn,
  X,
  xn = e(() => {
    (C(),
      R(),
      F(),
      n(),
      Pt(),
      zt(),
      Wt(),
      Yt(),
      ln(),
      (dn = B(J)),
      (fn = [`qROGYCSIj`, `YpIQuw6i9`, `feNbYdqXA`, `wzEPslJAb`]),
      (pn = `framer-A9IOQ`),
      (mn = {
        feNbYdqXA: `framer-v-10d39se`,
        qROGYCSIj: `framer-v-1feovps`,
        wzEPslJAb: `framer-v-jx0i4n`,
        YpIQuw6i9: `framer-v-zidtkx`,
      }),
      (hn = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Y = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (gn = ({ value: e, children: n }) => {
        let r = y(N),
          i = e ?? r.transition,
          a = t(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return p(N.Provider, { value: a, children: n });
      }),
      (_n = {
        "404 page": `wzEPslJAb`,
        about: `YpIQuw6i9`,
        home: `qROGYCSIj`,
        projects: `feNbYdqXA`,
      }),
      (vn = M.create(s)),
      (yn = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: _n[r.variant] ?? r.variant ?? `qROGYCSIj`,
      })),
      (bn = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (X = G(
        h(function (e, t) {
          let n = r(null),
            i = t ?? n,
            a = k(),
            { activeLocale: o, setLocale: s } = _e(),
            c = Ae(),
            { style: l, className: u, layoutId: d, variant: f, ...m } = yn(e),
            {
              baseVariant: h,
              classNames: g,
              clearLoadingGesture: _,
              gestureHandlers: v,
              gestureVariant: y,
              isLoading: x,
              setGestureState: S,
              setVariant: C,
              variants: w,
            } = Ie({
              cycleOrder: fn,
              defaultVariant: `qROGYCSIj`,
              ref: i,
              variant: f,
              variantClassNames: mn,
            }),
            T = bn(e, w),
            { activeVariantCallback: E, delay: D } = Ee(h),
            O = E(async (...e) => {
              C(`qROGYCSIj`);
            }),
            A = E(async (...e) => {
              C(`YpIQuw6i9`);
            }),
            j = E(async (...e) => {
              C(`feNbYdqXA`);
            }),
            N = H(pn);
          return (
            Se(),
            p(P, {
              id: d ?? a,
              children: p(vn, {
                animate: w,
                initial: !1,
                children: p(gn, {
                  value: hn,
                  children: p(M.nav, {
                    ...m,
                    ...v,
                    className: H(N, `framer-1feovps`, u, g),
                    "data-framer-name": `home`,
                    layoutDependency: T,
                    layoutId: `qROGYCSIj`,
                    ref: i,
                    style: {
                      backgroundColor: `var(--token-f2aee064-1cc8-4761-9d6f-18594c7adf24, rgb(44, 44, 44))`,
                      borderBottomLeftRadius: 12,
                      borderBottomRightRadius: 12,
                      borderTopLeftRadius: 12,
                      borderTopRightRadius: 12,
                      ...l,
                    },
                    ...un(
                      {
                        feNbYdqXA: { "data-framer-name": `projects` },
                        wzEPslJAb: { "data-framer-name": `404 page` },
                        YpIQuw6i9: { "data-framer-name": `about` },
                      },
                      h,
                      y
                    ),
                    children: b(M.div, {
                      className: `framer-te94mu`,
                      "data-framer-name": `Nav container`,
                      layoutDependency: T,
                      layoutId: `VLr2B4Q5r`,
                      style: {
                        backgroundColor: `var(--token-69889405-7eea-4deb-8a4d-c7cd236dc041, rgb(68, 68, 68))`,
                        borderBottomLeftRadius: 8,
                        borderBottomRightRadius: 8,
                        borderTopLeftRadius: 8,
                        borderTopRightRadius: 8,
                      },
                      children: [
                        p(Re, {
                          links: [
                            { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          ],
                          children: (e) =>
                            p(V, {
                              height: 36,
                              y: (c?.y || 0) + (4 + ((c?.height || 200) - 8 - 44) / 2) + 4,
                              children: p(W, {
                                className: `framer-2rx7c6-container`,
                                layoutDependency: T,
                                layoutId: `SzPk6kmeu-container`,
                                nodeId: `SzPk6kmeu`,
                                rendersWithMotion: !0,
                                scopeId: `O0q8u08As`,
                                children: p(J, {
                                  c7GsnMeF8: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                                  h6vpTGLDT: `var(--token-23300cb5-69d3-4523-98ae-aa0396a0f349, rgb(115, 199, 255))`,
                                  height: `100%`,
                                  id: `SzPk6kmeu`,
                                  JeXhVUdvt: e[0],
                                  layoutId: `SzPk6kmeu`,
                                  MCDBVobXq: Nt,
                                  pCxcTweHA: `Home`,
                                  variant: Y(`mSGLLfMj2`),
                                  width: `100%`,
                                  yVydie63z: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                                  ...un(
                                    {
                                      feNbYdqXA: {
                                        JeXhVUdvt: e[2],
                                        variant: Y(`DXlBoubX1`),
                                        vorbW_KX9: O,
                                      },
                                      wzEPslJAb: {
                                        JeXhVUdvt: e[3],
                                        variant: Y(`DXlBoubX1`),
                                        vorbW_KX9: O,
                                      },
                                      YpIQuw6i9: {
                                        JeXhVUdvt: e[1],
                                        variant: Y(`DXlBoubX1`),
                                        vorbW_KX9: O,
                                      },
                                    },
                                    h,
                                    y
                                  ),
                                }),
                              }),
                            }),
                        }),
                        p(Re, {
                          links: [
                            { href: { webPageId: `mFOF3J6qv` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `mFOF3J6qv` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `mFOF3J6qv` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `mFOF3J6qv` }, implicitPathVariables: void 0 },
                          ],
                          children: (e) =>
                            p(V, {
                              height: 36,
                              y: (c?.y || 0) + (4 + ((c?.height || 200) - 8 - 44) / 2) + 4,
                              children: p(W, {
                                className: `framer-1xwenvj-container`,
                                layoutDependency: T,
                                layoutId: `IvpLuT1r7-container`,
                                nodeId: `IvpLuT1r7`,
                                rendersWithMotion: !0,
                                scopeId: `O0q8u08As`,
                                children: p(J, {
                                  c7GsnMeF8: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                                  h6vpTGLDT: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                  height: `100%`,
                                  id: `IvpLuT1r7`,
                                  JeXhVUdvt: e[0],
                                  layoutId: `IvpLuT1r7`,
                                  MCDBVobXq: Ut,
                                  pCxcTweHA: `About me`,
                                  variant: Y(`DXlBoubX1`),
                                  vorbW_KX9: A,
                                  width: `100%`,
                                  yVydie63z: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                                  ...un(
                                    {
                                      feNbYdqXA: { JeXhVUdvt: e[2] },
                                      wzEPslJAb: { JeXhVUdvt: e[3] },
                                      YpIQuw6i9: {
                                        h6vpTGLDT: `var(--token-4b6f0928-441f-45e4-b403-dbe8d9d61516, rgb(92, 247, 177))`,
                                        JeXhVUdvt: e[1],
                                        variant: Y(`mSGLLfMj2`),
                                      },
                                    },
                                    h,
                                    y
                                  ),
                                }),
                              }),
                            }),
                        }),
                        p(Re, {
                          links: [
                            { href: { webPageId: `XwlkX_tMG` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `XwlkX_tMG` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `XwlkX_tMG` }, implicitPathVariables: void 0 },
                            { href: { webPageId: `XwlkX_tMG` }, implicitPathVariables: void 0 },
                          ],
                          children: (e) =>
                            p(V, {
                              height: 36,
                              y: (c?.y || 0) + (4 + ((c?.height || 200) - 8 - 44) / 2) + 4,
                              children: p(W, {
                                className: `framer-pyfuw8-container`,
                                layoutDependency: T,
                                layoutId: `LunmggA9W-container`,
                                nodeId: `LunmggA9W`,
                                rendersWithMotion: !0,
                                scopeId: `O0q8u08As`,
                                children: p(J, {
                                  c7GsnMeF8: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                                  h6vpTGLDT: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                  height: `100%`,
                                  id: `LunmggA9W`,
                                  JeXhVUdvt: e[0],
                                  layoutId: `LunmggA9W`,
                                  MCDBVobXq: Jt,
                                  pCxcTweHA: `Projects`,
                                  variant: Y(`DXlBoubX1`),
                                  vorbW_KX9: j,
                                  width: `100%`,
                                  yVydie63z: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                                  ...un(
                                    {
                                      feNbYdqXA: {
                                        h6vpTGLDT: `var(--token-8241e949-6ec8-41e8-b601-a3b7ad0aee28, rgb(255, 199, 94))`,
                                        JeXhVUdvt: e[2],
                                        variant: Y(`mSGLLfMj2`),
                                      },
                                      wzEPslJAb: { JeXhVUdvt: e[3] },
                                      YpIQuw6i9: { JeXhVUdvt: e[1] },
                                    },
                                    h,
                                    y
                                  ),
                                }),
                              }),
                            }),
                        }),
                        p(V, {
                          height: 36,
                          y: (c?.y || 0) + (4 + ((c?.height || 200) - 8 - 44) / 2) + 4,
                          children: p(W, {
                            className: `framer-vx8pdu-container`,
                            layoutDependency: T,
                            layoutId: `G3GDc1hB_-container`,
                            nodeId: `G3GDc1hB_`,
                            rendersWithMotion: !0,
                            scopeId: `O0q8u08As`,
                            children: p(J, {
                              c7GsnMeF8: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                              h6vpTGLDT: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                              height: `100%`,
                              id: `G3GDc1hB_`,
                              JeXhVUdvt: `https://framer.link/Cisayri`,
                              layoutId: `G3GDc1hB_`,
                              MCDBVobXq: Rt,
                              pCxcTweHA: `Download resume`,
                              variant: Y(`DXlBoubX1`),
                              width: `100%`,
                              yVydie63z: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                              ...un(
                                {
                                  feNbYdqXA: {
                                    h6vpTGLDT: `var(--token-8241e949-6ec8-41e8-b601-a3b7ad0aee28, rgb(255, 199, 94))`,
                                  },
                                },
                                h,
                                y
                              ),
                            }),
                          }),
                        }),
                      ],
                    }),
                  }),
                }),
              }),
            })
          );
        }),
        [
          `.framer-A9IOQ.framer-19agcfe, .framer-A9IOQ .framer-19agcfe { display: block; }`,
          `.framer-A9IOQ.framer-1feovps { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 4px; position: relative; width: min-content; }`,
          `.framer-A9IOQ .framer-te94mu { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: center; overflow: visible; padding: 4px; position: relative; width: min-content; }`,
          `.framer-A9IOQ .framer-2rx7c6-container, .framer-A9IOQ .framer-1xwenvj-container, .framer-A9IOQ .framer-pyfuw8-container, .framer-A9IOQ .framer-vx8pdu-container { flex: none; height: auto; position: relative; width: auto; }`,
        ],
        `framer-A9IOQ`
      )),
      (X.displayName = `Navigation`),
      (X.defaultProps = { height: 52, width: 184 }),
      L(X, {
        variant: {
          options: [`qROGYCSIj`, `YpIQuw6i9`, `feNbYdqXA`, `wzEPslJAb`],
          optionTitles: [`home`, `about`, `projects`, `404 page`],
          title: `Variant`,
          type: U.Enum,
        },
      }),
      oe(X, [{ explicitInter: !0, fonts: [] }, ...dn], { supportsExplicitInterCodegen: !0 }),
      (X.loader = { load: (e, t) => (t.locale, Promise.allSettled([Ce(J, {}, t)])) }));
  }),
  Sn,
  Cn,
  wn,
  Tn,
  En,
  Dn,
  On,
  kn = e(() => {
    (C(),
      R(),
      n(),
      (Sn = `var(--framer-icon-mask)`),
      (Cn = h(function (e, t) {
        return p(`svg`, { ...e, ref: t, children: e.children });
      })),
      (wn = M.create(Cn)),
      (Tn = h((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? p(wn, { ...a, layoutId: r, ref: t, children: i })
          : p(`svg`, { ...a, ref: t, children: i });
      })),
      (En = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 18.993 2.206 C 18.876 1.737 18.54 1.353 18.09 1.175 C 14.951 -0.033 9.75 0 9.75 0 C 9.75 0 4.549 -0.033 1.406 1.179 C 0.957 1.358 0.621 1.742 0.503 2.211 C 0.288 3.051 0 4.696 0 7.5 C 0 10.304 0.288 11.949 0.507 12.794 C 0.625 13.261 0.959 13.643 1.406 13.821 C 4.549 15.033 9.75 15 9.75 15 C 9.75 15 14.951 15.033 18.094 13.821 C 18.542 13.644 18.878 13.262 18.997 12.794 C 19.216 11.95 19.504 10.304 19.504 7.5 C 19.504 4.696 19.212 3.051 18.993 2.206 Z M 8.25 10.5 L 8.25 4.5 L 12.75 7.5 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="15.000173729153522px" id="Kxf_tc1rc" transform="translate(2.25 4.5)" width="19.503749999999997px"/><path d="M 4.5 3 L 0 0 L 0 6 Z" fill="transparent" height="6px" id="OiQVq1BcP" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(10.5 9)" width="4.5px"/><path d="M 0 7.5 C 0 10.304 0.288 11.949 0.507 12.794 C 0.625 13.261 0.959 13.643 1.406 13.821 C 4.549 15.033 9.75 15 9.75 15 C 9.75 15 14.951 15.033 18.094 13.821 C 18.542 13.644 18.878 13.262 18.997 12.794 C 19.216 11.95 19.504 10.304 19.504 7.5 C 19.504 4.696 19.216 3.052 18.997 2.206 C 18.879 1.737 18.543 1.353 18.094 1.175 C 14.951 -0.033 9.75 0 9.75 0 C 9.75 0 4.549 -0.033 1.406 1.179 C 0.957 1.358 0.621 1.742 0.503 2.211 C 0.288 3.051 0 4.696 0 7.5 Z" fill="transparent" height="15.000173729153499px" id="f0uv60ll0" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(2.25 4.5)" width="19.503749999999997px"/></svg>`),
      (Dn = ({ alpha: e, color: t, height: n, id: r, width: i, width1: a, ...o }) => ({
        ...o,
        ezTt3ayMo: t ?? o.ezTt3ayMo ?? `rgb(0, 0, 0)`,
        lschgej4H: a ?? o.lschgej4H ?? 1.5,
        qxTvv_EBh: e ?? o.qxTvv_EBh,
      })),
      (On = G(
        h(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              ezTt3ayMo: o,
              lschgej4H: s,
              qxTvv_EBh: c,
              ...l
            } = Dn(e),
            u = be(`3761207643`, En);
          return p(Tn, {
            ...l,
            className: H(`framer-KIxjp`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1m6trwb": c, "--21h8s6": o, "--pgex8v": s, ...n },
            viewBox: `0 0 24 24`,
            children: p(`use`, { href: u }),
          });
        }),
        [
          `.framer-KIxjp { -webkit-mask: ${Sn}; aspect-ratio: 1; display: block; mask: ${Sn}; width: 24px; }`,
        ],
        `framer-KIxjp`
      )),
      (On.displayName = `Youtube Logo`),
      L(On, {
        ezTt3ayMo: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: U.Color },
        lschgej4H: {
          defaultValue: 1.5,
          displayStepper: !0,
          hidden: !1,
          max: 6,
          min: 0,
          step: 0.5,
          title: `Width`,
          type: U.Number,
        },
        qxTvv_EBh: {
          defaultValue: 0,
          displayStepper: !0,
          hidden: !1,
          max: 1,
          min: 0,
          step: 0.1,
          title: `Alpha`,
          type: U.Number,
        },
      }));
  }),
  An,
  jn,
  Mn,
  Nn,
  Pn,
  Fn,
  In,
  Ln = e(() => {
    (C(),
      R(),
      n(),
      (An = `var(--framer-icon-mask)`),
      (jn = h(function (e, t) {
        return p(`svg`, { ...e, ref: t, children: e.children });
      })),
      (Mn = M.create(jn)),
      (Nn = h((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? p(Mn, { ...a, layoutId: r, ref: t, children: i })
          : p(`svg`, { ...a, ref: t, children: i });
      })),
      (Pn = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 13.5 0 L 4.5 0 C 2.015 0 0 2.015 0 4.5 L 0 13.5 C 0 15.985 2.015 18 4.5 18 L 13.5 18 C 15.985 18 18 15.985 18 13.5 L 18 4.5 C 18 2.015 15.985 0 13.5 0 Z M 9 12.75 C 6.929 12.75 5.25 11.071 5.25 9 C 5.25 6.929 6.929 5.25 9 5.25 C 11.071 5.25 12.75 6.929 12.75 9 C 12.75 11.071 11.071 12.75 9 12.75 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="18px" id="SuXKGhab5" transform="translate(3 3)" width="18px"/><path d="M 4.5 18 C 2.015 18 0 15.985 0 13.5 L 0 4.5 C 0 2.015 2.015 0 4.5 0 L 13.5 0 C 15.985 0 18 2.015 18 4.5 L 18 13.5 C 18 15.985 15.985 18 13.5 18 Z" fill="transparent" height="18px" id="vvJ8FLDVj" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(3 3)" width="18px"/><path d="M 0 3.75 C 0 1.679 1.679 0 3.75 0 C 5.821 0 7.5 1.679 7.5 3.75 C 7.5 5.821 5.821 7.5 3.75 7.5 C 1.679 7.5 0 5.821 0 3.75 Z" fill="transparent" height="7.5px" id="Q3v7fjWhv" stroke-dasharray="" stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="10" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(8.25 8.25)" width="7.5px"/><path d="M 0 1.125 C 0 0.504 0.504 0 1.125 0 C 1.746 0 2.25 0.504 2.25 1.125 C 2.25 1.746 1.746 2.25 1.125 2.25 C 0.504 2.25 0 1.746 0 1.125 Z" fill="var(--21h8s6, rgb(0, 0, 0))" height="2.25px" id="VxeO4Hprj" transform="translate(15.75 6)" width="2.25px"/></svg>`),
      (Fn = ({ alpha: e, color: t, height: n, id: r, width: i, width1: a, ...o }) => ({
        ...o,
        ezTt3ayMo: t ?? o.ezTt3ayMo ?? `rgb(0, 0, 0)`,
        lschgej4H: a ?? o.lschgej4H ?? 1.5,
        qxTvv_EBh: e ?? o.qxTvv_EBh,
      })),
      (In = G(
        h(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              ezTt3ayMo: o,
              lschgej4H: s,
              qxTvv_EBh: c,
              ...l
            } = Fn(e),
            u = be(`942143898`, Pn);
          return p(Nn, {
            ...l,
            className: H(`framer-SHCqu`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1m6trwb": c, "--21h8s6": o, "--pgex8v": s, ...n },
            viewBox: `0 0 24 24`,
            children: p(`use`, { href: u }),
          });
        }),
        [
          `.framer-SHCqu { -webkit-mask: ${An}; aspect-ratio: 1; display: block; mask: ${An}; width: 24px; }`,
        ],
        `framer-SHCqu`
      )),
      (In.displayName = `Instagram Logo`),
      L(In, {
        ezTt3ayMo: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: U.Color },
        lschgej4H: {
          defaultValue: 1.5,
          displayStepper: !0,
          hidden: !1,
          max: 6,
          min: 0,
          step: 0.5,
          title: `Width`,
          type: U.Number,
        },
        qxTvv_EBh: {
          defaultValue: 0,
          displayStepper: !0,
          hidden: !1,
          max: 1,
          min: 0,
          step: 0.1,
          title: `Alpha`,
          type: U.Number,
        },
      }));
  });
function Rn(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var zn,
  Bn,
  Vn,
  Hn,
  Un,
  Wn,
  Gn,
  Kn,
  Z,
  qn = e(() => {
    (C(),
      R(),
      F(),
      n(),
      qe(),
      (zn = { lqYBfxgdB: { hover: !0 } }),
      (Bn = `framer-xsnKr`),
      (Vn = { lqYBfxgdB: `framer-v-2pbfwr` }),
      (Hn = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Un = ({ value: e, children: n }) => {
        let r = y(N),
          i = e ?? r.transition,
          a = t(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return p(N.Provider, { value: a, children: n });
      }),
      (Wn = M.create(s)),
      (Gn = ({ height: e, icon: t, id: n, link: r, width: i, ...a }) => ({
        ...a,
        bSXbFsRta: r ?? a.bSXbFsRta,
        S5BycqwuI: t ?? a.S5BycqwuI ?? Ye,
      })),
      (Kn = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Z = G(
        h(function (e, t) {
          let n = r(null),
            i = t ?? n,
            a = k(),
            { activeLocale: o, setLocale: s } = _e();
          Ae();
          let {
              style: c,
              className: l,
              layoutId: u,
              variant: d,
              S5BycqwuI: f,
              bSXbFsRta: m,
              ...h
            } = Gn(e),
            {
              baseVariant: g,
              classNames: _,
              clearLoadingGesture: v,
              gestureHandlers: y,
              gestureVariant: x,
              isLoading: S,
              setGestureState: C,
              setVariant: w,
              variants: T,
            } = Ie({
              defaultVariant: `lqYBfxgdB`,
              enabledGestures: zn,
              ref: i,
              variant: d,
              variantClassNames: Vn,
            }),
            E = Kn(e, T),
            D = H(Bn);
          return p(P, {
            id: u ?? a,
            children: p(Wn, {
              animate: T,
              initial: !1,
              children: p(Un, {
                value: Hn,
                children: p(Oe, {
                  href: m,
                  motionChild: !0,
                  nodeId: `lqYBfxgdB`,
                  openInNewTab: !0,
                  scopeId: `HvbPXzTHp`,
                  children: b(M.a, {
                    ...h,
                    ...y,
                    className: `${H(D, `framer-2pbfwr`, l, _)} framer-h04yu6`,
                    "data-framer-name": `Variant 1`,
                    layoutDependency: E,
                    layoutId: `lqYBfxgdB`,
                    ref: i,
                    style: { ...c },
                    ...Rn({ "lqYBfxgdB-hover": { "data-framer-name": void 0 } }, g, x),
                    children: [
                      p(ge, {
                        animated: !0,
                        className: `framer-1m4ddpd`,
                        Component: f,
                        layoutDependency: E,
                        layoutId: `igdt5h22c`,
                        style: {
                          "--1m6trwb": 0,
                          "--21h8s6": `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                          "--pgex8v": 1.5,
                        },
                      }),
                      p(M.div, {
                        className: `framer-zupkoh`,
                        "data-framer-name": `Overlay frame`,
                        layoutDependency: E,
                        layoutId: `POvf4vUVp`,
                        style: {
                          backgroundColor: `var(--token-c0e9ae17-2dec-466e-8b00-43df29ab0a88, rgba(255, 255, 255, 0.1))`,
                          opacity: 0,
                          scale: 0,
                        },
                        variants: { "lqYBfxgdB-hover": { opacity: 1, scale: 1 } },
                      }),
                    ],
                  }),
                }),
              }),
            }),
          });
        }),
        [
          `.framer-xsnKr.framer-h04yu6, .framer-xsnKr .framer-h04yu6 { display: block; }`,
          `.framer-xsnKr.framer-2pbfwr { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 32px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 4px; position: relative; text-decoration: none; width: 32px; }`,
          `.framer-xsnKr .framer-1m4ddpd { aspect-ratio: 1 / 1; flex: 1 0 0px; height: auto; position: relative; width: 1px; z-index: 1; }`,
          `.framer-xsnKr .framer-zupkoh { bottom: 0px; flex: none; left: 0px; overflow: var(--overflow-clip-fallback, clip); position: absolute; right: 0px; top: 0px; z-index: 1; }`,
        ],
        `framer-xsnKr`
      )),
      (Z.displayName = `Social Icon`),
      (Z.defaultProps = { height: 32, width: 32 }),
      L(Z, {
        S5BycqwuI: {
          defaultValue: {
            identifier: `module:oMiuMYAdxzz5yk7pBqrm/j2eV5wGWikO42mvtQ2hM/Xx_sbLkzD.js:default`,
            moduleId: `oMiuMYAdxzz5yk7pBqrm`,
          },
          setModuleId: `omX0gWFPqDwhaiWwf6ab`,
          title: `Icon`,
          type: U.VectorSetItem,
        },
        bSXbFsRta: { title: `Link`, type: U.Link },
      }),
      oe(Z, [{ explicitInter: !0, fonts: [] }], { supportsExplicitInterCodegen: !0 }));
  }),
  Jn,
  Yn,
  Xn,
  Zn,
  Qn = e(() => {
    (C(),
      R(),
      n(),
      (Jn = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 2 13 C 0.895 13 0 12.105 0 11 L 0 2 C 0 0.895 0.895 0 2 0 L 11 0 C 12.105 0 13 0.895 13 2 L 13 11 C 13 12.105 12.105 13 11 13 Z" fill="transparent" height="13px" id="ca6EcOpa1" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--43q7um, rgb(0,0,0))" transform="translate(9 9)" width="13px"/><path d="M 3 13 L 2 13 C 0.895 13 0 12.105 0 11 L 0 2 C 0 0.895 0.895 0 2 0 L 11 0 C 12.105 0 13 0.895 13 2 L 13 3" fill="transparent" height="13px" id="Jw01XYGQx" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--43q7um, rgb(0,0,0))" transform="translate(2 2)" width="13px"/></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`),
      (Yn = h((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n ? p(M.div, { ...a, layoutId: r, ref: t }) : p(`div`, { ...a, ref: t });
      })),
      (Xn = ({ height: e, id: t, stroke: n, width: r, ...i }) => ({
        ...i,
        UO5clYVeQ: n ?? i.UO5clYVeQ ?? `rgb(0, 0, 0)`,
      })),
      (Zn = G(
        h(function (e, t) {
          let { style: n, className: r, layoutId: i, variant: a, UO5clYVeQ: o, ...s } = Xn(e);
          return p(Yn, {
            ...s,
            className: H(`framer-eUcs1`, r),
            layoutId: i,
            ref: t,
            style: { "--43q7um": o, ...n },
          });
        }),
        [
          `.framer-eUcs1 { -webkit-mask: ${Jn}; aspect-ratio: 1; background-color: var(--43q7um); mask: ${Jn}; width: 24px; }`,
        ],
        `framer-eUcs1`
      )),
      (Zn.displayName = `Copy`),
      L(Zn, {
        UO5clYVeQ: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Stroke`, type: U.Color },
      }));
  });
function $n(e) {
  let {
      label: t = `Copy to Clipboard`,
      success: n = `Copied!`,
      content: r,
      trackingId: i,
      fill: o = `#06F`,
      color: s = `#FFF`,
      font: c = { fontFamily: `Inter`, fontWeight: 500, fontSize: 16, lineHeight: 1 },
      hoverOptions: u,
      style: d,
      onClick: f,
      padding: m = 10,
      paddingPerSide: h,
      paddingTop: g = 10,
      paddingRight: _ = 10,
      paddingBottom: y = 10,
      paddingLeft: x = 10,
      borderRadius: S = 50,
      isMixedBorderRadius: C,
      topLeftRadius: w = 50,
      topRightRadius: T = 50,
      bottomRightRadius: E = 50,
      bottomLeftRadius: D = 50,
      ...O
    } = e,
    k = h ? `${g}px ${_}px ${y}px ${x}px` : `${m}px`,
    A = C ? `${w}px ${T}px ${E}px ${D}px` : `${S}px`,
    j = ue(),
    [N, P] = l(!1),
    F = r ?? ``,
    ee = (e) => {
      try {
        let t = document.createElement(`textarea`);
        ((t.value = e),
          t.setAttribute(`readonly`, ``),
          (t.style.position = `absolute`),
          (t.style.left = `-9999px`),
          document.body.appendChild(t),
          t.select());
        let n = document.execCommand(`copy`);
        return (document.body.removeChild(t), n);
      } catch {
        return !1;
      }
    },
    I = v(async () => {
      let e = !1;
      try {
        a !== void 0 && a.clipboard?.writeText
          ? (await a.clipboard.writeText(F), (e = !0))
          : typeof document < `u` && (e = ee(F));
      } catch {
        typeof document < `u` && (e = ee(F));
      }
      (e && (P(!0), setTimeout(() => P(!1), 2e3)), i && j(i), f?.());
    }, [F, f, i, j]);
  return b(M.button, {
    type: `button`,
    style: {
      fontFamily: `Inter`,
      fontWeight: 500,
      fontSize: 16,
      lineHeight: 1,
      display: `inline-flex`,
      position: `relative`,
      placeItems: `center`,
      placeContent: `center`,
      whiteSpace: `nowrap`,
      backgroundColor: o,
      color: s,
      borderRadius: A,
      padding: k,
      cursor: `pointer`,
      userSelect: `none`,
      letterSpacing: `-0.2px`,
      WebkitTapHighlightColor: `rgba(0, 0, 0, 0)`,
      border: `none`,
      outline: `none`,
      ...d,
      ...c,
    },
    onClick: I,
    ...O,
    whileHover: u,
    transition: u?.transition,
    onFocus: (e) => {
      ((e.currentTarget.style.outline = `none`),
        (e.currentTarget.style.border = `none`),
        (e.currentTarget.style.boxShadow = `none`));
    },
    onBlur: (e) => {
      ((e.currentTarget.style.outline = `none`),
        (e.currentTarget.style.border = `none`),
        (e.currentTarget.style.boxShadow = `none`));
    },
    onMouseDown: (e) => {
      ((e.currentTarget.style.outline = `none`),
        (e.currentTarget.style.border = `none`),
        (e.currentTarget.style.boxShadow = `none`));
    },
    onMouseUp: (e) => {
      ((e.currentTarget.style.outline = `none`),
        (e.currentTarget.style.border = `none`),
        (e.currentTarget.style.boxShadow = `none`));
    },
    "aria-live": `polite`,
    "aria-label": t,
    children: [
      p(`span`, {
        "aria-hidden": !0,
        style: {
          position: `absolute`,
          visibility: `hidden`,
          whiteSpace: `nowrap`,
          pointerEvents: `none`,
        },
        children: t,
      }),
      b(`span`, {
        style: { position: `relative`, display: `grid`, placeItems: `center` },
        children: [
          p(
            M.span,
            {
              style: { gridArea: `1 / 1`, whiteSpace: `nowrap` },
              initial: !1,
              animate: { opacity: +!N },
              transition: { duration: 0.25 },
              children: t,
            },
            `label`
          ),
          p(
            M.span,
            {
              style: { gridArea: `1 / 1`, whiteSpace: `nowrap` },
              initial: !1,
              animate: { opacity: +!!N },
              transition: { duration: 0.25 },
              "aria-hidden": !N,
              children: n,
            },
            `success`
          ),
        ],
      }),
    ],
  });
}
var er = e(() => {
    (i(),
      C(),
      n(),
      R(),
      F(),
      ($n.displayName = `Clipboard`),
      L($n, {
        content: {
          type: U.String,
          title: `Content`,
          displayTextArea: !0,
          defaultValue: `When clicked, this will be copied to the clipboard.`,
        },
        label: { title: `Label`, type: U.String, defaultValue: `Copy to Clipboard` },
        success: { title: `Success`, type: U.String, defaultValue: `Copied!` },
        trackingId: { title: `Tracking`, type: U.TrackingId, placeholder: `ID` },
        fill: { type: U.Color, title: `Fill`, defaultValue: `#06F` },
        color: { type: U.Color, title: `Text`, defaultValue: `#FFF` },
        font: {
          type: U.Font,
          title: `Font`,
          controls: `extended`,
          defaultValue: { fontFamily: `Inter`, fontWeight: 500, fontSize: 16, lineHeight: 1 },
        },
        hoverOptions: {
          type: U.Object,
          title: `Hover`,
          buttonTitle: `Effect`,
          optional: !0,
          controls: {
            scale: {
              type: U.Number,
              title: `Scale`,
              min: 0,
              max: 10,
              displayStepper: !0,
              step: 0.01,
              defaultValue: 1.05,
            },
            backgroundColor: {
              type: U.Color,
              title: `Fill`,
              defaultValue: `#0088FF`,
              optional: !0,
            },
            color: { type: U.Color, title: `Color`, defaultValue: `#FFF`, optional: !0 },
            transition: {
              type: U.Transition,
              title: `Transition`,
              defaultValue: { type: `spring`, stiffness: 400, damping: 30 },
            },
          },
        },
        padding: {
          title: `Padding`,
          type: U.FusedNumber,
          toggleKey: `paddingPerSide`,
          toggleTitles: [`Padding`, `Padding per side`],
          defaultValue: 10,
          valueKeys: [`paddingTop`, `paddingRight`, `paddingBottom`, `paddingLeft`],
          valueLabels: [`T`, `R`, `B`, `L`],
          min: 0,
        },
        borderRadius: {
          title: `Radius`,
          type: U.FusedNumber,
          toggleKey: `isMixedBorderRadius`,
          toggleTitles: [`Radius`, `Radius per corner`],
          valueKeys: [`topLeftRadius`, `topRightRadius`, `bottomRightRadius`, `bottomLeftRadius`],
          valueLabels: [`TL`, `TR`, `BR`, `BL`],
          min: 0,
          defaultValue: 50,
        },
      }));
  }),
  tr,
  nr,
  rr,
  ir,
  ar = e(() => {
    (C(),
      R(),
      n(),
      (tr = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 16 0 L 5 11 L 0 6" fill="transparent" height="11px" id="XRMs5MmwO" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" stroke="var(--43q7um, rgb(0,0,0))" transform="translate(4 6)" width="16px"/></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`),
      (nr = h((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n ? p(M.div, { ...a, layoutId: r, ref: t }) : p(`div`, { ...a, ref: t });
      })),
      (rr = ({ height: e, id: t, stroke: n, width: r, ...i }) => ({
        ...i,
        UO5clYVeQ: n ?? i.UO5clYVeQ ?? `rgb(0, 0, 0)`,
      })),
      (ir = G(
        h(function (e, t) {
          let { style: n, className: r, layoutId: i, variant: a, UO5clYVeQ: o, ...s } = rr(e);
          return p(nr, {
            ...s,
            className: H(`framer-CLNEK`, r),
            layoutId: i,
            ref: t,
            style: { "--43q7um": o, ...n },
          });
        }),
        [
          `.framer-CLNEK { -webkit-mask: ${tr}; aspect-ratio: 1; background-color: var(--43q7um); mask: ${tr}; width: 24px; }`,
        ],
        `framer-CLNEK`
      )),
      (ir.displayName = `Check`),
      L(ir, {
        UO5clYVeQ: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Stroke`, type: U.Color },
      }));
  });
function or(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var sr,
  cr,
  lr,
  ur,
  dr,
  fr,
  pr,
  mr,
  hr,
  gr,
  _r,
  vr,
  yr,
  br,
  Q,
  xr = e(() => {
    (C(),
      R(),
      F(),
      n(),
      Qn(),
      er(),
      ar(),
      (sr = B($n)),
      (cr = B(Zn)),
      (lr = B(ir)),
      (ur = { MPZWoTKYm: { hover: !0 } }),
      (dr = [`MPZWoTKYm`, `iUCwYBPcE`, `AxEJVfHVb`]),
      (fr = `framer-3dmM2`),
      (pr = {
        AxEJVfHVb: `framer-v-1glpphe`,
        iUCwYBPcE: `framer-v-pgwwdn`,
        MPZWoTKYm: `framer-v-1305i4t`,
      }),
      (mr = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (hr = (e, t) => `translateX(-50%) ${t}`),
      (gr = ({ value: e, children: n }) => {
        let r = y(N),
          i = e ?? r.transition,
          a = t(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return p(N.Provider, { value: a, children: n });
      }),
      (_r = { "Post copied": `AxEJVfHVb`, Copied: `iUCwYBPcE`, Uncopied: `MPZWoTKYm` }),
      (vr = M.create(s)),
      (yr = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: _r[r.variant] ?? r.variant ?? `MPZWoTKYm`,
      })),
      (br = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Q = G(
        h(function (e, t) {
          let n = r(null),
            i = t ?? n,
            a = k(),
            { activeLocale: o, setLocale: s } = _e();
          Ae();
          let { style: c, className: l, layoutId: u, variant: d, ...f } = yr(e),
            {
              baseVariant: m,
              classNames: h,
              clearLoadingGesture: g,
              gestureHandlers: _,
              gestureVariant: v,
              isLoading: y,
              setGestureState: x,
              setVariant: S,
              variants: C,
            } = Ie({
              cycleOrder: dr,
              defaultVariant: `MPZWoTKYm`,
              enabledGestures: ur,
              ref: i,
              variant: d,
              variantClassNames: pr,
            }),
            w = br(e, C),
            { activeVariantCallback: T, delay: E } = Ee(m),
            D = T(async (...e) => {
              (x({ isPressed: !1 }), S(`iUCwYBPcE`));
            });
          ke(m, {
            iUCwYBPcE: T(async (...e) => {
              await E(() => S(`AxEJVfHVb`, !0), 2e3);
            }),
          });
          let O = H(fr);
          return p(P, {
            id: u ?? a,
            children: p(vr, {
              animate: C,
              initial: !1,
              children: p(gr, {
                value: mr,
                children: b(M.div, {
                  ...f,
                  ..._,
                  className: H(O, `framer-1305i4t`, l, h),
                  "data-border": !0,
                  "data-framer-name": `Uncopied`,
                  "data-highlight": !0,
                  layoutDependency: w,
                  layoutId: `MPZWoTKYm`,
                  onTap: D,
                  ref: i,
                  style: {
                    "--border-bottom-width": `1px`,
                    "--border-color": `var(--token-c0e9ae17-2dec-466e-8b00-43df29ab0a88, rgba(255, 255, 255, 0.1))`,
                    "--border-left-width": `1px`,
                    "--border-right-width": `1px`,
                    "--border-style": `solid`,
                    "--border-top-width": `1px`,
                    backgroundColor: `var(--token-c0e9ae17-2dec-466e-8b00-43df29ab0a88, rgba(255, 255, 255, 0.1))`,
                    ...c,
                  },
                  ...or(
                    {
                      "MPZWoTKYm-hover": { "data-framer-name": void 0 },
                      AxEJVfHVb: { "data-framer-name": `Post copied` },
                      iUCwYBPcE: { "data-framer-name": `Copied` },
                    },
                    m,
                    v
                  ),
                  children: [
                    p(V, {
                      children: p(W, {
                        className: `framer-4js4d3-container`,
                        isAuthoredByUser: !0,
                        isModuleExternal: !0,
                        layoutDependency: w,
                        layoutId: `XIsy7g_Ti-container`,
                        nodeId: `XIsy7g_Ti`,
                        rendersWithMotion: !0,
                        scopeId: `mz2BQrfV0`,
                        children: p($n, {
                          borderRadius: 50,
                          bottomLeftRadius: 50,
                          bottomRightRadius: 50,
                          color: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                          content: `uxridham@gmail.com`,
                          fill: `rgba(0, 102, 255, 0)`,
                          font: {
                            fontFamily: `"PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif`,
                            fontSize: `14px`,
                            fontStyle: `normal`,
                            fontWeight: 500,
                            letterSpacing: `0.02em`,
                            lineHeight: `1em`,
                          },
                          height: `100%`,
                          id: `XIsy7g_Ti`,
                          isMixedBorderRadius: !1,
                          label: `uxridham@gmail.com`,
                          layoutId: `XIsy7g_Ti`,
                          padding: 0,
                          paddingBottom: 0,
                          paddingLeft: 0,
                          paddingPerSide: !1,
                          paddingRight: 0,
                          paddingTop: 0,
                          success: `Email copied!`,
                          topLeftRadius: 50,
                          topRightRadius: 50,
                          trackingId: ``,
                          width: `100%`,
                        }),
                      }),
                    }),
                    p(M.div, {
                      className: `framer-1pzcs3z`,
                      "data-border": !0,
                      "data-framer-name": `Corner rectangle`,
                      layoutDependency: w,
                      layoutId: `lE2weg3TE`,
                      style: {
                        "--border-bottom-width": `1px`,
                        "--border-color": `var(--token-c0e9ae17-2dec-466e-8b00-43df29ab0a88, rgba(255, 255, 255, 0.1))`,
                        "--border-left-width": `1px`,
                        "--border-right-width": `1px`,
                        "--border-style": `solid`,
                        "--border-top-width": `1px`,
                        backgroundColor: `var(--token-69889405-7eea-4deb-8a4d-c7cd236dc041, rgb(68, 68, 68))`,
                        opacity: 0,
                        scale: 0,
                      },
                      variants: {
                        "MPZWoTKYm-hover": { opacity: 1, scale: 1 },
                        iUCwYBPcE: { opacity: 1, scale: 1 },
                      },
                    }),
                    p(M.div, {
                      className: `framer-qmweev`,
                      "data-border": !0,
                      "data-framer-name": `Corner rectangle`,
                      layoutDependency: w,
                      layoutId: `OAndQo4my`,
                      style: {
                        "--border-bottom-width": `1px`,
                        "--border-color": `var(--token-c0e9ae17-2dec-466e-8b00-43df29ab0a88, rgba(255, 255, 255, 0.1))`,
                        "--border-left-width": `1px`,
                        "--border-right-width": `1px`,
                        "--border-style": `solid`,
                        "--border-top-width": `1px`,
                        backgroundColor: `var(--token-69889405-7eea-4deb-8a4d-c7cd236dc041, rgb(68, 68, 68))`,
                        opacity: 0,
                        scale: 0,
                      },
                      variants: {
                        "MPZWoTKYm-hover": { opacity: 1, scale: 1 },
                        iUCwYBPcE: { opacity: 1, scale: 1 },
                      },
                    }),
                    p(M.div, {
                      className: `framer-1er7ekj`,
                      "data-border": !0,
                      "data-framer-name": `Corner rectangle`,
                      layoutDependency: w,
                      layoutId: `PUd_NuF8o`,
                      style: {
                        "--border-bottom-width": `1px`,
                        "--border-color": `var(--token-c0e9ae17-2dec-466e-8b00-43df29ab0a88, rgba(255, 255, 255, 0.1))`,
                        "--border-left-width": `1px`,
                        "--border-right-width": `1px`,
                        "--border-style": `solid`,
                        "--border-top-width": `1px`,
                        backgroundColor: `var(--token-69889405-7eea-4deb-8a4d-c7cd236dc041, rgb(68, 68, 68))`,
                        opacity: 0,
                        scale: 0,
                      },
                      variants: {
                        "MPZWoTKYm-hover": { opacity: 1, scale: 1 },
                        iUCwYBPcE: { opacity: 1, scale: 1 },
                      },
                    }),
                    p(M.div, {
                      className: `framer-1qr6fuc`,
                      "data-border": !0,
                      "data-framer-name": `Corner rectangle`,
                      layoutDependency: w,
                      layoutId: `iVKfwV9H6`,
                      style: {
                        "--border-bottom-width": `1px`,
                        "--border-color": `var(--token-c0e9ae17-2dec-466e-8b00-43df29ab0a88, rgba(255, 255, 255, 0.1))`,
                        "--border-left-width": `1px`,
                        "--border-right-width": `1px`,
                        "--border-style": `solid`,
                        "--border-top-width": `1px`,
                        backgroundColor: `var(--token-69889405-7eea-4deb-8a4d-c7cd236dc041, rgb(68, 68, 68))`,
                        opacity: 0,
                        scale: 0,
                      },
                      variants: {
                        "MPZWoTKYm-hover": { opacity: 1, scale: 1 },
                        iUCwYBPcE: { opacity: 1, scale: 1 },
                      },
                    }),
                    b(M.div, {
                      className: `framer-1p6oo4l`,
                      "data-framer-name": `Icon container`,
                      layoutDependency: w,
                      layoutId: `Tr5zHWGHp`,
                      children: [
                        p(Zn, {
                          animated: !0,
                          className: `framer-1o12m3c`,
                          layoutDependency: w,
                          layoutId: `i60v_tcEV`,
                          style: {
                            "--43q7um": `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                          },
                          ...or({ iUCwYBPcE: { transformTemplate: hr } }, m, v),
                        }),
                        p(ir, {
                          animated: !0,
                          className: `framer-1on65yp`,
                          layoutDependency: w,
                          layoutId: `zbHnrPBpY`,
                          style: {
                            "--43q7um": `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                          },
                          transformTemplate: hr,
                          ...or({ iUCwYBPcE: { transformTemplate: void 0 } }, m, v),
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `.framer-3dmM2.framer-e0b1um, .framer-3dmM2 .framer-e0b1um { display: block; }`,
          `.framer-3dmM2.framer-1305i4t { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 8px 12px 8px 12px; position: relative; width: min-content; }`,
          `.framer-3dmM2 .framer-4js4d3-container { flex: none; height: auto; position: relative; width: auto; }`,
          `.framer-3dmM2 .framer-1pzcs3z { aspect-ratio: 1 / 1; flex: none; gap: 10px; height: auto; left: -4px; overflow: visible; position: absolute; top: -4px; width: 8px; z-index: 1; }`,
          `.framer-3dmM2 .framer-qmweev { aspect-ratio: 1 / 1; bottom: -4px; flex: none; height: auto; left: -4px; overflow: visible; position: absolute; width: 8px; z-index: 1; }`,
          `.framer-3dmM2 .framer-1er7ekj { aspect-ratio: 1 / 1; flex: none; gap: 10px; height: auto; overflow: visible; position: absolute; right: -4px; top: -4px; width: 8px; z-index: 1; }`,
          `.framer-3dmM2 .framer-1qr6fuc { aspect-ratio: 1 / 1; bottom: -4px; flex: none; gap: 10px; height: auto; overflow: visible; position: absolute; right: -4px; width: 8px; z-index: 1; }`,
          `.framer-3dmM2 .framer-1p6oo4l { align-content: center; align-items: center; aspect-ratio: 1 / 1; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: auto; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 4px; position: relative; width: 24px; }`,
          `.framer-3dmM2 .framer-1o12m3c { aspect-ratio: 1 / 1; flex: 1 0 0px; height: auto; position: relative; width: 1px; }`,
          `.framer-3dmM2 .framer-1on65yp { aspect-ratio: 1 / 1; bottom: -24px; flex: none; height: auto; left: 50%; position: absolute; width: 16px; z-index: 1; }`,
          `.framer-3dmM2.framer-v-pgwwdn .framer-1o12m3c { flex: none; left: 50%; position: absolute; top: -24px; width: 16px; z-index: 1; }`,
          `.framer-3dmM2.framer-v-pgwwdn .framer-1on65yp { bottom: unset; left: unset; position: relative; }`,
          `.framer-3dmM2.framer-v-1glpphe .framer-1o12m3c { flex: none; width: 16px; z-index: 1; }`,
          `.framer-3dmM2[data-border="true"]::after, .framer-3dmM2 [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-3dmM2`
      )),
      (Q.displayName = `Copy Clipboard`),
      (Q.defaultProps = { height: 40, width: 194 }),
      L(Q, {
        variant: {
          options: [`MPZWoTKYm`, `iUCwYBPcE`, `AxEJVfHVb`],
          optionTitles: [`Uncopied`, `Copied`, `Post copied`],
          title: `Variant`,
          type: U.Enum,
        },
      }),
      oe(
        Q,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `PP Neue Montreal Medium`,
                source: `custom`,
                style: `normal`,
                uiFamilyName: `PP Neue Montreal`,
                url: `../../assets/fonts/6uIfYl8bnz9kOy3KOuV7PxhFPhA.woff2`,
                weight: `500`,
              },
            ],
          },
          ...sr,
          ...cr,
          ...lr,
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function Sr(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Cr,
  wr,
  Tr,
  Er,
  Dr,
  Or,
  kr,
  Ar,
  jr,
  Mr,
  Nr,
  Pr,
  Fr,
  $,
  Ir = e(() => {
    (C(),
      R(),
      F(),
      n(),
      kn(),
      Ke(),
      qe(),
      Ln(),
      Ue(),
      Xe(),
      et(),
      qn(),
      xr(),
      (Cr = B(Q)),
      (wr = B(Z)),
      (Tr = B(Be)),
      (Er = [`ucutKf80U`, `Qo8JDe_3P`, `FLYeEoB67`]),
      (Dr = `framer-VtKyz`),
      (Or = {
        FLYeEoB67: `framer-v-1m3uw7a`,
        Qo8JDe_3P: `framer-v-1lphb2l`,
        ucutKf80U: `framer-v-12sexql`,
      }),
      (kr = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Ar = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (jr = ({ value: e, children: n }) => {
        let r = y(N),
          i = e ?? r.transition,
          a = t(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return p(N.Provider, { value: a, children: n });
      }),
      (Mr = { Desktop: `ucutKf80U`, Mobile: `FLYeEoB67`, Tablet: `Qo8JDe_3P` }),
      (Nr = M.create(s)),
      (Pr = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Mr[r.variant] ?? r.variant ?? `ucutKf80U`,
      })),
      (Fr = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      ($ = G(
        h(function (e, t) {
          let n = r(null),
            i = t ?? n,
            a = k(),
            { activeLocale: o, setLocale: c } = _e();
          Ae();
          let { style: l, className: u, layoutId: d, variant: f, ...m } = Pr(e),
            {
              baseVariant: h,
              classNames: g,
              clearLoadingGesture: _,
              gestureHandlers: v,
              gestureVariant: y,
              isLoading: x,
              setGestureState: S,
              setVariant: C,
              variants: w,
            } = Ie({
              cycleOrder: Er,
              defaultVariant: `ucutKf80U`,
              ref: i,
              variant: f,
              variantClassNames: Or,
            }),
            T = Fr(e, w),
            E = H(Dr, rt, $e),
            D = () => h !== `FLYeEoB67`,
            O = () => h === `FLYeEoB67`;
          return p(P, {
            id: d ?? a,
            children: p(Nr, {
              animate: w,
              initial: !1,
              children: p(jr, {
                value: kr,
                children: b(M.footer, {
                  ...m,
                  ...v,
                  className: H(E, `framer-12sexql`, u, g),
                  "data-framer-name": `Desktop`,
                  layoutDependency: T,
                  layoutId: `ucutKf80U`,
                  ref: i,
                  style: {
                    backgroundColor: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                    ...l,
                  },
                  ...Sr(
                    {
                      FLYeEoB67: { "data-framer-name": `Mobile` },
                      Qo8JDe_3P: { "data-framer-name": `Tablet` },
                    },
                    h,
                    y
                  ),
                  children: [
                    p(ae, {
                      __fromCanvasComponent: !0,
                      children: p(s, {
                        children: p(M.h3, {
                          className: `framer-styles-preset-oijlk2`,
                          "data-styles-preset": `VcC5rCsZs`,
                          dir: `auto`,
                          style: {
                            "--framer-text-color": `var(--extracted-a0htzi, var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255)))`,
                          },
                          children: `Ready for the work ?`,
                        }),
                      }),
                      className: `framer-1me1f6v`,
                      fonts: [`Inter`],
                      layoutDependency: T,
                      layoutId: `i0_bWM3SA`,
                      style: {
                        "--extracted-a0htzi": `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                        "--framer-link-text-color": `rgb(0, 153, 255)`,
                        "--framer-link-text-decoration": `underline`,
                      },
                      verticalAlignment: `top`,
                      withExternalLayout: !0,
                    }),
                    p(ae, {
                      __fromCanvasComponent: !0,
                      children: p(s, {
                        children: p(M.p, {
                          dir: `auto`,
                          style: {
                            "--font-selector": `Q1VTVE9NVjI7UFAgTmV1ZSBNb250cmVhbCBNZWRpdW0=`,
                            "--framer-font-family": `"PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif`,
                            "--framer-font-size": `262.2950819672131px`,
                            "--framer-font-weight": `500`,
                            "--framer-line-height": `1em`,
                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255)))`,
                          },
                          children: `Let's talk`,
                        }),
                      }),
                      className: `framer-ahm9ni`,
                      fonts: [`CUSTOMV2;PP Neue Montreal Medium`],
                      layoutDependency: T,
                      layoutId: `qgZVVhMCH`,
                      style: {
                        "--extracted-r6o4lv": `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                        "--framer-link-text-color": `rgb(0, 153, 255)`,
                        "--framer-link-text-decoration": `underline`,
                      },
                      verticalAlignment: `top`,
                      viewBox: `0 0 992 262`,
                      withExternalLayout: !0,
                    }),
                    b(M.div, {
                      className: `framer-7judbf`,
                      "data-border": !0,
                      "data-framer-name": `Collboration + Socials`,
                      layoutDependency: T,
                      layoutId: `k89fohkbc`,
                      style: {
                        "--border-bottom-width": `1px`,
                        "--border-color": `var(--token-c0e9ae17-2dec-466e-8b00-43df29ab0a88, rgba(255, 255, 255, 0.1))`,
                        "--border-left-width": `1px`,
                        "--border-right-width": `1px`,
                        "--border-style": `solid`,
                        "--border-top-width": `1px`,
                        backgroundColor: `var(--token-c0e9ae17-2dec-466e-8b00-43df29ab0a88, rgba(255, 255, 255, 0.1))`,
                      },
                      children: [
                        b(M.div, {
                          className: `framer-3na8wb`,
                          "data-framer-name": `Collboration`,
                          layoutDependency: T,
                          layoutId: `DYmgg9caV`,
                          children: [
                            p(ae, {
                              __fromCanvasComponent: !0,
                              children: p(s, {
                                children: p(M.p, {
                                  className: `framer-styles-preset-39n0yg`,
                                  "data-styles-preset": `sOCr7f6uI`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255)))`,
                                  },
                                  children: `Currently open for collaboration`,
                                }),
                              }),
                              className: `framer-1xjwuxy`,
                              fonts: [`Inter`],
                              layoutDependency: T,
                              layoutId: `EDpiLnQUa`,
                              style: {
                                "--extracted-r6o4lv": `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                                "--framer-link-text-color": `rgb(0, 153, 255)`,
                                "--framer-link-text-decoration": `underline`,
                              },
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            p(V, {
                              height: 40,
                              children: p(W, {
                                className: `framer-1eh0z4a-container`,
                                layoutDependency: T,
                                layoutId: `uR8gTK6H9-container`,
                                nodeId: `uR8gTK6H9`,
                                rendersWithMotion: !0,
                                scopeId: `YRe_9GUXs`,
                                children: p(Q, {
                                  height: `100%`,
                                  id: `uR8gTK6H9`,
                                  layoutId: `uR8gTK6H9`,
                                  variant: Ar(`MPZWoTKYm`),
                                  width: `100%`,
                                }),
                              }),
                            }),
                          ],
                        }),
                        D() &&
                          p(M.div, {
                            className: `framer-1oxt1o8`,
                            "data-framer-name": `Vertical divider`,
                            layoutDependency: T,
                            layoutId: `EeDNIAYv1`,
                            style: {
                              backgroundColor: `var(--token-c0e9ae17-2dec-466e-8b00-43df29ab0a88, rgba(255, 255, 255, 0.1))`,
                            },
                          }),
                        b(M.div, {
                          className: `framer-1arpflw`,
                          "data-framer-name": `Collboration`,
                          layoutDependency: T,
                          layoutId: `MwzEecKLl`,
                          children: [
                            p(ae, {
                              __fromCanvasComponent: !0,
                              children: p(s, {
                                children: p(M.p, {
                                  className: `framer-styles-preset-39n0yg`,
                                  "data-styles-preset": `sOCr7f6uI`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255)))`,
                                  },
                                  children: `Connect on socials`,
                                }),
                              }),
                              className: `framer-18kctii`,
                              fonts: [`Inter`],
                              layoutDependency: T,
                              layoutId: `WsZMWJaas`,
                              style: {
                                "--extracted-r6o4lv": `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                                "--framer-link-text-color": `rgb(0, 153, 255)`,
                                "--framer-link-text-decoration": `underline`,
                              },
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            b(M.div, {
                              className: `framer-ikyxfu`,
                              "data-framer-name": `Social stack`,
                              layoutDependency: T,
                              layoutId: `SkoR1Hurd`,
                              children: [
                                p(V, {
                                  height: 32,
                                  children: p(W, {
                                    className: `framer-qwhbf4-container`,
                                    layoutDependency: T,
                                    layoutId: `bQQI53zsl-container`,
                                    nodeId: `bQQI53zsl`,
                                    rendersWithMotion: !0,
                                    scopeId: `YRe_9GUXs`,
                                    children: p(Z, {
                                      bSXbFsRta: `https://www.framerthemes.store/`,
                                      height: `100%`,
                                      id: `bQQI53zsl`,
                                      layoutId: `bQQI53zsl`,
                                      S5BycqwuI: Ye,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                                p(V, {
                                  height: 32,
                                  children: p(W, {
                                    className: `framer-tvhp8s-container`,
                                    layoutDependency: T,
                                    layoutId: `llQCto43T-container`,
                                    nodeId: `llQCto43T`,
                                    rendersWithMotion: !0,
                                    scopeId: `YRe_9GUXs`,
                                    children: p(Z, {
                                      bSXbFsRta: `https://www.youtube.com/`,
                                      height: `100%`,
                                      id: `llQCto43T`,
                                      layoutId: `llQCto43T`,
                                      S5BycqwuI: On,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                                p(V, {
                                  height: 32,
                                  children: p(W, {
                                    className: `framer-15jv9x9-container`,
                                    layoutDependency: T,
                                    layoutId: `uXVnSD9m9-container`,
                                    nodeId: `uXVnSD9m9`,
                                    rendersWithMotion: !0,
                                    scopeId: `YRe_9GUXs`,
                                    children: p(Z, {
                                      bSXbFsRta: `https://www.linkedin.com/`,
                                      height: `100%`,
                                      id: `uXVnSD9m9`,
                                      layoutId: `uXVnSD9m9`,
                                      S5BycqwuI: Je,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                                p(V, {
                                  height: 32,
                                  children: p(W, {
                                    className: `framer-14gvr59-container`,
                                    layoutDependency: T,
                                    layoutId: `ME3tSTdZz-container`,
                                    nodeId: `ME3tSTdZz`,
                                    rendersWithMotion: !0,
                                    scopeId: `YRe_9GUXs`,
                                    children: p(Z, {
                                      bSXbFsRta: `instagram.com`,
                                      height: `100%`,
                                      id: `ME3tSTdZz`,
                                      layoutId: `ME3tSTdZz`,
                                      S5BycqwuI: In,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        p(M.div, {
                          className: `framer-2ovyv1`,
                          "data-border": !0,
                          "data-framer-name": `Corner rectangle`,
                          layoutDependency: T,
                          layoutId: `mU1RzNthJ`,
                          style: {
                            "--border-bottom-width": `1px`,
                            "--border-color": `var(--token-c0e9ae17-2dec-466e-8b00-43df29ab0a88, rgba(255, 255, 255, 0.1))`,
                            "--border-left-width": `1px`,
                            "--border-right-width": `1px`,
                            "--border-style": `solid`,
                            "--border-top-width": `1px`,
                            backgroundColor: `var(--token-69889405-7eea-4deb-8a4d-c7cd236dc041, rgb(68, 68, 68))`,
                          },
                        }),
                        p(M.div, {
                          className: `framer-1otj16q`,
                          "data-border": !0,
                          "data-framer-name": `Corner rectangle`,
                          layoutDependency: T,
                          layoutId: `v91akwaz9`,
                          style: {
                            "--border-bottom-width": `1px`,
                            "--border-color": `var(--token-c0e9ae17-2dec-466e-8b00-43df29ab0a88, rgba(255, 255, 255, 0.1))`,
                            "--border-left-width": `1px`,
                            "--border-right-width": `1px`,
                            "--border-style": `solid`,
                            "--border-top-width": `1px`,
                            backgroundColor: `var(--token-69889405-7eea-4deb-8a4d-c7cd236dc041, rgb(68, 68, 68))`,
                          },
                        }),
                        p(M.div, {
                          className: `framer-1d370va`,
                          "data-border": !0,
                          "data-framer-name": `Corner rectangle`,
                          layoutDependency: T,
                          layoutId: `bIwPcTmwJ`,
                          style: {
                            "--border-bottom-width": `1px`,
                            "--border-color": `var(--token-c0e9ae17-2dec-466e-8b00-43df29ab0a88, rgba(255, 255, 255, 0.1))`,
                            "--border-left-width": `1px`,
                            "--border-right-width": `1px`,
                            "--border-style": `solid`,
                            "--border-top-width": `1px`,
                            backgroundColor: `var(--token-69889405-7eea-4deb-8a4d-c7cd236dc041, rgb(68, 68, 68))`,
                          },
                        }),
                        p(M.div, {
                          className: `framer-6rm79b`,
                          "data-border": !0,
                          "data-framer-name": `Corner rectangle`,
                          layoutDependency: T,
                          layoutId: `rojrCuACF`,
                          style: {
                            "--border-bottom-width": `1px`,
                            "--border-color": `var(--token-c0e9ae17-2dec-466e-8b00-43df29ab0a88, rgba(255, 255, 255, 0.1))`,
                            "--border-left-width": `1px`,
                            "--border-right-width": `1px`,
                            "--border-style": `solid`,
                            "--border-top-width": `1px`,
                            backgroundColor: `var(--token-69889405-7eea-4deb-8a4d-c7cd236dc041, rgb(68, 68, 68))`,
                          },
                        }),
                        O() &&
                          p(M.div, {
                            className: `framer-1imazat`,
                            "data-framer-name": `Horizontal divider`,
                            layoutDependency: T,
                            layoutId: `Ss3t0D0wf`,
                            style: {
                              backgroundColor: `var(--token-c0e9ae17-2dec-466e-8b00-43df29ab0a88, rgba(255, 255, 255, 0.1))`,
                            },
                          }),
                      ],
                    }),
                    p(V, {
                      children: p(W, {
                        className: `framer-9gnzbh-container`,
                        "data-code-component-plugin-id": `api`,
                        "data-framer-name": `AnimatedRibbons`,
                        isAuthoredByUser: !0,
                        layoutDependency: T,
                        layoutId: `piVCotuu2-container`,
                        name: `AnimatedRibbons`,
                        nodeId: `piVCotuu2`,
                        rendersWithMotion: !0,
                        scopeId: `YRe_9GUXs`,
                        children: p(Be, {
                          animate: !0,
                          animationTrigger: `inView`,
                          background: `rgba(255, 249, 242, 0)`,
                          blue: `rgb(23, 207, 105)`,
                          bluePlacement: { rotation: 90, scale: 0.85, x: -110, y: -150 },
                          customLine1: [],
                          customLine2: [],
                          customLine3: [],
                          customLine4: [],
                          customLine5: [],
                          customLine6: [],
                          duration: 3,
                          easing: `easeInOut`,
                          gold: `rgb(244, 172, 40)`,
                          goldPlacement: { rotation: 0, scale: 1, x: 0, y: 0 },
                          grain: !1,
                          grainAmount: 0,
                          grainSize: 0.15,
                          green: `rgb(200, 188, 78)`,
                          greenPlacement: { rotation: 0, scale: 1, x: 0, y: 0 },
                          height: `100%`,
                          id: `piVCotuu2`,
                          inViewAmount: 20,
                          layoutId: `piVCotuu2`,
                          line1Gradient: {
                            angle: 0,
                            enabled: !0,
                            end: `var(--token-480bf9ad-c548-4552-8157-da19a51f7fce, rgba(6, 6, 6, 0.6))`,
                            middle: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                            start: `var(--token-c0e9ae17-2dec-466e-8b00-43df29ab0a88, rgba(255, 255, 255, 0.1))`,
                          },
                          line2Gradient: {
                            angle: 20,
                            enabled: !0,
                            end: `var(--token-480bf9ad-c548-4552-8157-da19a51f7fce, rgba(6, 6, 6, 0.6))`,
                            middle: `var(--token-c0e9ae17-2dec-466e-8b00-43df29ab0a88, rgba(255, 255, 255, 0.1))`,
                            start: `var(--token-c0e9ae17-2dec-466e-8b00-43df29ab0a88, rgba(255, 255, 255, 0.1))`,
                          },
                          line3Gradient: {
                            angle: 35,
                            enabled: !1,
                            end: `rgb(255, 149, 0)`,
                            middle: `rgb(255, 45, 85)`,
                            start: `rgb(191, 90, 242)`,
                          },
                          line4Color: `rgb(203, 116, 180)`,
                          line4Gradient: {
                            angle: -25,
                            enabled: !1,
                            end: `rgb(255, 159, 10)`,
                            middle: `rgb(255, 55, 95)`,
                            start: `rgb(255, 0, 168)`,
                          },
                          line5Gradient: {
                            angle: 15,
                            enabled: !1,
                            end: `rgb(215, 255, 0)`,
                            middle: `rgb(48, 209, 88)`,
                            start: `rgb(0, 199, 190)`,
                          },
                          line6Gradient: {
                            angle: -20,
                            enabled: !1,
                            end: `rgb(215, 255, 0)`,
                            middle: `rgb(255, 204, 0)`,
                            start: `rgb(255, 149, 0)`,
                          },
                          lineCount: 2,
                          name: `AnimatedRibbons`,
                          pathSource: `preset`,
                          pink: `rgb(203, 116, 180)`,
                          pinkSidePlacement: { rotation: 0, scale: 1, x: 0, y: 0 },
                          pinkTopPlacement: { rotation: 0, scale: 1, x: -40, y: 220 },
                          playOnce: !1,
                          red: `rgb(244, 81, 59)`,
                          redPlacement: { rotation: 0, scale: 1, x: 10, y: 180 },
                          rounded: !0,
                          scrollEnd: 30,
                          scrollReverse: !1,
                          scrollStagger: 0,
                          scrollStart: 10,
                          stagger: 0.32,
                          startDelay: 0,
                          strokeWidth: 20,
                          style: { height: `100%`, width: `100%` },
                          width: `100%`,
                          ...Sr(
                            {
                              FLYeEoB67: {
                                bluePlacement: { rotation: 90, scale: 0.85, x: -40, y: -130 },
                                redPlacement: { rotation: 0, scale: 1, x: 10, y: -41 },
                              },
                            },
                            h,
                            y
                          ),
                        }),
                      }),
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `.framer-VtKyz.framer-z0vtft, .framer-VtKyz .framer-z0vtft { display: block; }`,
          `.framer-VtKyz.framer-12sexql { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 100px 100px 120px 100px; position: relative; width: 1200px; }`,
          `.framer-VtKyz .framer-1me1f6v { flex: none; height: auto; position: relative; white-space: pre; width: auto; z-index: 2; }`,
          `.framer-VtKyz .framer-ahm9ni { flex: none; height: auto; max-width: 1200px; position: relative; white-space: pre; width: 100%; z-index: 2; }`,
          `.framer-VtKyz .framer-7judbf { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1200px; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 2; }`,
          `.framer-VtKyz .framer-3na8wb { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: visible; padding: 40px; position: relative; width: 1px; }`,
          `.framer-VtKyz .framer-1xjwuxy, .framer-VtKyz .framer-18kctii { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-VtKyz .framer-1eh0z4a-container, .framer-VtKyz .framer-qwhbf4-container, .framer-VtKyz .framer-tvhp8s-container, .framer-VtKyz .framer-15jv9x9-container, .framer-VtKyz .framer-14gvr59-container { flex: none; height: auto; position: relative; width: auto; }`,
          `.framer-VtKyz .framer-1oxt1o8 { align-self: stretch; flex: none; height: auto; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 1px; }`,
          `.framer-VtKyz .framer-1arpflw { align-content: flex-start; align-items: flex-start; align-self: stretch; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: auto; justify-content: flex-start; overflow: visible; padding: 40px; position: relative; width: 1px; }`,
          `.framer-VtKyz .framer-ikyxfu { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
          `.framer-VtKyz .framer-2ovyv1 { aspect-ratio: 1 / 1; flex: none; gap: 10px; height: auto; left: -4px; overflow: visible; position: absolute; top: -4px; width: 12px; z-index: 1; }`,
          `.framer-VtKyz .framer-1otj16q { aspect-ratio: 1 / 1; bottom: -4px; flex: none; height: auto; left: -4px; overflow: visible; position: absolute; width: 12px; z-index: 1; }`,
          `.framer-VtKyz .framer-1d370va { aspect-ratio: 1 / 1; flex: none; gap: 10px; height: auto; overflow: visible; position: absolute; right: -4px; top: -4px; width: 12px; z-index: 1; }`,
          `.framer-VtKyz .framer-6rm79b { aspect-ratio: 1 / 1; bottom: -4px; flex: none; gap: 10px; height: auto; overflow: visible; position: absolute; right: -4px; width: 12px; z-index: 1; }`,
          `.framer-VtKyz .framer-1imazat { flex: 1 0 0px; height: 1px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 1px; }`,
          `.framer-VtKyz .framer-9gnzbh-container { bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 1; }`,
          `.framer-VtKyz.framer-v-1lphb2l.framer-12sexql { padding: 60px 32px 60px 32px; width: 810px; }`,
          `.framer-VtKyz.framer-v-1lphb2l .framer-ahm9ni, .framer-VtKyz.framer-v-1lphb2l .framer-7judbf { max-width: 900px; }`,
          `.framer-VtKyz.framer-v-1lphb2l .framer-3na8wb, .framer-VtKyz.framer-v-1lphb2l .framer-1arpflw { padding: 32px; }`,
          `.framer-VtKyz.framer-v-1m3uw7a.framer-12sexql { padding: 60px 32px 60px 32px; width: 500px; }`,
          `.framer-VtKyz.framer-v-1m3uw7a .framer-ahm9ni { max-width: 500px; }`,
          `.framer-VtKyz.framer-v-1m3uw7a .framer-7judbf { flex-direction: column; max-width: 500px; }`,
          `.framer-VtKyz.framer-v-1m3uw7a .framer-3na8wb { flex: none; order: 0; padding: 24px; width: 100%; }`,
          `.framer-VtKyz.framer-v-1m3uw7a .framer-1arpflw { align-self: unset; flex: none; height: min-content; order: 3; padding: 24px; width: 100%; }`,
          `.framer-VtKyz.framer-v-1m3uw7a .framer-2ovyv1 { order: 4; }`,
          `.framer-VtKyz.framer-v-1m3uw7a .framer-1otj16q { order: 5; }`,
          `.framer-VtKyz.framer-v-1m3uw7a .framer-1d370va { order: 6; }`,
          `.framer-VtKyz.framer-v-1m3uw7a .framer-6rm79b { order: 7; }`,
          `.framer-VtKyz.framer-v-1m3uw7a .framer-1imazat { flex: none; order: 2; width: 100%; }`,
          ...tt,
          ...Ze,
          `.framer-VtKyz[data-border="true"]::after, .framer-VtKyz [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-VtKyz`
      )),
      ($.displayName = `Footer`),
      ($.defaultProps = { height: 772, width: 1200 }),
      L($, {
        variant: {
          options: [`ucutKf80U`, `Qo8JDe_3P`, `FLYeEoB67`],
          optionTitles: [`Desktop`, `Tablet`, `Mobile`],
          title: `Variant`,
          type: U.Enum,
        },
      }),
      oe(
        $,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `PP Neue Montreal Medium`,
                source: `custom`,
                style: `normal`,
                uiFamilyName: `PP Neue Montreal`,
                url: `../../assets/fonts/6uIfYl8bnz9kOy3KOuV7PxhFPhA.woff2`,
                weight: `500`,
              },
            ],
          },
          ...Cr,
          ...wr,
          ...Tr,
          ...ie(nt),
          ...ie(Qe),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = {
        load: (e, t) => (t.locale, Promise.allSettled([Ce(Q, {}, t), Ce(Z, {}, t)])),
      }));
  });
function Lr(e) {
  switch (e) {
    case `right`:
      return {
        hidden: { x: `100%`, y: `0%` },
        covered: { x: `0%`, y: `0%` },
        exited: { x: `-100%`, y: `0%` },
      };
    case `top`:
      return {
        hidden: { x: `0%`, y: `-100%` },
        covered: { x: `0%`, y: `0%` },
        exited: { x: `0%`, y: `100%` },
      };
    case `bottom`:
      return {
        hidden: { x: `0%`, y: `100%` },
        covered: { x: `0%`, y: `0%` },
        exited: { x: `0%`, y: `-100%` },
      };
    default:
      return {
        hidden: { x: `-100%`, y: `0%` },
        covered: { x: `0%`, y: `0%` },
        exited: { x: `100%`, y: `0%` },
      };
  }
}
function Rr() {
  if (u === void 0) return null;
  try {
    let e = sessionStorage.getItem(Br);
    if (!e) return null;
    if (e === `reveal`) return { reveal: !0, delay: 0 };
    let t = JSON.parse(e);
    return t.reveal ? { reveal: !0, delay: typeof t.delay == `number` ? t.delay : 0 } : null;
  } catch {
    return null;
  }
}
function zr(e) {
  let {
      colors: n,
      direction: i,
      transitionMode: a,
      duration: s,
      stagger: c,
      coverHold: d,
      betweenDelay: f,
      easing: m,
      interceptLinks: h,
      style: g,
    } = e,
    y = pe.current() === pe.canvas,
    b = t(() => (y ? null : Rr()), [y]),
    [x, S] = l(!1),
    [C, w] = l(b ? `covered` : `idle`),
    T = r(!!b),
    E = r(!1),
    D = r(void 0),
    O = n && n.length >= 2 ? n.slice(0, 3) : [`#FF4D00`, `#7C3AED`, `#111111`],
    k = s + c * Math.max(O.length - 1, 0),
    A = Lr(i),
    j = v(() => {
      D.current !== void 0 && (u.clearTimeout(D.current), (D.current = void 0));
    }, []),
    N = v(() => {
      try {
        sessionStorage.removeItem(Br);
      } catch {}
    }, []),
    P = v((e) => {
      try {
        let t = { reveal: !0, delay: e };
        sessionStorage.setItem(Br, JSON.stringify(t));
      } catch {}
    }, []),
    F = v(() => {
      (w(`idle`), (T.current = !1));
    }, []),
    ee = v(() => {
      ((T.current = !0),
        w(`reveal`),
        j(),
        (D.current = u.setTimeout(
          () => {
            F();
          },
          k * 1e3 + 150
        )));
    }, [j, F, k]),
    I = v(
      (e) => {
        ((T.current = !0),
          w(`covered`),
          j(),
          (D.current = u.setTimeout(
            () => {
              ee();
            },
            Math.max(0, e) * 1e3
          )));
      },
      [j, ee]
    ),
    te = v(
      (e) => {
        T.current ||
          y ||
          ((T.current = !0),
          w(`cover`),
          j(),
          (D.current = u.setTimeout(() => {
            (w(`covered`),
              (D.current = u.setTimeout(() => {
                e();
              }, d * 1e3)));
          }, k * 1e3)));
      },
      [j, d, y, k]
    );
  if (
    (o(() => {
      if ((S(!0), y)) return;
      let e = Rr();
      return (e && (N(), I(e.delay)), j);
    }, [j, y, N, I]),
    o(() => {
      if (y || !h) return;
      function e(e) {
        if (E.current) {
          E.current = !1;
          return;
        }
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        )
          return;
        let t = e.target?.closest(`a[href]`);
        if (!t || t.hasAttribute(`download`) || t.target === `_blank`) return;
        let n = t.getAttribute(`href`);
        if (!n || n.startsWith(`#`) || n.startsWith(`mailto:`) || n.startsWith(`tel:`)) return;
        let r = new URL(t.href, u.location.href);
        if (r.origin !== u.location.origin || r.href === u.location.href) return;
        (e.preventDefault(), e.stopPropagation());
        function i(e) {
          (e ? P(f) : N(),
            (E.current = !0),
            (D.current = u.setTimeout(() => {
              e ? (N(), I(f)) : F();
            }, 400)));
          try {
            t.click();
          } catch {
            ((E.current = !1), N(), F());
          }
        }
        switch (a) {
          case `both`:
            te(() => {
              i(!0);
            });
            break;
          case `origin-only`:
            te(() => {
              i(!1);
            });
            break;
          case `destination-only`:
            ((T.current = !0), w(`covered`), i(!0));
            break;
        }
      }
      return (
        document.addEventListener(`click`, e, !0),
        () => {
          document.removeEventListener(`click`, e, !0);
        }
      );
    }, [f, F, h, y, N, te, P, a, I]),
    o(() => {
      if (y) return;
      function e() {
        if (a === `destination-only`) {
          I(f);
          return;
        }
        te(() => {
          a === `both` ? I(f) : F();
        });
      }
      return (
        u.addEventListener(Vr, e),
        () => {
          u.removeEventListener(Vr, e);
        }
      );
    }, [f, F, y, te, a, I]),
    y)
  )
    return p(`div`, {
      style: {
        ...g,
        width: `100%`,
        height: `100%`,
        minWidth: 24,
        minHeight: 24,
        display: `flex`,
        alignItems: `center`,
        justifyContent: `center`,
        borderRadius: 4,
        background: `linear-gradient(135deg, #FF4D00, #7C3AED)`,
        color: `#FFFFFF`,
        fontFamily: `Inter, sans-serif`,
        fontSize: 9,
        fontWeight: 700,
        userSelect: `none`,
        overflow: `hidden`,
      },
      title: `Wall Page Transition`,
      children: `PT`,
    });
  if (!x || C === `idle`) return null;
  let L = C === `reveal`,
    R = C === `cover`;
  return _(
    p(`div`, {
      "aria-hidden": `true`,
      style: {
        position: `fixed`,
        inset: 0,
        width: `100vw`,
        height: `100dvh`,
        overflow: `hidden`,
        pointerEvents: `none`,
        zIndex: 2147483647,
      },
      children: O.map((e, t) => {
        let n = 0;
        return (
          R && (n = t * c),
          L && (n = (O.length - 1 - t) * c),
          p(
            M.div,
            {
              initial: R ? A.hidden : A.covered,
              animate: L ? A.exited : A.covered,
              transition: { duration: s, delay: n, ease: Hr[m] },
              style: {
                position: `absolute`,
                inset: `-2px`,
                width: `calc(100% + 4px)`,
                height: `calc(100% + 4px)`,
                backgroundColor: e,
                zIndex: t + 1,
                willChange: `transform`,
                backfaceVisibility: `hidden`,
              },
            },
            `${C}-${t}-${e}`
          )
        );
      }),
    }),
    document.body
  );
}
var Br,
  Vr,
  Hr,
  Ur = e(() => {
    (i(),
      C(),
      n(),
      f(),
      F(),
      R(),
      (Br = `framer-wall-page-transition`),
      (Vr = `framer-page-transition`),
      (Hr = {
        smooth: [0.76, 0, 0.24, 1],
        snappy: [0.85, 0, 0.15, 1],
        dramatic: [0.87, 0, 0.13, 1],
      }),
      (zr.defaultProps = {
        width: 24,
        height: 24,
        colors: [`#FF4D00`, `#7C3AED`, `#111111`],
        direction: `left`,
        transitionMode: `both`,
        duration: 0.7,
        stagger: 0.12,
        coverHold: 0.1,
        betweenDelay: 0.2,
        easing: `smooth`,
        interceptLinks: !0,
      }),
      L(zr, {
        colors: {
          type: U.Array,
          title: `Colors`,
          maxCount: 3,
          propertyControl: { type: U.Color },
          defaultValue: [`#FF4D00`, `#7C3AED`, `#111111`],
        },
        direction: {
          type: U.Enum,
          title: `Direction`,
          options: [`left`, `right`, `top`, `bottom`],
          optionTitles: [`From Left`, `From Right`, `From Top`, `From Bottom`],
        },
        transitionMode: {
          type: U.Enum,
          title: `Play On`,
          options: [`both`, `origin-only`, `destination-only`],
          optionTitles: [`Both Pages`, `Origin Only`, `Destination Only`],
          defaultValue: `both`,
        },
        duration: { type: U.Number, title: `Duration`, min: 0.2, max: 2, step: 0.05, unit: `s` },
        stagger: { type: U.Number, title: `Stagger`, min: 0, max: 0.6, step: 0.01, unit: `s` },
        coverHold: {
          type: U.Number,
          title: `Cover Hold`,
          min: 0,
          max: 2,
          step: 0.05,
          unit: `s`,
          hidden: ({ transitionMode: e }) => e === `destination-only`,
        },
        betweenDelay: {
          type: U.Number,
          title: `Between Delay`,
          min: 0,
          max: 3,
          step: 0.05,
          unit: `s`,
          hidden: ({ transitionMode: e }) => e === `origin-only`,
        },
        easing: {
          type: U.Enum,
          title: `Personality`,
          options: [`smooth`, `snappy`, `dramatic`],
          optionTitles: [`Smooth`, `Snappy`, `Dramatic`],
        },
        interceptLinks: {
          type: U.Boolean,
          title: `Auto Links`,
          enabledTitle: `On`,
          disabledTitle: `Off`,
        },
      }));
  }),
  Wr,
  Gr,
  Kr,
  qr,
  Jr,
  Yr,
  Xr,
  Zr,
  Qr,
  $r,
  ei,
  ti,
  ni,
  ri,
  ii,
  ai,
  oi,
  si,
  ci,
  li,
  ui,
  di = e(() => {
    (C(),
      R(),
      F(),
      n(),
      kt(),
      xn(),
      Ir(),
      Ur(),
      (Wr = B(_t)),
      (Gr = B(zr)),
      (Kr = B(X)),
      (qr = B($)),
      (Jr = I(X)),
      (Yr = {
        ASJwP0Jq1: `(min-width: 810px) and (max-width: 1199.98px)`,
        CuLtCoIrm: `(max-width: 809.98px)`,
        z2nLVB4f1: `(min-width: 1200px)`,
      }),
      (Xr = `framer-ruT5y`),
      (Zr = {
        ASJwP0Jq1: `framer-v-43z7vu`,
        CuLtCoIrm: `framer-v-1cba814`,
        z2nLVB4f1: `framer-v-1t0l5y4`,
      }),
      (Qr = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      ($r = (e, t) => `translateX(-50%) ${t}`),
      (ei = {}),
      (ti = Object.keys(ei)),
      (ni = [
        `.framer-ruT5y.framer-fzi75f, .framer-ruT5y .framer-fzi75f { display: block; }`,
        `.framer-ruT5y.framer-1t0l5y4 { align-content: center; align-items: center; background-color: #ffffff; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-ruT5y .framer-8rgbds { background: transparent; flex-grow: 1; height: 0px; margin: 0px; margin-bottom: -0px; position: relative; width: 0px; }`,
        `.framer-ruT5y .framer-1r59vhq-container { flex: none; height: auto; order: 1001; position: relative; width: auto; }`,
        `.framer-ruT5y .framer-9xu9u0-container { flex: none; height: auto; left: 50%; order: 1002; position: absolute; top: 976px; transform: translateX(-50%); width: auto; z-index: 1; }`,
        `.framer-ruT5y .framer-5nx1n6-container { bottom: calc(calc(100% - min(var(--framer-viewport-height, 100%), 100%)) + 24px); flex: none; height: auto; left: 50%; order: 1003; position: var(--framer-canvas-fixed-position, fixed); transform: translateX(-50%); width: auto; z-index: 10; }`,
        `.framer-ruT5y .framer-z6nlpy-container { flex: none; height: auto; order: 1004; position: relative; width: 100%; }`,
        `.framer-ruT5y .framer-qu8yxn { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; left: 50%; order: 1005; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: absolute; top: 24px; width: min-content; z-index: 1; }`,
        `.framer-ruT5y .framer-12dpqwf { flex: none; height: auto; overflow: visible; position: relative; width: 80px; }`,
        `[data-layout-template="true"] > #overlay { margin-bottom: -0px; }`,
      ]),
      (ri = {
        ASJwP0Jq1: `(min-width: 810px) and (max-width: 1199.98px)`,
        CuLtCoIrm: `(max-width: 809.98px)`,
        z2nLVB4f1: `(min-width: 1200px)`,
      }),
      (ii = { Desktop: `z2nLVB4f1`, Phone: `CuLtCoIrm`, Tablet: `ASJwP0Jq1` }),
      (ai = ({ value: e }) =>
        he()
          ? null
          : p(`style`, { dangerouslySetInnerHTML: { __html: e }, "data-framer-html-style": `` })),
      (oi = { about: `YpIQuw6i9`, home: `qROGYCSIj`, projects: `feNbYdqXA` }),
      (si = ({ height: e, id: t, navVariant: n, width: r, ...i }) => ({
        ...i,
        Ozvr_FM61: oi[n] ?? n ?? i.Ozvr_FM61 ?? `qROGYCSIj`,
        variant: ii[i.variant] ?? i.variant ?? `z2nLVB4f1`,
      })),
      (ci = h(function (e, t) {
        let n = r(null),
          i = t ?? n,
          a = k(),
          { activeLocale: o, setLocale: s } = _e(),
          {
            style: c,
            className: l,
            layoutId: u,
            variant: d,
            Ozvr_FM61: f,
            children: m,
            ...h
          } = si(e),
          [g, _] = Me(d, Yr, !1),
          v = H(Xr);
        return (
          De({}),
          p(me.Provider, {
            value: {
              activeVariantId: g,
              humanReadableVariantMap: ii,
              isLayoutTemplate: !0,
              primaryVariantId: `z2nLVB4f1`,
              variantClassNames: Zr,
            },
            children: b(P, {
              id: u ?? a,
              children: [
                p(ai, { value: `:root body { background: rgb(255, 255, 255); }` }),
                b(M.div, {
                  ...h,
                  className: H(v, `framer-1t0l5y4`, l),
                  "data-layout-template": !0,
                  ref: i,
                  style: { ...c },
                  children: [
                    m,
                    p(`div`, { className: `framer-8rgbds` }),
                    p(V, {
                      children: p(de, {
                        className: `framer-1r59vhq-container`,
                        "data-framer-name": `Lenis`,
                        isAuthoredByUser: !0,
                        isModuleExternal: !0,
                        name: `Lenis`,
                        nodeId: `acFYxmBWU`,
                        scopeId: `P0cGU3GFs`,
                        children: p(_t, {
                          height: `100%`,
                          id: `acFYxmBWU`,
                          infinite: !1,
                          intensity: 18,
                          layoutId: `acFYxmBWU`,
                          name: `Lenis`,
                          orientation: `vertical`,
                          smooth: !0,
                          width: `100%`,
                        }),
                      }),
                    }),
                    p(V, {
                      children: p(de, {
                        className: `framer-9xu9u0-container`,
                        "data-framer-layout-hint-center-x": !0,
                        isAuthoredByUser: !0,
                        nodeId: `qX1YZy1BT`,
                        scopeId: `P0cGU3GFs`,
                        children: p(zr, {
                          betweenDelay: 0,
                          colors: [
                            `var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240))`,
                            `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                            `var(--token-e1510d18-7953-4efa-8767-d3cb45534d35, rgb(244, 172, 40))`,
                          ],
                          coverHold: 0,
                          direction: `left`,
                          duration: 0.7,
                          easing: `smooth`,
                          height: `100%`,
                          id: `qX1YZy1BT`,
                          interceptLinks: !0,
                          layoutId: `qX1YZy1BT`,
                          stagger: 0.12,
                          transitionMode: `both`,
                          width: `100%`,
                        }),
                      }),
                    }),
                    p(V, {
                      height: 52,
                      y: 924,
                      children: p(de, {
                        className: `framer-5nx1n6-container`,
                        "data-framer-layout-hint-center-x": !0,
                        layoutScroll: !0,
                        nodeId: `h9O0rxPxy`,
                        scopeId: `P0cGU3GFs`,
                        children: p(X, {
                          height: `100%`,
                          id: `h9O0rxPxy`,
                          layoutId: `h9O0rxPxy`,
                          variant: Qr(f),
                          width: `100%`,
                        }),
                      }),
                    }),
                    p(V, {
                      height: 772,
                      width: `100vw`,
                      y: 1200,
                      children: p(de, {
                        className: `framer-z6nlpy-container`,
                        nodeId: `bFhWUMFW1`,
                        scopeId: `P0cGU3GFs`,
                        children: p(Fe, {
                          breakpoint: g,
                          overrides: {
                            ASJwP0Jq1: { variant: Qr(`Qo8JDe_3P`) },
                            CuLtCoIrm: { variant: Qr(`FLYeEoB67`) },
                          },
                          children: p($, {
                            height: `100%`,
                            id: `bFhWUMFW1`,
                            layoutId: `bFhWUMFW1`,
                            style: { width: `100%` },
                            variant: Qr(`ucutKf80U`),
                            width: `100%`,
                          }),
                        }),
                      }),
                    }),
                    p(M.div, {
                      className: `framer-qu8yxn`,
                      "data-framer-layout-hint-center-x": !0,
                      "data-framer-name": `Logo container`,
                      transformTemplate: $r,
                      children: p(Pe, {
                        background: {
                          alt: ``,
                          fit: `fill`,
                          intrinsicHeight: 56,
                          intrinsicWidth: 160,
                          loading: ze(24),
                          pixelHeight: 56,
                          pixelWidth: 160,
                          sizes: `80px`,
                          src: `../../assets/images/3FfAWWGT5XRDJN61180XZDjn7A.png`,
                        },
                        className: `framer-12dpqwf`,
                        "data-framer-name": `Image`,
                        fitImageDimension: `height`,
                      }),
                    }),
                  ],
                }),
                p(`div`, { id: `template-overlay` }),
              ],
            }),
          })
        );
      })),
      (li = (e) =>
        e === pe.canvas || e === pe.export
          ? [
              ...ni,
              ...ti.flatMap((e) => {
                let t = ei[e];
                return ei[e].map((e) => `${t} {${e}}`);
              }),
            ]
          : [...ni, ...ti.map((e) => `@media ${ri[e]} { ${ei[e].join(` `)} }`)]),
      (ui = G(ci, li, `framer-ruT5y`)),
      (ui.displayName = `Template`),
      (ui.defaultProps = { height: 1765, width: 1200 }),
      L(ui, {
        Ozvr_FM61: Jr?.variant && {
          ...Jr.variant,
          defaultValue: `qROGYCSIj`,
          description: void 0,
          hidden: void 0,
          title: `Nav variant`,
        },
      }),
      oe(ui, [{ explicitInter: !0, fonts: [] }, ...Wr, ...Gr, ...Kr, ...qr], {
        supportsExplicitInterCodegen: !0,
      }),
      (ui.loader = {
        load: (e, t) => (t.locale, Promise.allSettled([Ce(X, {}, t), Ce($, {}, t)])),
      }));
  });
function fi({ webPageId: e, children: t, style: n, ...r }) {
  let i = { Ozvr_FM61: `qROGYCSIj` },
    a = { ...i, Ozvr_FM61: `wzEPslJAb` },
    o = { ...i, Ozvr_FM61: `YpIQuw6i9` },
    s = { ...i, Ozvr_FM61: `feNbYdqXA` },
    c = { augiA20Il: i, hXvtk5niM: a, mFOF3J6qv: o, QgHoedvje: s, XwlkX_tMG: s }[e] ?? {};
  switch (e) {
    case `augiA20Il`:
    case `hXvtk5niM`:
    case `mFOF3J6qv`:
    case `XwlkX_tMG`:
    case `QgHoedvje`:
      return O(ui, { ...c, key: `Template1`, style: n }, t(!0));
    default:
      return t(!1);
  }
}
function pi(e) {
  switch (e) {
    case `augiA20Il`:
    case `hXvtk5niM`:
    case `mFOF3J6qv`:
    case `XwlkX_tMG`:
    case `QgHoedvje`:
      return [
        { hash: `1cba814`, mediaQuery: `(max-width: 809.98px)` },
        { hash: `43z7vu`, mediaQuery: `(min-width: 810px) and (max-width: 1199.98px)` },
        { hash: `1t0l5y4`, mediaQuery: `(min-width: 1200px)` },
      ];
    default:
      return;
  }
}
async function mi({ routeId: e, pathVariables: t, localeId: n, collectionItemId: i }) {
  let a = _i[e].page.preload();
  ee({
    disableCustomCode: !1,
    editorBarDisableFrameAncestorsSecurity: !1,
    motionDivToDiv: !1,
    onPageLocalizationSupport: !0,
    onPageMoveTool: !0,
    onPageRichTextBlockSelection: !0,
    privateRouterReplaceState: !0,
    scrollRestoration: !0,
    synchronousNavigationOnDesktop: !1,
    yieldOnTap: !1,
  });
  let c = O(xe, {
    children: O(we, {
      children: O(ye, {
        isWebsite: !0,
        environment: `site`,
        routeId: e,
        pathVariables: t,
        routes: _i,
        collectionUtils: yi,
        framerSiteId: bi,
        notFoundPage: z(() => import("./DrMc36_lID-6Ie6Pb-sZNxgT9YeZc0FFLPz7j27Y0NU.ByTmIAQ7.mjs")),
        isReducedMotion: void 0,
        localeId: n,
        locales: vi,
        preserveQueryParams: void 0,
        siteCanonicalURL: `https://affinitty.framer.website`,
        EditorBar:
          u === void 0
            ? void 0
            : (() => {
                if (Si) {
                  console.log(`[Framer On-Page Editing] Unavailable because navigator is bot`);
                  return;
                }
                return z(async () => {
                  u.__framer_editorBarDependencies = {
                    __version: 3,
                    framer: { useCurrentRoute: fe, useLocaleInfo: _e, useRouter: Se },
                    react: {
                      createElement: O,
                      Fragment: s,
                      memo: g,
                      useCallback: v,
                      useEffect: o,
                      useRef: r,
                      useState: l,
                      useLayoutEffect: j,
                    },
                    "react-dom": { createPortal: _ },
                  };
                  let { createEditorBar: e } = await import(
                    `data:text/javascript,export%20const%20createEditorBar=()=>()=>null`
                  );
                  return { default: e() };
                });
              })(),
        adaptLayoutToTextDirection: !0,
        LayoutTemplate: fi,
        loadSnippetsModule: new ve(
          () => import("./Wxh70mbUUjTnYLCTe6_DGZAsIsQqjF3rIooD1XpmBas.wFUEeHC7.mjs")
        ),
        initialCollectionItemId: i,
      }),
    }),
    value: { routes: {} },
  });
  return (await a, c);
}
function hi() {
  xi && u.__framer_events.push(arguments);
}
async function gi(e, t) {
  function n(e, t, n = !0) {
    if (e.caught || u.__framer_hadFatalError) return;
    let r = t?.componentStack;
    if (n) {
      if (
        (console.warn(
          `Caught a recoverable error. The site is still functional, but might have some UI flickering or degraded page load performance. If you are the author of this website, update external components and check recently added custom code or code overrides to fix the following server/client mismatches:
`,
          e,
          r
        ),
        Math.random() > 0.01)
      )
        return;
    } else
      console.error(
        `Caught a fatal error. Please report the following to the Framer team via https://www.framer.com/contact/:
`,
        e,
        r
      );
    hi(n ? `published_site_load_recoverable_error` : `published_site_load_error`, {
      message: String(e),
      componentStack: r,
      stack: r ? void 0 : e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    });
  }
  try {
    let r, i, a, o, s;
    if (e)
      ((s = JSON.parse(t.dataset.framerHydrateV2)),
        (r = s.routeId),
        (i = s.localeId),
        (a = s.pathVariables),
        (o = s.breakpoints),
        (r = le(_i, r)));
    else {
      le(_i, void 0);
      let e = performance
        .getEntriesByType(`navigation`)[0]
        ?.serverTiming?.find((e) => e.name === `route`)?.description;
      if (e) {
        let t = new URLSearchParams(e);
        ((r = t.get(`id`)), (i = t.get(`locale`)));
        for (let [e, n] of t.entries()) e.startsWith(`var.`) && ((a ??= {}), (a[e.slice(4)] = n));
      }
      if (!r || !i) {
        let e = se(_i, decodeURIComponent(location.pathname), !0, vi);
        ((r = e.routeId), (i = e.localeId), (a = e.pathVariables));
      }
    }
    let c = mi({
      routeId: r,
      localeId: i,
      pathVariables: a,
      collectionItemId: s?.collectionItemId,
    });
    u !== void 0 &&
      (async () => {
        let e = _i[r],
          t = vi.find(({ id: e }) => (i ? e === i : e === "default")).code,
          n = s?.collectionItemId ?? null;
        if (n === null && e?.collectionId && yi) {
          let r = await yi[e.collectionId]?.(),
            [i] = Object.values(a);
          r && typeof i == `string` && (n = (await r.getRecordIdBySlug(i, t || void 0)) ?? null);
        }
        let o = Intl.DateTimeFormat().resolvedOptions(),
          c = o.timeZone,
          l = o.locale;
        (await new Promise((e) => {
          document.prerendering
            ? document.addEventListener(`prerenderingchange`, e, { once: !0 })
            : e();
        }),
          u.__framer_events.push([
            `published_site_pageview`,
            {
              framerSiteId: bi,
              version: 2,
              routePath: e?.path || `/`,
              collectionItemId: n,
              framerLocale: t || null,
              webPageId: e?.abTestingVariantId ?? r,
              abTestId: e?.abTestId,
              referrer: document.referrer || null,
              url: u.location.href,
              hostname: u.location.hostname || null,
              pathname: u.location.pathname || null,
              hash: u.location.hash || null,
              search: u.location.search || null,
              timezone: c,
              locale: l,
            },
            `eager`,
          ]),
          await Le({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }),
          document.dispatchEvent(
            new CustomEvent(`framer:pageview`, { detail: { framerLocale: t || null } })
          ));
      })();
    let l = await c;
    e
      ? (te(`framer-rewrite-breakpoints`, () => {
          (re(o), u.__framer_onRewriteBreakpoints?.(o));
        }),
        (Si ? (e) => e() : d)(() => {
          (ne(), Ne(), D(t, l, { onRecoverableError: n }));
        }))
      : T(t, { onRecoverableError: n }).render(l);
  } catch (e) {
    throw (n(e, void 0, !1), e);
  }
}
var _i, vi, yi, bi, xi, Si;
e(() => {
  if (
    (i(),
    R(),
    n(),
    f(),
    S(),
    di(),
    (_i = {
      augiA20Il: {
        elements: {},
        page: z(() => import("./0TIYLlg0zDXV7XAkLjiGP7m8QWk9UIbo2J0FYBMTdmg.3jZC8gsf.mjs")),
        path: `/`,
      },
      hXvtk5niM: {
        elements: {},
        page: z(() => import("./DrMc36_lID-6Ie6Pb-sZNxgT9YeZc0FFLPz7j27Y0NU.ByTmIAQ7.mjs")),
        path: `/404`,
      },
      mFOF3J6qv: {
        elements: {},
        page: z(() => import("./qHrtGyZB2afEDUbvheqJk49_74YhpGpZIZjZRoK-mic.BZT4msf9.mjs")),
        path: `/about-me`,
      },
      XwlkX_tMG: {
        elements: {},
        page: z(() => import("./aPqUn3fiG--okanfGcudmQiR_NIEoNmC7ucjPMvPOFk.CbTSEmdn.mjs")),
        path: `/projects`,
      },
      QgHoedvje: {
        collectionId: `Tq4iFPNqU`,
        elements: {},
        page: z(() => import("./u2qOX2UpwAiWSOH7Eda6fNqajFd_ebIwoUfYrDz-2ZQ.C4FhJVDC.mjs")),
        path: `/projects/:FL0Qq3lDp`,
      },
    }),
    (vi = [{ code: `en`, id: `default`, name: `English`, slug: ``, textDirection: `ltr` }]),
    (yi = {
      Tq4iFPNqU: async () =>
        (await import("./bOARhpueB47Gv56vHKsBwhPAtKuG3buNqRdNSQZQwGU.DvJobA1M.mjs"))?.utils,
    }),
    (bi = `a0a06800e12903ee5ea4cc4add046ef580c083d088c4f3448aea6a77a0e6bf5d`),
    (xi = typeof document < `u`),
    (Si = xi && /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(a.userAgent)),
    xi)
  ) {
    ((u.__framer_importFromPackage = (e, t) => () =>
      O(je, { error: `Package component not supported: "` + t + `" in "` + e + `"` })),
      (u.__framer_events = u.__framer_events || []),
      ce());
    let e = document.getElementById(`main`);
    `framerHydrateV2` in e.dataset ? gi(!0, e) : gi(!1, e);
  }
})();
export { pi as getLayoutTemplateBreakpoints, mi as getPageRoot };
//# sourceMappingURL=script_main.B01IHkuO.mjs.map
