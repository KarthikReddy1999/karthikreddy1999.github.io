import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import {
  A as t,
  C as n,
  D as r,
  N as i,
  c as a,
  g as o,
  k as s,
  l as c,
  o as ee,
  v as l,
} from "./react.D20wc1Tc.mjs";
import { S as u, a as d, r as te, t as f } from "./motion.dIZRJ3xm.mjs";
import {
  C as p,
  E as m,
  G as h,
  L as g,
  R as _,
  S as v,
  T as y,
  dt as ne,
  i as re,
  j as b,
  k as x,
  o as S,
  rt as ie,
  u as ae,
  vt as oe,
  w as se,
  yt as C,
  z as w,
} from "./framer.9TKoOL6R.mjs";
import { c as T, l as E, s as ce, u as D } from "./shared-lib.CsLclAem.mjs";
import { i as O, n as k, r as A, t as le } from "./sOCr7f6uI.-6hdbs0Q.mjs";
import { i as ue, n as j, r as M, t as de } from "./VcC5rCsZs.W3pIGocE.mjs";
import { a as fe, c as pe, o as me, s as he } from "./YxLEVfgsz.Cv_xCNWE.mjs";
import { n as N, t as P } from "./oU1uE_Hax.C-XmZks8.mjs";
function F(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q,
  $,
  ge = e(() => {
    (ee(),
      h(),
      f(),
      n(),
      pe(),
      D(),
      O(),
      ue(),
      N(),
      (I = g(P)),
      (L = { oMry_A2FG: { hover: !0 } }),
      (R = [`oMry_A2FG`, `rY6tPrQUP`, `ErESZjmgW`]),
      (z = `framer-8d8QZ`),
      (B = {
        ErESZjmgW: `framer-v-xhvtjq`,
        oMry_A2FG: `framer-v-121esxq`,
        rY6tPrQUP: `framer-v-1ah26i2`,
      }),
      (V = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (H = { opacity: 0.001, rotate: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 20 }),
      (U = { damping: 60, delay: 0.05, mass: 1, stiffness: 400, type: `spring` }),
      (W = {
        effect: H,
        startDelay: 0.3,
        threshold: 0.5,
        tokenization: `word`,
        transition: U,
        trigger: `onInView`,
        type: `appear`,
      }),
      (G = {
        effect: H,
        repeat: !1,
        startDelay: 0.5,
        threshold: 0.5,
        tokenization: `line`,
        transition: U,
        trigger: `onInView`,
        type: `appear`,
      }),
      (K = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (q = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (J = ({ value: e, children: n }) => {
        let r = s(d),
          i = e ?? r.transition,
          o = t(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return a(d.Provider, { value: o, children: n });
      }),
      (Y = { Desktop: `oMry_A2FG`, Mobile: `ErESZjmgW`, Tablet: `rY6tPrQUP` }),
      (X = u.create(i)),
      (Z = ({
        companyName: e,
        dateOfPublish: t,
        height: n,
        id: r,
        image: i,
        link: a,
        projectDescription: o,
        projectName: s,
        projectNumber: c,
        width: ee,
        ...l
      }) => ({
        ...l,
        DcFxBMRSs: i ?? l.DcFxBMRSs,
        E4_lKDt7_: o ?? l.E4_lKDt7_ ?? `Project description goes here`,
        FpTBll0n9: e ?? l.FpTBll0n9 ?? `Spendwise`,
        IXtKN5i0N: t ?? l.IXtKN5i0N ?? `Oct 18, 2025`,
        qftrulWUh: s ?? l.qftrulWUh ?? `Project 1`,
        variant: Y[l.variant] ?? l.variant ?? `oMry_A2FG`,
        WVLX19MhQ: a ?? l.WVLX19MhQ,
        XfCx3ACTz: c ?? l.XfCx3ACTz ?? `Project 1`,
      })),
      (Q = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      ($ = C(
        o(function (e, t) {
          let n = r(null),
            o = t ?? n,
            s = l(),
            { activeLocale: ee, setLocale: d } = ne(),
            f = ie(),
            {
              style: m,
              className: h,
              layoutId: g,
              variant: _,
              FpTBll0n9: y,
              IXtKN5i0N: b,
              qftrulWUh: S,
              E4_lKDt7_: C,
              DcFxBMRSs: T,
              WVLX19MhQ: E,
              XfCx3ACTz: D,
              ...O
            } = Z(e),
            {
              baseVariant: k,
              classNames: A,
              clearLoadingGesture: ue,
              gestureHandlers: j,
              gestureVariant: M,
              isLoading: pe,
              setGestureState: me,
              setVariant: he,
              variants: N,
            } = oe({
              cycleOrder: R,
              defaultVariant: `oMry_A2FG`,
              enabledGestures: L,
              ref: o,
              variant: _,
              variantClassNames: B,
            }),
            I = Q(e, N),
            H = x(z, fe, de, le, ce),
            U = () => !!(M === `oMry_A2FG-hover` || [`rY6tPrQUP`, `ErESZjmgW`].includes(k)),
            Y = () => !(M === `oMry_A2FG-hover` || [`rY6tPrQUP`, `ErESZjmgW`].includes(k));
          return a(te, {
            id: g ?? s,
            children: a(X, {
              animate: N,
              initial: !1,
              children: a(J, {
                value: V,
                children: c(u.div, {
                  ...O,
                  ...j,
                  className: x(H, `framer-121esxq`, h, A),
                  "data-border": !0,
                  "data-framer-name": `Desktop`,
                  layoutDependency: I,
                  layoutId: `oMry_A2FG`,
                  ref: o,
                  style: {
                    "--border-bottom-width": `1.3px`,
                    "--border-color": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                    "--border-left-width": `1.3px`,
                    "--border-right-width": `1.3px`,
                    "--border-style": `solid`,
                    "--border-top-width": `1.3px`,
                    backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                    ...m,
                  },
                  ...F(
                    {
                      "oMry_A2FG-hover": { "data-framer-name": void 0 },
                      ErESZjmgW: { "data-framer-name": `Mobile` },
                      rY6tPrQUP: { "data-framer-name": `Tablet` },
                    },
                    k,
                    M
                  ),
                  children: [
                    c(u.div, {
                      className: `framer-1w4n4w9`,
                      "data-framer-name": `Project details`,
                      layoutDependency: I,
                      layoutId: `e7MrC7XNb`,
                      children: [
                        c(u.div, {
                          className: `framer-198k9on`,
                          "data-framer-name": `Project details`,
                          layoutDependency: I,
                          layoutId: `I6pgv6j3M`,
                          children: [
                            c(u.div, {
                              className: `framer-1k3lkyw`,
                              "data-framer-name": `Meta data`,
                              layoutDependency: I,
                              layoutId: `Li1eZ4Q6D`,
                              children: [
                                a(v, {
                                  __fromCanvasComponent: !0,
                                  children: a(i, {
                                    children: a(u.p, {
                                      className: `framer-styles-preset-1hmofw0`,
                                      "data-styles-preset": `Lh9Z81LJz`,
                                      dir: `auto`,
                                      children: `Spendwise`,
                                    }),
                                  }),
                                  className: `framer-e3nx0x`,
                                  fonts: [`Inter`],
                                  layoutDependency: I,
                                  layoutId: `OM6t0tFVb`,
                                  style: {
                                    "--framer-link-text-color": `rgb(0, 153, 255)`,
                                    "--framer-link-text-decoration": `underline`,
                                  },
                                  text: y,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                a(u.div, {
                                  className: `framer-1qxr3lg`,
                                  layoutDependency: I,
                                  layoutId: `LqPC_41ah`,
                                  style: {
                                    backgroundColor: `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                                  },
                                }),
                                a(v, {
                                  __fromCanvasComponent: !0,
                                  children: a(i, {
                                    children: a(u.p, {
                                      className: `framer-styles-preset-1hmofw0`,
                                      "data-styles-preset": `Lh9Z81LJz`,
                                      dir: `auto`,
                                      children: `Oct 18, 2025`,
                                    }),
                                  }),
                                  className: `framer-1xltw79`,
                                  "data-framer-name": `Release date`,
                                  fonts: [`Inter`],
                                  layoutDependency: I,
                                  layoutId: `ZEPKlOvDN`,
                                  style: {
                                    "--framer-link-text-color": `rgb(0, 153, 255)`,
                                    "--framer-link-text-decoration": `underline`,
                                  },
                                  text: b,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            c(u.div, {
                              className: `framer-sneup7`,
                              "data-framer-name": `Project heading + description`,
                              layoutDependency: I,
                              layoutId: `ILSHBC8FF`,
                              children: [
                                a(v, {
                                  __fromCanvasComponent: !0,
                                  children: a(i, {
                                    children: a(u.h3, {
                                      className: `framer-styles-preset-oijlk2`,
                                      "data-styles-preset": `VcC5rCsZs`,
                                      dir: `auto`,
                                      children: `Project 1`,
                                    }),
                                  }),
                                  className: `framer-1c2l6c2`,
                                  effect: W,
                                  fonts: [`Inter`],
                                  layoutDependency: I,
                                  layoutId: `WFpNLgxMF`,
                                  style: {
                                    "--framer-link-text-color": `rgb(0, 153, 255)`,
                                    "--framer-link-text-decoration": `underline`,
                                  },
                                  text: S,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                a(v, {
                                  __fromCanvasComponent: !0,
                                  children: a(i, {
                                    children: a(u.p, {
                                      className: `framer-styles-preset-39n0yg`,
                                      "data-styles-preset": `sOCr7f6uI`,
                                      dir: `auto`,
                                      children: `Project description goes here`,
                                    }),
                                  }),
                                  className: `framer-qlsdzr`,
                                  effect: G,
                                  fonts: [`Inter`],
                                  layoutDependency: I,
                                  layoutId: `G8NPIdFcY`,
                                  style: {
                                    "--framer-link-text-color": `rgb(0, 153, 255)`,
                                    "--framer-link-text-decoration": `underline`,
                                  },
                                  text: C,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                          ],
                        }),
                        a(re, {
                          height: 44,
                          y:
                            (f?.y || 0) +
                            24 +
                            0 +
                            (0 +
                              Math.max(0, (((f?.height || 583) - 48) * 1 - 0 - 44) / 1) * 1 +
                              ((((f?.height || 583) - 48) * 1 -
                                0 -
                                (Math.max(0, (((f?.height || 583) - 48) * 1 - 0 - 44) / 1) * 1 +
                                  44)) /
                                1) *
                                1),
                          ...F(
                            {
                              ErESZjmgW: {
                                width: `calc(${f?.width || `100vw`} - 48px)`,
                                y:
                                  (f?.y || 0) +
                                  24 +
                                  ((f?.height || 200) - 48 - 311.2 + 0 + 24) +
                                  0 +
                                  243.2,
                              },
                              rY6tPrQUP: {
                                y:
                                  (f?.y || 0) +
                                  24 +
                                  0 +
                                  (0 +
                                    Math.max(0, (((f?.height || 470) - 48) * 1 - 0 - 44) / 1) * 1 +
                                    ((((f?.height || 470) - 48) * 1 -
                                      0 -
                                      (Math.max(0, (((f?.height || 470) - 48) * 1 - 0 - 44) / 1) *
                                        1 +
                                        44)) /
                                      1) *
                                      1),
                              },
                            },
                            k,
                            M
                          ),
                          children: a(se, {
                            className: `framer-2ys6yv-container`,
                            layoutDependency: I,
                            layoutId: `ilcMPH7fU-container`,
                            nodeId: `ilcMPH7fU`,
                            rendersWithMotion: !0,
                            scopeId: `u_kdSy6zO`,
                            children: a(P, {
                              dMHX0yNTO: E,
                              height: `100%`,
                              id: `ilcMPH7fU`,
                              layoutId: `ilcMPH7fU`,
                              Ug9y9ravf: `View case study`,
                              variant: K(`PnqZMj4XE`),
                              width: `100%`,
                              ...F({ ErESZjmgW: { style: { width: `100%` } } }, k, M),
                            }),
                          }),
                        }),
                      ],
                    }),
                    a(u.div, {
                      className: `framer-tn2bzt`,
                      "data-framer-name": `Image container`,
                      layoutDependency: I,
                      layoutId: `QP2e8wZYB`,
                      children: a(ae, {
                        background: {
                          alt: ``,
                          fit: `fill`,
                          loading: w((f?.y || 0) + 24 + 0),
                          sizes: `min(max((${f?.width || `100vw`} - 88px) / 2, 1px), (${f?.width || `100vw`} - 48px) / 2)`,
                          ...q(T),
                        },
                        className: `framer-385zm1`,
                        "data-framer-name": `Image`,
                        layoutDependency: I,
                        layoutId: `efZw3wQE9`,
                        ...F(
                          {
                            ErESZjmgW: {
                              background: {
                                alt: ``,
                                fit: `fill`,
                                loading: w(
                                  (f?.y || 0) +
                                    24 +
                                    ((f?.height || 200) - 48 - 311.2 + 0 + 0) +
                                    0 +
                                    0
                                ),
                                sizes: `calc(${f?.width || `100vw`} - 48px)`,
                                ...q(T),
                              },
                              fitImageDimension: `height`,
                            },
                          },
                          k,
                          M
                        ),
                      }),
                    }),
                    a(u.div, {
                      className: `framer-10bgcu4`,
                      "data-border": !0,
                      "data-framer-name": `Corner rectangle`,
                      layoutDependency: I,
                      layoutId: `q3zkxFzb9`,
                      style: {
                        "--border-bottom-width": `1.3px`,
                        "--border-color": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                        "--border-left-width": `1.3px`,
                        "--border-right-width": `1.3px`,
                        "--border-style": `solid`,
                        "--border-top-width": `1.3px`,
                        backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                      },
                      variants: {
                        "oMry_A2FG-hover": {
                          backgroundColor: `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                        },
                      },
                    }),
                    a(u.div, {
                      className: `framer-qlh0eb`,
                      "data-border": !0,
                      "data-framer-name": `Corner rectangle`,
                      layoutDependency: I,
                      layoutId: `H2qrkODFQ`,
                      style: {
                        "--border-bottom-width": `1.3px`,
                        "--border-color": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                        "--border-left-width": `1.3px`,
                        "--border-right-width": `1.3px`,
                        "--border-style": `solid`,
                        "--border-top-width": `1.3px`,
                        backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                      },
                      variants: {
                        "oMry_A2FG-hover": {
                          backgroundColor: `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                        },
                      },
                    }),
                    a(u.div, {
                      className: `framer-5nlms1`,
                      "data-border": !0,
                      "data-framer-name": `Corner rectangle`,
                      layoutDependency: I,
                      layoutId: `HTaYIxihu`,
                      style: {
                        "--border-bottom-width": `1.3px`,
                        "--border-color": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                        "--border-left-width": `1.3px`,
                        "--border-right-width": `1.3px`,
                        "--border-style": `solid`,
                        "--border-top-width": `1.3px`,
                        backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                      },
                      variants: {
                        "oMry_A2FG-hover": {
                          backgroundColor: `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                        },
                      },
                    }),
                    a(u.div, {
                      className: `framer-12mq326`,
                      "data-border": !0,
                      "data-framer-name": `Corner rectangle`,
                      layoutDependency: I,
                      layoutId: `ctHFCOa7E`,
                      style: {
                        "--border-bottom-width": `1.3px`,
                        "--border-color": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                        "--border-left-width": `1.3px`,
                        "--border-right-width": `1.3px`,
                        "--border-style": `solid`,
                        "--border-top-width": `1.3px`,
                        backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                      },
                      variants: {
                        "oMry_A2FG-hover": {
                          backgroundColor: `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                        },
                      },
                    }),
                    c(u.div, {
                      className: `framer-1rrp2kw`,
                      "data-border": !0,
                      "data-framer-name": `Project tag`,
                      layoutDependency: I,
                      layoutId: `KzP62Mnkj`,
                      style: {
                        "--border-bottom-width": `1px`,
                        "--border-color": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                        "--border-left-width": `1px`,
                        "--border-right-width": `1px`,
                        "--border-style": `solid`,
                        "--border-top-width": `1px`,
                        backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                        borderBottomLeftRadius: 4,
                        borderBottomRightRadius: 4,
                        borderTopLeftRadius: 4,
                        borderTopRightRadius: 4,
                      },
                      variants: {
                        "oMry_A2FG-hover": {
                          backgroundColor: `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                        },
                        ErESZjmgW: {
                          backgroundColor: `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                        },
                        rY6tPrQUP: {
                          backgroundColor: `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                        },
                      },
                      children: [
                        U() &&
                          a(p, {
                            className: `framer-1llog6o`,
                            "data-framer-name": `White`,
                            fill: `rgba(0,0,0,1)`,
                            intrinsicHeight: 13,
                            intrinsicWidth: 13,
                            layoutDependency: I,
                            layoutId: `lz2PeyfkT`,
                            svg: `<svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
<mask id="mask0_3605_5531" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="0" y="0" width="13" height="13">
<path fill-rule="evenodd" clip-rule="evenodd" d="M3.51323 4.21873C3.27884 3.98455 2.96107 3.853 2.62973 3.853C2.2984 3.853 1.98062 3.98455 1.74623 4.21873L0.366233 5.59773C0.250125 5.71381 0.158021 5.85162 0.0951819 6.0033C0.0323429 6.15498 0 6.31755 0 6.48173C0 6.64591 0.0323429 6.80849 0.0951819 6.96016C0.158021 7.11184 0.250125 7.24966 0.366233 7.36573L1.74623 8.74373C1.98062 8.97792 2.2984 9.10947 2.62973 9.10947C2.96107 9.10947 3.27884 8.97792 3.51323 8.74373L4.89223 7.36573C5.00834 7.24966 5.10044 7.11184 5.16328 6.96016C5.22612 6.80849 5.25847 6.64591 5.25847 6.48173C5.25847 6.31755 5.22612 6.15498 5.16328 6.0033C5.10044 5.85162 5.00834 5.71381 4.89223 5.59773L3.51323 4.21873ZM4.22023 1.74373C4.10413 1.85981 4.01202 1.99762 3.94918 2.1493C3.88634 2.30098 3.854 2.46355 3.854 2.62773C3.854 2.79191 3.88634 2.95449 3.94918 3.10616C4.01202 3.25784 4.10413 3.39566 4.22023 3.51173L5.60023 4.89073C5.83462 5.12492 6.1524 5.25647 6.48373 5.25647C6.81507 5.25647 7.13284 5.12492 7.36723 4.89073L8.74623 3.51173C8.86234 3.39566 8.95445 3.25784 9.01728 3.10616C9.08012 2.95449 9.11247 2.79191 9.11247 2.62773C9.11247 2.46355 9.08012 2.30098 9.01728 2.1493C8.95445 1.99762 8.86234 1.85981 8.74623 1.74373L7.36623 0.365733C7.13184 0.131547 6.81407 0 6.48273 0C6.1514 0 5.83362 0.131547 5.59923 0.365733L4.22023 1.74373ZM11.2202 4.21873C10.9858 3.98455 10.6681 3.853 10.3367 3.853C10.0054 3.853 9.68762 3.98455 9.45323 4.21873L8.07423 5.59773C7.95812 5.71381 7.86602 5.85162 7.80318 6.0033C7.74034 6.15498 7.708 6.31755 7.708 6.48173C7.708 6.64591 7.74034 6.80849 7.80318 6.96016C7.86602 7.11184 7.95812 7.24966 8.07423 7.36573L9.45323 8.74373C9.68762 8.97792 10.0054 9.10947 10.3367 9.10947C10.6681 9.10947 10.9858 8.97792 11.2202 8.74373L12.6002 7.36573C12.7163 7.24966 12.8084 7.11184 12.8713 6.96016C12.9341 6.80849 12.9665 6.64591 12.9665 6.48173C12.9665 6.31755 12.9341 6.15498 12.8713 6.0033C12.8084 5.85162 12.7163 5.71381 12.6002 5.59773L11.2202 4.21873ZM8.74623 11.2187C8.98042 10.9843 9.11197 10.6666 9.11197 10.3352C9.11197 10.0039 8.98042 9.68612 8.74623 9.45173L7.36623 8.07173C7.13184 7.83755 6.81407 7.706 6.48273 7.706C6.1514 7.706 5.83362 7.83755 5.59923 8.07173L4.22023 9.45173C3.98605 9.68612 3.8545 10.0039 3.8545 10.3352C3.8545 10.6666 3.98605 10.9843 4.22023 11.2187L5.60023 12.5977C5.83462 12.8319 6.1524 12.9635 6.48373 12.9635C6.81507 12.9635 7.13284 12.8319 7.36723 12.5977L8.74623 11.2187Z" fill="white"/>
</mask>
<g mask="url(#mask0_3605_5531)">
<path d="M1.07402 6.30453L2.45302 4.92553L1.03802 3.51153L-0.339981 4.89153L1.07402 6.30553V6.30453ZM2.45302 8.03653L1.07302 6.65853L-0.339981 8.07153L1.03902 9.45053L2.45302 8.03553V8.03653ZM4.22002 9.45153L5.60002 8.07253L4.18502 6.65853L2.80602 8.03653L4.22002 9.45153ZM5.60002 4.89053L4.21902 3.51153L2.80502 4.92553L4.18402 6.30553L5.59802 4.89053H5.60002ZM3.51302 4.21853L4.89202 5.59753L6.30602 4.18353L4.92702 2.80453L3.51302 4.21853ZM8.07402 5.59753L9.45302 4.21853L8.03902 2.80453L6.66002 4.18353L8.07402 5.59753ZM6.66002 1.07253L8.03902 2.45153L9.45302 1.03653L8.07402 -0.341469L6.66002 1.07253ZM4.92802 2.45153L6.30602 1.07153L4.89202 -0.341469L3.51302 1.03653L4.92802 2.45153ZM8.74602 3.51153L7.36602 4.89053L8.78102 6.30453L10.16 4.92553L8.74602 3.51153ZM7.36602 8.07153L8.74602 9.45153L10.16 8.03653L8.78102 6.65853L7.36702 8.07253L7.36602 8.07153ZM11.892 6.65853L10.513 8.03653L11.928 9.45153L13.306 8.07253L11.892 6.65853ZM10.513 4.92553L11.892 6.30453L13.306 4.89053L11.928 3.51153L10.513 4.92553ZM9.45302 8.74353L8.07402 7.36553L6.66002 8.77953L8.03802 10.1585L9.45302 8.74353ZM4.89202 7.36553L3.51302 8.74353L4.92802 10.1585L6.30602 8.77953L4.89202 7.36553ZM6.30602 11.8905L4.92802 10.5115L3.51302 11.9255L4.89202 13.3045L6.30602 11.8905ZM8.03802 10.5115L6.66002 11.8905L8.07402 13.3045L9.45302 11.9255L8.03802 10.5115ZM4.89202 13.3045C5.10095 13.5135 5.34899 13.6792 5.62198 13.7923C5.89496 13.9054 6.18754 13.9636 6.48302 13.9636C6.7785 13.9636 7.07108 13.9054 7.34406 13.7923C7.61705 13.6792 7.86509 13.5135 8.07402 13.3045L6.66002 11.8905C6.6368 11.9138 6.60921 11.9323 6.57884 11.9449C6.54846 11.9575 6.5159 11.964 6.48302 11.964C6.45014 11.964 6.41758 11.9575 6.3872 11.9449C6.35683 11.9323 6.32924 11.9138 6.30602 11.8905L4.89202 13.3045ZM3.51302 8.74353C3.09136 9.16545 2.8545 9.73853 2.8545 10.335C2.8545 10.9315 3.09136 11.5036 3.51302 11.9255L4.92802 10.5115C4.8813 10.4647 4.85507 10.4012 4.85507 10.335C4.85507 10.2689 4.8813 10.2054 4.92802 10.1585L3.51302 8.74353ZM8.07402 7.36553C7.86509 7.1566 7.61705 6.98986 7.34406 6.87679C7.07108 6.76371 6.7785 6.70551 6.48302 6.70551C6.18754 6.70551 5.89496 6.76371 5.62198 6.87679C5.34899 6.98986 5.10095 7.1566 4.89202 7.36553L6.30602 8.77953C6.32924 8.75625 6.35683 8.73778 6.3872 8.72517C6.41758 8.71257 6.45014 8.70608 6.48302 8.70608C6.5159 8.70608 6.54846 8.71257 6.57884 8.72517C6.60921 8.73778 6.6368 8.75625 6.66002 8.77953L8.07402 7.36553ZM8.03802 10.1585C8.08473 10.2054 8.11097 10.2689 8.11097 10.335C8.11097 10.4012 8.08473 10.4647 8.03802 10.5115L9.45302 11.9255C9.66195 11.7166 9.82769 11.4686 9.94077 11.1956C10.0538 10.9226 10.112 10.63 10.112 10.3345C10.112 10.0391 10.0538 9.74647 9.94077 9.47349C9.82769 9.2005 9.66195 8.95246 9.45302 8.74353L8.03802 10.1585ZM13.306 8.07253C13.515 7.8636 13.6807 7.61556 13.7938 7.34258C13.9068 7.06959 13.965 6.77701 13.965 6.48153C13.965 6.18605 13.9068 5.89347 13.7938 5.62049C13.6807 5.3475 13.515 5.09946 13.306 4.89053L11.892 6.30453C11.9153 6.32775 11.9338 6.35534 11.9464 6.38571C11.959 6.41609 11.9655 6.44865 11.9655 6.48153C11.9655 6.51441 11.959 6.54698 11.9464 6.57735C11.9338 6.60772 11.9153 6.63531 11.892 6.65853L13.306 8.07253ZM8.74602 9.45153C8.95495 9.66047 9.20299 9.8262 9.47598 9.93928C9.74896 10.0524 10.0415 10.1106 10.337 10.1106C10.6325 10.1106 10.9251 10.0524 11.1981 9.93928C11.471 9.8262 11.7191 9.66047 11.928 9.45153L10.513 8.03653C10.4662 8.08325 10.4027 8.10948 10.3365 8.10948C10.2704 8.10948 10.2069 8.08325 10.16 8.03653L8.74602 9.45153ZM7.36602 4.89053C7.15709 5.09946 6.99135 5.3475 6.87827 5.62049C6.7652 5.89347 6.707 6.18605 6.707 6.48153C6.707 6.77701 6.7652 7.06959 6.87827 7.34258C6.99135 7.61556 7.15709 7.8626 7.36602 8.07153L8.78102 6.65853C8.75774 6.63531 8.73927 6.60772 8.72666 6.57735C8.71406 6.54698 8.70757 6.51441 8.70757 6.48153C8.70757 6.44865 8.71406 6.41609 8.72666 6.38571C8.73927 6.35534 8.75774 6.32775 8.78102 6.30453L7.36602 4.89053ZM10.16 4.92553C10.2069 4.87882 10.2704 4.85258 10.3365 4.85258C10.4027 4.85258 10.4662 4.87882 10.513 4.92553L11.928 3.51153C11.7191 3.3026 11.471 3.13686 11.1981 3.02379C10.9251 2.91071 10.6325 2.85251 10.337 2.85251C10.0415 2.85251 9.74896 2.91071 9.47598 3.02379C9.20299 3.13686 8.95495 3.3026 8.74602 3.51153L10.16 4.92553ZM8.07402 -0.341469C7.86509 -0.550404 7.61605 -0.71614 7.34306 -0.829215C7.07008 -0.942289 6.7775 -1.00049 6.48202 -1.00049C6.18654 -1.00049 5.89396 -0.942289 5.62098 -0.829215C5.34799 -0.71614 5.09995 -0.550404 4.89102 -0.341469L6.30502 1.07253C6.32824 1.04925 6.35583 1.03078 6.3862 1.01817C6.41657 1.00557 6.44914 0.999084 6.48202 0.999084C6.5149 0.999084 6.54746 1.00557 6.57784 1.01817C6.60821 1.03078 6.6358 1.04925 6.65902 1.07253L8.07402 -0.341469ZM9.45202 4.21853C9.66095 4.0096 9.82669 3.76156 9.93977 3.48857C10.0528 3.21559 10.111 2.92301 10.111 2.62753C10.111 2.33205 10.0528 2.03947 9.93977 1.76649C9.82669 1.4935 9.66095 1.24546 9.45202 1.03653L8.03902 2.45153C8.08573 2.49839 8.11097 2.56186 8.11097 2.62803C8.11097 2.6942 8.08573 2.75767 8.03902 2.80453L9.45302 4.21853H9.45202ZM4.89102 5.59753C5.09995 5.80647 5.34799 5.9722 5.62098 6.08528C5.89396 6.19835 6.18654 6.25655 6.48202 6.25655C6.7775 6.25655 7.07008 6.19835 7.34306 6.08528C7.61605 5.9722 7.86509 5.80647 8.07402 5.59753L6.65902 4.18353C6.6358 4.20681 6.60821 4.22528 6.57784 4.23789C6.54746 4.25049 6.5149 4.25698 6.48202 4.25698C6.44914 4.25698 6.41657 4.25049 6.3862 4.23789C6.35583 4.22528 6.32824 4.20681 6.30502 4.18353L4.89102 5.59753ZM4.92602 2.80453C4.8793 2.75767 4.85307 2.6942 4.85307 2.62803C4.85307 2.56186 4.8793 2.49839 4.92602 2.45153L3.51302 1.03653C3.30408 1.24546 3.13835 1.4935 3.02527 1.76649C2.9122 2.03947 2.854 2.33205 2.854 2.62753C2.854 2.92301 2.9122 3.21559 3.02527 3.48857C3.13835 3.76156 3.30408 4.0096 3.51302 4.21853L4.92702 2.80453H4.92602ZM5.59802 8.07253C5.80695 7.8636 5.97269 7.61556 6.08577 7.34258C6.19884 7.06959 6.25704 6.77701 6.25704 6.48153C6.25704 6.18605 6.19884 5.89347 6.08577 5.62049C5.97269 5.3475 5.80695 5.09946 5.59802 4.89053L4.18402 6.30453C4.2073 6.32775 4.22577 6.35534 4.23838 6.38571C4.25098 6.41609 4.25747 6.44865 4.25747 6.48153C4.25747 6.51441 4.25098 6.54698 4.23838 6.57735C4.22577 6.60772 4.2083 6.63531 4.18502 6.65853L5.59802 8.07253ZM1.03802 9.45153C1.45994 9.87319 2.03202 10.1101 2.62852 10.1101C3.22502 10.1101 3.7971 9.87319 4.21902 9.45153L2.80502 8.03653C2.75816 8.08325 2.69469 8.10948 2.62852 8.10948C2.56235 8.10948 2.49988 8.08325 2.45302 8.03653L1.03902 9.45153H1.03802ZM2.45302 4.92553C2.49988 4.87882 2.56235 4.85258 2.62852 4.85258C2.69469 4.85258 2.75816 4.87882 2.80502 4.92553L4.22002 3.51153C4.01109 3.3026 3.76305 3.13686 3.49006 3.02379C3.21708 2.91071 2.9245 2.85251 2.62902 2.85251C2.33354 2.85251 2.04096 2.91071 1.76798 3.02379C1.49499 3.13686 1.24695 3.3026 1.03802 3.51153L2.45302 4.92553ZM-0.340981 4.89053C-0.549915 5.09946 -0.715651 5.3475 -0.828726 5.62049C-0.941801 5.89347 -1 6.18605 -1 6.48153C-1 6.77701 -0.941801 7.06959 -0.828726 7.34258C-0.715651 7.61556 -0.549915 7.8636 -0.340981 8.07253L1.07302 6.65853C1.04974 6.63531 1.03127 6.60772 1.01866 6.57735C1.00606 6.54698 0.999572 6.51441 0.999572 6.48153C0.999572 6.44865 1.00606 6.41609 1.01866 6.38571C1.03127 6.35534 1.05074 6.32775 1.07402 6.30453L-0.340981 4.89053Z" fill="white"/>
</g>
</svg>
`,
                            withExternalLayout: !0,
                          }),
                        Y() &&
                          a(p, {
                            className: `framer-w3wsf`,
                            "data-framer-name": `Purple`,
                            fill: `rgba(0,0,0,1)`,
                            intrinsicHeight: 13,
                            intrinsicWidth: 13,
                            layoutDependency: I,
                            layoutId: `o_N2Kw51Q`,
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
                        a(v, {
                          __fromCanvasComponent: !0,
                          children: a(i, {
                            children: a(u.p, {
                              className: `framer-styles-preset-1qbs4qm`,
                              "data-styles-preset": `sKHwX187d`,
                              dir: `auto`,
                              style: {
                                "--framer-text-color": `var(--extracted-r6o4lv, var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222)))`,
                              },
                              children: `Project 1`,
                            }),
                          }),
                          className: `framer-w085tm`,
                          fonts: [`Inter`],
                          layoutDependency: I,
                          layoutId: `udRYtrpkx`,
                          style: {
                            "--extracted-r6o4lv": `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                            "--framer-link-text-color": `rgb(0, 153, 255)`,
                            "--framer-link-text-decoration": `underline`,
                          },
                          text: D,
                          variants: {
                            "oMry_A2FG-hover": {
                              "--extracted-r6o4lv": `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                            },
                            ErESZjmgW: {
                              "--extracted-r6o4lv": `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                            },
                            rY6tPrQUP: {
                              "--extracted-r6o4lv": `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                            },
                          },
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                          ...F(
                            {
                              "oMry_A2FG-hover": {
                                children: a(i, {
                                  children: a(u.p, {
                                    className: `framer-styles-preset-1qbs4qm`,
                                    "data-styles-preset": `sKHwX187d`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255)))`,
                                    },
                                    children: `Project 1`,
                                  }),
                                }),
                              },
                              ErESZjmgW: {
                                children: a(i, {
                                  children: a(u.p, {
                                    className: `framer-styles-preset-1qbs4qm`,
                                    "data-styles-preset": `sKHwX187d`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255)))`,
                                    },
                                    children: `Project 1`,
                                  }),
                                }),
                              },
                              rY6tPrQUP: {
                                children: a(i, {
                                  children: a(u.p, {
                                    className: `framer-styles-preset-1qbs4qm`,
                                    "data-styles-preset": `sKHwX187d`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255)))`,
                                    },
                                    children: `Project 1`,
                                  }),
                                }),
                              },
                            },
                            k,
                            M
                          ),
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
          `.framer-8d8QZ.framer-s71l6s, .framer-8d8QZ .framer-s71l6s { display: block; }`,
          `.framer-8d8QZ.framer-121esxq { align-content: flex-start; align-items: flex-start; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 40px; height: 583px; justify-content: flex-end; max-width: 1000px; overflow: visible; padding: 24px; position: relative; width: 1000px; }`,
          `.framer-8d8QZ .framer-1w4n4w9 { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; height: 100%; justify-content: space-between; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
          `.framer-8d8QZ .framer-198k9on { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: 1px; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
          `.framer-8d8QZ .framer-1k3lkyw { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
          `.framer-8d8QZ .framer-e3nx0x, .framer-8d8QZ .framer-1xltw79, .framer-8d8QZ .framer-w085tm { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-8d8QZ .framer-1qxr3lg { aspect-ratio: 1 / 1; flex: none; height: auto; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 4px; }`,
          `.framer-8d8QZ .framer-sneup7 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
          `.framer-8d8QZ .framer-1c2l6c2 { --framer-text-wrap-override: balance; flex: none; height: auto; max-width: 90%; position: relative; width: 100%; }`,
          `.framer-8d8QZ .framer-qlsdzr { --framer-text-wrap-override: balance; flex: none; height: auto; position: relative; width: 100%; }`,
          `.framer-8d8QZ .framer-2ys6yv-container { flex: none; height: auto; position: relative; width: auto; }`,
          `.framer-8d8QZ .framer-tn2bzt { flex: 1 0 0px; height: 100%; max-width: 50%; overflow: visible; position: relative; width: 1px; }`,
          `.framer-8d8QZ .framer-385zm1 { bottom: 0px; flex: none; left: 0px; overflow: var(--overflow-clip-fallback, clip); position: absolute; right: 0px; top: 0px; will-change: var(--framer-will-change-filter-override, filter); z-index: 1; }`,
          `.framer-8d8QZ .framer-10bgcu4 { flex: none; gap: 10px; height: 9px; left: -4px; overflow: visible; position: absolute; top: -4px; width: 9px; z-index: 1; }`,
          `.framer-8d8QZ .framer-qlh0eb { bottom: -4px; flex: none; height: 9px; left: -4px; overflow: visible; position: absolute; width: 9px; z-index: 1; }`,
          `.framer-8d8QZ .framer-5nlms1 { flex: none; gap: 10px; height: 9px; overflow: visible; position: absolute; right: -4px; top: -4px; width: 9px; z-index: 1; }`,
          `.framer-8d8QZ .framer-12mq326 { bottom: -4px; flex: none; gap: 10px; height: 9px; overflow: visible; position: absolute; right: -4px; width: 9px; z-index: 1; }`,
          `.framer-8d8QZ .framer-1rrp2kw { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: center; left: 0px; overflow: var(--overflow-clip-fallback, clip); padding: 4px 8px 4px 8px; position: absolute; top: -40px; width: min-content; will-change: var(--framer-will-change-override, transform); z-index: 1; }`,
          `.framer-8d8QZ .framer-1llog6o, .framer-8d8QZ .framer-w3wsf { flex: none; height: 13px; position: relative; width: 13px; }`,
          `.framer-8d8QZ.framer-v-1ah26i2.framer-121esxq { cursor: unset; height: 470px; }`,
          `.framer-8d8QZ.framer-v-xhvtjq.framer-121esxq { cursor: unset; flex-direction: column; gap: 24px; height: min-content; width: 339px; }`,
          `.framer-8d8QZ.framer-v-xhvtjq .framer-1w4n4w9 { flex: none; gap: 24px; height: min-content; justify-content: flex-start; order: 1; width: 100%; }`,
          `.framer-8d8QZ.framer-v-xhvtjq .framer-198k9on { flex: none; gap: 16px; height: min-content; }`,
          `.framer-8d8QZ.framer-v-xhvtjq .framer-sneup7 { gap: 8px; }`,
          `.framer-8d8QZ.framer-v-xhvtjq .framer-2ys6yv-container { width: 100%; }`,
          `.framer-8d8QZ.framer-v-xhvtjq .framer-tn2bzt { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; max-width: unset; order: 0; padding: 0px; width: 100%; }`,
          `.framer-8d8QZ.framer-v-xhvtjq .framer-385zm1 { bottom: unset; height: auto; left: unset; max-width: 100%; position: relative; right: unset; top: unset; width: 100%; }`,
          `.framer-8d8QZ.framer-v-xhvtjq .framer-10bgcu4 { order: 2; }`,
          `.framer-8d8QZ.framer-v-xhvtjq .framer-qlh0eb { order: 3; }`,
          `.framer-8d8QZ.framer-v-xhvtjq .framer-5nlms1 { order: 4; }`,
          `.framer-8d8QZ.framer-v-xhvtjq .framer-12mq326 { order: 5; }`,
          `.framer-8d8QZ.framer-v-xhvtjq .framer-1rrp2kw { order: 6; }`,
          ...me,
          ...j,
          ...k,
          ...T,
          `.framer-8d8QZ[data-border="true"]::after, .framer-8d8QZ [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-8d8QZ`
      )),
      ($.displayName = `Project`),
      ($.defaultProps = { height: 583, width: 1e3 }),
      m($, {
        variant: {
          options: [`oMry_A2FG`, `rY6tPrQUP`, `ErESZjmgW`],
          optionTitles: [`Desktop`, `Tablet`, `Mobile`],
          title: `Variant`,
          type: S.Enum,
        },
        FpTBll0n9: {
          defaultValue: `Spendwise`,
          displayTextArea: !1,
          title: `Company name`,
          type: S.String,
        },
        onFpTBll0n9Change: { changes: `FpTBll0n9`, type: S.ChangeHandler },
        IXtKN5i0N: {
          defaultValue: `Oct 18, 2025`,
          displayTextArea: !1,
          title: `Date of publish`,
          type: S.String,
        },
        onIXtKN5i0NChange: { changes: `IXtKN5i0N`, type: S.ChangeHandler },
        qftrulWUh: {
          defaultValue: `Project 1`,
          displayTextArea: !1,
          title: `Project name`,
          type: S.String,
        },
        onqftrulWUhChange: { changes: `qftrulWUh`, type: S.ChangeHandler },
        E4_lKDt7_: {
          defaultValue: `Project description goes here`,
          displayTextArea: !1,
          title: `Project description`,
          type: S.String,
        },
        onE4_lKDt7_Change: { changes: `E4_lKDt7_`, type: S.ChangeHandler },
        DcFxBMRSs: { title: `Image`, type: S.ResponsiveImage },
        WVLX19MhQ: { title: `Link`, type: S.Link },
        XfCx3ACTz: {
          defaultValue: `Project 1`,
          displayTextArea: !1,
          title: `Project number`,
          type: S.String,
        },
        onXfCx3ACTzChange: { changes: `XfCx3ACTz`, type: S.ChangeHandler },
      }),
      y(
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
            ],
          },
          ...I,
          ..._(he),
          ..._(M),
          ..._(A),
          ..._(E),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = { load: (e, t) => (t.locale, Promise.allSettled([b(P, {}, t)])) }));
  });
export { ge as n, $ as t };
//# sourceMappingURL=u_kdSy6zO.DoHPAQCY.mjs.map
