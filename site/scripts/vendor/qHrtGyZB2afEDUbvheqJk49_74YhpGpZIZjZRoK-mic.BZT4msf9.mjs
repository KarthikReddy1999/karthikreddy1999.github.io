import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import {
  A as t,
  C as n,
  D as r,
  M as i,
  N as a,
  P as o,
  c as s,
  g as c,
  k as l,
  l as u,
  o as d,
  s as f,
  v as p,
} from "./react.D20wc1Tc.mjs";
import {
  F as m,
  P as h,
  R as g,
  S as _,
  V as v,
  a as y,
  f as b,
  r as x,
  t as S,
} from "./motion.dIZRJ3xm.mjs";
import {
  C,
  E as w,
  G as T,
  L as E,
  R as D,
  S as O,
  T as k,
  a as A,
  b as j,
  c as M,
  ct as N,
  dt as P,
  ft as F,
  i as I,
  j as L,
  k as R,
  nt as z,
  o as B,
  ot as ee,
  pt as te,
  rt as ne,
  st as re,
  u as ie,
  v as V,
  vt as ae,
  xt as oe,
  yt as se,
  z as H,
} from "./framer.9TKoOL6R.mjs";
import {
  a as ce,
  c as le,
  i as ue,
  l as de,
  o as fe,
  r as pe,
  s as me,
  u as he,
} from "./shared-lib.CsLclAem.mjs";
import {
  a as ge,
  c as _e,
  i as ve,
  n as ye,
  o as be,
  r as xe,
  s as Se,
  t as Ce,
} from "./YxLEVfgsz.Cv_xCNWE.mjs";
import { n as we, t as U } from "./m6niSD043.ByBPRVA1.mjs";
import { i as Te, n as Ee, r as De, t as Oe } from "./hdoSeWIfx.CUIiq8sk.mjs";
import ke, { t as Ae } from "./AHye612LQkyYKpZE3DhubpFv6rykQQnH4wynGKkQWTI.mS1y2Z6s.mjs";
function W(e) {
  let {
      images: t,
      polaroidBgColor: n,
      borderWidth: r,
      captionFont: i,
      stackSpread: a,
      rotationVariation: c,
      polaroidWidth: l,
      polaroidHeight: d,
      shadow: f,
      imageFit: p,
      style: m,
    } = e,
    [h, g] = o(t.map((e, t) => t)),
    v = (e, t) => {
      Math.abs(t.offset.x) > 100 &&
        g((e) => {
          let t = [...e],
            n = t.shift();
          return (t.push(n), t);
        });
    },
    y = (e, t) => {
      let n = e * 2654435761,
        r = (n % 1e3) / 1e3;
      return {
        rotation: (r - 0.5) * c,
        offsetX: (r - 0.5) * a,
        offsetY: (((n * 7) % 1e3) / 1e3 - 0.5) * (a * 0.5),
      };
    },
    b = d + r * 3.5 + 20,
    x = l + r * 2;
  return s(`div`, {
    style: {
      ...m,
      display: `flex`,
      alignItems: `center`,
      justifyContent: `center`,
      position: `relative`,
      overflow: `visible`,
      width: `${x}px`,
      height: `${b}px`,
    },
    children: h.map((e, a) => {
      let o = t[e],
        c = a === 0,
        m = y(e, a),
        g = h.length - a;
      return s(
        _.div,
        {
          drag: c ? `x` : !1,
          dragConstraints: { left: 0, right: 0 },
          dragElastic: 0.7,
          onDragEnd: c ? v : void 0,
          initial: !1,
          animate: {
            scale: c ? 1 : 0.98,
            y: c ? 0 : m.offsetY - a * 2,
            rotate: c ? 0 : m.rotation,
            x: c ? 0 : m.offsetX,
            opacity: 1,
            zIndex: g,
          },
          transition: { type: `spring`, stiffness: 260, damping: 20 },
          whileDrag: { scale: 1.05, cursor: `grabbing` },
          style: {
            position: `absolute`,
            cursor: c ? `grab` : `default`,
            filter: `brightness(${c ? 1 : 0.95 - a * 0.02})`,
          },
          children: u(`div`, {
            style: {
              backgroundColor: n,
              boxShadow: f,
              borderRadius: `3px`,
              userSelect: `none`,
              display: `inline-block`,
            },
            children: [
              s(`div`, {
                style: { padding: `${r}px ${r}px 0 ${r}px` },
                children: s(`div`, {
                  style: {
                    width: `${l}px`,
                    height: `${d}px`,
                    backgroundColor: `#000`,
                    overflow: `hidden`,
                    display: `flex`,
                    alignItems: `center`,
                    justifyContent: `center`,
                  },
                  children:
                    o && o.image
                      ? s(`img`, {
                          src: o.image,
                          alt: o.caption || ``,
                          draggable: !1,
                          style: {
                            width: p === `fill` ? `100%` : p === `contain` ? `auto` : `100%`,
                            height: p === `fill` ? `100%` : p === `contain` ? `auto` : `100%`,
                            maxWidth: p === `contain` ? `100%` : `none`,
                            maxHeight: p === `contain` ? `100%` : `none`,
                            objectFit: p,
                            display: `block`,
                          },
                        })
                      : u(`div`, {
                          style: { color: `#666`, textAlign: `center`, padding: `20px` },
                          children: [
                            u(`svg`, {
                              width: `64`,
                              height: `64`,
                              viewBox: `0 0 24 24`,
                              fill: `none`,
                              stroke: `currentColor`,
                              strokeWidth: `1.5`,
                              style: { marginBottom: `10px` },
                              children: [
                                s(`rect`, { x: `3`, y: `3`, width: `18`, height: `18`, rx: `2` }),
                                s(`circle`, { cx: `8.5`, cy: `8.5`, r: `1.5` }),
                                s(`path`, { d: `M21 15l-5-5L5 21` }),
                              ],
                            }),
                            s(`div`, { style: { fontSize: `13px` }, children: `Add Photo` }),
                          ],
                        }),
                }),
              }),
              s(`div`, {
                style: {
                  padding: `${r}px ${r}px ${r * 2.5}px ${r}px`,
                  minHeight: `${r * 2.5}px`,
                  display: `flex`,
                  alignItems: `center`,
                  justifyContent: `center`,
                },
                children:
                  o &&
                  o.caption &&
                  s(`p`, {
                    style: {
                      margin: 0,
                      ...i,
                      textAlign: `center`,
                      lineHeight: `1.4`,
                      overflow: `hidden`,
                      textOverflow: `ellipsis`,
                      whiteSpace: `nowrap`,
                      width: `100%`,
                    },
                    children: o.caption,
                  }),
              }),
            ],
          }),
        },
        e
      );
    }),
  });
}
var je = e(() => {
  (d(),
    T(),
    S(),
    n(),
    (W.defaultProps = {
      images: [
        { caption: `Summer 2024`, image: `` },
        { caption: `Chicago River`, image: `` },
        { caption: `Chicago nights`, image: `` },
        { caption: `Memories`, image: `` },
      ],
      polaroidBgColor: `#FFFFFF`,
      borderWidth: 16,
      captionFont: {
        fontFamily: `Courier New, monospace`,
        fontSize: 13,
        fontWeight: `400`,
        color: `#2a2a2a`,
        lineHeight: `1.4em`,
        letterSpacing: `0em`,
      },
      stackSpread: 60,
      rotationVariation: 25,
      polaroidWidth: 280,
      polaroidHeight: 280,
      shadow: `0 10px 40px rgba(0, 0, 0, 0.25)`,
      imageFit: `cover`,
    }),
    w(W, {
      images: {
        type: B.Array,
        title: `Polaroids`,
        control: {
          type: B.Object,
          controls: {
            image: { type: B.Image, title: `Photo` },
            caption: { type: B.String, title: `Caption`, placeholder: `Add caption...` },
          },
        },
        defaultValue: [
          { caption: `Summer 2024`, image: `` },
          { caption: `Chicago River`, image: `` },
          { caption: `Chicago nights`, image: `` },
          { caption: `Memories`, image: `` },
        ],
        maxCount: 12,
      },
      polaroidWidth: {
        type: B.Number,
        title: `Polaroid Width`,
        min: 150,
        max: 400,
        step: 10,
        defaultValue: 280,
        displayStepper: !0,
      },
      polaroidHeight: {
        type: B.Number,
        title: `Polaroid Height`,
        min: 150,
        max: 400,
        step: 10,
        defaultValue: 280,
        displayStepper: !0,
      },
      imageFit: {
        type: B.Enum,
        title: `Image Fit`,
        options: [`cover`, `contain`, `fill`, `none`, `scale-down`],
        optionTitles: [`Cover`, `Contain`, `Fill`, `None`, `Scale Down`],
        defaultValue: `cover`,
        displaySegmentedControl: !1,
      },
      polaroidBgColor: { type: B.Color, title: `Frame Color`, defaultValue: `#FFFFFF` },
      borderWidth: {
        type: B.Number,
        title: `Frame Border`,
        min: 10,
        max: 40,
        step: 2,
        defaultValue: 16,
        displayStepper: !0,
      },
      shadow: {
        type: B.BoxShadow,
        title: `Shadow`,
        defaultValue: `0 10px 40px rgba(0, 0, 0, 0.25)`,
      },
      captionFont: {
        type: B.Font,
        title: `Caption Font`,
        controls: `extended`,
        defaultValue: {
          fontFamily: `Courier New, monospace`,
          fontSize: 13,
          fontWeight: `400`,
          color: `#2a2a2a`,
          lineHeight: `1.4em`,
          letterSpacing: `0em`,
        },
      },
      stackSpread: {
        type: B.Number,
        title: `Stack Spread`,
        min: 0,
        max: 120,
        step: 10,
        defaultValue: 60,
        displayStepper: !0,
      },
      rotationVariation: {
        type: B.Number,
        title: `Rotation Angle`,
        min: 0,
        max: 45,
        step: 5,
        defaultValue: 25,
        displayStepper: !0,
      },
    }));
});
function G(e) {
  let { mode: t, start: n, end: a, value: s, decimals: c, commas: l, color: d, animation: p } = e,
    h = j.current() === j.canvas,
    v = e.tag,
    y = _[e.tag],
    x = t == "default",
    S = x ? n : s,
    C = x ? p.transition : e.transition,
    w = (e) => {
      let t = e.toFixed(c);
      return (l && (t = t.replace(/\B(?=(\d{3})+(?!\d))/g, `,`)), t);
    },
    [T, E] = o(S),
    [D, O] = o(T),
    [k, A] = o(null),
    M = r(null),
    N = m(M, { once: !e.animation.replay, amount: `some` });
  g(s);
  let P = (e, t) => {
    h ||
      (k && k.stop(),
      O(t),
      A(
        b(e, t, {
          ...C,
          onUpdate: (e) => {
            E(e);
          },
        })
      ));
  };
  return (
    i(() => {
      x && p.trigger == `appear` && P(n, a);
    }, []),
    i(() => {
      x && p.trigger == `layerInView` && (N ? P(n, a) : (k && k.stop(), E(n)));
    }, [N]),
    i(() => {
      x || P(T, s);
    }, [s]),
    u(f, {
      children: [
        u(v, {
          style: {
            ...e.style,
            margin: 0,
            opacity: 0,
            pointerEvents: `none`,
            userSelect: `none`,
            textWrap: e.balance ? `balance` : void 0,
            fontVariantNumeric: e.monospace ? `tabular-nums` : void 0,
            textAlign: `center`,
            ...e.font,
          },
          children: [e.prefix, w(h ? S : D), e.suffix],
        }),
        u(y, {
          ref: M,
          style: {
            position: `absolute`,
            inset: 0,
            userSelect: e.userSelect ? `auto` : `none`,
            fontVariantNumeric: e.monospace ? `tabular-nums` : void 0,
            margin: 0,
            ...(d.mode == `solid`
              ? { color: d.color }
              : {
                  WebkitBackgroundClip: `text`,
                  WebkitTextFillColor: `transparent`,
                  backgroundImage: `linear-gradient(${d.angle}deg, ${d.startColor}, ${d.endColor})`,
                }),
            textDecoration: e.decoration,
            textWrap: e.balance ? `balance` : void 0,
            textAlign: `center`,
            ...e.font,
            ...e.style,
          },
          children: [e.prefix, w(h ? S : T), e.suffix],
        }),
      ],
    })
  );
}
var Me = e(() => {
  (d(),
    T(),
    n(),
    S(),
    (G.displayName = `Animated Number Counter`),
    w(G, {
      mode: {
        type: B.Enum,
        options: [`default`, `variants`],
        optionTitles: [`Default`, `Variants`],
        displaySegmentedControl: !0,
      },
      value: { type: B.Number, defaultValue: 0, hidden: (e) => e.mode !== `variants` },
      start: { type: B.Number, defaultValue: 0, hidden: (e) => e.mode !== "default" },
      end: { type: B.Number, defaultValue: 100, hidden: (e) => e.mode !== "default" },
      animation: {
        type: B.Object,
        icon: `effect`,
        hidden: (e) => e.mode !== "default",
        controls: {
          trigger: {
            type: B.Enum,
            defaultValue: `layerInView`,
            options: [`appear`, `layerInView`],
            optionTitles: [`Appear`, `Layer in View`],
            displaySegmentedControl: !0,
            segmentedControlDirection: `vertical`,
          },
          replay: {
            type: B.Boolean,
            defaultValue: !0,
            hidden(e) {
              return e.trigger !== `layerInView`;
            },
          },
          transition: {
            type: B.Transition,
            defaultValue: { type: `spring`, duration: 1, bounce: 0 },
          },
        },
      },
      transition: {
        type: B.Transition,
        defaultValue: { type: `spring`, duration: 1, bounce: 0 },
        hidden: (e) => e.mode !== `variants`,
      },
      decimals: {
        type: B.Enum,
        defaultValue: 0,
        options: [0, 1, 2, 3],
        optionTitles: [`Off`, `1`, `2`, `3`],
        displaySegmentedControl: !0,
      },
      commas: { type: B.Boolean, defaultValue: !0 },
      font: {
        type: `font`,
        controls: `extended`,
        defaultFontType: `sans-serif`,
        defaultValue: { fontSize: 16, lineHeight: 1 },
      },
      color: {
        type: B.Object,
        controls: {
          mode: {
            type: B.Enum,
            defaultValue: `solid`,
            options: [`solid`, `gradient`],
            optionTitles: [`Solid`, `Gradient`],
            displaySegmentedControl: !0,
          },
          color: { type: B.Color, defaultValue: `#000`, hidden: (e) => e.mode !== `solid` },
          startColor: { type: B.Color, defaultValue: `#000`, hidden: (e) => e.mode !== `gradient` },
          endColor: { type: B.Color, defaultValue: `#FFF`, hidden: (e) => e.mode !== `gradient` },
          angle: {
            type: B.Number,
            defaultValue: 180,
            min: -360,
            max: 360,
            unit: `°`,
            hidden: (e) => e.mode !== `gradient`,
          },
        },
      },
      prefix: { type: B.String, placeholder: `Prefix` },
      suffix: { type: B.String, placeholder: `Suffix` },
      decoration: {
        type: B.Enum,
        defaultValue: `none`,
        options: [`none`, `underline`, `line-through`],
        optionTitles: [`None`, `Underline`, `Strikethrough`],
      },
      balance: { type: B.Boolean, defaultValue: !1 },
      userSelect: { type: B.Boolean, defaultValue: !0 },
      tag: {
        type: B.Enum,
        defaultValue: `p`,
        displaySegmentedControl: !0,
        options: [`h1`, `h2`, `h3`, `p`],
        optionTitles: [`H1`, `H2`, `H3`, `P`],
      },
      monospace: {
        type: B.Boolean,
        defaultValue: !1,
        description: `More components at [Framer University](https://frameruni.link/cc).`,
      },
    }));
});
function Ne(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Pe,
  Fe,
  Ie,
  Le,
  K,
  Re,
  ze,
  Be,
  Ve,
  He,
  Ue,
  We,
  Ge,
  q,
  Ke = e(() => {
    (d(),
      T(),
      S(),
      n(),
      _e(),
      he(),
      ve(),
      (Pe = oe(_.div)),
      (Fe = [`THgO_0mrJ`, `G68qQ6ZoK`, `sIFfcVo4e`, `TrVwaBdYB`, `pNdqIVUhv`]),
      (Ie = `framer-JLVcW`),
      (Le = {
        G68qQ6ZoK: `framer-v-l0emp4`,
        pNdqIVUhv: `framer-v-w5hihw`,
        sIFfcVo4e: `framer-v-1815flf`,
        THgO_0mrJ: `framer-v-y0ivp6`,
        TrVwaBdYB: `framer-v-crhwcq`,
      }),
      (K = (e) => {
        if (typeof e != `number`) return e;
        if (Number.isFinite(e)) return Math.max(0, e) + `px`;
      }),
      (Re = { damping: 80, delay: 0, mass: 1, stiffness: 400, type: `spring` }),
      (ze = { delay: 0, duration: 2, ease: [0.44, 0, 0.56, 1], type: `tween` }),
      (Be = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 20,
      }),
      (Ve = ({ value: e, children: n }) => {
        let r = l(y),
          i = e ?? r.transition,
          a = t(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return s(y.Provider, { value: a, children: n });
      }),
      (He = {
        1: `THgO_0mrJ`,
        2: `G68qQ6ZoK`,
        3: `sIFfcVo4e`,
        4: `TrVwaBdYB`,
        "Variant 5": `pNdqIVUhv`,
      }),
      (Ue = _.create(a)),
      (We = ({
        height: e,
        id: t,
        paddingAfterAnimation: n,
        paddingBeforeAnimation: r,
        width: i,
        ...a
      }) => ({
        ...a,
        gWhvYcf0N: r ?? a.gWhvYcf0N ?? `40px 40px 120px 40px`,
        nFOzaWwfJ: n ?? a.nFOzaWwfJ ?? `40px`,
        variant: He[a.variant] ?? a.variant ?? `THgO_0mrJ`,
      })),
      (Ge = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (q = se(
        c(function (e, t) {
          let n = r(null),
            i = t ?? n,
            o = p(),
            { activeLocale: c, setLocale: l } = P();
          ne();
          let {
              style: d,
              className: f,
              layoutId: m,
              variant: h,
              gWhvYcf0N: g,
              nFOzaWwfJ: v,
              ...y
            } = We(e),
            {
              baseVariant: b,
              classNames: S,
              clearLoadingGesture: w,
              gestureHandlers: T,
              gestureVariant: E,
              isLoading: D,
              setGestureState: k,
              setVariant: A,
              variants: j,
            } = ae({
              cycleOrder: Fe,
              defaultVariant: `THgO_0mrJ`,
              ref: i,
              variant: h,
              variantClassNames: Le,
            }),
            M = Ge(e, j),
            { activeVariantCallback: N, delay: F } = z(b);
          te(b, {
            default: N(async (...e) => {
              await F(() => A(`G68qQ6ZoK`, !0), 500);
            }),
            G68qQ6ZoK: N(async (...e) => {
              await F(() => A(`sIFfcVo4e`, !0), 1e3);
            }),
            pNdqIVUhv: void 0,
            sIFfcVo4e: N(async (...e) => {
              await F(() => A(`TrVwaBdYB`, !0), 1e3);
            }),
            TrVwaBdYB: N(async (...e) => {
              await F(() => A(`pNdqIVUhv`, !0), 1e3);
            }),
          });
          let I = R(Ie, Ce, ge, me),
            L = () => !![`sIFfcVo4e`, `TrVwaBdYB`, `pNdqIVUhv`].includes(b),
            B = () => ![`sIFfcVo4e`, `TrVwaBdYB`, `pNdqIVUhv`].includes(b);
          return s(x, {
            id: m ?? o,
            children: s(Ue, {
              animate: j,
              initial: !1,
              children: s(Ve, {
                value: Re,
                children: u(_.div, {
                  ...y,
                  ...T,
                  className: R(I, `framer-y0ivp6`, f, S),
                  "data-border": !0,
                  "data-framer-name": `1`,
                  "data-highlight": !0,
                  layoutDependency: M,
                  layoutId: `THgO_0mrJ`,
                  ref: i,
                  style: {
                    "--1omp6vu": K(v),
                    "--border-bottom-width": `1px`,
                    "--border-color": `var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240))`,
                    "--border-left-width": `1px`,
                    "--border-right-width": `1px`,
                    "--border-style": `solid`,
                    "--border-top-width": `1px`,
                    "--kvgwbl": K(g),
                    backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                    ...d,
                  },
                  variants: {
                    pNdqIVUhv: {
                      "--border-color": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                    },
                    sIFfcVo4e: {
                      "--border-color": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                    },
                    TrVwaBdYB: {
                      "--border-color": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                    },
                  },
                  ...Ne(
                    {
                      G68qQ6ZoK: { "data-framer-name": `2` },
                      pNdqIVUhv: { "data-framer-name": `Variant 5`, "data-highlight": void 0 },
                      sIFfcVo4e: { "data-framer-name": `3` },
                      TrVwaBdYB: { "data-framer-name": `4` },
                    },
                    b,
                    E
                  ),
                  children: [
                    s(O, {
                      __fromCanvasComponent: !0,
                      children: s(a, {
                        children: s(_.h1, {
                          className: `framer-styles-preset-q7xfa`,
                          "data-styles-preset": `YxLEVfgsz`,
                          dir: `auto`,
                          children: `I ship AI into real systems, not demos.`,
                        }),
                      }),
                      className: `framer-jbqpyg`,
                      "data-framer-name": `Headline`,
                      fonts: [`Inter`],
                      layoutDependency: M,
                      layoutId: `l0EeYrRjX`,
                      verticalAlignment: `top`,
                      withExternalLayout: !0,
                    }),
                    s(O, {
                      __fromCanvasComponent: !0,
                      children: s(a, {
                        children: s(_.p, {
                          className: `framer-styles-preset-1hmofw0`,
                          "data-styles-preset": `Lh9Z81LJz`,
                          dir: `auto`,
                          style: { "--framer-text-alignment": `start` },
                          children: `I’m Karthik, a full-stack and AI engineer in Hyderabad. Three years across US logistics, enterprise software, research and, now, AI agents for recruiting.`,
                        }),
                      }),
                      className: `framer-1di9sib`,
                      "data-framer-name": `Intro`,
                      fonts: [`Inter`],
                      layoutDependency: M,
                      layoutId: `Av6GSByP5`,
                      verticalAlignment: `top`,
                      withExternalLayout: !0,
                    }),
                    L() &&
                      s(_.div, {
                        className: `framer-tdzg34`,
                        "data-border": !0,
                        "data-framer-name": `Corner rectangle`,
                        layoutDependency: M,
                        layoutId: `cvo73gZjg`,
                        style: {
                          "--border-bottom-width": `1.3px`,
                          "--border-color": `var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240))`,
                          "--border-left-width": `1.3px`,
                          "--border-right-width": `1.3px`,
                          "--border-style": `solid`,
                          "--border-top-width": `1.3px`,
                          backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                        },
                        variants: {
                          pNdqIVUhv: {
                            "--border-color": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                          },
                          sIFfcVo4e: {
                            "--border-color": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                          },
                          TrVwaBdYB: {
                            "--border-color": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                          },
                        },
                      }),
                    L() &&
                      s(_.div, {
                        className: `framer-19ez96s`,
                        "data-border": !0,
                        "data-framer-name": `Corner rectangle`,
                        layoutDependency: M,
                        layoutId: `v3rjXj0QR`,
                        style: {
                          "--border-bottom-width": `1.3px`,
                          "--border-color": `var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240))`,
                          "--border-left-width": `1.3px`,
                          "--border-right-width": `1.3px`,
                          "--border-style": `solid`,
                          "--border-top-width": `1.3px`,
                          backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                        },
                        variants: {
                          pNdqIVUhv: {
                            "--border-color": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                          },
                          sIFfcVo4e: {
                            "--border-color": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                          },
                          TrVwaBdYB: {
                            "--border-color": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                          },
                        },
                      }),
                    L() &&
                      s(_.div, {
                        className: `framer-14xte56`,
                        "data-border": !0,
                        "data-framer-name": `Corner rectangle`,
                        layoutDependency: M,
                        layoutId: `i6kC7uQrQ`,
                        style: {
                          "--border-bottom-width": `1.3px`,
                          "--border-color": `var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240))`,
                          "--border-left-width": `1.3px`,
                          "--border-right-width": `1.3px`,
                          "--border-style": `solid`,
                          "--border-top-width": `1.3px`,
                          backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                        },
                        variants: {
                          pNdqIVUhv: {
                            "--border-color": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                          },
                          sIFfcVo4e: {
                            "--border-color": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                          },
                          TrVwaBdYB: {
                            "--border-color": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                          },
                        },
                      }),
                    L() &&
                      s(_.div, {
                        className: `framer-1cp6nak`,
                        "data-border": !0,
                        "data-framer-name": `Corner rectangle`,
                        layoutDependency: M,
                        layoutId: `u1vLfV75r`,
                        style: {
                          "--border-bottom-width": `1.3px`,
                          "--border-color": `var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240))`,
                          "--border-left-width": `1.3px`,
                          "--border-right-width": `1.3px`,
                          "--border-style": `solid`,
                          "--border-top-width": `1.3px`,
                          backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                        },
                        variants: {
                          pNdqIVUhv: {
                            "--border-color": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                          },
                          sIFfcVo4e: {
                            "--border-color": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                          },
                          TrVwaBdYB: {
                            "--border-color": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                          },
                        },
                      }),
                    u(Pe, {
                      className: `framer-1y4si4v`,
                      "data-framer-name": `Cusor holder`,
                      layoutDependency: M,
                      layoutId: `Q2iTYaZhV`,
                      ...Ne(
                        {
                          pNdqIVUhv: {
                            __framer__loop: Be,
                            __framer__loopEffectEnabled: !0,
                            __framer__loopPauseOffscreen: !0,
                            __framer__loopRepeatDelay: 0,
                            __framer__loopRepeatType: `mirror`,
                            __framer__loopTransition: ze,
                            __perspectiveFX: !1,
                            __smartComponentFX: !0,
                            __targetOpacity: 1,
                          },
                        },
                        b,
                        E
                      ),
                      children: [
                        s(C, {
                          className: `framer-1gz35um`,
                          "data-framer-name": `Cursor`,
                          fill: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0)) /* {"name":"Pure dark"} */`,
                          intrinsicHeight: 26,
                          intrinsicWidth: 26,
                          layoutDependency: M,
                          layoutId: `wWOJczW5y`,
                          svg: `<svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_4_37)">
<path d="M11.8924 23.7113L7.33378 7.71982C7.0984 6.89409 7.95602 6.18106 8.73584 6.55413L23.8385 13.7792C24.6416 14.1634 24.5812 15.3159 23.7425 15.6131L17.5312 17.8139C17.3056 17.8938 17.1164 18.0511 16.9978 18.2574L13.7318 23.9361C13.2908 24.7029 12.1347 24.5616 11.8924 23.7113Z" fill="#039855"/>
<path d="M6.85075 7.8544C6.49768 6.61583 7.78362 5.54674 8.95335 6.10628L24.0564 13.3314C25.2607 13.9078 25.1699 15.6359 23.9119 16.0816L17.7012 18.2825C17.5885 18.3224 17.4939 18.4012 17.4346 18.5041L14.1679 24.1829C13.5065 25.3329 11.7731 25.1214 11.4093 23.8463L6.85075 7.8544Z" stroke="#039855"/>
</g>
<defs>
<filter id="filter0_d_4_37" x="4.28796" y="4.45428" width="23.1241" height="23.9793" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="1"/>
<feGaussianBlur stdDeviation="1"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_4_37"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_4_37" result="shape"/>
</filter>
</defs>
</svg>
`,
                          withExternalLayout: !0,
                        }),
                        s(_.div, {
                          className: `framer-1btl9q3`,
                          "data-border": !0,
                          "data-framer-name": `Comment`,
                          layoutDependency: M,
                          layoutId: `pptCDOiw7`,
                          style: {
                            "--border-bottom-width": `2px`,
                            "--border-color": `var(--token-3886f447-d2f4-4544-8901-fa714ec88a15, rgb(30, 58, 138))`,
                            "--border-left-width": `2px`,
                            "--border-right-width": `2px`,
                            "--border-style": `solid`,
                            "--border-top-width": `2px`,
                            backgroundColor: `var(--token-3886f447-d2f4-4544-8901-fa714ec88a15, rgb(30, 58, 138))`,
                            borderBottomLeftRadius: 24,
                            borderBottomRightRadius: 24,
                            borderTopLeftRadius: 24,
                            borderTopRightRadius: 24,
                          },
                          children: s(O, {
                            __fromCanvasComponent: !0,
                            children: s(a, {
                              children: s(_.p, {
                                dir: `auto`,
                                style: {
                                  "--font-selector": `SW50ZXItTWVkaXVt`,
                                  "--framer-font-weight": `500`,
                                  "--framer-line-height": `24px`,
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255)))`,
                                },
                                children: `Full-Stack & AI Engineer`,
                              }),
                            }),
                            className: `framer-1ri6cq`,
                            "data-framer-name": `Robin hood`,
                            fonts: [`Inter-Medium`],
                            layoutDependency: M,
                            layoutId: `r3GkT62Qk`,
                            style: {
                              "--extracted-r6o4lv": `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                              "--framer-paragraph-spacing": `16px`,
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        }),
                      ],
                    }),
                    B() &&
                      s(_.div, {
                        className: `framer-fosjid`,
                        "data-framer-name": `Icon container`,
                        layoutDependency: M,
                        layoutId: `lnblnlZg0`,
                        children: s(C, {
                          className: `framer-17kvi54`,
                          "data-framer-name": `Icon`,
                          fill: `rgba(0,0,0,1)`,
                          intrinsicHeight: 18,
                          intrinsicWidth: 18,
                          layoutDependency: M,
                          layoutId: `G8T7evm__`,
                          svg: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.09854 0.366022C8.58667 -0.122007 9.37799 -0.122007 9.86612 0.366022L17.5985 8.09844C18.0864 8.58659 18.0865 9.37795 17.5985 9.86602L9.86612 17.5984L9.77139 17.6844C9.31324 18.058 8.65148 18.0579 8.19327 17.6844L8.09854 17.5984L0.366117 9.86602C-0.0914187 9.40839 -0.12018 8.6841 0.28018 8.19317L0.366117 8.09844L8.09854 0.366022ZM9.15909 1.07305C9.06148 0.975548 8.90318 0.975548 8.80557 1.07305L1.07315 8.80548C0.975644 8.90308 0.975643 9.06138 1.07315 9.15899L8.80557 16.8914C8.90319 16.9887 9.06154 16.9889 9.15909 16.8914L16.8915 9.15899C16.989 9.06145 16.9888 8.9031 16.8915 8.80548L9.15909 1.07305ZM8.98233 5.48223C9.25839 5.48233 9.48233 5.70615 9.48233 5.98223V8.48223H11.9823C12.2584 8.48233 12.4823 8.70615 12.4823 8.98223C12.4822 9.25818 12.2583 9.48213 11.9823 9.48223H9.48233V11.9822C9.48217 12.2582 9.25829 12.4821 8.98233 12.4822C8.70628 12.4822 8.48248 12.2582 8.48233 11.9822V9.48223H5.98233C5.70628 9.48223 5.48248 9.25824 5.48233 8.98223C5.48233 8.70609 5.70619 8.48223 5.98233 8.48223H8.48233V5.98223C8.48233 5.70609 8.70619 5.48223 8.98233 5.48223Z" fill="#008FF0"/>
</svg>
`,
                          withExternalLayout: !0,
                        }),
                      }),
                    L() &&
                      u(_.div, {
                        className: `framer-n3ij87`,
                        "data-framer-name": `About me`,
                        layoutDependency: M,
                        layoutId: `XMtsAHB9q`,
                        children: [
                          s(C, {
                            className: `framer-xqdoye`,
                            "data-framer-name": `Mask group`,
                            fill: `rgba(0,0,0,1)`,
                            intrinsicHeight: 13,
                            intrinsicWidth: 13,
                            layoutDependency: M,
                            layoutId: `GmJX0p3ha`,
                            svg: `<svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
<mask id="mask0_3605_5540" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="0" y="0" width="13" height="13">
<path fill-rule="evenodd" clip-rule="evenodd" d="M3.51323 4.21873C3.27884 3.98455 2.96107 3.853 2.62973 3.853C2.2984 3.853 1.98062 3.98455 1.74623 4.21873L0.366233 5.59773C0.250125 5.71381 0.158021 5.85162 0.0951819 6.0033C0.0323429 6.15498 0 6.31755 0 6.48173C0 6.64591 0.0323429 6.80849 0.0951819 6.96016C0.158021 7.11184 0.250125 7.24966 0.366233 7.36573L1.74623 8.74373C1.98062 8.97792 2.2984 9.10947 2.62973 9.10947C2.96107 9.10947 3.27884 8.97792 3.51323 8.74373L4.89223 7.36573C5.00834 7.24966 5.10044 7.11184 5.16328 6.96016C5.22612 6.80849 5.25847 6.64591 5.25847 6.48173C5.25847 6.31755 5.22612 6.15498 5.16328 6.0033C5.10044 5.85162 5.00834 5.71381 4.89223 5.59773L3.51323 4.21873ZM4.22023 1.74373C4.10413 1.85981 4.01202 1.99762 3.94918 2.1493C3.88634 2.30098 3.854 2.46355 3.854 2.62773C3.854 2.79191 3.88634 2.95449 3.94918 3.10616C4.01202 3.25784 4.10413 3.39566 4.22023 3.51173L5.60023 4.89073C5.83462 5.12492 6.1524 5.25647 6.48373 5.25647C6.81507 5.25647 7.13284 5.12492 7.36723 4.89073L8.74623 3.51173C8.86234 3.39566 8.95445 3.25784 9.01728 3.10616C9.08012 2.95449 9.11247 2.79191 9.11247 2.62773C9.11247 2.46355 9.08012 2.30098 9.01728 2.1493C8.95445 1.99762 8.86234 1.85981 8.74623 1.74373L7.36623 0.365733C7.13184 0.131547 6.81407 0 6.48273 0C6.1514 0 5.83362 0.131547 5.59923 0.365733L4.22023 1.74373ZM11.2202 4.21873C10.9858 3.98455 10.6681 3.853 10.3367 3.853C10.0054 3.853 9.68762 3.98455 9.45323 4.21873L8.07423 5.59773C7.95812 5.71381 7.86602 5.85162 7.80318 6.0033C7.74034 6.15498 7.708 6.31755 7.708 6.48173C7.708 6.64591 7.74034 6.80849 7.80318 6.96016C7.86602 7.11184 7.95812 7.24966 8.07423 7.36573L9.45323 8.74373C9.68762 8.97792 10.0054 9.10947 10.3367 9.10947C10.6681 9.10947 10.9858 8.97792 11.2202 8.74373L12.6002 7.36573C12.7163 7.24966 12.8084 7.11184 12.8713 6.96016C12.9341 6.80849 12.9665 6.64591 12.9665 6.48173C12.9665 6.31755 12.9341 6.15498 12.8713 6.0033C12.8084 5.85162 12.7163 5.71381 12.6002 5.59773L11.2202 4.21873ZM8.74623 11.2187C8.98042 10.9843 9.11197 10.6666 9.11197 10.3352C9.11197 10.0039 8.98042 9.68612 8.74623 9.45173L7.36623 8.07173C7.13184 7.83755 6.81407 7.706 6.48273 7.706C6.1514 7.706 5.83362 7.83755 5.59923 8.07173L4.22023 9.45173C3.98605 9.68612 3.8545 10.0039 3.8545 10.3352C3.8545 10.6666 3.98605 10.9843 4.22023 11.2187L5.60023 12.5977C5.83462 12.8319 6.1524 12.9635 6.48373 12.9635C6.81507 12.9635 7.13284 12.8319 7.36723 12.5977L8.74623 11.2187Z" fill="white"/>
</mask>
<g mask="url(#mask0_3605_5540)">
<path d="M1.07402 6.30453L2.45302 4.92553L1.03802 3.51153L-0.339981 4.89153L1.07402 6.30553V6.30453ZM2.45302 8.03653L1.07302 6.65853L-0.339981 8.07153L1.03902 9.45053L2.45302 8.03553V8.03653ZM4.22002 9.45153L5.60002 8.07253L4.18502 6.65853L2.80602 8.03653L4.22002 9.45153ZM5.60002 4.89053L4.21902 3.51153L2.80502 4.92553L4.18402 6.30553L5.59802 4.89053H5.60002ZM3.51302 4.21853L4.89202 5.59753L6.30602 4.18353L4.92702 2.80453L3.51302 4.21853ZM8.07402 5.59753L9.45302 4.21853L8.03902 2.80453L6.66002 4.18353L8.07402 5.59753ZM6.66002 1.07253L8.03902 2.45153L9.45302 1.03653L8.07402 -0.341469L6.66002 1.07253ZM4.92802 2.45153L6.30602 1.07153L4.89202 -0.341469L3.51302 1.03653L4.92802 2.45153ZM8.74602 3.51153L7.36602 4.89053L8.78102 6.30453L10.16 4.92553L8.74602 3.51153ZM7.36602 8.07153L8.74602 9.45153L10.16 8.03653L8.78102 6.65853L7.36702 8.07253L7.36602 8.07153ZM11.892 6.65853L10.513 8.03653L11.928 9.45153L13.306 8.07253L11.892 6.65853ZM10.513 4.92553L11.892 6.30453L13.306 4.89053L11.928 3.51153L10.513 4.92553ZM9.45302 8.74353L8.07402 7.36553L6.66002 8.77953L8.03802 10.1585L9.45302 8.74353ZM4.89202 7.36553L3.51302 8.74353L4.92802 10.1585L6.30602 8.77953L4.89202 7.36553ZM6.30602 11.8905L4.92802 10.5115L3.51302 11.9255L4.89202 13.3045L6.30602 11.8905ZM8.03802 10.5115L6.66002 11.8905L8.07402 13.3045L9.45302 11.9255L8.03802 10.5115ZM4.89202 13.3045C5.10095 13.5135 5.34899 13.6792 5.62198 13.7923C5.89496 13.9054 6.18754 13.9636 6.48302 13.9636C6.7785 13.9636 7.07108 13.9054 7.34406 13.7923C7.61705 13.6792 7.86509 13.5135 8.07402 13.3045L6.66002 11.8905C6.6368 11.9138 6.60921 11.9323 6.57884 11.9449C6.54846 11.9575 6.5159 11.964 6.48302 11.964C6.45014 11.964 6.41758 11.9575 6.3872 11.9449C6.35683 11.9323 6.32924 11.9138 6.30602 11.8905L4.89202 13.3045ZM3.51302 8.74353C3.09136 9.16545 2.8545 9.73853 2.8545 10.335C2.8545 10.9315 3.09136 11.5036 3.51302 11.9255L4.92802 10.5115C4.8813 10.4647 4.85507 10.4012 4.85507 10.335C4.85507 10.2689 4.8813 10.2054 4.92802 10.1585L3.51302 8.74353ZM8.07402 7.36553C7.86509 7.1566 7.61705 6.98986 7.34406 6.87679C7.07108 6.76371 6.7785 6.70551 6.48302 6.70551C6.18754 6.70551 5.89496 6.76371 5.62198 6.87679C5.34899 6.98986 5.10095 7.1566 4.89202 7.36553L6.30602 8.77953C6.32924 8.75625 6.35683 8.73778 6.3872 8.72517C6.41758 8.71257 6.45014 8.70608 6.48302 8.70608C6.5159 8.70608 6.54846 8.71257 6.57884 8.72517C6.60921 8.73778 6.6368 8.75625 6.66002 8.77953L8.07402 7.36553ZM8.03802 10.1585C8.08473 10.2054 8.11097 10.2689 8.11097 10.335C8.11097 10.4012 8.08473 10.4647 8.03802 10.5115L9.45302 11.9255C9.66195 11.7166 9.82769 11.4686 9.94077 11.1956C10.0538 10.9226 10.112 10.63 10.112 10.3345C10.112 10.0391 10.0538 9.74647 9.94077 9.47349C9.82769 9.2005 9.66195 8.95246 9.45302 8.74353L8.03802 10.1585ZM13.306 8.07253C13.515 7.8636 13.6807 7.61556 13.7938 7.34258C13.9068 7.06959 13.965 6.77701 13.965 6.48153C13.965 6.18605 13.9068 5.89347 13.7938 5.62049C13.6807 5.3475 13.515 5.09946 13.306 4.89053L11.892 6.30453C11.9153 6.32775 11.9338 6.35534 11.9464 6.38571C11.959 6.41609 11.9655 6.44865 11.9655 6.48153C11.9655 6.51441 11.959 6.54698 11.9464 6.57735C11.9338 6.60772 11.9153 6.63531 11.892 6.65853L13.306 8.07253ZM8.74602 9.45153C8.95495 9.66047 9.20299 9.8262 9.47598 9.93928C9.74896 10.0524 10.0415 10.1106 10.337 10.1106C10.6325 10.1106 10.9251 10.0524 11.1981 9.93928C11.471 9.8262 11.7191 9.66047 11.928 9.45153L10.513 8.03653C10.4662 8.08325 10.4027 8.10948 10.3365 8.10948C10.2704 8.10948 10.2069 8.08325 10.16 8.03653L8.74602 9.45153ZM7.36602 4.89053C7.15709 5.09946 6.99135 5.3475 6.87827 5.62049C6.7652 5.89347 6.707 6.18605 6.707 6.48153C6.707 6.77701 6.7652 7.06959 6.87827 7.34258C6.99135 7.61556 7.15709 7.8626 7.36602 8.07153L8.78102 6.65853C8.75774 6.63531 8.73927 6.60772 8.72666 6.57735C8.71406 6.54698 8.70757 6.51441 8.70757 6.48153C8.70757 6.44865 8.71406 6.41609 8.72666 6.38571C8.73927 6.35534 8.75774 6.32775 8.78102 6.30453L7.36602 4.89053ZM10.16 4.92553C10.2069 4.87882 10.2704 4.85258 10.3365 4.85258C10.4027 4.85258 10.4662 4.87882 10.513 4.92553L11.928 3.51153C11.7191 3.3026 11.471 3.13686 11.1981 3.02379C10.9251 2.91071 10.6325 2.85251 10.337 2.85251C10.0415 2.85251 9.74896 2.91071 9.47598 3.02379C9.20299 3.13686 8.95495 3.3026 8.74602 3.51153L10.16 4.92553ZM8.07402 -0.341469C7.86509 -0.550404 7.61605 -0.71614 7.34306 -0.829215C7.07008 -0.942289 6.7775 -1.00049 6.48202 -1.00049C6.18654 -1.00049 5.89396 -0.942289 5.62098 -0.829215C5.34799 -0.71614 5.09995 -0.550404 4.89102 -0.341469L6.30502 1.07253C6.32824 1.04925 6.35583 1.03078 6.3862 1.01817C6.41657 1.00557 6.44914 0.999084 6.48202 0.999084C6.5149 0.999084 6.54746 1.00557 6.57784 1.01817C6.60821 1.03078 6.6358 1.04925 6.65902 1.07253L8.07402 -0.341469ZM9.45202 4.21853C9.66095 4.0096 9.82669 3.76156 9.93977 3.48857C10.0528 3.21559 10.111 2.92301 10.111 2.62753C10.111 2.33205 10.0528 2.03947 9.93977 1.76649C9.82669 1.4935 9.66095 1.24546 9.45202 1.03653L8.03902 2.45153C8.08573 2.49839 8.11097 2.56186 8.11097 2.62803C8.11097 2.6942 8.08573 2.75767 8.03902 2.80453L9.45302 4.21853H9.45202ZM4.89102 5.59753C5.09995 5.80647 5.34799 5.9722 5.62098 6.08528C5.89396 6.19835 6.18654 6.25655 6.48202 6.25655C6.7775 6.25655 7.07008 6.19835 7.34306 6.08528C7.61605 5.9722 7.86509 5.80647 8.07402 5.59753L6.65902 4.18353C6.6358 4.20681 6.60821 4.22528 6.57784 4.23789C6.54746 4.25049 6.5149 4.25698 6.48202 4.25698C6.44914 4.25698 6.41657 4.25049 6.3862 4.23789C6.35583 4.22528 6.32824 4.20681 6.30502 4.18353L4.89102 5.59753ZM4.92602 2.80453C4.8793 2.75767 4.85307 2.6942 4.85307 2.62803C4.85307 2.56186 4.8793 2.49839 4.92602 2.45153L3.51302 1.03653C3.30408 1.24546 3.13835 1.4935 3.02527 1.76649C2.9122 2.03947 2.854 2.33205 2.854 2.62753C2.854 2.92301 2.9122 3.21559 3.02527 3.48857C3.13835 3.76156 3.30408 4.0096 3.51302 4.21853L4.92702 2.80453H4.92602ZM5.59802 8.07253C5.80695 7.8636 5.97269 7.61556 6.08577 7.34258C6.19884 7.06959 6.25704 6.77701 6.25704 6.48153C6.25704 6.18605 6.19884 5.89347 6.08577 5.62049C5.97269 5.3475 5.80695 5.09946 5.59802 4.89053L4.18402 6.30453C4.2073 6.32775 4.22577 6.35534 4.23838 6.38571C4.25098 6.41609 4.25747 6.44865 4.25747 6.48153C4.25747 6.51441 4.25098 6.54698 4.23838 6.57735C4.22577 6.60772 4.2083 6.63531 4.18502 6.65853L5.59802 8.07253ZM1.03802 9.45153C1.45994 9.87319 2.03202 10.1101 2.62852 10.1101C3.22502 10.1101 3.7971 9.87319 4.21902 9.45153L2.80502 8.03653C2.75816 8.08325 2.69469 8.10948 2.62852 8.10948C2.56235 8.10948 2.49988 8.08325 2.45302 8.03653L1.03902 9.45153H1.03802ZM2.45302 4.92553C2.49988 4.87882 2.56235 4.85258 2.62852 4.85258C2.69469 4.85258 2.75816 4.87882 2.80502 4.92553L4.22002 3.51153C4.01109 3.3026 3.76305 3.13686 3.49006 3.02379C3.21708 2.91071 2.9245 2.85251 2.62902 2.85251C2.33354 2.85251 2.04096 2.91071 1.76798 3.02379C1.49499 3.13686 1.24695 3.3026 1.03802 3.51153L2.45302 4.92553ZM-0.340981 4.89053C-0.549915 5.09946 -0.715651 5.3475 -0.828726 5.62049C-0.941801 5.89347 -1 6.18605 -1 6.48153C-1 6.77701 -0.941801 7.06959 -0.828726 7.34258C-0.715651 7.61556 -0.549915 7.8636 -0.340981 8.07253L1.07302 6.65853C1.04974 6.63531 1.03127 6.60772 1.01866 6.57735C1.00606 6.54698 0.999572 6.51441 0.999572 6.48153C0.999572 6.44865 1.00606 6.41609 1.01866 6.38571C1.03127 6.35534 1.05074 6.32775 1.07402 6.30453L-0.340981 4.89053Z" fill="#8427DE"/>
</g>
</svg>
`,
                            withExternalLayout: !0,
                          }),
                          s(O, {
                            __fromCanvasComponent: !0,
                            children: s(a, {
                              children: s(_.p, {
                                className: `framer-styles-preset-1qbs4qm`,
                                "data-styles-preset": `sKHwX187d`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222)))`,
                                },
                                children: `About me`,
                              }),
                            }),
                            className: `framer-2jtp56`,
                            fonts: [`Inter`],
                            layoutDependency: M,
                            layoutId: `Y_iiDhi3d`,
                            style: {
                              "--extracted-r6o4lv": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                              "--framer-link-text-color": `rgb(0, 153, 255)`,
                              "--framer-link-text-decoration": `underline`,
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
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
          `.framer-JLVcW.framer-1v6msd8, .framer-JLVcW .framer-1v6msd8 { display: block; }`,
          `.framer-JLVcW.framer-y0ivp6 { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; padding: var(--kvgwbl); position: relative; width: 530px; }`,
          `.framer-JLVcW .framer-jbqpyg { --framer-text-wrap-override: balance; flex: none; height: auto; position: relative; width: 100%; }`,
          `.framer-JLVcW .framer-1di9sib { --framer-text-wrap-override: balance; flex: none; height: auto; max-width: 450px; position: relative; width: 100%; }`,
          `.framer-JLVcW .framer-tdzg34 { flex: none; gap: 10px; height: 9px; left: -4px; overflow: visible; position: absolute; top: -4px; width: 9px; z-index: 1; }`,
          `.framer-JLVcW .framer-19ez96s { bottom: -4px; flex: none; height: 9px; left: -4px; overflow: visible; position: absolute; width: 9px; z-index: 1; }`,
          `.framer-JLVcW .framer-14xte56 { flex: none; gap: 10px; height: 9px; overflow: visible; position: absolute; right: -4px; top: -4px; width: 9px; z-index: 1; }`,
          `.framer-JLVcW .framer-1cp6nak { bottom: -4px; flex: none; gap: 10px; height: 9px; overflow: visible; position: absolute; right: -4px; width: 9px; z-index: 1; }`,
          `.framer-JLVcW .framer-1y4si4v { bottom: -100px; flex: none; height: 62px; overflow: visible; position: absolute; right: 0px; width: 187px; z-index: 1; }`,
          `.framer-JLVcW .framer-1gz35um { flex: none; height: 26px; left: 0px; position: absolute; top: 0px; width: 26px; }`,
          `.framer-JLVcW .framer-1btl9q3 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; left: 22px; overflow: visible; padding: 8px 16px 8px 16px; position: absolute; top: 22px; width: min-content; }`,
          `.framer-JLVcW .framer-1ri6cq, .framer-JLVcW .framer-2jtp56 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-JLVcW .framer-fosjid { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; left: 0px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: absolute; top: -28px; width: min-content; z-index: 1; }`,
          `.framer-JLVcW .framer-17kvi54, .framer-JLVcW .framer-xqdoye { aspect-ratio: 1 / 1; flex: none; height: auto; position: relative; width: 20px; }`,
          `.framer-JLVcW .framer-n3ij87 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: center; left: 0px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: absolute; top: -28px; width: min-content; z-index: 1; }`,
          `.framer-JLVcW.framer-v-l0emp4 .framer-1y4si4v { bottom: unset; left: 4px; right: unset; top: -14px; }`,
          `.framer-JLVcW.framer-v-1815flf .framer-1y4si4v, .framer-JLVcW.framer-v-crhwcq .framer-1y4si4v { bottom: -60px; }`,
          `.framer-JLVcW.framer-v-crhwcq.framer-y0ivp6, .framer-JLVcW.framer-v-w5hihw.framer-y0ivp6 { padding: var(--1omp6vu); }`,
          `.framer-JLVcW.framer-v-w5hihw .framer-1y4si4v { bottom: -80px; }`,
          ...ye,
          ...be,
          ...le,
          `.framer-JLVcW[data-border="true"]::after, .framer-JLVcW [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-JLVcW`
      )),
      (q.displayName = `About Animation`),
      (q.defaultProps = { height: 403, width: 530 }),
      w(q, {
        variant: {
          options: [`THgO_0mrJ`, `G68qQ6ZoK`, `sIFfcVo4e`, `TrVwaBdYB`, `pNdqIVUhv`],
          optionTitles: [`1`, `2`, `3`, `4`, `Variant 5`],
          title: `Variant`,
          type: B.Enum,
        },
        gWhvYcf0N: {
          defaultValue: `40px 40px 120px 40px`,
          title: `Padding before animation`,
          type: B.Padding,
        },
        nFOzaWwfJ: { defaultValue: `40px`, title: `Padding after animation`, type: B.Padding },
      }),
      k(
        q,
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
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5A3Ce6C9YYmCjpQx9M4inSaKU.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/6mJuEAguuIuMog10gGvH5d3cl8.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/xYYWaj7wCU5zSQH0eXvSaS19wo.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/otTaNuNpVK4RbdlT7zDDdKvQBA.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/UjlFhCnUjxhNfep4oYBPqnEssyo.woff2`,
                weight: `500`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/DolVirEGb34pEXEp8t8FQBSK4.woff2`,
                weight: `500`,
              },
            ],
          },
          ...D(xe),
          ...D(Se),
          ...D(de),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function qe(e, t) {
  let n = X[e % X.length];
  return { top: e * t, left: n.left, right: n.right, pathX: n.pathX };
}
function Je(e, t) {
  return e <= 0 ? 420 : Math.max(420, (e - 1) * t + 430);
}
function Ye(e, t) {
  if (e < 2) return ``;
  let n = Array.from({ length: e }, (e, n) => {
      let r = qe(n, t);
      return { x: r.pathX, y: r.top + 150 };
    }),
    r = `M ${n[0].x} ${n[0].y}`;
  for (let e = 1; e < n.length; e++) {
    let t = n[e - 1],
      i = n[e],
      a = (t.y + i.y) / 2;
    r += ` C ${t.x} ${a}, ${i.x} ${a}, ${i.x} ${i.y}`;
  }
  return r;
}
function Xe({ color: e, handleSize: t, margin: n, visible: r, reducedMotion: i }) {
  let a = t / 2,
    o = {
      position: `absolute`,
      width: t,
      height: t,
      background: `#FFFFFF`,
      border: `1.5px solid ${e}`,
      pointerEvents: `none`,
    };
  return u(_.div, {
    "aria-hidden": `true`,
    initial: !1,
    animate: { opacity: +!!r, scale: r ? 1 : 0.985 },
    transition: { duration: i ? 0 : 0.16, ease: [0.22, 0.8, 0.3, 1] },
    style: {
      position: `absolute`,
      top: -n,
      right: -n,
      bottom: -n,
      left: -n,
      zIndex: 20,
      border: `1.5px solid ${e}`,
      transformOrigin: `center`,
      pointerEvents: `none`,
    },
    children: [
      s(`span`, { style: { ...o, top: -a, left: -a } }),
      s(`span`, { style: { ...o, top: -a, right: -a } }),
      s(`span`, { style: { ...o, bottom: -a, left: -a } }),
      s(`span`, { style: { ...o, right: -a, bottom: -a } }),
    ],
  });
}
function Ze({ path: e, color: t, animate: n, speed: i }) {
  let a = r(null),
    o = !!v();
  return (
    h((e) => {
      let t = a.current;
      if (!t) return;
      if (!n || o) {
        t.style.strokeDashoffset = `0`;
        return;
      }
      let r = -((e * Math.max(i, 0.1)) / 18);
      t.style.strokeDashoffset = `${r}`;
    }),
    s(`path`, {
      ref: a,
      d: e,
      fill: `none`,
      stroke: t,
      strokeWidth: `2`,
      strokeDasharray: `10 8`,
      strokeDashoffset: `0`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      vectorEffect: `non-scaling-stroke`,
      style: { willChange: `stroke-dashoffset` },
    })
  );
}
function Qe({ logo: e, company: t, width: n, height: r, radius: i, fit: a }) {
  return e?.src
    ? s(`div`, {
        style: {
          position: `relative`,
          width: n,
          height: r,
          overflow: `hidden`,
          borderRadius: i,
          flexShrink: 0,
        },
        children: s(`img`, {
          src: e.src,
          srcSet: e.srcSet,
          alt: e.alt || `${t} logo`,
          draggable: !1,
          style: {
            display: `block`,
            width: `100%`,
            height: `100%`,
            objectFit: a,
            objectPosition: `left center`,
          },
        }),
      })
    : null;
}
function $e({
  item: e,
  index: t,
  cardWidth: n,
  cardRadius: r,
  cardSpacing: i,
  logoWidth: a,
  logoHeight: c,
  logoRadius: l,
  logoFit: d,
  reducedMotion: f,
  showFrameCorners: p,
  handleSize: m,
  frameMargin: h,
  showShadows: g,
  companyFont: v,
  companyColor: y,
  roleFont: b,
  roleColor: x,
  locationFont: S,
  locationColor: C,
  periodFont: w,
  periodColor: T,
  descriptionFont: E,
  descriptionColor: D,
  numberFont: O,
  numberColor: k,
}) {
  let A = qe(t, i),
    j = et[t % et.length],
    M = e.surface || j.surface,
    N = e.accent || j.accent,
    P = e.border || j.border,
    [F, I] = o(!1),
    [L, R] = o(!1),
    z = p && (F || L);
  return s(_.a, {
    className: `journey-card`,
    href: e.link || void 0,
    "aria-label": `${e.company}, ${e.role}, ${e.period}`,
    onHoverStart: () => I(!0),
    onHoverEnd: () => I(!1),
    onFocus: () => R(!0),
    onBlur: () => R(!1),
    initial: f ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.95, rotate: e.rotation },
    whileInView: { opacity: 1, y: 0, scale: 1, rotate: e.rotation },
    viewport: { once: !0, amount: 0.25 },
    transition: {
      duration: 0.55,
      delay: f ? 0 : Math.min(t * 0.08, 0.4),
      ease: [0.22, 0.8, 0.3, 1],
    },
    whileHover: f
      ? void 0
      : {
          scale: 1.05,
          rotate: 0,
          zIndex: 20,
          transition: { type: `spring`, stiffness: 300, damping: 24 },
        },
    style: {
      "--card-top": `${A.top}px`,
      "--card-left": A.left,
      "--card-right": A.right,
      width: n,
      color: `inherit`,
      textDecoration: `none`,
      cursor: e.link ? `pointer` : `default`,
    },
    children: u(`div`, {
      style: { position: `relative`, width: `100%`, overflow: `visible`, borderRadius: r },
      children: [
        p && s(Xe, { color: P, handleSize: m, margin: h, visible: z, reducedMotion: f }),
        e.current &&
          s(`div`, {
            style: {
              ...w,
              position: `absolute`,
              top: -14,
              left: `50%`,
              zIndex: 40,
              transform: `translateX(-50%)`,
              width: `max-content`,
              padding: `7px 12px`,
              color: `#FFFFFF`,
              background: N,
              borderRadius: 99,
              fontSize: 10,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: `0.1em`,
              textTransform: `uppercase`,
              boxShadow: g ? `0 7px 18px ${N}40` : `none`,
            },
            children: `Currently here`,
          }),
        u(`div`, {
          style: {
            position: `relative`,
            display: `flex`,
            flexDirection: `column`,
            minHeight: 265,
            padding: 18,
            overflow: `hidden`,
            background: M,
            border: `1px solid ${P}`,
            borderRadius: r,
            boxShadow: g ? `0 14px 30px rgba(23,23,23,0.14)` : `none`,
          },
          children: [
            u(`div`, {
              style: {
                display: `flex`,
                alignItems: `flex-start`,
                justifyContent: `space-between`,
                gap: 16,
                marginBottom: 22,
              },
              children: [
                u(`div`, {
                  style: {
                    display: `flex`,
                    flexDirection: `column`,
                    alignItems: `flex-start`,
                    gap: e.logo?.src ? 24 : 0,
                    minWidth: 0,
                  },
                  children: [
                    s(`span`, {
                      style: { ...O, color: k },
                      children: String(t + 1).padStart(2, `0`),
                    }),
                    s(Qe, {
                      logo: e.logo,
                      company: e.company,
                      width: a,
                      height: c,
                      radius: l,
                      fit: d,
                    }),
                  ],
                }),
                s(`span`, {
                  style: {
                    ...w,
                    flexShrink: 0,
                    color: T,
                    textAlign: `right`,
                    textTransform: `uppercase`,
                  },
                  children: e.period,
                }),
              ],
            }),
            s(`h3`, { style: { ...v, margin: `0 0 6px`, color: y }, children: e.company }),
            s(`p`, { style: { ...b, margin: `0 0 14px`, color: x }, children: e.role }),
            s(`p`, {
              style: { ...S, margin: `0 0 16px`, color: C, textTransform: `uppercase` },
              children: e.location,
            }),
            s(`p`, { style: { ...E, margin: 0, color: D }, children: e.description }),
            e.link &&
              u(`span`, {
                style: {
                  ...b,
                  display: `inline-flex`,
                  alignItems: `center`,
                  gap: 6,
                  alignSelf: `flex-start`,
                  marginTop: 18,
                  color: x,
                  fontSize: 11,
                  fontWeight: 700,
                  lineHeight: 1,
                  letterSpacing: `0.06em`,
                  textTransform: `uppercase`,
                },
                children: [`Explore chapter`, s(`span`, { "aria-hidden": `true`, children: `↗` })],
              }),
          ],
        }),
      ],
    }),
  });
}
function J(e) {
  let {
      companies: n = Y,
      background: r = `#FFFFFF`,
      gridColor: i = `rgba(0,0,0,0.075)`,
      pathColor: a = `#D4D4D4`,
      cardWidth: o = 300,
      cardRadius: c = 15,
      cardSpacing: l = 230,
      logoWidth: d = 76,
      logoHeight: f = 38,
      logoRadius: p = 0,
      logoFit: m = `contain`,
      showPath: h = !0,
      animatePath: g = !0,
      pathSpeed: _ = 1,
      showFrameCorners: y = !0,
      handleSize: b = 12,
      frameMargin: x = 8,
      showShadows: S = !0,
      companyFont: C = {
        fontFamily: `Inter, sans-serif`,
        fontSize: `25px`,
        fontWeight: 680,
        lineHeight: `1.05em`,
        letterSpacing: `-0.04em`,
      },
      companyColor: w = `#242424`,
      roleFont: T = {
        fontFamily: `Inter, sans-serif`,
        fontSize: `13px`,
        fontWeight: 600,
        lineHeight: `1.25em`,
        letterSpacing: `0em`,
      },
      roleColor: E = `#EA580C`,
      locationFont: D = {
        fontFamily: `Inter, sans-serif`,
        fontSize: `11px`,
        fontWeight: 400,
        lineHeight: `1.2em`,
        letterSpacing: `0.03em`,
      },
      locationColor: O = `#737373`,
      periodFont: k = {
        fontFamily: `Inter, sans-serif`,
        fontSize: `10px`,
        fontWeight: 650,
        lineHeight: `1em`,
        letterSpacing: `0.08em`,
      },
      periodColor: A = `#EA580C`,
      descriptionFont: j = {
        fontFamily: `Inter, sans-serif`,
        fontSize: `14px`,
        fontWeight: 400,
        lineHeight: `1.48em`,
        letterSpacing: `-0.012em`,
      },
      descriptionColor: M = `#666666`,
      numberFont: N = {
        fontFamily: `"Comic Sans MS", "Chalkboard SE", cursive`,
        fontSize: `34px`,
        fontWeight: 400,
        lineHeight: `1em`,
        letterSpacing: `0em`,
      },
      numberColor: P = `#EA580C`,
      style: F,
    } = e,
    I = n?.length > 0 ? n : Y,
    L = !!v(),
    R = Je(I.length, l),
    z = t(() => Ye(I.length, l), [I.length, l]);
  return u(`section`, {
    className: `journey-section`,
    style: {
      ...F,
      position: `relative`,
      width: `100%`,
      minHeight: R + 128,
      padding: `48px 32px 80px`,
      overflow: `hidden`,
      background: r,
    },
    children: [
      s(`style`, {
        children: `
                .journey-section,
                .journey-section * {
                    box-sizing: border-box;
                }

                .journey-stage {
                    position: relative;
                    width: 100%;
                    max-width: 1000px;
                    height: var(--stage-height);
                    margin: 0 auto;
                }

                .journey-card {
                    position: absolute;
                    top: var(--card-top);
                    left: var(--card-left);
                    right: var(--card-right);
                    z-index: 2;
                    outline: none;
                }

                .journey-card:focus-visible {
                    outline: none;
                }

                @media (max-width: 767px) {
                    .journey-section {
                        padding: 42px 18px 60px !important;
                    }

                    .journey-stage {
                        display: flex;
                        flex-direction: column;
                        gap: 42px;
                        height: auto !important;
                    }

                    .journey-card {
                        position: relative !important;
                        inset: auto !important;
                        width: calc(100% - 16px) !important;
                        max-width: 430px;
                        margin: 0 auto;
                    }

                    .journey-desktop-path {
                        display: none;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .journey-card {
                        transition: none !important;
                    }
                }
            `,
      }),
      s(`div`, {
        "aria-hidden": `true`,
        style: {
          position: `absolute`,
          inset: 0,
          pointerEvents: `none`,
          backgroundImage: `linear-gradient(${i} 1px, transparent 1px)`,
          backgroundPositionY: 4,
          backgroundSize: `100% 32px`,
        },
      }),
      u(`div`, {
        className: `journey-stage`,
        style: { "--stage-height": `${R}px` },
        children: [
          h &&
            I.length > 1 &&
            s(`svg`, {
              className: `journey-desktop-path`,
              viewBox: `0 0 1000 ${R}`,
              preserveAspectRatio: `none`,
              "aria-hidden": `true`,
              style: {
                position: `absolute`,
                inset: 0,
                zIndex: 0,
                width: `100%`,
                height: `100%`,
                overflow: `visible`,
                pointerEvents: `none`,
              },
              children: s(Ze, { path: z, color: a, animate: g, speed: _ }),
            }),
          I.map((e, t) =>
            s(
              $e,
              {
                item: e,
                index: t,
                cardWidth: o,
                cardRadius: c,
                cardSpacing: l,
                logoWidth: d,
                logoHeight: f,
                logoRadius: p,
                logoFit: m,
                reducedMotion: L,
                showFrameCorners: y,
                handleSize: b,
                frameMargin: x,
                showShadows: S,
                companyFont: C,
                companyColor: w,
                roleFont: T,
                roleColor: E,
                locationFont: D,
                locationColor: O,
                periodFont: k,
                periodColor: A,
                descriptionFont: j,
                descriptionColor: M,
                numberFont: N,
                numberColor: P,
              },
              `${e.company}-${t}`
            )
          ),
        ],
      }),
    ],
  });
}
var et,
  Y,
  X,
  tt = e(() => {
    (d(),
      n(),
      T(),
      S(),
      (et = [
        { surface: `#FFF7ED`, accent: `#EA580C`, border: `#FED7AA` },
        { surface: `#EFF6FF`, accent: `#2563EB`, border: `#BFDBFE` },
        { surface: `#FAF5FF`, accent: `#9333EA`, border: `#E9D5FF` },
        { surface: `#F0FDFA`, accent: `#0F766E`, border: `#99F6E4` },
        { surface: `#ECFDF5`, accent: `#15803D`, border: `#86EFAC` },
      ]),
      (Y = [
        {
          company: `First Company`,
          role: `Junior Product Designer`,
          location: `Ahmedabad, India`,
          period: `2020 — 2021`,
          description: `Built a strong foundation in visual design, interaction patterns, and user-centered problem solving.`,
          current: !1,
          surface: `#FFF7ED`,
          accent: `#EA580C`,
          border: `#FED7AA`,
          rotation: 7,
          link: ``,
        },
        {
          company: `Digital Studio`,
          role: `Product Designer`,
          location: `Remote`,
          period: `2021 — 2022`,
          description: `Designed digital products for early-stage teams while learning how to work across strategy and execution.`,
          current: !1,
          surface: `#EFF6FF`,
          accent: `#2563EB`,
          border: `#BFDBFE`,
          rotation: -7,
          link: ``,
        },
        {
          company: `Creative Labs`,
          role: `Senior Product Designer`,
          location: `Mumbai, India`,
          period: `2022 — 2024`,
          description: `Led end-to-end product initiatives and helped establish scalable design systems across multiple products.`,
          current: !1,
          surface: `#FAF5FF`,
          accent: `#9333EA`,
          border: `#E9D5FF`,
          rotation: 7,
          link: ``,
        },
        {
          company: `Independent Practice`,
          role: `Freelance Designer`,
          location: `Worldwide`,
          period: `2024 — 2025`,
          description: `Partnered directly with founders to turn early ideas into clear, expressive, and functional experiences.`,
          current: !1,
          surface: `#F0FDFA`,
          accent: `#0F766E`,
          border: `#99F6E4`,
          rotation: -7,
          link: ``,
        },
        {
          company: `Current Company`,
          role: `Lead Product Designer`,
          location: `Remote`,
          period: `2025 — Present`,
          description: `Currently shaping product direction, design systems, and meaningful experiences for a growing team.`,
          current: !0,
          surface: `#ECFDF5`,
          accent: `#15803D`,
          border: `#86EFAC`,
          rotation: 6,
          link: ``,
        },
      ]),
      (X = [
        { left: `10%`, right: `auto`, pathX: 260 },
        { left: `auto`, right: `10%`, pathX: 740 },
        { left: `14%`, right: `auto`, pathX: 290 },
        { left: `auto`, right: `8%`, pathX: 760 },
      ]),
      w(J, {
        companies: {
          type: B.Array,
          title: `Companies`,
          minCount: 1,
          control: {
            type: B.Object,
            controls: {
              company: { type: B.String, title: `Company`, defaultValue: `Company Name` },
              role: { type: B.String, title: `Role`, defaultValue: `Product Designer` },
              location: { type: B.String, title: `Location`, defaultValue: `Remote` },
              period: { type: B.String, title: `Period`, defaultValue: `2024 — Present` },
              description: {
                type: B.String,
                title: `Description`,
                defaultValue: `Describe what you worked on and how the experience shaped your career.`,
                displayTextArea: !0,
              },
              current: { type: B.Boolean, title: `Current`, defaultValue: !1 },
              logo: { type: B.ResponsiveImage, title: `Logo` },
              surface: { type: B.Color, title: `Surface`, defaultValue: `#FFF7ED` },
              accent: { type: B.Color, title: `Accent`, defaultValue: `#EA580C` },
              border: { type: B.Color, title: `Border`, defaultValue: `#FED7AA` },
              rotation: {
                type: B.Number,
                title: `Rotation`,
                defaultValue: 7,
                min: -15,
                max: 15,
                step: 1,
                unit: `°`,
              },
              link: { type: B.Link, title: `Link` },
            },
          },
          defaultValue: Y,
        },
        companyFont: {
          type: B.Font,
          title: `Company Font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: {
            fontSize: `25px`,
            variant: `Semibold`,
            lineHeight: `1.05em`,
            letterSpacing: `-0.04em`,
          },
        },
        companyColor: { type: B.Color, title: `Company Color`, defaultValue: `#242424` },
        roleFont: {
          type: B.Font,
          title: `Role Font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: {
            fontSize: `13px`,
            variant: `Semibold`,
            lineHeight: `1.25em`,
            letterSpacing: `0em`,
          },
        },
        roleColor: { type: B.Color, title: `Role Color`, defaultValue: `#EA580C` },
        locationFont: {
          type: B.Font,
          title: `Location Font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: {
            fontSize: `11px`,
            variant: `Regular`,
            lineHeight: `1.2em`,
            letterSpacing: `0.03em`,
          },
        },
        locationColor: { type: B.Color, title: `Location Color`, defaultValue: `#737373` },
        periodFont: {
          type: B.Font,
          title: `Period Font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: {
            fontSize: `10px`,
            variant: `Semibold`,
            lineHeight: `1em`,
            letterSpacing: `0.08em`,
          },
        },
        periodColor: { type: B.Color, title: `Period Color`, defaultValue: `#EA580C` },
        descriptionFont: {
          type: B.Font,
          title: `Description Font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: {
            fontSize: `14px`,
            variant: `Regular`,
            lineHeight: `1.48em`,
            letterSpacing: `-0.012em`,
          },
        },
        descriptionColor: { type: B.Color, title: `Description Color`, defaultValue: `#666666` },
        numberFont: {
          type: B.Font,
          title: `Number Font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: {
            fontSize: `34px`,
            variant: `Regular`,
            lineHeight: `1em`,
            letterSpacing: `0em`,
          },
        },
        numberColor: { type: B.Color, title: `Number Color`, defaultValue: `#EA580C` },
        logoWidth: {
          type: B.Number,
          title: `Logo Width`,
          defaultValue: 76,
          min: 20,
          max: 180,
          step: 2,
          unit: `px`,
        },
        logoHeight: {
          type: B.Number,
          title: `Logo Height`,
          defaultValue: 38,
          min: 20,
          max: 100,
          step: 2,
          unit: `px`,
        },
        logoRadius: {
          type: B.Number,
          title: `Logo Radius`,
          defaultValue: 0,
          min: 0,
          max: 50,
          step: 1,
          unit: `px`,
        },
        logoFit: {
          type: B.Enum,
          title: `Logo Fit`,
          defaultValue: `contain`,
          options: [`contain`, `cover`],
          optionTitles: [`Contain`, `Cover`],
          displaySegmentedControl: !0,
        },
        background: { type: B.Color, title: `Background`, defaultValue: `#FFFFFF` },
        gridColor: { type: B.Color, title: `Grid`, defaultValue: `rgba(0,0,0,0.075)` },
        pathColor: { type: B.Color, title: `Path`, defaultValue: `#D4D4D4` },
        cardWidth: {
          type: B.Number,
          title: `Card Width`,
          defaultValue: 300,
          min: 230,
          max: 430,
          step: 10,
          unit: `px`,
        },
        cardRadius: {
          type: B.Number,
          title: `Radius`,
          defaultValue: 15,
          min: 0,
          max: 50,
          step: 1,
          unit: `px`,
        },
        cardSpacing: {
          type: B.Number,
          title: `Card Spacing`,
          description: `Vertical distance between each card.`,
          defaultValue: 230,
          min: 140,
          max: 600,
          step: 10,
          unit: `px`,
        },
        showShadows: { type: B.Boolean, title: `Shadows`, defaultValue: !0 },
        showPath: { type: B.Boolean, title: `Show Path`, defaultValue: !0 },
        animatePath: {
          type: B.Boolean,
          title: `Animate Path`,
          defaultValue: !0,
          hidden: (e) => !e.showPath,
        },
        pathSpeed: {
          type: B.Number,
          title: `Path Speed`,
          defaultValue: 1,
          min: 0.1,
          max: 4,
          step: 0.1,
          hidden: (e) => !e.showPath || !e.animatePath,
        },
        showFrameCorners: { type: B.Boolean, title: `Hover Frame`, defaultValue: !0 },
        handleSize: {
          type: B.Number,
          title: `Handle Size`,
          defaultValue: 12,
          min: 6,
          max: 24,
          step: 1,
          unit: `px`,
          hidden: (e) => !e.showFrameCorners,
        },
        frameMargin: {
          type: B.Number,
          title: `Hover Margin`,
          defaultValue: 8,
          min: 0,
          max: 32,
          step: 1,
          unit: `px`,
          hidden: (e) => !e.showFrameCorners,
        },
      }));
  }),
  nt,
  rt,
  it,
  at,
  ot,
  st,
  ct,
  lt,
  ut,
  dt,
  ft,
  pt,
  mt,
  ht,
  gt,
  _t,
  vt,
  yt,
  bt,
  Z,
  Q,
  xt,
  St,
  $,
  Ct;
e(() => {
  (d(),
    T(),
    S(),
    n(),
    je(),
    Me(),
    ue(),
    Ke(),
    we(),
    fe(),
    tt(),
    Te(),
    _e(),
    he(),
    Ae(),
    (nt = E(W)),
    (rt = E(q)),
    (it = E(ce)),
    (at = E(U)),
    (ot = E(G)),
    (st = oe(ie)),
    (ct = E(J)),
    (lt = E(pe)),
    (ut = {
      gg_A5A404: `(max-width: 809.98px)`,
      rMYbI4mEa: `(min-width: 1200px)`,
      YrECggMLf: `(min-width: 810px) and (max-width: 1199.98px)`,
    }),
    (dt = () => typeof document < `u`),
    (ft = []),
    (pt = `framer-DVgqX`),
    (mt = {
      gg_A5A404: `framer-v-ugk7q0`,
      rMYbI4mEa: `framer-v-kbhine`,
      YrECggMLf: `framer-v-1d5htkw`,
    }),
    (ht = (e, t, n) => (e && t ? `position` : n)),
    (gt = (...e) => {
      for (let t of e) if (t && typeof t == `string`) return t;
    }),
    (_t = {
      opacity: 0,
      rotate: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 0,
      skewX: 0,
      skewY: 0,
      x: 0,
      y: 0,
    }),
    (vt = { damping: 30, delay: 0.3, mass: 2, stiffness: 400, type: `spring` }),
    (yt = { delay: 0, duration: 2, ease: [0.44, 0, 0.56, 1], type: `tween` }),
    (bt = {
      opacity: 1,
      rotate: 0,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      x: 20,
      y: -20,
    }),
    (Z = (e, t) => {
      if (!(!e || typeof e != `object`)) return { ...e, alt: t };
    }),
    (Q = { Desktop: `rMYbI4mEa`, Phone: `gg_A5A404`, Tablet: `YrECggMLf` }),
    (xt = ({ value: e }) =>
      N()
        ? null
        : s(`style`, { dangerouslySetInnerHTML: { __html: e }, "data-framer-html-style": `` })),
    (St = ({ height: e, id: t, width: n, ...r }) => ({
      ...r,
      variant: Q[r.variant] ?? r.variant ?? `rMYbI4mEa`,
    })),
    ($ = se(
      c(function (e, n) {
        let i = r(null),
          o = n ?? i,
          c = p(),
          { activeLocale: d, setLocale: f } = P(),
          m = ne(),
          { style: h, className: g, layoutId: v, variant: b, ...S } = St(e);
        F(t(() => ke({}, d), [d]));
        let [C, w] = re(b, ut, !1),
          T = R(pt, Oe, me, ge),
          E = l(M)?.isLayoutTemplate,
          D = !!l(y)?.transition?.layout,
          k = ht(E, D),
          j = () => !dt() || C !== `gg_A5A404`;
        return (
          ee({}),
          s(M.Provider, {
            value: {
              activeVariantId: C,
              humanReadableVariantMap: Q,
              primaryVariantId: `rMYbI4mEa`,
              variantClassNames: mt,
            },
            children: u(x, {
              id: v ?? c,
              children: [
                s(xt, { value: `html body { background: rgb(255, 255, 255); }` }),
                s(_.div, {
                  ...S,
                  className: R(T, `framer-kbhine`, g),
                  ref: o,
                  style: { ...h },
                  children: u(_.main, {
                    className: `framer-8tjf1e`,
                    "data-framer-name": `Main`,
                    layout: k,
                    children: [
                      s(`section`, {
                        className: `framer-1bvicss`,
                        "data-framer-name": `Hero`,
                        children: u(`div`, {
                          className: `framer-1diwgyp`,
                          "data-framer-name": `Content container`,
                          children: [
                            u(`div`, {
                              className: `framer-144pvew`,
                              "data-framer-name": `Content`,
                              children: [
                                j() &&
                                  s(`div`, {
                                    className: `framer-1vyjpk7 hidden-ugk7q0`,
                                    "data-framer-name": `Photo container`,
                                    children: s(I, {
                                      children: s(A, {
                                        className: `framer-t4evtb-container`,
                                        isModuleExternal: !0,
                                        nodeId: `sN3eygg37`,
                                        scopeId: `mFOF3J6qv`,
                                        children: s(V, {
                                          breakpoint: C,
                                          overrides: {
                                            YrECggMLf: { polaroidHeight: 250, polaroidWidth: 250 },
                                          },
                                          children: s(W, {
                                            borderWidth: 10,
                                            captionFont: {},
                                            height: `100%`,
                                            id: `sN3eygg37`,
                                            imageFit: `cover`,
                                            images: [
                                              {
                                                caption: `That’s me`,
                                                image: `../../assets/images/kr/karthik.jpg`,
                                              },
                                              {
                                                caption: `Chicago River`,
                                                image: `../../assets/images/kr/chicago-1.jpg`,
                                              },
                                              {
                                                caption: `Chicago nights`,
                                                image: `../../assets/images/kr/chicago-2.jpg`,
                                              },
                                            ],
                                            layoutId: `sN3eygg37`,
                                            polaroidBgColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                                            polaroidHeight: 350,
                                            polaroidWidth: 350,
                                            rotationVariation: 25,
                                            shadow: ``,
                                            stackSpread: 120,
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                                s(V, {
                                  breakpoint: C,
                                  overrides: {
                                    gg_A5A404: {
                                      width: `min(min(max(${m?.width || `100vw`}, 1px) - 32px, 1000px), 500px)`,
                                      y: (m?.y || 0) + 0 + 0 + 0 + 0 + 0 + 60 + 238.5 + 0 + 0,
                                    },
                                    YrECggMLf: {
                                      width: void 0,
                                      y: (m?.y || 0) + 0 + 0 + 0 + 0 + 0 + 60 + 0 + 238.5,
                                    },
                                  },
                                  children: s(I, {
                                    height: 403,
                                    width: `min(max(min(max(${m?.width || `100vw`}, 1px) - 80px, 1000px) - 430px, 1px), 500px)`,
                                    y: (m?.y || 0) + 0 + 0 + 0 + 0 + 0 + 100 + 0 + 198.5,
                                    children: s(A, {
                                      className: `framer-ok4rpq-container`,
                                      nodeId: `g4AX0eS5V`,
                                      scopeId: `mFOF3J6qv`,
                                      children: s(V, {
                                        breakpoint: C,
                                        overrides: {
                                          gg_A5A404: {
                                            gWhvYcf0N: `24px 24px 80px 24px`,
                                            nFOzaWwfJ: `24px 24px 24px 24px`,
                                          },
                                        },
                                        children: s(q, {
                                          gWhvYcf0N: `40px 40px 120px 40px`,
                                          height: `100%`,
                                          id: `g4AX0eS5V`,
                                          layoutId: `g4AX0eS5V`,
                                          nFOzaWwfJ: `40px`,
                                          style: { maxWidth: `100%`, width: `100%` },
                                          variant: gt(`THgO_0mrJ`),
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                }),
                              ],
                            }),
                            s(I, {
                              children: s(A, {
                                className: `framer-1p1rgcp-container`,
                                "data-code-component-plugin-id": `api`,
                                "data-framer-name": `AnimatedRibbons`,
                                isAuthoredByUser: !0,
                                name: `AnimatedRibbons`,
                                nodeId: `yhbBheB5j`,
                                scopeId: `mFOF3J6qv`,
                                children: s(V, {
                                  breakpoint: C,
                                  overrides: {
                                    gg_A5A404: {
                                      redPlacement: { rotation: 0, scale: 1, x: 10, y: 0 },
                                      strokeWidth: 40,
                                    },
                                    YrECggMLf: {
                                      redPlacement: { rotation: 0, scale: 1, x: 10, y: 80 },
                                    },
                                  },
                                  children: s(ce, {
                                    animate: !0,
                                    animationTrigger: `onLoad`,
                                    background: `rgba(255, 249, 242, 0)`,
                                    blue: `rgb(30, 58, 138)`,
                                    bluePlacement: { rotation: 90, scale: 0.85, x: -40, y: -150 },
                                    customLine1: [],
                                    customLine2: [],
                                    customLine3: [],
                                    customLine4: [],
                                    customLine5: [],
                                    customLine6: [],
                                    duration: 4,
                                    easing: `easeInOut`,
                                    gold: `rgb(244, 172, 40)`,
                                    goldPlacement: { rotation: 0, scale: 1, x: 0, y: 0 },
                                    grain: !1,
                                    grainAmount: 0,
                                    grainSize: 0.15,
                                    green: `rgb(200, 188, 78)`,
                                    greenPlacement: { rotation: 0, scale: 1, x: 0, y: 0 },
                                    height: `100%`,
                                    id: `yhbBheB5j`,
                                    inViewAmount: 30,
                                    layoutId: `yhbBheB5j`,
                                    line1Gradient: {
                                      angle: 0,
                                      enabled: !0,
                                      end: `rgb(255, 163, 150)`,
                                      middle: `rgb(245, 189, 59)`,
                                      start: `rgb(244, 81, 59)`,
                                    },
                                    line2Gradient: {
                                      angle: 20,
                                      enabled: !0,
                                      end: `rgb(79, 109, 222)`,
                                      middle: `rgb(30, 58, 138)`,
                                      start: `rgb(30, 58, 138)`,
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
                                      middle: `rgb(79, 109, 222)`,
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
                                    playOnce: !0,
                                    red: `rgb(244, 81, 59)`,
                                    redPlacement: { rotation: -30, scale: 1, x: -60, y: 180 },
                                    rounded: !0,
                                    scrollEnd: 90,
                                    scrollReverse: !1,
                                    scrollStagger: 6,
                                    scrollStart: 10,
                                    stagger: 0.32,
                                    startDelay: 0,
                                    strokeWidth: 20,
                                    style: { height: `100%`, width: `100%` },
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            }),
                          ],
                        }),
                      }),
                      s(`section`, {
                        className: `framer-b6t8yh`,
                        "data-framer-name": `How i got here`,
                        children: s(`div`, {
                          className: `framer-11nx4qh`,
                          "data-framer-name": `Content container`,
                          children: u(`div`, {
                            className: `framer-14fwut8`,
                            "data-framer-name": `Content`,
                            children: [
                              u(`div`, {
                                className: `framer-m6fjzm`,
                                "data-framer-name": `Heading + tag`,
                                children: [
                                  s(V, {
                                    breakpoint: C,
                                    overrides: {
                                      gg_A5A404: {
                                        y:
                                          (m?.y || 0) +
                                          0 +
                                          0 +
                                          0 +
                                          1e3 +
                                          0 +
                                          60 +
                                          0 +
                                          0 +
                                          0 +
                                          0 +
                                          0,
                                      },
                                      YrECggMLf: {
                                        y:
                                          (m?.y || 0) +
                                          0 +
                                          0 +
                                          0 +
                                          1e3 +
                                          0 +
                                          60 +
                                          0 +
                                          0 +
                                          0 +
                                          0 +
                                          0,
                                      },
                                    },
                                    children: s(I, {
                                      height: 38,
                                      y:
                                        (m?.y || 0) + 0 + 0 + 0 + 1e3 + 0 + 100 + 0 + 0 + 0 + 0 + 0,
                                      children: s(A, {
                                        className: `framer-1184eor-container`,
                                        nodeId: `trCaa3LCZ`,
                                        scopeId: `mFOF3J6qv`,
                                        children: s(U, {
                                          DGSKZCOkB: {
                                            borderColor: `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                                            borderStyle: `solid`,
                                            borderWidth: 1.3,
                                          },
                                          height: `100%`,
                                          id: `trCaa3LCZ`,
                                          layoutId: `trCaa3LCZ`,
                                          QjrPXpzFN: `By the numbers`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  s(V, {
                                    breakpoint: C,
                                    overrides: {
                                      gg_A5A404: {
                                        children: s(a, {
                                          children: s(`h2`, {
                                            className: `framer-styles-preset-1ruejzg`,
                                            "data-styles-preset": `hdoSeWIfx`,
                                            dir: `auto`,
                                            style: { "--framer-text-alignment": `center` },
                                            children: `A snapshot of my journey`,
                                          }),
                                        }),
                                      },
                                    },
                                    children: s(O, {
                                      __fromCanvasComponent: !0,
                                      children: s(a, {
                                        children: s(`h2`, {
                                          className: `framer-styles-preset-1ruejzg`,
                                          "data-styles-preset": `hdoSeWIfx`,
                                          dir: `auto`,
                                          children: `A snapshot of my journey`,
                                        }),
                                      }),
                                      className: `framer-1e1ixlx`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                ],
                              }),
                              u(`div`, {
                                className: `framer-1y5gh9j`,
                                children: [
                                  u(`div`, {
                                    className: `framer-1ceb0hl`,
                                    "data-border": !0,
                                    "data-framer-name": `Metric card`,
                                    children: [
                                      u(`div`, {
                                        className: `framer-162kd2g`,
                                        "data-framer-name": `Head`,
                                        children: [
                                          s(O, {
                                            __fromCanvasComponent: !0,
                                            children: s(a, {
                                              children: s(`p`, {
                                                className: `framer-styles-preset-1qbs4qm`,
                                                "data-styles-preset": `sKHwX187d`,
                                                dir: `auto`,
                                                children: `01`,
                                              }),
                                            }),
                                            className: `framer-1xsb7ua`,
                                            "data-framer-name": `Index`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          s(`div`, {
                                            className: `framer-1ba45st`,
                                            "data-framer-name": `Chip`,
                                          }),
                                        ],
                                      }),
                                      u(`div`, {
                                        className: `framer-1vtgdwg`,
                                        "data-framer-name": `Number + description`,
                                        children: [
                                          s(I, {
                                            children: s(A, {
                                              className: `framer-cawoos-container`,
                                              isModuleExternal: !0,
                                              nodeId: `Tq1HUKKoL`,
                                              scopeId: `mFOF3J6qv`,
                                              children: s(V, {
                                                breakpoint: C,
                                                overrides: {
                                                  gg_A5A404: {
                                                    font: {
                                                      fontFamily: `"PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif`,
                                                      fontSize: `44px`,
                                                      fontStyle: `normal`,
                                                      fontWeight: 500,
                                                      letterSpacing: `-0.02em`,
                                                      lineHeight: `1.1em`,
                                                    },
                                                  },
                                                  YrECggMLf: {
                                                    font: {
                                                      fontFamily: `"PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif`,
                                                      fontSize: `58px`,
                                                      fontStyle: `normal`,
                                                      fontWeight: 500,
                                                      letterSpacing: `-0.02em`,
                                                      lineHeight: `1.1em`,
                                                    },
                                                  },
                                                },
                                                children: s(G, {
                                                  animation: {
                                                    replay: !1,
                                                    transition: {
                                                      bounce: 0,
                                                      delay: 0.2,
                                                      duration: 3,
                                                      type: `spring`,
                                                    },
                                                    trigger: `layerInView`,
                                                  },
                                                  balance: !1,
                                                  color: {
                                                    angle: 180,
                                                    color: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                                    endColor: `rgb(255, 255, 255)`,
                                                    mode: `solid`,
                                                    startColor: `rgb(0, 0, 0)`,
                                                  },
                                                  commas: !0,
                                                  decimals: 0,
                                                  decoration: `none`,
                                                  end: 3,
                                                  font: {
                                                    fontFamily: `"PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif`,
                                                    fontSize: `64px`,
                                                    fontStyle: `normal`,
                                                    fontWeight: 500,
                                                    letterSpacing: `-0.02em`,
                                                    lineHeight: `1.1em`,
                                                  },
                                                  height: `100%`,
                                                  id: `Tq1HUKKoL`,
                                                  layoutId: `Tq1HUKKoL`,
                                                  mode: `default`,
                                                  monospace: !1,
                                                  prefix: ``,
                                                  start: 0,
                                                  suffix: `+`,
                                                  tag: `p`,
                                                  transition: {
                                                    bounce: 0,
                                                    delay: 0.5,
                                                    duration: 1.5,
                                                    type: `spring`,
                                                  },
                                                  userSelect: !0,
                                                  value: 0,
                                                  width: `100%`,
                                                }),
                                              }),
                                            }),
                                          }),
                                          u(`div`, {
                                            className: `framer-waacni`,
                                            "data-framer-name": `Scale`,
                                            children: [
                                              s(`div`, {
                                                className: `framer-1dercvl`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-w2b4x4`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-2h5de8`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-196htf1`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-178ptvn`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-1d2mqcj`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-1uxtj1c`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-w04plb`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-1cj8uws`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-1yao1k7`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-me5dz4`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-13i5q7x`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-sz5w4v`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-fysd38`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-k34uyo`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-dwnkqx`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-1bi8y6v`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-zgqbvg`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-1v69uie`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-jt58nb`,
                                                "data-framer-name": `Tick`,
                                              }),
                                            ],
                                          }),
                                          s(O, {
                                            __fromCanvasComponent: !0,
                                            children: s(a, {
                                              children: s(`p`, {
                                                className: `framer-styles-preset-1hmofw0`,
                                                "data-styles-preset": `Lh9Z81LJz`,
                                                dir: `auto`,
                                                style: {
                                                  "--framer-text-color": `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                                },
                                                children: `Years of experience`,
                                              }),
                                            }),
                                            className: `framer-9f8xhi`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        ],
                                      }),
                                      s(`div`, {
                                        className: `framer-1n5b1cf`,
                                        "data-border": !0,
                                        "data-framer-name": `Corner rectangle`,
                                      }),
                                      s(`div`, {
                                        className: `framer-ijkm9m`,
                                        "data-border": !0,
                                        "data-framer-name": `Corner rectangle`,
                                      }),
                                      s(`div`, {
                                        className: `framer-1rv58im`,
                                        "data-border": !0,
                                        "data-framer-name": `Corner rectangle`,
                                      }),
                                      s(`div`, {
                                        className: `framer-toqy69`,
                                        "data-border": !0,
                                        "data-framer-name": `Corner rectangle`,
                                      }),
                                    ],
                                  }),
                                  u(`div`, {
                                    className: `framer-khdxwd`,
                                    "data-border": !0,
                                    "data-framer-name": `Metric card`,
                                    children: [
                                      u(`div`, {
                                        className: `framer-1soesya`,
                                        "data-framer-name": `Head`,
                                        children: [
                                          s(O, {
                                            __fromCanvasComponent: !0,
                                            children: s(a, {
                                              children: s(`p`, {
                                                className: `framer-styles-preset-1qbs4qm`,
                                                "data-styles-preset": `sKHwX187d`,
                                                dir: `auto`,
                                                children: `02`,
                                              }),
                                            }),
                                            className: `framer-v5pi5`,
                                            "data-framer-name": `Index`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          s(`div`, {
                                            className: `framer-1gor5ib`,
                                            "data-framer-name": `Chip`,
                                          }),
                                        ],
                                      }),
                                      u(`div`, {
                                        className: `framer-1gb9s58`,
                                        "data-framer-name": `Number + description`,
                                        children: [
                                          s(I, {
                                            children: s(A, {
                                              className: `framer-m8uen9-container`,
                                              isModuleExternal: !0,
                                              nodeId: `AfYKSQmx9`,
                                              scopeId: `mFOF3J6qv`,
                                              children: s(V, {
                                                breakpoint: C,
                                                overrides: {
                                                  gg_A5A404: {
                                                    font: {
                                                      fontFamily: `"PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif`,
                                                      fontSize: `44px`,
                                                      fontStyle: `normal`,
                                                      fontWeight: 500,
                                                      letterSpacing: `-0.02em`,
                                                      lineHeight: `1.1em`,
                                                    },
                                                  },
                                                  YrECggMLf: {
                                                    font: {
                                                      fontFamily: `"PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif`,
                                                      fontSize: `58px`,
                                                      fontStyle: `normal`,
                                                      fontWeight: 500,
                                                      letterSpacing: `-0.02em`,
                                                      lineHeight: `1.1em`,
                                                    },
                                                  },
                                                },
                                                children: s(G, {
                                                  animation: {
                                                    replay: !1,
                                                    transition: {
                                                      bounce: 0,
                                                      delay: 0.2,
                                                      duration: 3,
                                                      type: `spring`,
                                                    },
                                                    trigger: `layerInView`,
                                                  },
                                                  balance: !1,
                                                  color: {
                                                    angle: 180,
                                                    color: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                                    endColor: `rgb(255, 255, 255)`,
                                                    mode: `solid`,
                                                    startColor: `rgb(0, 0, 0)`,
                                                  },
                                                  commas: !0,
                                                  decimals: 0,
                                                  decoration: `none`,
                                                  end: 5,
                                                  font: {
                                                    fontFamily: `"PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif`,
                                                    fontSize: `64px`,
                                                    fontStyle: `normal`,
                                                    fontWeight: 500,
                                                    letterSpacing: `-0.02em`,
                                                    lineHeight: `1.1em`,
                                                  },
                                                  height: `100%`,
                                                  id: `AfYKSQmx9`,
                                                  layoutId: `AfYKSQmx9`,
                                                  mode: `default`,
                                                  monospace: !1,
                                                  prefix: ``,
                                                  start: 0,
                                                  suffix: `+`,
                                                  tag: `p`,
                                                  transition: {
                                                    bounce: 0,
                                                    delay: 0.5,
                                                    duration: 1.5,
                                                    type: `spring`,
                                                  },
                                                  userSelect: !0,
                                                  value: 0,
                                                  width: `100%`,
                                                }),
                                              }),
                                            }),
                                          }),
                                          u(`div`, {
                                            className: `framer-1k8gsyw`,
                                            "data-framer-name": `Scale`,
                                            children: [
                                              s(`div`, {
                                                className: `framer-jget2m`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-77syxv`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-jgbgg3`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-739lab`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-gnebkf`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-f3idn7`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-zqjhg5`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-11kgfl9`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-1wnuvdt`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-e2zvug`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-1lqyt7e`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-1062s5i`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-1lviyy7`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-qlrr74`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-du8sau`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-1c3x0hh`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-1m07z4y`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-twllur`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-djsxsk`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-epp21a`,
                                                "data-framer-name": `Tick`,
                                              }),
                                            ],
                                          }),
                                          s(O, {
                                            __fromCanvasComponent: !0,
                                            children: s(a, {
                                              children: s(`p`, {
                                                className: `framer-styles-preset-1hmofw0`,
                                                "data-styles-preset": `Lh9Z81LJz`,
                                                dir: `auto`,
                                                style: {
                                                  "--framer-text-color": `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                                },
                                                children: `Projects built`,
                                              }),
                                            }),
                                            className: `framer-15cphhu`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        ],
                                      }),
                                      s(`div`, {
                                        className: `framer-1kme2z2`,
                                        "data-border": !0,
                                        "data-framer-name": `Corner rectangle`,
                                      }),
                                      s(`div`, {
                                        className: `framer-1ta7ob7`,
                                        "data-border": !0,
                                        "data-framer-name": `Corner rectangle`,
                                      }),
                                      s(`div`, {
                                        className: `framer-zwnycd`,
                                        "data-border": !0,
                                        "data-framer-name": `Corner rectangle`,
                                      }),
                                      s(`div`, {
                                        className: `framer-718bo2`,
                                        "data-border": !0,
                                        "data-framer-name": `Corner rectangle`,
                                      }),
                                    ],
                                  }),
                                  u(`div`, {
                                    className: `framer-1peoloc`,
                                    "data-border": !0,
                                    "data-framer-name": `Metric card`,
                                    children: [
                                      u(`div`, {
                                        className: `framer-1pcr774`,
                                        "data-framer-name": `Head`,
                                        children: [
                                          s(O, {
                                            __fromCanvasComponent: !0,
                                            children: s(a, {
                                              children: s(`p`, {
                                                className: `framer-styles-preset-1qbs4qm`,
                                                "data-styles-preset": `sKHwX187d`,
                                                dir: `auto`,
                                                children: `03`,
                                              }),
                                            }),
                                            className: `framer-s69rwz`,
                                            "data-framer-name": `Index`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          s(`div`, {
                                            className: `framer-1ku630k`,
                                            "data-framer-name": `Chip`,
                                          }),
                                        ],
                                      }),
                                      u(`div`, {
                                        className: `framer-gom1a2`,
                                        "data-framer-name": `Number + description`,
                                        children: [
                                          s(I, {
                                            children: s(A, {
                                              className: `framer-11y6rn6-container`,
                                              isModuleExternal: !0,
                                              nodeId: `riYeJenFy`,
                                              scopeId: `mFOF3J6qv`,
                                              children: s(V, {
                                                breakpoint: C,
                                                overrides: {
                                                  gg_A5A404: {
                                                    font: {
                                                      fontFamily: `"PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif`,
                                                      fontSize: `44px`,
                                                      fontStyle: `normal`,
                                                      fontWeight: 500,
                                                      letterSpacing: `-0.02em`,
                                                      lineHeight: `1.1em`,
                                                    },
                                                  },
                                                  YrECggMLf: {
                                                    font: {
                                                      fontFamily: `"PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif`,
                                                      fontSize: `58px`,
                                                      fontStyle: `normal`,
                                                      fontWeight: 500,
                                                      letterSpacing: `-0.02em`,
                                                      lineHeight: `1.1em`,
                                                    },
                                                  },
                                                },
                                                children: s(G, {
                                                  animation: {
                                                    replay: !1,
                                                    transition: {
                                                      bounce: 0,
                                                      delay: 0.2,
                                                      duration: 3,
                                                      type: `spring`,
                                                    },
                                                    trigger: `layerInView`,
                                                  },
                                                  balance: !1,
                                                  color: {
                                                    angle: 180,
                                                    color: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                                    endColor: `rgb(255, 255, 255)`,
                                                    mode: `solid`,
                                                    startColor: `rgb(0, 0, 0)`,
                                                  },
                                                  commas: !0,
                                                  decimals: 0,
                                                  decoration: `none`,
                                                  end: 5,
                                                  font: {
                                                    fontFamily: `"PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif`,
                                                    fontSize: `64px`,
                                                    fontStyle: `normal`,
                                                    fontWeight: 500,
                                                    letterSpacing: `-0.02em`,
                                                    lineHeight: `1.1em`,
                                                  },
                                                  height: `100%`,
                                                  id: `riYeJenFy`,
                                                  layoutId: `riYeJenFy`,
                                                  mode: `default`,
                                                  monospace: !1,
                                                  prefix: ``,
                                                  start: 0,
                                                  suffix: `+`,
                                                  tag: `p`,
                                                  transition: {
                                                    bounce: 0,
                                                    delay: 0.5,
                                                    duration: 1.5,
                                                    type: `spring`,
                                                  },
                                                  userSelect: !0,
                                                  value: 0,
                                                  width: `100%`,
                                                }),
                                              }),
                                            }),
                                          }),
                                          u(`div`, {
                                            className: `framer-1m1ebic`,
                                            "data-framer-name": `Scale`,
                                            children: [
                                              s(`div`, {
                                                className: `framer-dsyl22`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-1gojbc3`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-3aee42`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-1lgksws`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-1mhsta6`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-1w2xlpu`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-1cz287p`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-a4qt66`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-6epr8r`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-1wiuynq`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-wu5fqk`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-14shw8s`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-1224uel`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-103thxg`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-10kxqw7`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-8l27w8`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-1fss36e`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-14jc821`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-tevqwj`,
                                                "data-framer-name": `Tick`,
                                              }),
                                              s(`div`, {
                                                className: `framer-1oekurr`,
                                                "data-framer-name": `Tick`,
                                              }),
                                            ],
                                          }),
                                          s(O, {
                                            __fromCanvasComponent: !0,
                                            children: s(a, {
                                              children: s(`p`, {
                                                className: `framer-styles-preset-1hmofw0`,
                                                "data-styles-preset": `Lh9Z81LJz`,
                                                dir: `auto`,
                                                style: {
                                                  "--framer-text-color": `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                                },
                                                children: `Companies worked with`,
                                              }),
                                            }),
                                            className: `framer-1dxjgbp`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        ],
                                      }),
                                      s(`div`, {
                                        className: `framer-1pr9jft`,
                                        "data-border": !0,
                                        "data-framer-name": `Corner rectangle`,
                                      }),
                                      s(`div`, {
                                        className: `framer-1q6o767`,
                                        "data-border": !0,
                                        "data-framer-name": `Corner rectangle`,
                                      }),
                                      s(`div`, {
                                        className: `framer-1v9mwge`,
                                        "data-border": !0,
                                        "data-framer-name": `Corner rectangle`,
                                      }),
                                      s(`div`, {
                                        className: `framer-1ns1nr6`,
                                        "data-border": !0,
                                        "data-framer-name": `Corner rectangle`,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              s(V, {
                                breakpoint: C,
                                overrides: {
                                  gg_A5A404: {
                                    background: {
                                      alt: ``,
                                      fit: `fit`,
                                      intrinsicHeight: 1536,
                                      intrinsicWidth: 1024,
                                      loading: H(
                                        (m?.y || 0) + 0 + 0 + 0 + 1e3 + 0 + 60 + 0 + 24.0013
                                      ),
                                      pixelHeight: 1536,
                                      pixelWidth: 1024,
                                      positionX: `center`,
                                      positionY: `center`,
                                      sizes: `80px`,
                                      src: `../../assets/images/oAm6wEPMYbo31e7g9SfKwtNI-5d899b.png`,
                                      srcSet: `../../assets/images/oAm6wEPMYbo31e7g9SfKwtNI.png 682w,../../assets/images/oAm6wEPMYbo31e7g9SfKwtNI-5d899b.png 1024w`,
                                    },
                                  },
                                  YrECggMLf: {
                                    background: {
                                      alt: ``,
                                      fit: `fit`,
                                      intrinsicHeight: 1536,
                                      intrinsicWidth: 1024,
                                      loading: H((m?.y || 0) + 0 + 0 + 0 + 1e3 + 0 + 60 + 0 + 0),
                                      pixelHeight: 1536,
                                      pixelWidth: 1024,
                                      positionX: `center`,
                                      positionY: `center`,
                                      sizes: `150px`,
                                      src: `../../assets/images/oAm6wEPMYbo31e7g9SfKwtNI-5d899b.png`,
                                      srcSet: `../../assets/images/oAm6wEPMYbo31e7g9SfKwtNI.png 682w,../../assets/images/oAm6wEPMYbo31e7g9SfKwtNI-5d899b.png 1024w`,
                                    },
                                  },
                                },
                                children: s(st, {
                                  __framer__animate: { transition: vt },
                                  __framer__animateOnce: !0,
                                  __framer__enter: _t,
                                  __framer__loop: bt,
                                  __framer__loopEffectEnabled: !0,
                                  __framer__loopPauseOffscreen: !0,
                                  __framer__loopRepeatDelay: 0,
                                  __framer__loopRepeatType: `mirror`,
                                  __framer__loopTransition: yt,
                                  __framer__styleAppearEffectEnabled: !0,
                                  __framer__threshold: 0.5,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  background: {
                                    alt: ``,
                                    fit: `fit`,
                                    intrinsicHeight: 1536,
                                    intrinsicWidth: 1024,
                                    loading: H((m?.y || 0) + 0 + 0 + 0 + 1e3 + 0 + 100 + 0 + 0),
                                    pixelHeight: 1536,
                                    pixelWidth: 1024,
                                    positionX: `center`,
                                    positionY: `center`,
                                    sizes: `150px`,
                                    src: `../../assets/images/oAm6wEPMYbo31e7g9SfKwtNI-5d899b.png`,
                                    srcSet: `../../assets/images/oAm6wEPMYbo31e7g9SfKwtNI.png 682w,../../assets/images/oAm6wEPMYbo31e7g9SfKwtNI-5d899b.png 1024w`,
                                  },
                                  className: `framer-1gxlzci`,
                                  style: { rotate: 15 },
                                }),
                              }),
                            ],
                          }),
                        }),
                      }),
                      s(`section`, {
                        className: `framer-9bmv4d`,
                        "data-framer-name": `Where i have worked`,
                        children: s(`div`, {
                          className: `framer-3ngnui`,
                          "data-framer-name": `Content container`,
                          children: u(`div`, {
                            className: `framer-urtxzs`,
                            "data-framer-name": `Content`,
                            children: [
                              u(`div`, {
                                className: `framer-1v12hfa`,
                                "data-framer-name": `Heading container`,
                                children: [
                                  s(V, {
                                    breakpoint: C,
                                    overrides: {
                                      gg_A5A404: {
                                        y:
                                          (m?.y || 0) +
                                          0 +
                                          0 +
                                          0 +
                                          2498 +
                                          0 +
                                          60 +
                                          0 +
                                          0 +
                                          0 +
                                          0 +
                                          0,
                                      },
                                      YrECggMLf: {
                                        y:
                                          (m?.y || 0) +
                                          0 +
                                          0 +
                                          0 +
                                          1682 +
                                          0 +
                                          60 +
                                          0 +
                                          0 +
                                          0 +
                                          0 +
                                          0,
                                      },
                                    },
                                    children: s(I, {
                                      height: 38,
                                      y:
                                        (m?.y || 0) +
                                        0 +
                                        0 +
                                        0 +
                                        1782 +
                                        0 +
                                        100 +
                                        0 +
                                        0 +
                                        0 +
                                        0 +
                                        0,
                                      children: s(A, {
                                        className: `framer-ixkqqo-container`,
                                        nodeId: `vB9VIAqFr`,
                                        scopeId: `mFOF3J6qv`,
                                        children: s(U, {
                                          DGSKZCOkB: {
                                            borderColor: `var(--token-3886f447-d2f4-4544-8901-fa714ec88a15, rgb(30, 58, 138))`,
                                            borderStyle: `solid`,
                                            borderWidth: 1.3,
                                          },
                                          height: `100%`,
                                          id: `vB9VIAqFr`,
                                          layoutId: `vB9VIAqFr`,
                                          QjrPXpzFN: `Career checkpoints`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  s(V, {
                                    breakpoint: C,
                                    overrides: {
                                      gg_A5A404: {
                                        children: s(a, {
                                          children: s(`h2`, {
                                            className: `framer-styles-preset-1ruejzg`,
                                            "data-styles-preset": `hdoSeWIfx`,
                                            dir: `auto`,
                                            style: { "--framer-text-alignment": `center` },
                                            children: `Five teams, three years.`,
                                          }),
                                        }),
                                      },
                                    },
                                    children: s(O, {
                                      __fromCanvasComponent: !0,
                                      children: s(a, {
                                        children: s(`h2`, {
                                          className: `framer-styles-preset-1ruejzg`,
                                          "data-styles-preset": `hdoSeWIfx`,
                                          dir: `auto`,
                                          children: `Five teams, three years.`,
                                        }),
                                      }),
                                      className: `framer-1apuqdf`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                ],
                              }),
                              s(I, {
                                children: s(A, {
                                  className: `framer-1elf4tb-container`,
                                  isAuthoredByUser: !0,
                                  nodeId: `oqiBXTxZ_`,
                                  scopeId: `mFOF3J6qv`,
                                  children: s(J, {
                                    animatePath: !0,
                                    background: `rgba(255, 255, 255, 0)`,
                                    cardRadius: 0,
                                    cardSpacing: 230,
                                    cardWidth: 300,
                                    companies: [
                                      {
                                        accent: `var(--token-c2c685be-8590-4a93-9fdc-e9a550ee4245, rgb(255, 10, 15))`,
                                        border: `var(--token-c2c685be-8590-4a93-9fdc-e9a550ee4245, rgb(255, 10, 15))`,
                                        company: `Casa Central`,
                                        current: !1,
                                        description: `Built internal reporting tools on MySQL-backed dashboards and Microsoft 365/SharePoint workflows, tuned SQL queries, and supported a zero-loss data migration.`,
                                        location: `Chicago, USA`,
                                        logo: Z(
                                          {
                                            pixelHeight: 326,
                                            pixelWidth: 400,
                                            src: `../../assets/images/kr/logo-casa-central.svg`,
                                          },
                                          ``
                                        ),
                                        period: `Jan — Mar 2023`,
                                        role: `Software Developer Intern`,
                                        rotation: 7,
                                        surface: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                                      },
                                      {
                                        accent: `var(--token-15906bd7-6b97-4729-96f5-b51156656bd5, rgb(52, 78, 242))`,
                                        border: `var(--token-15906bd7-6b97-4729-96f5-b51156656bd5, rgb(52, 78, 242))`,
                                        company: `Illinois Tech`,
                                        current: !1,
                                        description: `Worked on machine-learning models for predictive analytics, processing large datasets and visualizing results for academic publications.`,
                                        location: `Chicago, USA`,
                                        logo: Z(
                                          {
                                            pixelHeight: 400,
                                            pixelWidth: 400,
                                            src: `../../assets/images/kr/logo-illinois-tech.svg`,
                                          },
                                          ``
                                        ),
                                        period: `Jan — May 2023`,
                                        role: `Software Analyst`,
                                        rotation: -7,
                                        surface: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                                      },
                                      {
                                        accent: `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                                        border: `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                                        company: `KET Systems`,
                                        current: !1,
                                        description: `Built and deployed web applications for enterprise clients, integrated third-party APIs, and shipped responsive, accessible interfaces.`,
                                        location: `Cumming, USA`,
                                        logo: Z(
                                          {
                                            pixelHeight: 258,
                                            pixelWidth: 400,
                                            src: `../../assets/images/kr/logo-ket.svg`,
                                          },
                                          ``
                                        ),
                                        period: `May — Dec 2023`,
                                        role: `Software Developer`,
                                        rotation: 7,
                                        surface: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                                      },
                                      {
                                        accent: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                        border: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                        company: `Hub Group`,
                                        current: !1,
                                        description: `Led the migration of legacy LTL billing systems to microservices, made data processing 40% more efficient, and set up CI/CD that cut deployment time.`,
                                        location: `Chicago, USA`,
                                        logo: Z(
                                          {
                                            pixelHeight: 190,
                                            pixelWidth: 400,
                                            src: `../../assets/images/kr/logo-hub-group.svg`,
                                          },
                                          ``
                                        ),
                                        period: `2024 — 2025`,
                                        role: `Full Stack Engineer, Automation`,
                                        rotation: -7,
                                        surface: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                                      },
                                      {
                                        accent: `var(--token-3886f447-d2f4-4544-8901-fa714ec88a15, rgb(30, 58, 138))`,
                                        border: `var(--token-3886f447-d2f4-4544-8901-fa714ec88a15, rgb(30, 58, 138))`,
                                        company: `AI.HYR`,
                                        current: !0,
                                        description: `Building AI agent pipelines on Gemini and Azure OpenAI that automate recruitment intelligence, from skill-ontology generation to semantic resume matching.`,
                                        location: `Hyderabad, India`,
                                        logo: Z(
                                          {
                                            pixelHeight: 290,
                                            pixelWidth: 400,
                                            src: `../../assets/images/kr/logo-aihyr.svg`,
                                          },
                                          ``
                                        ),
                                        period: `Mar 2026 — Present`,
                                        role: `Freelance AI Full Stack Engineer`,
                                        rotation: 6,
                                        surface: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                                      },
                                    ],
                                    companyColor: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                    companyFont: {
                                      fontFamily: `"PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif`,
                                      fontSize: `25px`,
                                      fontStyle: `normal`,
                                      fontWeight: 500,
                                      letterSpacing: `0em`,
                                      lineHeight: `1.05em`,
                                    },
                                    descriptionColor: `var(--token-480bf9ad-c548-4552-8157-da19a51f7fce, rgba(6, 6, 6, 0.6))`,
                                    descriptionFont: {
                                      fontFamily: `"Inter", "Inter Placeholder", sans-serif`,
                                      fontSize: `14px`,
                                      fontStyle: `normal`,
                                      fontWeight: 400,
                                      letterSpacing: `-0.012em`,
                                      lineHeight: `1.5em`,
                                    },
                                    frameMargin: 0,
                                    gridColor: `rgba(0, 0, 0, 0)`,
                                    handleSize: 12,
                                    height: `100%`,
                                    id: `oqiBXTxZ_`,
                                    layoutId: `oqiBXTxZ_`,
                                    locationColor: `var(--token-480bf9ad-c548-4552-8157-da19a51f7fce, rgba(6, 6, 6, 0.6))`,
                                    locationFont: {
                                      fontFamily: `"PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif`,
                                      fontSize: `11px`,
                                      fontStyle: `normal`,
                                      fontWeight: 500,
                                      letterSpacing: `0.03em`,
                                      lineHeight: `1.2em`,
                                    },
                                    logoFit: `contain`,
                                    logoHeight: 38,
                                    logoRadius: 0,
                                    logoWidth: 76,
                                    numberColor: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                    numberFont: {
                                      fontFamily: `"PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif`,
                                      fontSize: `14px`,
                                      fontStyle: `normal`,
                                      fontWeight: 500,
                                      letterSpacing: `0.02em`,
                                      lineHeight: `1em`,
                                    },
                                    pathColor: `rgb(212, 212, 212)`,
                                    pathSpeed: 1,
                                    periodColor: `var(--token-480bf9ad-c548-4552-8157-da19a51f7fce, rgba(6, 6, 6, 0.6))`,
                                    periodFont: {
                                      fontFamily: `"PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif`,
                                      fontSize: `10px`,
                                      fontStyle: `normal`,
                                      fontWeight: 500,
                                      letterSpacing: `0.08em`,
                                      lineHeight: `1em`,
                                    },
                                    roleColor: `var(--token-480bf9ad-c548-4552-8157-da19a51f7fce, rgba(6, 6, 6, 0.6))`,
                                    roleFont: {
                                      fontFamily: `"PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif`,
                                      fontSize: `15px`,
                                      fontStyle: `normal`,
                                      fontWeight: 500,
                                      letterSpacing: `0em`,
                                      lineHeight: `1.25em`,
                                    },
                                    showFrameCorners: !0,
                                    showPath: !0,
                                    showShadows: !1,
                                    style: { width: `100%` },
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            ],
                          }),
                        }),
                      }),
                      s(I, {
                        children: s(A, {
                          className: `framer-e6tmw4-container`,
                          "data-code-component-plugin-id": `api`,
                          isAuthoredByUser: !0,
                          isModuleExternal: !0,
                          nodeId: `gqVgWZ62M`,
                          scopeId: `mFOF3J6qv`,
                          children: s(pe, {
                            background: `var(--token-8653b9f1-2239-467c-976d-78959f47dace, rgb(255, 249, 242))`,
                            crossColor: `var(--token-561b5d75-ae0f-4302-a791-a2d3872e2c95, rgba(0, 0, 0, 0.1))`,
                            crossSize: 5,
                            crossWidth: 0.7,
                            height: `100%`,
                            id: `gqVgWZ62M`,
                            layoutId: `gqVgWZ62M`,
                            majorColor: `var(--token-98dbcff0-c07e-4dd9-a8b1-545daba1c14e, rgba(0, 0, 0, 0.07))`,
                            majorWidth: 0.65,
                            minorColor: `var(--token-0e6d8c72-4d2f-48d0-9718-d8fff1b839ca, rgba(0, 0, 0, 0.05))`,
                            minorSpacing: 5,
                            minorWidth: 0.5,
                            radius: 0,
                            style: { height: `100%`, width: `100%` },
                            subdivisions: 16,
                            width: `100%`,
                          }),
                        }),
                      }),
                    ],
                  }),
                }),
                s(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      }),
      [
        `.framer-DVgqX.framer-14k7nhj, .framer-DVgqX .framer-14k7nhj { display: block; }`,
        `.framer-DVgqX.framer-kbhine { align-content: center; align-items: center; background-color: #ffffff; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 1000px; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-DVgqX .framer-8tjf1e { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-DVgqX .framer-1bvicss { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 100vh; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-DVgqX .framer-1diwgyp { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 100vh; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 100px 40px 100px 40px; position: relative; width: 1px; }`,
        `.framer-DVgqX .framer-144pvew { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; height: 1px; justify-content: space-between; max-width: 1000px; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-DVgqX .framer-1vyjpk7 { flex: none; height: 406px; overflow: visible; position: relative; width: 370px; }`,
        `.framer-DVgqX .framer-t4evtb-container { flex: none; height: auto; left: 50%; position: absolute; top: 50%; transform: translate(-50%, -50%); width: auto; }`,
        `.framer-DVgqX .framer-ok4rpq-container { flex: 1 0 0px; height: auto; max-width: 500px; position: relative; width: 1px; z-index: 4; }`,
        `.framer-DVgqX .framer-1p1rgcp-container, .framer-DVgqX .framer-e6tmw4-container { bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 0; }`,
        `.framer-DVgqX .framer-b6t8yh, .framer-DVgqX .framer-9bmv4d { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-DVgqX .framer-11nx4qh { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 100px 40px 100px 40px; position: relative; width: 1px; z-index: 1; }`,
        `.framer-DVgqX .framer-14fwut8, .framer-DVgqX .framer-urtxzs { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 60px; height: min-content; justify-content: center; max-width: 1000px; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-DVgqX .framer-m6fjzm { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; z-index: 1; }`,
        `.framer-DVgqX .framer-1184eor-container, .framer-DVgqX .framer-cawoos-container, .framer-DVgqX .framer-m8uen9-container, .framer-DVgqX .framer-11y6rn6-container, .framer-DVgqX .framer-ixkqqo-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-DVgqX .framer-1e1ixlx, .framer-DVgqX .framer-9f8xhi, .framer-DVgqX .framer-15cphhu, .framer-DVgqX .framer-1dxjgbp, .framer-DVgqX .framer-1apuqdf { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-DVgqX .framer-1y5gh9j { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-DVgqX .framer-1ceb0hl, .framer-DVgqX .framer-khdxwd, .framer-DVgqX .framer-1peoloc { --border-bottom-width: 1px; --border-color: var(--token-040d3d86-1538-4ae9-a142-5059428f767b, #8427de); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, #ffffff); display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-end; overflow: visible; padding: 32px 24px 24px 24px; position: relative; width: 1px; }`,
        `.framer-DVgqX .framer-162kd2g, .framer-DVgqX .framer-1soesya, .framer-DVgqX .framer-1pcr774 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; padding: 0px; position: relative; width: 100%; }`,
        `.framer-DVgqX .framer-1xsb7ua, .framer-DVgqX .framer-v5pi5, .framer-DVgqX .framer-s69rwz { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-DVgqX .framer-1ba45st, .framer-DVgqX .framer-1gor5ib, .framer-DVgqX .framer-1ku630k { aspect-ratio: 1 / 1; background-color: var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, #000000); flex: none; height: auto; position: relative; width: 10px; }`,
        `.framer-DVgqX .framer-1vtgdwg, .framer-DVgqX .framer-1gb9s58, .framer-DVgqX .framer-gom1a2 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-DVgqX .framer-waacni, .framer-DVgqX .framer-1k8gsyw, .framer-DVgqX .framer-1m1ebic { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 5px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-DVgqX .framer-1dercvl, .framer-DVgqX .framer-1d2mqcj, .framer-DVgqX .framer-jget2m, .framer-DVgqX .framer-f3idn7, .framer-DVgqX .framer-1lqyt7e, .framer-DVgqX .framer-1c3x0hh, .framer-DVgqX .framer-dsyl22, .framer-DVgqX .framer-1w2xlpu, .framer-DVgqX .framer-wu5fqk { background-color: var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, #000000); flex: none; height: 22px; position: relative; width: 2px; }`,
        `.framer-DVgqX .framer-w2b4x4, .framer-DVgqX .framer-2h5de8, .framer-DVgqX .framer-196htf1, .framer-DVgqX .framer-178ptvn, .framer-DVgqX .framer-77syxv, .framer-DVgqX .framer-jgbgg3, .framer-DVgqX .framer-739lab, .framer-DVgqX .framer-gnebkf, .framer-DVgqX .framer-zqjhg5, .framer-DVgqX .framer-11kgfl9, .framer-DVgqX .framer-1wnuvdt, .framer-DVgqX .framer-e2zvug, .framer-DVgqX .framer-1062s5i, .framer-DVgqX .framer-1lviyy7, .framer-DVgqX .framer-qlrr74, .framer-DVgqX .framer-du8sau, .framer-DVgqX .framer-1m07z4y, .framer-DVgqX .framer-twllur, .framer-DVgqX .framer-djsxsk, .framer-DVgqX .framer-epp21a, .framer-DVgqX .framer-1gojbc3, .framer-DVgqX .framer-3aee42, .framer-DVgqX .framer-1lgksws, .framer-DVgqX .framer-1mhsta6, .framer-DVgqX .framer-1cz287p, .framer-DVgqX .framer-a4qt66, .framer-DVgqX .framer-6epr8r, .framer-DVgqX .framer-1wiuynq, .framer-DVgqX .framer-14shw8s, .framer-DVgqX .framer-1224uel, .framer-DVgqX .framer-103thxg { background-color: var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, #000000); flex: none; height: 13px; position: relative; width: 2px; }`,
        `.framer-DVgqX .framer-1uxtj1c, .framer-DVgqX .framer-w04plb, .framer-DVgqX .framer-1cj8uws, .framer-DVgqX .framer-1yao1k7, .framer-DVgqX .framer-13i5q7x, .framer-DVgqX .framer-sz5w4v, .framer-DVgqX .framer-fysd38, .framer-DVgqX .framer-k34uyo, .framer-DVgqX .framer-1bi8y6v, .framer-DVgqX .framer-zgqbvg, .framer-DVgqX .framer-1v69uie, .framer-DVgqX .framer-jt58nb, .framer-DVgqX .framer-10kxqw7, .framer-DVgqX .framer-1fss36e, .framer-DVgqX .framer-14jc821, .framer-DVgqX .framer-tevqwj, .framer-DVgqX .framer-1oekurr { background-color: var(--token-561b5d75-ae0f-4302-a791-a2d3872e2c95); flex: none; height: 13px; position: relative; width: 2px; }`,
        `.framer-DVgqX .framer-me5dz4, .framer-DVgqX .framer-dwnkqx, .framer-DVgqX .framer-8l27w8 { background-color: var(--token-561b5d75-ae0f-4302-a791-a2d3872e2c95); flex: none; height: 22px; position: relative; width: 2px; }`,
        `.framer-DVgqX .framer-1n5b1cf, .framer-DVgqX .framer-1kme2z2, .framer-DVgqX .framer-1pr9jft { --border-bottom-width: 1.3px; --border-color: var(--token-040d3d86-1538-4ae9-a142-5059428f767b, #8427de); --border-left-width: 1.3px; --border-right-width: 1.3px; --border-style: solid; --border-top-width: 1.3px; aspect-ratio: 1 / 1; background-color: var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72); flex: none; height: auto; left: -4px; position: absolute; top: -4px; width: 8px; z-index: 5; }`,
        `.framer-DVgqX .framer-ijkm9m, .framer-DVgqX .framer-1ta7ob7, .framer-DVgqX .framer-1q6o767 { --border-bottom-width: 1.3px; --border-color: var(--token-040d3d86-1538-4ae9-a142-5059428f767b, #8427de); --border-left-width: 1.3px; --border-right-width: 1.3px; --border-style: solid; --border-top-width: 1.3px; aspect-ratio: 1 / 1; background-color: var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72); bottom: -4px; flex: none; height: auto; left: -4px; position: absolute; width: 8px; z-index: 5; }`,
        `.framer-DVgqX .framer-1rv58im, .framer-DVgqX .framer-zwnycd, .framer-DVgqX .framer-1v9mwge { --border-bottom-width: 1.3px; --border-color: var(--token-040d3d86-1538-4ae9-a142-5059428f767b, #8427de); --border-left-width: 1.3px; --border-right-width: 1.3px; --border-style: solid; --border-top-width: 1.3px; aspect-ratio: 1 / 1; background-color: var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72); flex: none; height: auto; position: absolute; right: -4px; top: -4px; width: 8px; z-index: 5; }`,
        `.framer-DVgqX .framer-toqy69, .framer-DVgqX .framer-718bo2, .framer-DVgqX .framer-1ns1nr6 { --border-bottom-width: 1.3px; --border-color: var(--token-040d3d86-1538-4ae9-a142-5059428f767b, #8427de); --border-left-width: 1.3px; --border-right-width: 1.3px; --border-style: solid; --border-top-width: 1.3px; aspect-ratio: 1 / 1; background-color: var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72); bottom: -4px; flex: none; height: auto; position: absolute; right: -4px; width: 8px; z-index: 5; }`,
        `.framer-DVgqX .framer-1gxlzci { -webkit-filter: hue-rotate(199deg); aspect-ratio: 1.2483660130718954 / 1; filter: hue-rotate(199deg); flex: none; height: auto; left: 0px; overflow: var(--overflow-clip-fallback, clip); position: absolute; top: 0px; width: 150px; will-change: var(--framer-will-change-filter-override, filter); z-index: 2; }`,
        `.framer-DVgqX .framer-3ngnui { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 100px 40px 100px 40px; position: relative; width: 1px; }`,
        `.framer-DVgqX .framer-1v12hfa { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-DVgqX .framer-1elf4tb-container { flex: none; height: auto; position: relative; width: 100%; }`,
        ...Ee,
        ...le,
        ...be,
        `.framer-DVgqX[data-border="true"]::after, .framer-DVgqX [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-DVgqX.framer-kbhine { width: 810px; } .framer-DVgqX .framer-1diwgyp, .framer-DVgqX .framer-11nx4qh, .framer-DVgqX .framer-3ngnui { padding: 60px 32px 60px 32px; } .framer-DVgqX .framer-144pvew { max-width: 800px; } .framer-DVgqX .framer-1vyjpk7 { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; padding: 0px; width: min-content; } .framer-DVgqX .framer-t4evtb-container { left: unset; position: relative; top: unset; transform: unset; } .framer-DVgqX .framer-ok4rpq-container { max-width: 350px; } .framer-DVgqX .framer-14fwut8, .framer-DVgqX .framer-urtxzs { gap: 40px; max-width: 800px; }}`,
        `@media (max-width: 809.98px) { .framer-DVgqX.framer-kbhine { width: 390px; } .framer-DVgqX .framer-1bvicss { height: min-content; } .framer-DVgqX .framer-1diwgyp, .framer-DVgqX .framer-11nx4qh, .framer-DVgqX .framer-3ngnui { padding: 60px 16px 60px 16px; } .framer-DVgqX .framer-144pvew { flex: none; flex-direction: column; gap: 60px; height: min-content; justify-content: flex-start; } .framer-DVgqX .framer-ok4rpq-container { flex: none; width: 100%; } .framer-DVgqX .framer-14fwut8, .framer-DVgqX .framer-urtxzs { gap: 40px; justify-content: flex-start; } .framer-DVgqX .framer-m6fjzm { width: 100%; } .framer-DVgqX .framer-1e1ixlx, .framer-DVgqX .framer-1apuqdf { --framer-text-wrap-override: balance; width: 100%; } .framer-DVgqX .framer-1y5gh9j { flex-direction: column; } .framer-DVgqX .framer-1ceb0hl, .framer-DVgqX .framer-khdxwd, .framer-DVgqX .framer-1peoloc { flex: none; gap: 24px; width: 100%; } .framer-DVgqX .framer-1gxlzci { left: -10px; top: 24px; width: 80px; }}`,
      ],
      `framer-DVgqX`
    )),
    ($.displayName = `Page`),
    ($.defaultProps = { height: 3305, width: 1200 }),
    k(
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
        ...nt,
        ...rt,
        ...it,
        ...at,
        ...ot,
        ...ct,
        ...lt,
        ...D(De),
        ...D(de),
        ...D(Se),
      ],
      { supportsExplicitInterCodegen: !0 }
    ),
    ($.loader = { load: (e, t) => (t.locale, Promise.allSettled([L(q, {}, t), L(U, {}, t)])) }),
    (Ct = {
      exports: {
        Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
        default: {
          type: `reactComponent`,
          name: `FramermFOF3J6qv`,
          slots: [],
          annotations: {
            framerAcceptsLayoutTemplate: `true`,
            framerImmutableVariables: `true`,
            framerIntrinsicWidth: `1200`,
            framerScrollSections: `false`,
            framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","fixed"]},"YrECggMLf":{"layout":["fixed","fixed"]},"gg_A5A404":{"layout":["fixed","fixed"]}}}`,
            framerAutoSizeImages: `true`,
            framerColorSyntax: `true`,
            framerDisplayContentsDiv: `false`,
            framerIntrinsicHeight: `3305`,
            framerComponentViewportWidth: `true`,
            framerResponsiveScreen: `true`,
            framerLayoutTemplateFlowEffect: `true`,
            framerContractVersion: `1`,
          },
        },
        queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
        __FramerMetadata__: { type: `variable` },
      },
    }));
})();
export { Ct as __FramerMetadata__, $ as default, ft as queryParamNames };
//# sourceMappingURL=qHrtGyZB2afEDUbvheqJk49_74YhpGpZIZjZRoK-mic.BZT4msf9.mjs.map
