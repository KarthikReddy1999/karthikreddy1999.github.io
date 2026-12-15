import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import {
  A as t,
  C as n,
  D as r,
  M as i,
  N as a,
  P as o,
  _ as s,
  c,
  g as l,
  j as u,
  k as d,
  l as f,
  o as p,
  s as m,
  v as h,
} from "./react.D20wc1Tc.mjs";
import {
  N as g,
  S as _,
  V as v,
  W as y,
  a as b,
  r as x,
  t as S,
  z as ee,
} from "./motion.dIZRJ3xm.mjs";
import {
  A as C,
  C as te,
  E as w,
  G as T,
  L as E,
  R as D,
  S as O,
  St as k,
  T as A,
  Z as j,
  _ as M,
  a as N,
  c as P,
  ct as F,
  dt as ne,
  ft as I,
  ht as re,
  i as L,
  j as R,
  k as z,
  lt as ie,
  mt as B,
  n as ae,
  nt as V,
  o as H,
  ot as oe,
  pt as se,
  rt as ce,
  st as le,
  u as U,
  ut as ue,
  v as W,
  vt as de,
  w as fe,
  x as pe,
  xt as G,
  yt as me,
  z as K,
} from "./framer.9TKoOL6R.mjs";
import {
  a as he,
  c as ge,
  i as _e,
  l as ve,
  o as ye,
  r as be,
  s as xe,
  u as Se,
} from "./shared-lib.CsLclAem.mjs";
import { i as Ce, n as we, r as Te, t as Ee } from "./Xx_sbLkzD.Cj2-m2Bg.mjs";
import { i as De, n as Oe, r as ke, t as Ae } from "./sOCr7f6uI.-6hdbs0Q.mjs";
import { i as je, n as Me, r as Ne, t as Pe } from "./VcC5rCsZs.W3pIGocE.mjs";
import {
  a as Fe,
  c as Ie,
  i as Le,
  n as Re,
  o as ze,
  r as Be,
  s as Ve,
  t as He,
} from "./YxLEVfgsz.Cv_xCNWE.mjs";
import { i as Ue, n as We, r as Ge, t as Ke } from "./vmoSMyLy7.C3YcO-by.mjs";
import { n as qe, t as Je } from "./m6niSD043.ByBPRVA1.mjs";
import { n as Ye, t as Xe } from "./oU1uE_Hax.C-XmZks8.mjs";
import { n as Ze, t as Qe } from "./u_kdSy6zO.DoHPAQCY.mjs";
import { a as $e, r as et } from "./Tq4iFPNqU.BbQdxYtn.mjs";
import { i as tt, n as nt, r as rt, t as it } from "./hdoSeWIfx.CUIiq8sk.mjs";
import at, { t as ot } from "./KS6C27zX01dYniON4M9qC6C4dc8n579H9KM5iZ688yQ.BAKBYUsm.mjs";
function st(e) {
  let {
      cellSize: t = 52,
      spacing: n = 1,
      radius: r = 4,
      duration: i = 1.5,
      delay: a = 0.1,
      startColor: o = `#00FF87`,
      endColor: s = `#60EFFF`,
      background: l = `rgba(0, 0, 0, 0)`,
      style: u,
    } = e,
    d = ie(),
    p = 3 * (t + n * 2);
  return f(`div`, {
    role: `status`,
    "aria-label": `Loading`,
    style: {
      ...u,
      position: `relative`,
      display: `flex`,
      alignItems: `center`,
      justifyContent: `center`,
      overflow: `hidden`,
      background: l,
    },
    children: [
      c(`style`, {
        children: `
                @keyframes framer-ripple-loader {
                    0% {
                        background-color: transparent;
                    }

                    30% {
                        background-color: var(--cell-color);
                    }

                    60%,
                    100% {
                        background-color: transparent;
                    }
                }
            `,
      }),
      c(`div`, {
        style: { display: `flex`, flexWrap: `wrap`, width: p, height: p, flexShrink: 0 },
        children: ct.map((e, l) => {
          let u = 100 - (l / (ct.length - 1)) * 100,
            f = `color-mix(
                        in srgb,
                        ${o} ${u}%,
                        ${s}
                    )`;
          return c(
            `div`,
            {
              style: {
                flex: `0 0 ${t}px`,
                width: t,
                height: t,
                margin: n,
                boxSizing: `border-box`,
                borderRadius: r,
                backgroundColor: d ? f : `transparent`,
                opacity: d ? 0.8 : 1,
                animation: d ? `none` : `framer-ripple-loader ${i}s ease infinite`,
                animationDelay: `${e * a}s`,
                "--cell-color": f,
              },
            },
            l
          );
        }),
      }),
    ],
  });
}
var ct,
  lt = e(() => {
    (p(),
      T(),
      (ct = [0, 1, 2, 1, 2, 2, 3, 3, 4]),
      w(st, {
        cellSize: {
          type: H.Number,
          title: `Cell Size`,
          defaultValue: 52,
          min: 4,
          max: 120,
          step: 1,
          unit: `px`,
        },
        spacing: {
          type: H.Number,
          title: `Spacing`,
          defaultValue: 1,
          min: 0,
          max: 24,
          step: 1,
          unit: `px`,
        },
        radius: {
          type: H.Number,
          title: `Radius`,
          defaultValue: 4,
          min: 0,
          max: 60,
          step: 1,
          unit: `px`,
        },
        duration: {
          type: H.Number,
          title: `Duration`,
          defaultValue: 1.5,
          min: 0.2,
          max: 5,
          step: 0.1,
          unit: `s`,
        },
        delay: {
          type: H.Number,
          title: `Cell Delay`,
          defaultValue: 0.1,
          min: 0,
          max: 1,
          step: 0.05,
          unit: `s`,
        },
        startColor: { type: H.Color, title: `Start`, defaultValue: `#00FF87` },
        endColor: { type: H.Color, title: `End`, defaultValue: `#60EFFF` },
        background: { type: H.Color, title: `Background`, defaultValue: `rgba(0, 0, 0, 0)` },
      }));
  });
function q(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var ut,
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
  xt,
  St,
  Ct,
  wt,
  Tt,
  Et,
  Dt,
  Ot,
  kt,
  At,
  jt,
  Mt,
  Nt,
  Pt,
  Ft,
  J,
  It = e(() => {
    (p(),
      T(),
      S(),
      n(),
      lt(),
      Ie(),
      Se(),
      Ue(),
      (ut = G(_.div)),
      (dt = k(G(O))),
      (ft = k(G(U))),
      (pt = E(st)),
      (mt = [`kLfs1JdkZ`, `l06iwPsk5`, `DJw8AW1qY`, `G2MB0MtAh`]),
      (ht = `framer-v2Z5M`),
      (gt = {
        DJw8AW1qY: `framer-v-soi482`,
        G2MB0MtAh: `framer-v-br4dml`,
        kLfs1JdkZ: `framer-v-1ixx0p2`,
        l06iwPsk5: `framer-v-6jddsr`,
      }),
      (_t = { damping: 60, delay: 0, mass: 1, stiffness: 400, type: `spring` }),
      (vt = { delay: 0, duration: 2, ease: [0.44, 0, 0.56, 1], type: `tween` }),
      (yt = {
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
      (bt = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { damping: 60, delay: 0.5, mass: 1, stiffness: 400, type: `spring` },
        x: 0,
        y: 0,
      }),
      (xt = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 20,
      }),
      (St = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { damping: 60, delay: 0.7, mass: 1, stiffness: 400, type: `spring` },
        x: 0,
        y: 0,
      }),
      (Ct = { damping: 60, delay: 0.3, mass: 1, stiffness: 400, type: `spring` }),
      (wt = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Ct,
        x: 0,
        y: 0,
      }),
      (Tt = {
        opacity: 0.4,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Ct,
        x: 0,
        y: 0,
      }),
      (Et = {
        opacity: 1,
        rotate: -10,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 0,
      }),
      (Dt = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { damping: 30, delay: 1, mass: 2, stiffness: 400, type: `spring` },
        x: 0,
        y: 0,
      }),
      (Ot = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 0,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 0,
      }),
      (kt = {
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
      (At = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { damping: 30, delay: 1.2, mass: 2, stiffness: 400, type: `spring` },
        x: 0,
        y: 0,
      }),
      (jt = ({ value: e, children: n }) => {
        let r = d(b),
          i = e ?? r.transition,
          a = t(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return c(b.Provider, { value: a, children: n });
      }),
      (Mt = { 1: `kLfs1JdkZ`, 2: `l06iwPsk5`, 3: `DJw8AW1qY`, 5: `G2MB0MtAh` }),
      (Nt = _.create(a)),
      (Pt = ({ height: e, id: t, nameTagVisible: n, width: r, ...i }) => ({
        ...i,
        BTLihrKAK: n ?? i.BTLihrKAK ?? !0,
        variant: Mt[i.variant] ?? i.variant ?? `kLfs1JdkZ`,
      })),
      (Ft = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (J = me(
        l(function (e, t) {
          let n = r(null),
            i = t ?? n,
            o = h(),
            { activeLocale: s, setLocale: l } = ne(),
            u = ce(),
            { style: d, className: p, layoutId: m, variant: g, BTLihrKAK: v, ...y } = Pt(e),
            {
              baseVariant: b,
              classNames: S,
              clearLoadingGesture: ee,
              gestureHandlers: C,
              gestureVariant: w,
              isLoading: T,
              setGestureState: E,
              setVariant: D,
              variants: k,
            } = de({
              cycleOrder: mt,
              defaultVariant: `kLfs1JdkZ`,
              ref: i,
              variant: g,
              variantClassNames: gt,
            }),
            A = Ft(e, k),
            { activeVariantCallback: j, delay: M } = V(b),
            N = j(async (...e) => {
              await M(() => D(`l06iwPsk5`, !0), 500);
            }),
            P = j(async (...e) => {
              await M(() => D(`DJw8AW1qY`, !0), 800);
            });
          se(b, {
            default: N,
            DJw8AW1qY: j(async (...e) => {
              await M(() => D(`G2MB0MtAh`, !0), 800);
            }),
            G2MB0MtAh: void 0,
            l06iwPsk5: P,
          });
          let F = z(ht, Ke, Fe, xe),
            I = () => b === `G2MB0MtAh`,
            re = () => !![`DJw8AW1qY`, `G2MB0MtAh`].includes(b);
          return c(x, {
            id: m ?? o,
            children: c(Nt, {
              animate: k,
              initial: !1,
              children: c(jt, {
                value: _t,
                children: f(_.div, {
                  ...y,
                  ...C,
                  className: z(F, `framer-1ixx0p2`, p, S),
                  "data-framer-name": `1`,
                  "data-highlight": !0,
                  layoutDependency: A,
                  layoutId: `kLfs1JdkZ`,
                  ref: i,
                  style: { backgroundColor: `rgba(0, 0, 0, 0)`, ...d },
                  variants: {
                    G2MB0MtAh: {
                      backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                    },
                  },
                  ...q(
                    {
                      DJw8AW1qY: { "data-framer-name": `3` },
                      G2MB0MtAh: { "data-framer-name": `5`, "data-highlight": void 0 },
                      l06iwPsk5: { "data-framer-name": `2` },
                    },
                    b,
                    w
                  ),
                  children: [
                    f(ut, {
                      className: `framer-rdud61`,
                      "data-framer-name": `Cusor holder`,
                      layoutDependency: A,
                      layoutId: `XsVOA2PMM`,
                      ...q(
                        {
                          G2MB0MtAh: {
                            __framer__loop: yt,
                            __framer__loopEffectEnabled: !0,
                            __framer__loopPauseOffscreen: !0,
                            __framer__loopRepeatDelay: 0,
                            __framer__loopRepeatType: `mirror`,
                            __framer__loopTransition: vt,
                            __perspectiveFX: !1,
                            __smartComponentFX: !0,
                            __targetOpacity: 1,
                          },
                        },
                        b,
                        w
                      ),
                      children: [
                        c(te, {
                          className: `framer-x1g9t3`,
                          "data-framer-name": `Cursor`,
                          fill: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0)) /* {"name":"Pure dark"} */`,
                          intrinsicHeight: 26,
                          intrinsicWidth: 26,
                          layoutDependency: A,
                          layoutId: `kmtTc1z6P`,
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
                        v !== !1 &&
                          c(_.div, {
                            className: `framer-ih7km7`,
                            "data-border": !0,
                            "data-framer-name": `Comment`,
                            layoutDependency: A,
                            layoutId: `rC1LJ7DBq`,
                            style: {
                              "--border-bottom-width": `2px`,
                              "--border-color": `var(--token-3886f447-d2f4-4544-8901-fa714ec88a15, rgb(3, 151, 84))`,
                              "--border-left-width": `2px`,
                              "--border-right-width": `2px`,
                              "--border-style": `solid`,
                              "--border-top-width": `2px`,
                              backgroundColor: `var(--token-3886f447-d2f4-4544-8901-fa714ec88a15, rgb(3, 151, 84))`,
                              borderBottomLeftRadius: 24,
                              borderBottomRightRadius: 24,
                              borderTopLeftRadius: 24,
                              borderTopRightRadius: 24,
                            },
                            children: c(O, {
                              __fromCanvasComponent: !0,
                              children: c(a, {
                                children: c(_.p, {
                                  dir: `auto`,
                                  style: {
                                    "--font-selector": `SW50ZXItTWVkaXVt`,
                                    "--framer-font-weight": `500`,
                                    "--framer-line-height": `24px`,
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255)))`,
                                  },
                                  children: `Product designer`,
                                }),
                              }),
                              className: `framer-muz6e7`,
                              "data-framer-name": `Robin hood`,
                              fonts: [`Inter-Medium`],
                              layoutDependency: A,
                              layoutId: `SBTiqY1I8`,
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
                    f(_.div, {
                      className: `framer-rrcxbd`,
                      "data-border": !0,
                      "data-framer-name": `Main frame`,
                      layoutDependency: A,
                      layoutId: `MkUOmhL41`,
                      style: {
                        "--border-bottom-width": `1.5px`,
                        "--border-color": `var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240))`,
                        "--border-left-width": `1.5px`,
                        "--border-right-width": `1.5px`,
                        "--border-style": `solid`,
                        "--border-top-width": `1.5px`,
                        backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                        opacity: 0,
                      },
                      variants: { DJw8AW1qY: { opacity: 1 }, G2MB0MtAh: { opacity: 1 } },
                      children: [
                        c(_.div, {
                          className: `framer-8lj2fz`,
                          "data-border": !0,
                          "data-framer-name": `Corner rectangle`,
                          layoutDependency: A,
                          layoutId: `YslUxEqzd`,
                          style: {
                            "--border-bottom-width": `1.5px`,
                            "--border-color": `var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240))`,
                            "--border-left-width": `1.5px`,
                            "--border-right-width": `1.5px`,
                            "--border-style": `solid`,
                            "--border-top-width": `1.5px`,
                            backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                            opacity: 0,
                          },
                          variants: { DJw8AW1qY: { opacity: 1 }, G2MB0MtAh: { opacity: 1 } },
                        }),
                        c(_.div, {
                          className: `framer-19hnymz`,
                          "data-border": !0,
                          "data-framer-name": `Corner rectangle`,
                          layoutDependency: A,
                          layoutId: `nCdh3IXq1`,
                          style: {
                            "--border-bottom-width": `1.5px`,
                            "--border-color": `var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240))`,
                            "--border-left-width": `1.5px`,
                            "--border-right-width": `1.5px`,
                            "--border-style": `solid`,
                            "--border-top-width": `1.5px`,
                            backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                            opacity: 0,
                          },
                          variants: { DJw8AW1qY: { opacity: 1 }, G2MB0MtAh: { opacity: 1 } },
                        }),
                        c(_.div, {
                          className: `framer-xlzask`,
                          "data-border": !0,
                          "data-framer-name": `Corner rectangle`,
                          layoutDependency: A,
                          layoutId: `Z1EvSdswS`,
                          style: {
                            "--border-bottom-width": `1.5px`,
                            "--border-color": `var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240))`,
                            "--border-left-width": `1.5px`,
                            "--border-right-width": `1.5px`,
                            "--border-style": `solid`,
                            "--border-top-width": `1.5px`,
                            backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                            opacity: 0,
                          },
                          variants: { DJw8AW1qY: { opacity: 1 }, G2MB0MtAh: { opacity: 1 } },
                        }),
                        c(_.div, {
                          className: `framer-10yndd5`,
                          "data-border": !0,
                          "data-framer-name": `Corner rectangle`,
                          layoutDependency: A,
                          layoutId: `JpuYY6aS0`,
                          style: {
                            "--border-bottom-width": `1.5px`,
                            "--border-color": `var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240))`,
                            "--border-left-width": `1.5px`,
                            "--border-right-width": `1.5px`,
                            "--border-style": `solid`,
                            "--border-top-width": `1.5px`,
                            backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                            opacity: 0,
                          },
                          variants: { DJw8AW1qY: { opacity: 1 }, G2MB0MtAh: { opacity: 1 } },
                        }),
                        I() &&
                          f(_.div, {
                            className: `framer-hycrhy`,
                            "data-framer-name": `Heading + description`,
                            layoutDependency: A,
                            layoutId: `JCVLT_yll`,
                            children: [
                              I() &&
                                c(dt, {
                                  __fromCanvasComponent: !0,
                                  __perspectiveFX: !1,
                                  __smartComponentFX: !0,
                                  __targetOpacity: 1,
                                  animate: bt,
                                  children: c(a, {
                                    children: c(_.h1, {
                                      className: `framer-styles-preset-18vpnm8`,
                                      "data-styles-preset": `vmoSMyLy7`,
                                      dir: `auto`,
                                      children: `Hey, I am David Harley`,
                                    }),
                                  }),
                                  className: `framer-1wxqg61`,
                                  "data-framer-appear-id": `1wxqg61`,
                                  fonts: [`Inter`],
                                  initial: xt,
                                  layoutDependency: A,
                                  layoutId: `YrK_mvg83`,
                                  optimized: !0,
                                  style: {
                                    "--framer-link-text-color": `rgb(0, 153, 255)`,
                                    "--framer-link-text-decoration": `underline`,
                                  },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              c(dt, {
                                __fromCanvasComponent: !0,
                                __perspectiveFX: !1,
                                __smartComponentFX: !0,
                                __targetOpacity: 1,
                                animate: St,
                                children: c(a, {
                                  children: c(_.p, {
                                    className: `framer-styles-preset-1hmofw0`,
                                    "data-styles-preset": `Lh9Z81LJz`,
                                    dir: `auto`,
                                    children: `I deeply care about polish, craft and interface that make people feel something`,
                                  }),
                                }),
                                className: `framer-gs0zla`,
                                "data-framer-appear-id": `gs0zla`,
                                fonts: [`Inter`],
                                initial: xt,
                                layoutDependency: A,
                                layoutId: `z2loHM6vQ`,
                                optimized: !0,
                                style: {
                                  "--framer-link-text-color": `rgb(0, 153, 255)`,
                                  "--framer-link-text-decoration": `underline`,
                                },
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                        re() &&
                          c(O, {
                            __fromCanvasComponent: !0,
                            children: c(a, {
                              children: c(_.p, {
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0)))`,
                                },
                                children: `Product designer`,
                              }),
                            }),
                            className: `framer-15wem84`,
                            fonts: [`Inter`],
                            layoutDependency: A,
                            layoutId: `dpCpeIGjW`,
                            style: {
                              "--extracted-r6o4lv": `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                              "--framer-link-text-color": `rgb(0, 153, 255)`,
                              "--framer-link-text-decoration": `underline`,
                            },
                            variants: {
                              DJw8AW1qY: {
                                "--extracted-r6o4lv": `var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240))`,
                              },
                              G2MB0MtAh: {
                                "--extracted-r6o4lv": `var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240))`,
                              },
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                            ...q(
                              {
                                DJw8AW1qY: {
                                  children: c(a, {
                                    children: c(_.p, {
                                      className: `framer-styles-preset-1qbs4qm`,
                                      "data-styles-preset": `sKHwX187d`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240)))`,
                                      },
                                      children: `Intro`,
                                    }),
                                  }),
                                },
                                G2MB0MtAh: {
                                  children: c(a, {
                                    children: c(_.p, {
                                      className: `framer-styles-preset-1qbs4qm`,
                                      "data-styles-preset": `sKHwX187d`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240)))`,
                                      },
                                      children: `Intro`,
                                    }),
                                  }),
                                },
                              },
                              b,
                              w
                            ),
                          }),
                        I() &&
                          f(_.div, {
                            className: `framer-zpo4as`,
                            "data-framer-name": `Image container`,
                            layoutDependency: A,
                            layoutId: `gF92c8uGs`,
                            children: [
                              I() &&
                                c(ft, {
                                  __perspectiveFX: !1,
                                  __smartComponentFX: !0,
                                  __targetOpacity: 1,
                                  animate: wt,
                                  background: {
                                    alt: ``,
                                    fit: `fill`,
                                    pixelHeight: 1600,
                                    pixelWidth: 2400,
                                    positionX: `49.2%`,
                                    positionY: `38.4%`,
                                    src: `../../assets/images/eOAKY7ihhaAKr8DRF1eXWVNxmCE-96993f.png`,
                                    srcSet: `../../assets/images/eOAKY7ihhaAKr8DRF1eXWVNxmCE.png 512w,https://framerusercontent.com/images/eOAKY7ihhaAKr8DRF1eXWVNxmCE.png?scale-down-to=1024&width=2400&height=1600 1024w,https://framerusercontent.com/images/eOAKY7ihhaAKr8DRF1eXWVNxmCE.png?scale-down-to=2048&width=2400&height=1600 2048w,../../assets/images/eOAKY7ihhaAKr8DRF1eXWVNxmCE-96993f.png 2400w`,
                                  },
                                  className: `framer-1o2urh`,
                                  "data-framer-appear-id": `1o2urh`,
                                  initial: xt,
                                  layoutDependency: A,
                                  layoutId: `q2juaaBcF`,
                                  optimized: !0,
                                  style: { filter: `saturate(0)`, WebkitFilter: `saturate(0)` },
                                  ...q(
                                    {
                                      G2MB0MtAh: {
                                        background: {
                                          alt: ``,
                                          fit: `fill`,
                                          loading: K((u?.y || 0) + 0 + 16 + 0),
                                          pixelHeight: 1600,
                                          pixelWidth: 2400,
                                          positionX: `49.2%`,
                                          positionY: `38.4%`,
                                          sizes: `calc(${u?.width || `100vw`} * 0.4508)`,
                                          src: `../../assets/images/eOAKY7ihhaAKr8DRF1eXWVNxmCE-96993f.png`,
                                          srcSet: `../../assets/images/eOAKY7ihhaAKr8DRF1eXWVNxmCE.png 512w,https://framerusercontent.com/images/eOAKY7ihhaAKr8DRF1eXWVNxmCE.png?scale-down-to=1024&width=2400&height=1600 1024w,https://framerusercontent.com/images/eOAKY7ihhaAKr8DRF1eXWVNxmCE.png?scale-down-to=2048&width=2400&height=1600 2048w,../../assets/images/eOAKY7ihhaAKr8DRF1eXWVNxmCE-96993f.png 2400w`,
                                        },
                                      },
                                    },
                                    b,
                                    w
                                  ),
                                }),
                              I() &&
                                c(ft, {
                                  __perspectiveFX: !1,
                                  __smartComponentFX: !0,
                                  __targetOpacity: 0.4,
                                  animate: Tt,
                                  background: {
                                    alt: ``,
                                    backgroundSize: 1,
                                    fit: `tile`,
                                    intrinsicHeight: 256,
                                    intrinsicWidth: 256,
                                    pixelHeight: 256,
                                    pixelWidth: 256,
                                    positionX: `left`,
                                    positionY: `top`,
                                    src: `../../assets/images/6mcf62RlDfRfU61Yg5vb2pefpi4.png`,
                                  },
                                  className: `framer-j5v0k6`,
                                  "data-framer-appear-id": `j5v0k6`,
                                  "data-framer-name": `Grain`,
                                  initial: xt,
                                  layoutDependency: A,
                                  layoutId: `NJpuV6ALL`,
                                  optimized: !0,
                                  style: {
                                    mask: `linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 100%) add`,
                                    opacity: 0.4,
                                    WebkitMask: `linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 100%) add`,
                                  },
                                  ...q(
                                    {
                                      G2MB0MtAh: {
                                        background: {
                                          alt: ``,
                                          backgroundSize: 1,
                                          fit: `tile`,
                                          intrinsicHeight: 256,
                                          intrinsicWidth: 256,
                                          loading: K((u?.y || 0) + 0 + 16 + 0),
                                          pixelHeight: 256,
                                          pixelWidth: 256,
                                          positionX: `left`,
                                          positionY: `top`,
                                          sizes: `calc(${u?.width || `100vw`} * 0.4508)`,
                                          src: `../../assets/images/6mcf62RlDfRfU61Yg5vb2pefpi4.png`,
                                        },
                                      },
                                    },
                                    b,
                                    w
                                  ),
                                }),
                            ],
                          }),
                        I() &&
                          f(_.div, {
                            className: `framer-6n4o89`,
                            "data-framer-name": `Open for work`,
                            layoutDependency: A,
                            layoutId: `k_42VftdI`,
                            children: [
                              I() &&
                                c(O, {
                                  __fromCanvasComponent: !0,
                                  children: c(a, {
                                    children: c(_.p, {
                                      className: `framer-styles-preset-1qbs4qm`,
                                      "data-styles-preset": `sKHwX187d`,
                                      dir: `auto`,
                                      children: `Available for work`,
                                    }),
                                  }),
                                  className: `framer-1xn5ska`,
                                  fonts: [`Inter`],
                                  layoutDependency: A,
                                  layoutId: `GXquKtbeA`,
                                  style: {
                                    "--framer-link-text-color": `rgb(0, 153, 255)`,
                                    "--framer-link-text-decoration": `underline`,
                                  },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              I() &&
                                c(L, {
                                  children: c(fe, {
                                    className: `framer-1bd90pc-container`,
                                    isAuthoredByUser: !0,
                                    isModuleExternal: !0,
                                    layoutDependency: A,
                                    layoutId: `Mp9st7EmW-container`,
                                    nodeId: `Mp9st7EmW`,
                                    rendersWithMotion: !0,
                                    scopeId: `dQaTvDVbG`,
                                    children: c(st, {
                                      background: `rgba(0, 0, 0, 0)`,
                                      cellSize: 4,
                                      delay: 0.1,
                                      duration: 1.5,
                                      endColor: `rgb(7, 163, 30)`,
                                      height: `100%`,
                                      id: `Mp9st7EmW`,
                                      layoutId: `Mp9st7EmW`,
                                      radius: 4,
                                      spacing: 1,
                                      startColor: `rgb(49, 232, 131)`,
                                      style: { height: `100%`, width: `100%` },
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                            ],
                          }),
                        I() &&
                          c(ft, {
                            __framer__loop: Et,
                            __framer__loopEffectEnabled: !0,
                            __framer__loopPauseOffscreen: !0,
                            __framer__loopRepeatDelay: 0,
                            __framer__loopRepeatType: `mirror`,
                            __framer__loopTransition: vt,
                            __perspectiveFX: !1,
                            __smartComponentFX: !0,
                            __targetOpacity: 1,
                            animate: Dt,
                            background: {
                              alt: ``,
                              fit: `fill`,
                              intrinsicHeight: 6091,
                              intrinsicWidth: 6091,
                              pixelHeight: 6091,
                              pixelWidth: 6091,
                              src: `https://framerusercontent.com/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png?width=6091&height=6091`,
                              srcSet: `../../assets/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png 512w,https://framerusercontent.com/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png?scale-down-to=1024&width=6091&height=6091 1024w,https://framerusercontent.com/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png?scale-down-to=2048&width=6091&height=6091 2048w,https://framerusercontent.com/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png?scale-down-to=4096&width=6091&height=6091 4096w,https://framerusercontent.com/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png?width=6091&height=6091 6091w`,
                            },
                            className: `framer-1jffotd`,
                            "data-framer-appear-id": `1jffotd`,
                            initial: Ot,
                            layoutDependency: A,
                            layoutId: `WgyPb2fMj`,
                            optimized: !0,
                            style: {
                              filter: `hue-rotate(323deg)`,
                              WebkitFilter: `hue-rotate(323deg)`,
                            },
                            ...q(
                              {
                                G2MB0MtAh: {
                                  background: {
                                    alt: ``,
                                    fit: `fill`,
                                    intrinsicHeight: 6091,
                                    intrinsicWidth: 6091,
                                    loading: K((u?.y || 0) + 0 + -250),
                                    pixelHeight: 6091,
                                    pixelWidth: 6091,
                                    sizes: `200px`,
                                    src: `https://framerusercontent.com/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png?width=6091&height=6091`,
                                    srcSet: `../../assets/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png 512w,https://framerusercontent.com/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png?scale-down-to=1024&width=6091&height=6091 1024w,https://framerusercontent.com/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png?scale-down-to=2048&width=6091&height=6091 2048w,https://framerusercontent.com/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png?scale-down-to=4096&width=6091&height=6091 4096w,https://framerusercontent.com/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png?width=6091&height=6091 6091w`,
                                  },
                                },
                              },
                              b,
                              w
                            ),
                          }),
                        I() &&
                          c(ft, {
                            __framer__loop: kt,
                            __framer__loopEffectEnabled: !0,
                            __framer__loopPauseOffscreen: !0,
                            __framer__loopRepeatDelay: 0,
                            __framer__loopRepeatType: `mirror`,
                            __framer__loopTransition: vt,
                            __perspectiveFX: !1,
                            __smartComponentFX: !0,
                            __targetOpacity: 1,
                            animate: At,
                            background: {
                              alt: ``,
                              fit: `fit`,
                              intrinsicHeight: 1536,
                              intrinsicWidth: 1024,
                              pixelHeight: 1536,
                              pixelWidth: 1024,
                              positionX: `center`,
                              positionY: `center`,
                              src: `../../assets/images/oAm6wEPMYbo31e7g9SfKwtNI-5d899b.png`,
                              srcSet: `../../assets/images/oAm6wEPMYbo31e7g9SfKwtNI.png 682w,../../assets/images/oAm6wEPMYbo31e7g9SfKwtNI-5d899b.png 1024w`,
                            },
                            className: `framer-nbhq1l`,
                            "data-framer-appear-id": `nbhq1l`,
                            initial: Ot,
                            layoutDependency: A,
                            layoutId: `dSRSelND3`,
                            optimized: !0,
                            style: {
                              filter: `hue-rotate(199deg)`,
                              WebkitFilter: `hue-rotate(199deg)`,
                            },
                            ...q(
                              {
                                G2MB0MtAh: {
                                  background: {
                                    alt: ``,
                                    fit: `fit`,
                                    intrinsicHeight: 1536,
                                    intrinsicWidth: 1024,
                                    loading: K((u?.y || 0) + 0 + ((u?.height || 400) - 0) - -71),
                                    pixelHeight: 1536,
                                    pixelWidth: 1024,
                                    positionX: `center`,
                                    positionY: `center`,
                                    sizes: `191px`,
                                    src: `../../assets/images/oAm6wEPMYbo31e7g9SfKwtNI-5d899b.png`,
                                    srcSet: `../../assets/images/oAm6wEPMYbo31e7g9SfKwtNI.png 682w,../../assets/images/oAm6wEPMYbo31e7g9SfKwtNI-5d899b.png 1024w`,
                                  },
                                },
                              },
                              b,
                              w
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
          `.framer-v2Z5M.framer-ps5wte, .framer-v2Z5M .framer-ps5wte { display: block; }`,
          `.framer-v2Z5M.framer-1ixx0p2 { height: 400px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 650px; }`,
          `.framer-v2Z5M .framer-rdud61 { bottom: 0px; flex: none; height: 62px; overflow: visible; position: absolute; right: 0px; width: 187px; z-index: 1; }`,
          `.framer-v2Z5M .framer-x1g9t3 { flex: none; height: 26px; left: 0px; position: absolute; top: 0px; width: 26px; }`,
          `.framer-v2Z5M .framer-ih7km7 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; left: 22px; overflow: visible; padding: 8px 16px 8px 16px; position: absolute; top: 22px; width: min-content; }`,
          `.framer-v2Z5M .framer-muz6e7, .framer-v2Z5M .framer-1xn5ska { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-v2Z5M .framer-rrcxbd { aspect-ratio: 1 / 1; flex: none; height: auto; left: 0px; overflow: var(--overflow-clip-fallback, clip); position: absolute; top: 0px; width: 12px; }`,
          `.framer-v2Z5M .framer-8lj2fz { flex: none; height: 9px; left: -4px; overflow: visible; position: absolute; top: -4px; width: 9px; z-index: 1; }`,
          `.framer-v2Z5M .framer-19hnymz { flex: none; height: 9px; overflow: visible; position: absolute; right: -4px; top: -4px; width: 9px; z-index: 1; }`,
          `.framer-v2Z5M .framer-xlzask { bottom: -4px; flex: none; height: 9px; overflow: visible; position: absolute; right: -4px; width: 9px; z-index: 1; }`,
          `.framer-v2Z5M .framer-10yndd5 { bottom: -4px; flex: none; height: 9px; left: -4px; overflow: visible; position: absolute; width: 9px; z-index: 1; }`,
          `.framer-v2Z5M .framer-hycrhy { align-content: flex-start; align-items: flex-start; bottom: 16px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: absolute; right: 16px; width: 47%; z-index: 1; }`,
          `.framer-v2Z5M .framer-1wxqg61 { --framer-text-wrap-override: balance; flex: none; height: auto; position: relative; width: 100%; }`,
          `.framer-v2Z5M .framer-gs0zla { --framer-text-wrap-override: balance; flex: none; height: auto; max-width: 500px; position: relative; width: auto; }`,
          `.framer-v2Z5M .framer-15wem84 { flex: none; height: auto; left: 0px; position: absolute; top: -24px; white-space: pre; width: auto; }`,
          `.framer-v2Z5M .framer-zpo4as { bottom: 16px; flex: none; left: 16px; overflow: visible; position: absolute; top: 16px; width: 45%; }`,
          `.framer-v2Z5M .framer-1o2urh { bottom: 0px; flex: none; left: 0px; overflow: visible; position: absolute; right: 0px; top: 0px; }`,
          `.framer-v2Z5M .framer-j5v0k6 { bottom: 0px; flex: none; left: 0px; overflow: var(--overflow-clip-fallback, clip); position: absolute; right: 0px; top: 0px; will-change: var(--framer-will-change-filter-override, filter); }`,
          `.framer-v2Z5M .framer-6n4o89 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; min-height: 21px; min-width: 306px; overflow: visible; padding: 0px; position: absolute; right: 0px; top: -28px; width: min-content; }`,
          `.framer-v2Z5M .framer-1bd90pc-container { aspect-ratio: 1 / 1; flex: none; height: auto; position: relative; width: 20px; }`,
          `.framer-v2Z5M .framer-1jffotd { flex: none; height: 200px; overflow: var(--overflow-clip-fallback, clip); position: absolute; right: -180px; top: -250px; width: 200px; will-change: var(--framer-will-change-filter-override, filter); z-index: 2; }`,
          `.framer-v2Z5M .framer-nbhq1l { bottom: -224px; flex: none; height: 153px; left: -224px; overflow: var(--overflow-clip-fallback, clip); position: absolute; width: 191px; will-change: var(--framer-will-change-filter-override, filter); z-index: 2; }`,
          `.framer-v2Z5M.framer-v-6jddsr .framer-rdud61 { bottom: unset; left: 6px; right: unset; top: 6px; }`,
          `.framer-v2Z5M.framer-v-soi482.framer-1ixx0p2, .framer-v2Z5M.framer-v-br4dml.framer-1ixx0p2 { overflow: visible; }`,
          `.framer-v2Z5M.framer-v-soi482 .framer-rdud61 { bottom: -68px; right: -188px; }`,
          `.framer-v2Z5M.framer-v-soi482 .framer-rrcxbd, .framer-v2Z5M.framer-v-br4dml .framer-rrcxbd { aspect-ratio: unset; bottom: 0px; height: unset; overflow: visible; right: 0px; width: unset; }`,
          `.framer-v2Z5M.framer-v-soi482 .framer-15wem84, .framer-v2Z5M.framer-v-br4dml .framer-15wem84 { top: -28px; }`,
          `.framer-v2Z5M.framer-v-br4dml .framer-rdud61 { bottom: -120px; right: -124px; }`,
          `.framer-v2Z5M.framer-v-br4dml .framer-6n4o89 { min-height: unset; min-width: unset; }`,
          `.framer-v2Z5M.framer-v-br4dml .framer-1xn5ska { order: 1; }`,
          `.framer-v2Z5M.framer-v-br4dml .framer-1bd90pc-container { order: 0; }`,
          ...We,
          ...ze,
          ...ge,
          `.framer-v2Z5M[data-border="true"]::after, .framer-v2Z5M [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-v2Z5M`
      )),
      (J.displayName = `Desktop`),
      (J.defaultProps = { height: 400, width: 650 }),
      w(J, {
        variant: {
          options: [`kLfs1JdkZ`, `l06iwPsk5`, `DJw8AW1qY`, `G2MB0MtAh`],
          optionTitles: [`1`, `2`, `3`, `5`],
          title: `Variant`,
          type: H.Enum,
        },
        BTLihrKAK: { defaultValue: !0, title: `Name tag visible`, type: H.Boolean },
        onBTLihrKAKChange: { changes: `BTLihrKAK`, type: H.ChangeHandler },
      }),
      A(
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
          ...pt,
          ...D(Ge),
          ...D(Ve),
          ...D(ve),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function Y(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Lt,
  Rt,
  zt,
  Bt,
  Vt,
  Ht,
  Ut,
  Wt,
  Gt,
  Kt,
  qt,
  Jt,
  Yt,
  Xt,
  Zt,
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
  ln,
  un,
  dn,
  X,
  fn = e(() => {
    (p(),
      T(),
      S(),
      n(),
      lt(),
      Ce(),
      we(),
      Ie(),
      Le(),
      (Lt = G(_.div)),
      (Rt = k(G(O))),
      (zt = k(G(U))),
      (Bt = E(st)),
      (Vt = E(Te)),
      (Ht = E(Ee)),
      (Ut = [`SAgcoQ701`, `Yf6ZnNeNO`, `qzT631CSj`, `tIZzR2rAO`]),
      (Wt = `framer-qTQOi`),
      (Gt = {
        qzT631CSj: `framer-v-50kikk`,
        SAgcoQ701: `framer-v-qxfgjp`,
        tIZzR2rAO: `framer-v-ckf5yg`,
        Yf6ZnNeNO: `framer-v-jaw590`,
      }),
      (Kt = { damping: 60, delay: 0, mass: 1, stiffness: 400, type: `spring` }),
      (qt = { delay: 0, duration: 2, ease: [0.44, 0, 0.56, 1], type: `tween` }),
      (Jt = {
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
      (Yt = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { damping: 60, delay: 0.5, mass: 1, stiffness: 400, type: `spring` },
        x: 0,
        y: 0,
      }),
      (Xt = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 20,
      }),
      (Zt = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { damping: 60, delay: 0.7, mass: 1, stiffness: 400, type: `spring` },
        x: 0,
        y: 0,
      }),
      (Qt = { damping: 60, delay: 0.3, mass: 1, stiffness: 400, type: `spring` }),
      ($t = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Qt,
        x: 0,
        y: 0,
      }),
      (en = {
        opacity: 0.4,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Qt,
        x: 0,
        y: 0,
      }),
      (tn = {
        opacity: 1,
        rotate: -10,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 0,
      }),
      (nn = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { damping: 30, delay: 1, mass: 2, stiffness: 400, type: `spring` },
        x: 0,
        y: 0,
      }),
      (rn = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 0,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 0,
      }),
      (an = {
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
      (on = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { damping: 30, delay: 1.2, mass: 2, stiffness: 400, type: `spring` },
        x: 0,
        y: 0,
      }),
      (sn = ({ value: e, children: n }) => {
        let r = d(b),
          i = e ?? r.transition,
          a = t(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return c(b.Provider, { value: a, children: n });
      }),
      (cn = { 1: `SAgcoQ701`, 2: `Yf6ZnNeNO`, 3: `qzT631CSj`, 5: `tIZzR2rAO` }),
      (ln = _.create(a)),
      (un = ({ height: e, id: t, nameTagVisible: n, width: r, ...i }) => ({
        ...i,
        BTLihrKAK: n ?? i.BTLihrKAK ?? !0,
        variant: cn[i.variant] ?? i.variant ?? `SAgcoQ701`,
      })),
      (dn = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (X = me(
        l(function (e, t) {
          let n = r(null),
            i = t ?? n,
            o = h(),
            { activeLocale: s, setLocale: l } = ne(),
            u = ce(),
            { style: d, className: p, layoutId: m, variant: g, BTLihrKAK: v, ...y } = un(e),
            {
              baseVariant: b,
              classNames: S,
              clearLoadingGesture: ee,
              gestureHandlers: C,
              gestureVariant: w,
              isLoading: T,
              setGestureState: E,
              setVariant: D,
              variants: k,
            } = de({
              cycleOrder: Ut,
              defaultVariant: `SAgcoQ701`,
              ref: i,
              variant: g,
              variantClassNames: Gt,
            }),
            A = dn(e, k),
            { activeVariantCallback: j, delay: M } = V(b),
            N = j(async (...e) => {
              await M(() => D(`Yf6ZnNeNO`, !0), 800);
            }),
            P = j(async (...e) => {
              await M(() => D(`qzT631CSj`, !0), 800);
            });
          se(b, {
            default: N,
            qzT631CSj: j(async (...e) => {
              await M(() => D(`tIZzR2rAO`, !0), 800);
            }),
            tIZzR2rAO: void 0,
            Yf6ZnNeNO: P,
          });
          let F = z(Wt, He, Fe),
            I = () => b === `tIZzR2rAO`,
            re = () => !![`qzT631CSj`, `tIZzR2rAO`].includes(b);
          return c(x, {
            id: m ?? o,
            children: c(ln, {
              animate: k,
              initial: !1,
              children: c(sn, {
                value: Kt,
                children: f(_.div, {
                  ...y,
                  ...C,
                  className: z(F, `framer-qxfgjp`, p, S),
                  "data-framer-name": `1`,
                  "data-highlight": !0,
                  layoutDependency: A,
                  layoutId: `SAgcoQ701`,
                  ref: i,
                  style: { backgroundColor: `rgba(0, 0, 0, 0)`, ...d },
                  variants: { tIZzR2rAO: { backgroundColor: `rgb(255, 255, 255)` } },
                  ...Y(
                    {
                      qzT631CSj: { "data-framer-name": `3` },
                      tIZzR2rAO: { "data-framer-name": `5`, "data-highlight": void 0 },
                      Yf6ZnNeNO: { "data-framer-name": `2` },
                    },
                    b,
                    w
                  ),
                  children: [
                    f(Lt, {
                      className: `framer-qhwuvt`,
                      "data-framer-name": `Cusor holder`,
                      layoutDependency: A,
                      layoutId: `s5tqh_8R0`,
                      ...Y(
                        {
                          tIZzR2rAO: {
                            __framer__loop: Jt,
                            __framer__loopEffectEnabled: !0,
                            __framer__loopPauseOffscreen: !0,
                            __framer__loopRepeatDelay: 0,
                            __framer__loopRepeatType: `mirror`,
                            __framer__loopTransition: qt,
                            __perspectiveFX: !1,
                            __smartComponentFX: !0,
                            __targetOpacity: 1,
                          },
                        },
                        b,
                        w
                      ),
                      children: [
                        c(te, {
                          className: `framer-6wjr7c`,
                          "data-framer-name": `Cursor`,
                          fill: `rgba(0,0,0,1)`,
                          intrinsicHeight: 26,
                          intrinsicWidth: 26,
                          layoutDependency: A,
                          layoutId: `nqA0q7Kg8`,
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
                        v !== !1 &&
                          c(_.div, {
                            className: `framer-1nz3mb8`,
                            "data-border": !0,
                            "data-framer-name": `Comment`,
                            layoutDependency: A,
                            layoutId: `kK0i5hSqa`,
                            style: {
                              "--border-bottom-width": `2px`,
                              "--border-color": `rgb(3, 151, 84)`,
                              "--border-left-width": `2px`,
                              "--border-right-width": `2px`,
                              "--border-style": `solid`,
                              "--border-top-width": `2px`,
                              backgroundColor: `rgb(3, 151, 84)`,
                              borderBottomLeftRadius: 24,
                              borderBottomRightRadius: 24,
                              borderTopLeftRadius: 24,
                              borderTopRightRadius: 24,
                            },
                            children: c(O, {
                              __fromCanvasComponent: !0,
                              children: c(a, {
                                children: c(_.p, {
                                  dir: `auto`,
                                  style: {
                                    "--font-selector": `SW50ZXItTWVkaXVt`,
                                    "--framer-font-weight": `500`,
                                    "--framer-line-height": `24px`,
                                    "--framer-text-color": `var(--extracted-r6o4lv, rgb(255, 255, 255))`,
                                  },
                                  children: `Product designer`,
                                }),
                              }),
                              className: `framer-ukr13b`,
                              "data-framer-name": `Robin hood`,
                              fonts: [`Inter-Medium`],
                              layoutDependency: A,
                              layoutId: `YZ4B3C6QJ`,
                              style: {
                                "--extracted-r6o4lv": `rgb(255, 255, 255)`,
                                "--framer-paragraph-spacing": `16px`,
                              },
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          }),
                      ],
                    }),
                    f(_.div, {
                      className: `framer-j88qnp`,
                      "data-border": !0,
                      "data-framer-name": `Main frame`,
                      layoutDependency: A,
                      layoutId: `LofYz9gx3`,
                      style: {
                        "--border-bottom-width": `1.5px`,
                        "--border-color": `var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240))`,
                        "--border-left-width": `1.5px`,
                        "--border-right-width": `1.5px`,
                        "--border-style": `solid`,
                        "--border-top-width": `1.5px`,
                        backgroundColor: `rgb(255, 255, 255)`,
                        opacity: 0,
                      },
                      variants: { qzT631CSj: { opacity: 1 }, tIZzR2rAO: { opacity: 1 } },
                      children: [
                        c(_.div, {
                          className: `framer-17cmfdw`,
                          "data-border": !0,
                          "data-framer-name": `Corner rectangle`,
                          layoutDependency: A,
                          layoutId: `T9jB3h5ZX`,
                          style: {
                            "--border-bottom-width": `1.5px`,
                            "--border-color": `var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240))`,
                            "--border-left-width": `1.5px`,
                            "--border-right-width": `1.5px`,
                            "--border-style": `solid`,
                            "--border-top-width": `1.5px`,
                            backgroundColor: `rgb(255, 255, 255)`,
                            opacity: 0,
                          },
                          variants: { qzT631CSj: { opacity: 1 }, tIZzR2rAO: { opacity: 1 } },
                        }),
                        c(_.div, {
                          className: `framer-1rez2wm`,
                          "data-border": !0,
                          "data-framer-name": `Corner rectangle`,
                          layoutDependency: A,
                          layoutId: `GT9omEKMj`,
                          style: {
                            "--border-bottom-width": `1.5px`,
                            "--border-color": `var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240))`,
                            "--border-left-width": `1.5px`,
                            "--border-right-width": `1.5px`,
                            "--border-style": `solid`,
                            "--border-top-width": `1.5px`,
                            backgroundColor: `rgb(255, 255, 255)`,
                            opacity: 0,
                          },
                          variants: { qzT631CSj: { opacity: 1 }, tIZzR2rAO: { opacity: 1 } },
                        }),
                        c(_.div, {
                          className: `framer-1a7rsgr`,
                          "data-border": !0,
                          "data-framer-name": `Corner rectangle`,
                          layoutDependency: A,
                          layoutId: `xCDUGeM2d`,
                          style: {
                            "--border-bottom-width": `1.5px`,
                            "--border-color": `var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240))`,
                            "--border-left-width": `1.5px`,
                            "--border-right-width": `1.5px`,
                            "--border-style": `solid`,
                            "--border-top-width": `1.5px`,
                            backgroundColor: `rgb(255, 255, 255)`,
                            opacity: 0,
                          },
                          variants: { qzT631CSj: { opacity: 1 }, tIZzR2rAO: { opacity: 1 } },
                        }),
                        c(_.div, {
                          className: `framer-fq41wm`,
                          "data-border": !0,
                          "data-framer-name": `Corner rectangle`,
                          layoutDependency: A,
                          layoutId: `Y_rU3fBZr`,
                          style: {
                            "--border-bottom-width": `1.5px`,
                            "--border-color": `var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240))`,
                            "--border-left-width": `1.5px`,
                            "--border-right-width": `1.5px`,
                            "--border-style": `solid`,
                            "--border-top-width": `1.5px`,
                            backgroundColor: `rgb(255, 255, 255)`,
                            opacity: 0,
                          },
                          variants: { qzT631CSj: { opacity: 1 }, tIZzR2rAO: { opacity: 1 } },
                        }),
                        I() &&
                          f(_.div, {
                            className: `framer-aqn29g`,
                            "data-framer-name": `Image + text`,
                            layoutDependency: A,
                            layoutId: `IdCzaurPj`,
                            children: [
                              I() &&
                                f(_.div, {
                                  className: `framer-8yv7jb`,
                                  "data-framer-name": `Heading + description`,
                                  layoutDependency: A,
                                  layoutId: `T9odPNS1D`,
                                  children: [
                                    I() &&
                                      c(Rt, {
                                        __fromCanvasComponent: !0,
                                        __perspectiveFX: !1,
                                        __smartComponentFX: !0,
                                        __targetOpacity: 1,
                                        animate: Yt,
                                        children: c(a, {
                                          children: c(_.h1, {
                                            className: `framer-styles-preset-q7xfa`,
                                            "data-styles-preset": `YxLEVfgsz`,
                                            dir: `auto`,
                                            children: `Hey, I am David backon`,
                                          }),
                                        }),
                                        className: `framer-t7gfpy`,
                                        "data-framer-appear-id": `t7gfpy`,
                                        fonts: [`Inter`],
                                        initial: Xt,
                                        layoutDependency: A,
                                        layoutId: `ZB3lwi4fO`,
                                        optimized: !0,
                                        style: {
                                          "--framer-link-text-color": `rgb(0, 153, 255)`,
                                          "--framer-link-text-decoration": `underline`,
                                        },
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    c(Rt, {
                                      __fromCanvasComponent: !0,
                                      __perspectiveFX: !1,
                                      __smartComponentFX: !0,
                                      __targetOpacity: 1,
                                      animate: Zt,
                                      children: c(a, {
                                        children: c(_.p, {
                                          className: `framer-styles-preset-1hmofw0`,
                                          "data-styles-preset": `Lh9Z81LJz`,
                                          dir: `auto`,
                                          children: `I deeply care about polish, craft and interface that make people feel something`,
                                        }),
                                      }),
                                      className: `framer-1u2vpz4`,
                                      "data-framer-appear-id": `1u2vpz4`,
                                      fonts: [`Inter`],
                                      initial: Xt,
                                      layoutDependency: A,
                                      layoutId: `bEDVOWa20`,
                                      optimized: !0,
                                      style: {
                                        "--framer-link-text-color": `rgb(0, 153, 255)`,
                                        "--framer-link-text-decoration": `underline`,
                                      },
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                              I() &&
                                f(_.div, {
                                  className: `framer-15x3opq`,
                                  "data-framer-name": `Image container`,
                                  layoutDependency: A,
                                  layoutId: `r47ZktwMd`,
                                  children: [
                                    I() &&
                                      c(zt, {
                                        __perspectiveFX: !1,
                                        __smartComponentFX: !0,
                                        __targetOpacity: 1,
                                        animate: $t,
                                        background: {
                                          alt: ``,
                                          fit: `fill`,
                                          pixelHeight: 1600,
                                          pixelWidth: 2400,
                                          positionX: `49.2%`,
                                          positionY: `38.4%`,
                                          src: `../../assets/images/eOAKY7ihhaAKr8DRF1eXWVNxmCE-96993f.png`,
                                          srcSet: `../../assets/images/eOAKY7ihhaAKr8DRF1eXWVNxmCE.png 512w,https://framerusercontent.com/images/eOAKY7ihhaAKr8DRF1eXWVNxmCE.png?scale-down-to=1024&width=2400&height=1600 1024w,https://framerusercontent.com/images/eOAKY7ihhaAKr8DRF1eXWVNxmCE.png?scale-down-to=2048&width=2400&height=1600 2048w,../../assets/images/eOAKY7ihhaAKr8DRF1eXWVNxmCE-96993f.png 2400w`,
                                        },
                                        className: `framer-k8yur9`,
                                        "data-framer-appear-id": `k8yur9`,
                                        initial: Xt,
                                        layoutDependency: A,
                                        layoutId: `UFgzFwbXC`,
                                        optimized: !0,
                                        style: {
                                          filter: `saturate(0)`,
                                          WebkitFilter: `saturate(0)`,
                                        },
                                        ...Y(
                                          {
                                            tIZzR2rAO: {
                                              background: {
                                                alt: ``,
                                                fit: `fill`,
                                                loading: K(
                                                  (u?.y || 0) +
                                                    0 +
                                                    16 +
                                                    0 +
                                                    (((u?.height || 400) -
                                                      0 -
                                                      32 -
                                                      0 -
                                                      (Math.max(
                                                        0,
                                                        ((u?.height || 400) - 0 - 32 - 0 - 105) / 1
                                                      ) *
                                                        1 +
                                                        88 +
                                                        17)) /
                                                      2 +
                                                      0 +
                                                      0) +
                                                    0
                                                ),
                                                pixelHeight: 1600,
                                                pixelWidth: 2400,
                                                positionX: `49.2%`,
                                                positionY: `38.4%`,
                                                sizes: `calc(${u?.width || `100vw`} - 32px)`,
                                                src: `../../assets/images/eOAKY7ihhaAKr8DRF1eXWVNxmCE-96993f.png`,
                                                srcSet: `../../assets/images/eOAKY7ihhaAKr8DRF1eXWVNxmCE.png 512w,https://framerusercontent.com/images/eOAKY7ihhaAKr8DRF1eXWVNxmCE.png?scale-down-to=1024&width=2400&height=1600 1024w,https://framerusercontent.com/images/eOAKY7ihhaAKr8DRF1eXWVNxmCE.png?scale-down-to=2048&width=2400&height=1600 2048w,../../assets/images/eOAKY7ihhaAKr8DRF1eXWVNxmCE-96993f.png 2400w`,
                                              },
                                            },
                                          },
                                          b,
                                          w
                                        ),
                                      }),
                                    I() &&
                                      c(zt, {
                                        __perspectiveFX: !1,
                                        __smartComponentFX: !0,
                                        __targetOpacity: 0.4,
                                        animate: en,
                                        background: {
                                          alt: ``,
                                          backgroundSize: 1,
                                          fit: `tile`,
                                          intrinsicHeight: 256,
                                          intrinsicWidth: 256,
                                          pixelHeight: 256,
                                          pixelWidth: 256,
                                          positionX: `left`,
                                          positionY: `top`,
                                          src: `../../assets/images/6mcf62RlDfRfU61Yg5vb2pefpi4.png`,
                                        },
                                        className: `framer-1d6e4rp`,
                                        "data-framer-appear-id": `1d6e4rp`,
                                        "data-framer-name": `Grain`,
                                        initial: Xt,
                                        layoutDependency: A,
                                        layoutId: `bSttP4NEj`,
                                        optimized: !0,
                                        style: {
                                          mask: `linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 100%) add`,
                                          opacity: 0.4,
                                          WebkitMask: `linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 100%) add`,
                                        },
                                        ...Y(
                                          {
                                            tIZzR2rAO: {
                                              background: {
                                                alt: ``,
                                                backgroundSize: 1,
                                                fit: `tile`,
                                                intrinsicHeight: 256,
                                                intrinsicWidth: 256,
                                                loading: K(
                                                  (u?.y || 0) +
                                                    0 +
                                                    16 +
                                                    0 +
                                                    (((u?.height || 400) -
                                                      0 -
                                                      32 -
                                                      0 -
                                                      (Math.max(
                                                        0,
                                                        ((u?.height || 400) - 0 - 32 - 0 - 105) / 1
                                                      ) *
                                                        1 +
                                                        88 +
                                                        17)) /
                                                      2 +
                                                      0 +
                                                      0) +
                                                    0
                                                ),
                                                pixelHeight: 256,
                                                pixelWidth: 256,
                                                positionX: `left`,
                                                positionY: `top`,
                                                sizes: `calc(${u?.width || `100vw`} - 32px)`,
                                                src: `../../assets/images/6mcf62RlDfRfU61Yg5vb2pefpi4.png`,
                                              },
                                            },
                                          },
                                          b,
                                          w
                                        ),
                                      }),
                                  ],
                                }),
                            ],
                          }),
                        re() &&
                          c(O, {
                            __fromCanvasComponent: !0,
                            children: c(a, {
                              children: c(_.p, { dir: `auto`, children: `Product designer` }),
                            }),
                            className: `framer-1em6cio`,
                            fonts: [`Inter`],
                            layoutDependency: A,
                            layoutId: `D1ImcgEhP`,
                            style: {
                              "--framer-link-text-color": `rgb(0, 153, 255)`,
                              "--framer-link-text-decoration": `underline`,
                            },
                            variants: {
                              qzT631CSj: { "--extracted-r6o4lv": `rgb(3, 143, 240)` },
                              tIZzR2rAO: { "--extracted-r6o4lv": `rgb(3, 143, 240)` },
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                            ...Y(
                              {
                                qzT631CSj: {
                                  children: c(a, {
                                    children: c(_.p, {
                                      dir: `auto`,
                                      style: {
                                        "--framer-font-size": `14px`,
                                        "--framer-text-color": `var(--extracted-r6o4lv, rgb(3, 143, 240))`,
                                      },
                                      children: `Intro`,
                                    }),
                                  }),
                                },
                                tIZzR2rAO: {
                                  children: c(a, {
                                    children: c(_.p, {
                                      dir: `auto`,
                                      style: {
                                        "--framer-font-size": `14px`,
                                        "--framer-text-color": `var(--extracted-r6o4lv, rgb(3, 143, 240))`,
                                      },
                                      children: `Intro`,
                                    }),
                                  }),
                                },
                              },
                              b,
                              w
                            ),
                          }),
                        I() &&
                          c(O, {
                            __fromCanvasComponent: !0,
                            children: c(a, {
                              children: c(_.p, {
                                dir: `auto`,
                                style: { "--framer-font-size": `14px` },
                                children: `Currently at Spendwise Ltd`,
                              }),
                            }),
                            className: `framer-1orc7d8`,
                            fonts: [`Inter`],
                            layoutDependency: A,
                            layoutId: `i8SECxYRd`,
                            style: {
                              "--framer-link-text-color": `rgb(0, 153, 255)`,
                              "--framer-link-text-decoration": `underline`,
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        I() &&
                          f(_.div, {
                            className: `framer-3am0ye`,
                            "data-framer-name": `Open for work`,
                            layoutDependency: A,
                            layoutId: `o6EvQpdgx`,
                            children: [
                              I() &&
                                c(O, {
                                  __fromCanvasComponent: !0,
                                  children: c(a, {
                                    children: c(_.p, {
                                      dir: `auto`,
                                      style: {
                                        "--framer-font-size": `14px`,
                                        "--framer-letter-spacing": `-0.01em`,
                                      },
                                      children: `Available for work`,
                                    }),
                                  }),
                                  className: `framer-sppk9l`,
                                  fonts: [`Inter`],
                                  layoutDependency: A,
                                  layoutId: `rWHQA8oDc`,
                                  style: {
                                    "--framer-link-text-color": `rgb(0, 153, 255)`,
                                    "--framer-link-text-decoration": `underline`,
                                  },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              I() &&
                                c(L, {
                                  children: c(fe, {
                                    className: `framer-10dr3wp-container`,
                                    isModuleExternal: !0,
                                    layoutDependency: A,
                                    layoutId: `jYyqJ88PG-container`,
                                    nodeId: `jYyqJ88PG`,
                                    rendersWithMotion: !0,
                                    scopeId: `HiVmXPmCj`,
                                    children: c(st, {
                                      background: `rgba(0, 0, 0, 0)`,
                                      cellSize: 4,
                                      delay: 0.1,
                                      duration: 1.5,
                                      endColor: `rgb(7, 163, 30)`,
                                      height: `100%`,
                                      id: `jYyqJ88PG`,
                                      layoutId: `jYyqJ88PG`,
                                      radius: 4,
                                      spacing: 1,
                                      startColor: `rgb(49, 232, 131)`,
                                      style: { height: `100%`, width: `100%` },
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                            ],
                          }),
                        I() &&
                          f(_.div, {
                            className: `framer-k49wrk`,
                            "data-framer-name": `Logo container`,
                            layoutDependency: A,
                            layoutId: `vrRVFWE7L`,
                            children: [
                              c(Te, {
                                animated: !0,
                                className: `framer-h15g0s`,
                                layoutDependency: A,
                                layoutId: `iHnEZlPLX`,
                                style: {
                                  "--1m6trwb": 0,
                                  "--21h8s6": `rgb(0, 0, 0)`,
                                  "--pgex8v": 1.5,
                                },
                              }),
                              c(Ee, {
                                animated: !0,
                                className: `framer-1iyctn7`,
                                layoutDependency: A,
                                layoutId: `TY97l_DTH`,
                                style: {
                                  "--1m6trwb": 0,
                                  "--21h8s6": `rgb(0, 0, 0)`,
                                  "--pgex8v": 1.5,
                                },
                              }),
                            ],
                          }),
                        I() &&
                          c(zt, {
                            __framer__loop: tn,
                            __framer__loopEffectEnabled: !0,
                            __framer__loopPauseOffscreen: !0,
                            __framer__loopRepeatDelay: 0,
                            __framer__loopRepeatType: `mirror`,
                            __framer__loopTransition: qt,
                            __perspectiveFX: !1,
                            __smartComponentFX: !0,
                            __targetOpacity: 1,
                            animate: nn,
                            background: {
                              alt: ``,
                              fit: `fill`,
                              intrinsicHeight: 6091,
                              intrinsicWidth: 6091,
                              pixelHeight: 6091,
                              pixelWidth: 6091,
                              src: `https://framerusercontent.com/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png?width=6091&height=6091`,
                              srcSet: `../../assets/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png 512w,https://framerusercontent.com/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png?scale-down-to=1024&width=6091&height=6091 1024w,https://framerusercontent.com/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png?scale-down-to=2048&width=6091&height=6091 2048w,https://framerusercontent.com/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png?scale-down-to=4096&width=6091&height=6091 4096w,https://framerusercontent.com/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png?width=6091&height=6091 6091w`,
                            },
                            className: `framer-dnzx05`,
                            "data-framer-appear-id": `dnzx05`,
                            initial: rn,
                            layoutDependency: A,
                            layoutId: `JXlYWA4Vk`,
                            optimized: !0,
                            style: {
                              filter: `hue-rotate(323deg)`,
                              WebkitFilter: `hue-rotate(323deg)`,
                            },
                            ...Y(
                              {
                                tIZzR2rAO: {
                                  background: {
                                    alt: ``,
                                    fit: `fill`,
                                    intrinsicHeight: 6091,
                                    intrinsicWidth: 6091,
                                    loading: K((u?.y || 0) + 0 + -178),
                                    pixelHeight: 6091,
                                    pixelWidth: 6091,
                                    sizes: `150px`,
                                    src: `https://framerusercontent.com/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png?width=6091&height=6091`,
                                    srcSet: `../../assets/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png 512w,https://framerusercontent.com/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png?scale-down-to=1024&width=6091&height=6091 1024w,https://framerusercontent.com/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png?scale-down-to=2048&width=6091&height=6091 2048w,https://framerusercontent.com/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png?scale-down-to=4096&width=6091&height=6091 4096w,https://framerusercontent.com/images/ywHiSyOD6QcOlm3jZgmHZcwnT2Y.png?width=6091&height=6091 6091w`,
                                  },
                                },
                              },
                              b,
                              w
                            ),
                          }),
                        I() &&
                          c(zt, {
                            __framer__loop: an,
                            __framer__loopEffectEnabled: !0,
                            __framer__loopPauseOffscreen: !0,
                            __framer__loopRepeatDelay: 0,
                            __framer__loopRepeatType: `mirror`,
                            __framer__loopTransition: qt,
                            __perspectiveFX: !1,
                            __smartComponentFX: !0,
                            __targetOpacity: 1,
                            animate: on,
                            background: {
                              alt: ``,
                              fit: `fit`,
                              intrinsicHeight: 1536,
                              intrinsicWidth: 1024,
                              pixelHeight: 1536,
                              pixelWidth: 1024,
                              positionX: `center`,
                              positionY: `center`,
                              src: `../../assets/images/oAm6wEPMYbo31e7g9SfKwtNI-5d899b.png`,
                              srcSet: `../../assets/images/oAm6wEPMYbo31e7g9SfKwtNI.png 682w,../../assets/images/oAm6wEPMYbo31e7g9SfKwtNI-5d899b.png 1024w`,
                            },
                            className: `framer-qnb83w`,
                            "data-framer-appear-id": `qnb83w`,
                            initial: rn,
                            layoutDependency: A,
                            layoutId: `AsKwna2T0`,
                            optimized: !0,
                            style: {
                              filter: `hue-rotate(199deg)`,
                              WebkitFilter: `hue-rotate(199deg)`,
                            },
                            ...Y(
                              {
                                tIZzR2rAO: {
                                  background: {
                                    alt: ``,
                                    fit: `fit`,
                                    intrinsicHeight: 1536,
                                    intrinsicWidth: 1024,
                                    loading: K((u?.y || 0) + 0 + ((u?.height || 400) - 0) - -100),
                                    pixelHeight: 1536,
                                    pixelWidth: 1024,
                                    positionX: `center`,
                                    positionY: `center`,
                                    sizes: `100px`,
                                    src: `../../assets/images/oAm6wEPMYbo31e7g9SfKwtNI-5d899b.png`,
                                    srcSet: `../../assets/images/oAm6wEPMYbo31e7g9SfKwtNI.png 682w,../../assets/images/oAm6wEPMYbo31e7g9SfKwtNI-5d899b.png 1024w`,
                                  },
                                },
                              },
                              b,
                              w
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
          `.framer-qTQOi.framer-cuntch, .framer-qTQOi .framer-cuntch { display: block; }`,
          `.framer-qTQOi.framer-qxfgjp { height: 400px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 650px; }`,
          `.framer-qTQOi .framer-qhwuvt { bottom: 0px; flex: none; height: 62px; overflow: visible; position: absolute; right: 0px; width: 187px; z-index: 1; }`,
          `.framer-qTQOi .framer-6wjr7c { flex: none; height: 26px; left: 0px; position: absolute; top: 0px; width: 26px; }`,
          `.framer-qTQOi .framer-1nz3mb8 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; left: 22px; overflow: visible; padding: 8px 16px 8px 16px; position: absolute; top: 22px; width: min-content; }`,
          `.framer-qTQOi .framer-ukr13b, .framer-qTQOi .framer-sppk9l { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-qTQOi .framer-j88qnp { aspect-ratio: 1 / 1; flex: none; height: auto; left: 0px; overflow: var(--overflow-clip-fallback, clip); position: absolute; top: 0px; width: 12px; }`,
          `.framer-qTQOi .framer-17cmfdw { flex: none; height: 9px; left: -4px; overflow: visible; position: absolute; top: -4px; width: 9px; z-index: 1; }`,
          `.framer-qTQOi .framer-1rez2wm { flex: none; height: 9px; overflow: visible; position: absolute; right: -4px; top: -4px; width: 9px; z-index: 1; }`,
          `.framer-qTQOi .framer-1a7rsgr { bottom: -4px; flex: none; height: 9px; overflow: visible; position: absolute; right: -4px; width: 9px; z-index: 1; }`,
          `.framer-qTQOi .framer-fq41wm { bottom: -4px; flex: none; height: 9px; left: -4px; overflow: visible; position: absolute; width: 9px; z-index: 1; }`,
          `.framer-qTQOi .framer-aqn29g { align-content: center; align-items: center; bottom: 16px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; justify-content: center; left: 16px; overflow: visible; padding: 0px; position: absolute; right: 16px; top: 16px; }`,
          `.framer-qTQOi .framer-8yv7jb { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 15px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 1; }`,
          `.framer-qTQOi .framer-t7gfpy { --framer-text-wrap-override: balance; flex: none; height: auto; position: relative; width: 100%; }`,
          `.framer-qTQOi .framer-1u2vpz4 { --framer-text-wrap-override: balance; flex: none; height: auto; max-width: 500px; position: relative; width: auto; }`,
          `.framer-qTQOi .framer-15x3opq { flex: 1 0 0px; height: 1px; overflow: visible; position: relative; width: 100%; }`,
          `.framer-qTQOi .framer-k8yur9 { bottom: 0px; flex: none; left: 0px; overflow: visible; position: absolute; right: 0px; top: 0px; }`,
          `.framer-qTQOi .framer-1d6e4rp { bottom: 0px; flex: none; left: 0px; overflow: var(--overflow-clip-fallback, clip); position: absolute; right: 0px; top: 0px; will-change: var(--framer-will-change-filter-override, filter); }`,
          `.framer-qTQOi .framer-1em6cio { flex: none; height: auto; left: 0px; position: absolute; top: -24px; white-space: pre; width: auto; }`,
          `.framer-qTQOi .framer-1orc7d8 { bottom: -28px; flex: none; height: auto; left: 0px; position: absolute; white-space: pre; width: auto; }`,
          `.framer-qTQOi .framer-3am0ye { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; min-height: 21px; min-width: 306px; overflow: visible; padding: 0px; position: absolute; right: 0px; top: -28px; width: min-content; }`,
          `.framer-qTQOi .framer-10dr3wp-container, .framer-qTQOi .framer-h15g0s, .framer-qTQOi .framer-1iyctn7 { aspect-ratio: 1 / 1; flex: none; height: auto; position: relative; width: 20px; }`,
          `.framer-qTQOi .framer-k49wrk { align-content: center; align-items: center; bottom: -28px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: absolute; right: 0px; width: min-content; }`,
          `.framer-qTQOi .framer-dnzx05 { flex: none; height: 150px; overflow: var(--overflow-clip-fallback, clip); position: absolute; right: -36px; top: -178px; width: 150px; will-change: var(--framer-will-change-filter-override, filter); z-index: 2; }`,
          `.framer-qTQOi .framer-qnb83w { bottom: -200px; flex: none; height: 100px; left: -40px; overflow: var(--overflow-clip-fallback, clip); position: absolute; width: 100px; will-change: var(--framer-will-change-filter-override, filter); z-index: 2; }`,
          `.framer-qTQOi.framer-v-jaw590 .framer-qhwuvt { bottom: unset; left: 6px; right: unset; top: 6px; }`,
          `.framer-qTQOi.framer-v-50kikk.framer-qxfgjp, .framer-qTQOi.framer-v-ckf5yg.framer-qxfgjp { overflow: visible; }`,
          `.framer-qTQOi.framer-v-50kikk .framer-qhwuvt { bottom: -68px; right: -188px; }`,
          `.framer-qTQOi.framer-v-50kikk .framer-j88qnp, .framer-qTQOi.framer-v-ckf5yg .framer-j88qnp { aspect-ratio: unset; bottom: 0px; height: unset; overflow: visible; right: 0px; width: unset; }`,
          `.framer-qTQOi.framer-v-50kikk .framer-1em6cio, .framer-qTQOi.framer-v-ckf5yg .framer-1em6cio { top: -28px; }`,
          `.framer-qTQOi.framer-v-ckf5yg .framer-qhwuvt { bottom: -120px; right: -124px; }`,
          `.framer-qTQOi.framer-v-ckf5yg .framer-aqn29g { gap: 17px; }`,
          `.framer-qTQOi.framer-v-ckf5yg .framer-8yv7jb, .framer-qTQOi.framer-v-ckf5yg .framer-sppk9l { order: 1; }`,
          `.framer-qTQOi.framer-v-ckf5yg .framer-15x3opq, .framer-qTQOi.framer-v-ckf5yg .framer-10dr3wp-container { order: 0; }`,
          `.framer-qTQOi.framer-v-ckf5yg .framer-3am0ye { min-height: unset; min-width: unset; }`,
          ...Re,
          ...ze,
          `.framer-qTQOi[data-border="true"]::after, .framer-qTQOi [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-qTQOi`
      )),
      (X.displayName = `Mobile`),
      (X.defaultProps = { height: 400, width: 650 }),
      w(X, {
        variant: {
          options: [`SAgcoQ701`, `Yf6ZnNeNO`, `qzT631CSj`, `tIZzR2rAO`],
          optionTitles: [`1`, `2`, `3`, `5`],
          title: `Variant`,
          type: H.Enum,
        },
        BTLihrKAK: { defaultValue: !0, title: `Name tag visible`, type: H.Boolean },
        onBTLihrKAKChange: { changes: `BTLihrKAK`, type: H.ChangeHandler },
      }),
      A(
        X,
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
          ...Bt,
          ...Vt,
          ...Ht,
          ...D(Be),
          ...D(Ve),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }),
  pn,
  mn,
  hn,
  gn,
  _n = e(() => {
    (p(),
      T(),
      n(),
      (pn = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 7.5 15 L 0 7.5 M 0 7.5 L 7.5 0 M 0 7.5 L 18 7.5" fill="transparent" height="15px" id="h9QyEvAto" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" stroke="var(--szd5nr, black)" transform="translate(3 4.5)" width="18px"/></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`),
      (mn = l((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n ? c(_.div, { ...a, layoutId: r, ref: t }) : c(`div`, { ...a, ref: t });
      })),
      (hn = ({ height: e, id: t, stroke: n, width: r, ...i }) => ({
        ...i,
        YmfIrZ3Ez: n ?? i.YmfIrZ3Ez ?? `rgb(0, 0, 0)`,
      })),
      (gn = me(
        l(function (e, t) {
          let { style: n, className: r, layoutId: i, variant: a, YmfIrZ3Ez: o, ...s } = hn(e);
          return c(mn, {
            ...s,
            className: z(`framer-jiTU8`, r),
            layoutId: i,
            ref: t,
            style: { "--szd5nr": o, ...n },
          });
        }),
        [
          `.framer-jiTU8 { -webkit-mask: ${pn}; aspect-ratio: 1; background-color: var(--szd5nr); mask: ${pn}; width: 24px; }`,
        ],
        `framer-jiTU8`
      )),
      (gn.displayName = `Arrow Left`),
      w(gn, {
        YmfIrZ3Ez: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Stroke`, type: H.Color },
      }));
  }),
  vn,
  yn,
  bn,
  xn,
  Sn = e(() => {
    (p(),
      T(),
      n(),
      (vn = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 10.5 0 L 18 7.5 M 18 7.5 L 10.5 15 M 18 7.5 L 0 7.5" fill="transparent" height="15px" id="TGjkXRBCK" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" stroke="var(--szd5nr, black)" transform="translate(3 4.5)" width="18px"/></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`),
      (yn = l((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n ? c(_.div, { ...a, layoutId: r, ref: t }) : c(`div`, { ...a, ref: t });
      })),
      (bn = ({ height: e, id: t, stroke: n, width: r, ...i }) => ({
        ...i,
        YmfIrZ3Ez: n ?? i.YmfIrZ3Ez ?? `rgb(0, 0, 0)`,
      })),
      (xn = me(
        l(function (e, t) {
          let { style: n, className: r, layoutId: i, variant: a, YmfIrZ3Ez: o, ...s } = bn(e);
          return c(yn, {
            ...s,
            className: z(`framer-vn1v7`, r),
            layoutId: i,
            ref: t,
            style: { "--szd5nr": o, ...n },
          });
        }),
        [
          `.framer-vn1v7 { -webkit-mask: ${vn}; aspect-ratio: 1; background-color: var(--szd5nr); mask: ${vn}; width: 24px; }`,
        ],
        `framer-vn1v7`
      )),
      (xn.displayName = `Arrow Right`),
      w(xn, {
        YmfIrZ3Ez: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Stroke`, type: H.Color },
      }));
  });
function Cn(e) {
  let {
      trackColor: n,
      fillColor: a,
      fillWidthPercent: o,
      trackHeight: s,
      fillHeight: l,
      duration: u,
      direction: d,
      replay: p,
      trigger: m,
      style: h,
    } = e,
    y = g(),
    b = v(),
    x = ie(),
    S = r(!1),
    ee = r(!1),
    C = t(() => Math.min(100, Math.max(0, o)), [o]),
    te = t(() => Math.max(1, s, l), [s, l]);
  return (
    i(() => {
      if (x || b) {
        (y.stop(), y.set({ width: `${C}%` }));
        return;
      }
      if (!ee.current) {
        if ((y.stop(), (ee.current = !0), p)) {
          y.start({
            width: [`0%`, `${C}%`],
            transition: { duration: u, ease: `linear`, repeat: 1 / 0, repeatType: `loop` },
          });
          return;
        }
        S.current ||
          ((S.current = !0),
          y.start({ width: `${C}%`, transition: { duration: u, ease: `easeInOut` } }));
      }
    }, [C, y, u, x, b, p, m]),
    f(`div`, {
      style: { position: `relative`, width: `100%`, height: te, minHeight: te, ...h },
      children: [
        c(`div`, {
          style: {
            position: `absolute`,
            left: 0,
            top: `50%`,
            transform: `translateY(-50%)`,
            width: `100%`,
            height: s,
            background: n,
          },
        }),
        c(_.div, {
          "aria-hidden": !0,
          initial: { width: `0%` },
          animate: y,
          style: {
            position: `absolute`,
            left: d === `left-to-right` ? 0 : void 0,
            right: d === `right-to-left` ? 0 : void 0,
            top: `50%`,
            transform: `translateY(-50%)`,
            width: `0%`,
            height: l,
            background: a,
            willChange: `width`,
          },
        }),
      ],
    })
  );
}
var wn = e(() => {
    (p(),
      n(),
      T(),
      S(),
      w(Cn, {
        trackColor: { type: H.Color, title: `Track Color`, defaultValue: `rgba(26,26,26,0.1)` },
        fillColor: { type: H.Color, title: `Fill Color`, defaultValue: `rgb(26,26,26)` },
        fillWidthPercent: {
          type: H.Number,
          title: `Fill Width`,
          defaultValue: 100,
          min: 0,
          max: 100,
          step: 1,
          unit: `%`,
        },
        trackHeight: {
          type: H.Number,
          title: `Track H`,
          defaultValue: 1,
          min: 1,
          max: 40,
          step: 1,
          unit: `px`,
        },
        fillHeight: {
          type: H.Number,
          title: `Fill H`,
          defaultValue: 15,
          min: 1,
          max: 120,
          step: 1,
          unit: `px`,
        },
        duration: {
          type: H.Number,
          title: `Duration`,
          defaultValue: 3,
          min: 1,
          max: 10,
          step: 0.1,
          unit: `s`,
        },
        direction: {
          type: H.Enum,
          title: `Direction`,
          defaultValue: `left-to-right`,
          options: [`left-to-right`, `right-to-left`],
          optionTitles: [`Left → Right`, `Right → Left`],
        },
        replay: {
          type: H.Boolean,
          title: `Replay`,
          defaultValue: !1,
          enabledTitle: `On`,
          disabledTitle: `Off`,
        },
        trigger: {
          type: H.Enum,
          title: `Trigger`,
          defaultValue: `onInView`,
          options: [`onMount`, `onAppear`, `onInView`],
          optionTitles: [`On Mount`, `On Appear`, `On In View`],
        },
      }));
  }),
  Tn,
  En,
  Dn,
  On = e(() => {
    (T(),
      C.loadFonts([
        `CUSTOMV2;PP Neue Montreal Medium`,
        `CUSTOMV2;PP Neue Montreal Bold`,
        `CUSTOMV2;PP Neue Montreal SemiBold italic`,
        `CUSTOMV2;PP Neue Montreal Italic`,
      ]),
      (Tn = [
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
            {
              cssFamilyName: `PP Neue Montreal Bold`,
              source: `custom`,
              style: `normal`,
              uiFamilyName: `PP Neue Montreal`,
              url: `../../assets/fonts/wa1QQCb6cXOn2xBXS059rEsCfsc.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `PP Neue Montreal SemiBold italic`,
              source: `custom`,
              style: `italic`,
              uiFamilyName: `PP Neue Montreal`,
              url: `../../assets/fonts/CTQIqyo8XNfXYVfDTiTmbULZs.woff2`,
              weight: `600`,
            },
            {
              cssFamilyName: `PP Neue Montreal Italic`,
              source: `custom`,
              style: `italic`,
              uiFamilyName: `PP Neue Montreal`,
              url: `../../assets/fonts/CnGvKXkXJFhnnbpqfxZ8IE1CrU.woff2`,
              weight: `400`,
            },
          ],
        },
      ]),
      (En = [
        `.framer-wb1hp .framer-styles-preset-bo64jg:not(.rich-text-wrapper), .framer-wb1hp .framer-styles-preset-bo64jg.rich-text-wrapper p { --framer-font-family: "PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif; --framer-font-family-bold: "PP Neue Montreal Bold", "PP Neue Montreal Bold Placeholder", sans-serif; --framer-font-family-bold-italic: "PP Neue Montreal SemiBold italic", "PP Neue Montreal SemiBold italic Placeholder", sans-serif; --framer-font-family-italic: "PP Neue Montreal Italic", "PP Neue Montreal Italic Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 28px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 600; --framer-font-weight-italic: 400; --framer-letter-spacing: 0em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, #000000); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1199px) and (min-width: 810px) { .framer-wb1hp .framer-styles-preset-bo64jg:not(.rich-text-wrapper), .framer-wb1hp .framer-styles-preset-bo64jg.rich-text-wrapper p { --framer-font-family: "PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif; --framer-font-family-bold: "PP Neue Montreal Bold", "PP Neue Montreal Bold Placeholder", sans-serif; --framer-font-family-bold-italic: "PP Neue Montreal SemiBold italic", "PP Neue Montreal SemiBold italic Placeholder", sans-serif; --framer-font-family-italic: "PP Neue Montreal Italic", "PP Neue Montreal Italic Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 24px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 600; --framer-font-weight-italic: 400; --framer-letter-spacing: 0em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, #000000); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-wb1hp .framer-styles-preset-bo64jg:not(.rich-text-wrapper), .framer-wb1hp .framer-styles-preset-bo64jg.rich-text-wrapper p { --framer-font-family: "PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif; --framer-font-family-bold: "PP Neue Montreal Bold", "PP Neue Montreal Bold Placeholder", sans-serif; --framer-font-family-bold-italic: "PP Neue Montreal SemiBold italic", "PP Neue Montreal SemiBold italic Placeholder", sans-serif; --framer-font-family-italic: "PP Neue Montreal Italic", "PP Neue Montreal Italic Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 24px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 600; --framer-font-weight-italic: 400; --framer-letter-spacing: 0em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, #000000); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (Dn = `framer-wb1hp`));
  });
function Z(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var kn,
  An,
  jn,
  Mn,
  Nn,
  Pn,
  Fn,
  In,
  Ln,
  Rn,
  zn,
  Bn,
  Vn,
  Q,
  Hn = e(() => {
    (p(),
      T(),
      S(),
      n(),
      _n(),
      Sn(),
      wn(),
      Ie(),
      Se(),
      De(),
      On(),
      (kn = E(gn)),
      (An = E(xn)),
      (jn = E(Cn)),
      (Mn = [`NHWET5FGi`, `IBhUgPjMx`, `ikznm0yLh`]),
      (Nn = `framer-6pttY`),
      (Pn = {
        IBhUgPjMx: `framer-v-hgrrh2`,
        ikznm0yLh: `framer-v-jvwbu7`,
        NHWET5FGi: `framer-v-n0pq8i`,
      }),
      (Fn = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (In = {
        effect: { opacity: 0.001, rotate: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 20 },
        tokenization: `line`,
        transition: { damping: 60, delay: 0.1, mass: 1, stiffness: 400, type: `spring` },
        trigger: `onInView`,
        type: `appear`,
      }),
      (Ln = ({ value: e, children: n }) => {
        let r = d(b),
          i = e ?? r.transition,
          a = t(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return c(b.Provider, { value: a, children: n });
      }),
      (Rn = { 1: `NHWET5FGi`, 2: `IBhUgPjMx`, 3: `ikznm0yLh` }),
      (zn = _.create(a)),
      (Bn = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Rn[r.variant] ?? r.variant ?? `NHWET5FGi`,
      })),
      (Vn = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Q = me(
        l(function (e, t) {
          let n = r(null),
            i = t ?? n,
            o = h(),
            { activeLocale: s, setLocale: l } = ne(),
            u = ce(),
            { style: d, className: p, layoutId: m, variant: g, ...v } = Bn(e),
            {
              baseVariant: y,
              classNames: b,
              clearLoadingGesture: S,
              gestureHandlers: ee,
              gestureVariant: C,
              isLoading: te,
              setGestureState: w,
              setVariant: T,
              variants: E,
            } = de({
              cycleOrder: Mn,
              defaultVariant: `NHWET5FGi`,
              ref: i,
              variant: g,
              variantClassNames: Pn,
            }),
            D = Vn(e, E),
            { activeVariantCallback: k, delay: A } = V(y),
            j = k(async (...e) => {
              await A(() => T(`IBhUgPjMx`, !0), 3e3);
            }),
            M = k(async (...e) => {
              await A(() => T(`ikznm0yLh`, !0), 3e3);
            }),
            N = k(async (...e) => {
              await A(() => T(`NHWET5FGi`, !0), 3e3);
            }),
            P = k(async (...e) => {
              T(`NHWET5FGi`);
            }),
            F = k(async (...e) => {
              T(`IBhUgPjMx`);
            }),
            I = k(async (...e) => {
              T(`ikznm0yLh`);
            });
          se(y, { default: j, IBhUgPjMx: M, ikznm0yLh: N });
          let re = z(Nn, Dn, Fe, xe, Ae),
            R = () => ![`IBhUgPjMx`, `ikznm0yLh`].includes(y),
            ie = () => y === `IBhUgPjMx`,
            B = () => y === `ikznm0yLh`;
          return c(x, {
            id: m ?? o,
            children: c(zn, {
              animate: E,
              initial: !1,
              children: c(Ln, {
                value: Fn,
                children: f(_.div, {
                  ...v,
                  ...ee,
                  className: z(re, `framer-n0pq8i`, p, b),
                  "data-framer-name": `1`,
                  "data-highlight": !0,
                  layoutDependency: D,
                  layoutId: `NHWET5FGi`,
                  ref: i,
                  style: { ...d },
                  ...Z(
                    {
                      IBhUgPjMx: { "data-framer-name": `2` },
                      ikznm0yLh: { "data-framer-name": `3` },
                    },
                    y,
                    C
                  ),
                  children: [
                    f(_.div, {
                      className: `framer-15vaejw`,
                      "data-border": !0,
                      "data-framer-name": `Testimonial card`,
                      layoutDependency: D,
                      layoutId: `HZ1JOvBZt`,
                      style: {
                        "--border-bottom-width": `1px`,
                        "--border-color": `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                        "--border-left-width": `1px`,
                        "--border-right-width": `1px`,
                        "--border-style": `solid`,
                        "--border-top-width": `1px`,
                        backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                      },
                      children: [
                        R() &&
                          c(O, {
                            __fromCanvasComponent: !0,
                            children: c(a, {
                              children: c(_.p, {
                                className: `framer-styles-preset-bo64jg`,
                                "data-styles-preset": `zGj5ubYVY`,
                                dir: `auto`,
                                children: `"Working with David was effortless. He has a strong ability to take complex product problems, ask the right questions, and turn them into experiences that feel simple and intuitive."`,
                              }),
                            }),
                            className: `framer-1pwaikz`,
                            "data-framer-name": `Testimonial 1`,
                            effect: In,
                            fonts: [`Inter`],
                            layoutDependency: D,
                            layoutId: `MQvKG3N7x`,
                            style: {
                              "--framer-link-text-color": `rgb(0, 153, 255)`,
                              "--framer-link-text-decoration": `underline`,
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        ie() &&
                          c(O, {
                            __fromCanvasComponent: !0,
                            children: c(a, {
                              children: c(_.p, {
                                className: `framer-styles-preset-bo64jg`,
                                "data-styles-preset": `zGj5ubYVY`,
                                dir: `auto`,
                                children: `“David doesn’t just make things look good - he thinks deeply about why we’re building something in the first place. He consistently challenged assumptions and helped us make better product decisions.”`,
                              }),
                            }),
                            className: `framer-u1rvwo`,
                            "data-framer-name": `Testimoinal 2`,
                            effect: In,
                            fonts: [`Inter`],
                            layoutDependency: D,
                            layoutId: `L0OpvkD0H`,
                            style: {
                              "--framer-link-text-color": `rgb(0, 153, 255)`,
                              "--framer-link-text-decoration": `underline`,
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        B() &&
                          c(O, {
                            __fromCanvasComponent: !0,
                            children: c(a, {
                              children: c(_.p, {
                                className: `framer-styles-preset-bo64jg`,
                                "data-styles-preset": `zGj5ubYVY`,
                                dir: `auto`,
                                children: `“What stood out was how well David collaborated across product, engineering, and business teams. He could navigate constraints without losing sight of the user experience and always brought clarity to the team.”`,
                              }),
                            }),
                            className: `framer-1p6aym8`,
                            "data-framer-name": `Testimoinal 3`,
                            effect: In,
                            fonts: [`Inter`],
                            layoutDependency: D,
                            layoutId: `PkWiHnMxS`,
                            style: {
                              "--framer-link-text-color": `rgb(0, 153, 255)`,
                              "--framer-link-text-decoration": `underline`,
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        f(_.div, {
                          className: `framer-ymuczg`,
                          "data-framer-name": `Author 1`,
                          layoutDependency: D,
                          layoutId: `sPQN3UeVD`,
                          children: [
                            c(U, {
                              background: {
                                alt: `Author image`,
                                fit: `fill`,
                                loading: K(
                                  (u?.y || 0) +
                                    0 +
                                    (((u?.height || 575) -
                                      0 -
                                      (Math.max(0, ((u?.height || 575) - 0 - 280) / 1) * 1 +
                                        240 +
                                        40)) /
                                      2 +
                                      0 +
                                      0) +
                                    24 +
                                    (182 +
                                      ((Math.max(0, ((u?.height || 575) - 0 - 280) / 1) * 1 -
                                        48 -
                                        396) /
                                        1) *
                                        1) +
                                    83
                                ),
                                pixelHeight: 1200,
                                pixelWidth: 800,
                                sizes: `48px`,
                                src: `../../assets/images/0igUSIkDwOquXcWtIBmuwwuNMU0.png`,
                              },
                              className: `framer-11hjiq1`,
                              layoutDependency: D,
                              layoutId: `Mu1JHpCJ6`,
                              ...Z(
                                {
                                  IBhUgPjMx: {
                                    background: {
                                      alt: `Author image`,
                                      fit: `fill`,
                                      intrinsicHeight: 1326,
                                      intrinsicWidth: 1336,
                                      loading: K(
                                        (u?.y || 0) +
                                          0 +
                                          (((u?.height || 575) -
                                            0 -
                                            (Math.max(0, ((u?.height || 575) - 0 - 280) / 1) * 1 +
                                              240 +
                                              40)) /
                                            2 +
                                            0 +
                                            0) +
                                          24 +
                                          (182 +
                                            ((Math.max(0, ((u?.height || 575) - 0 - 280) / 1) * 1 -
                                              48 -
                                              396) /
                                              1) *
                                              1) +
                                          83
                                      ),
                                      pixelHeight: 1326,
                                      pixelWidth: 1336,
                                      sizes: `48px`,
                                      src: `https://framerusercontent.com/images/d0zvj2YvdELpeZpFNFA2RlDfWBw.png?width=1336&height=1326`,
                                      srcSet: `https://framerusercontent.com/images/d0zvj2YvdELpeZpFNFA2RlDfWBw.png?scale-down-to=512&width=1336&height=1326 512w,https://framerusercontent.com/images/d0zvj2YvdELpeZpFNFA2RlDfWBw.png?scale-down-to=1024&width=1336&height=1326 1024w,https://framerusercontent.com/images/d0zvj2YvdELpeZpFNFA2RlDfWBw.png?width=1336&height=1326 1336w`,
                                    },
                                  },
                                  ikznm0yLh: {
                                    background: {
                                      alt: `Author image`,
                                      fit: `fill`,
                                      intrinsicHeight: 1200,
                                      intrinsicWidth: 900,
                                      loading: K(
                                        (u?.y || 0) +
                                          0 +
                                          (((u?.height || 575) -
                                            0 -
                                            (Math.max(0, ((u?.height || 575) - 0 - 280) / 1) * 1 +
                                              240 +
                                              40)) /
                                            2 +
                                            0 +
                                            0) +
                                          24 +
                                          (182 +
                                            ((Math.max(0, ((u?.height || 575) - 0 - 280) / 1) * 1 -
                                              48 -
                                              396) /
                                              1) *
                                              1) +
                                          83
                                      ),
                                      pixelHeight: 1200,
                                      pixelWidth: 900,
                                      sizes: `48px`,
                                      src: `https://framerusercontent.com/images/c6diH566FsvDB0e9mRk2tK36I.png?width=900&height=1200`,
                                      srcSet: `https://framerusercontent.com/images/c6diH566FsvDB0e9mRk2tK36I.png?scale-down-to=1024&width=900&height=1200 768w,https://framerusercontent.com/images/c6diH566FsvDB0e9mRk2tK36I.png?width=900&height=1200 900w`,
                                    },
                                  },
                                },
                                y,
                                C
                              ),
                            }),
                            f(_.div, {
                              className: `framer-xx6e8r`,
                              "data-framer-name": `Text`,
                              layoutDependency: D,
                              layoutId: `bXuCn0Tiq`,
                              children: [
                                c(O, {
                                  __fromCanvasComponent: !0,
                                  children: c(a, {
                                    children: c(_.p, {
                                      className: `framer-styles-preset-1hmofw0`,
                                      "data-styles-preset": `Lh9Z81LJz`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0)))`,
                                      },
                                      children: `Michael Chen`,
                                    }),
                                  }),
                                  className: `framer-18bem3u`,
                                  fonts: [`Inter`],
                                  layoutDependency: D,
                                  layoutId: `tfx_jHV3C`,
                                  style: {
                                    "--extracted-r6o4lv": `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                    "--framer-link-text-color": `rgb(0, 153, 255)`,
                                    "--framer-link-text-decoration": `underline`,
                                  },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                  ...Z(
                                    {
                                      IBhUgPjMx: {
                                        children: c(a, {
                                          children: c(_.p, {
                                            className: `framer-styles-preset-1hmofw0`,
                                            "data-styles-preset": `Lh9Z81LJz`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0)))`,
                                            },
                                            children: `Sarah Williams`,
                                          }),
                                        }),
                                      },
                                      ikznm0yLh: {
                                        children: c(a, {
                                          children: c(_.p, {
                                            className: `framer-styles-preset-1hmofw0`,
                                            "data-styles-preset": `Lh9Z81LJz`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0)))`,
                                            },
                                            children: `Daniel Park`,
                                          }),
                                        }),
                                      },
                                    },
                                    y,
                                    C
                                  ),
                                }),
                                c(O, {
                                  __fromCanvasComponent: !0,
                                  children: c(a, {
                                    children: c(_.p, {
                                      className: `framer-styles-preset-1qbs4qm`,
                                      "data-styles-preset": `sKHwX187d`,
                                      dir: `auto`,
                                      children: `Senior Product Manager, Finova`,
                                    }),
                                  }),
                                  className: `framer-ornkb8`,
                                  fonts: [`Inter`],
                                  layoutDependency: D,
                                  layoutId: `jo_uWPv15`,
                                  style: {
                                    "--framer-link-text-color": `rgb(0, 153, 255)`,
                                    "--framer-link-text-decoration": `underline`,
                                  },
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                  ...Z(
                                    {
                                      IBhUgPjMx: {
                                        children: c(a, {
                                          children: c(_.p, {
                                            className: `framer-styles-preset-1qbs4qm`,
                                            "data-styles-preset": `sKHwX187d`,
                                            dir: `auto`,
                                            children: `Product Lead, Northstar`,
                                          }),
                                        }),
                                      },
                                      ikznm0yLh: {
                                        children: c(a, {
                                          children: c(_.p, {
                                            className: `framer-styles-preset-1qbs4qm`,
                                            "data-styles-preset": `sKHwX187d`,
                                            dir: `auto`,
                                            children: `Engineering Manager, Vertex`,
                                          }),
                                        }),
                                      },
                                    },
                                    y,
                                    C
                                  ),
                                }),
                              ],
                            }),
                          ],
                        }),
                        c(_.div, {
                          className: `framer-1qtal7`,
                          "data-border": !0,
                          "data-framer-name": `Corner rectangle`,
                          layoutDependency: D,
                          layoutId: `eLonuJ3sl`,
                          style: {
                            "--border-bottom-width": `1.3px`,
                            "--border-color": `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                            "--border-left-width": `1.3px`,
                            "--border-right-width": `1.3px`,
                            "--border-style": `solid`,
                            "--border-top-width": `1.3px`,
                            backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                          },
                        }),
                        c(_.div, {
                          className: `framer-1wm5x0j`,
                          "data-border": !0,
                          "data-framer-name": `Corner rectangle`,
                          layoutDependency: D,
                          layoutId: `WbEnD6XCm`,
                          style: {
                            "--border-bottom-width": `1.3px`,
                            "--border-color": `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                            "--border-left-width": `1.3px`,
                            "--border-right-width": `1.3px`,
                            "--border-style": `solid`,
                            "--border-top-width": `1.3px`,
                            backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                          },
                        }),
                        c(_.div, {
                          className: `framer-1rzudo7`,
                          "data-border": !0,
                          "data-framer-name": `Corner rectangle`,
                          layoutDependency: D,
                          layoutId: `LIu_1vTeL`,
                          style: {
                            "--border-bottom-width": `1.3px`,
                            "--border-color": `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                            "--border-left-width": `1.3px`,
                            "--border-right-width": `1.3px`,
                            "--border-style": `solid`,
                            "--border-top-width": `1.3px`,
                            backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                          },
                        }),
                        c(_.div, {
                          className: `framer-hfaap4`,
                          "data-border": !0,
                          "data-framer-name": `Corner rectangle`,
                          layoutDependency: D,
                          layoutId: `TYGdy_cTn`,
                          style: {
                            "--border-bottom-width": `1.3px`,
                            "--border-color": `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                            "--border-left-width": `1.3px`,
                            "--border-right-width": `1.3px`,
                            "--border-style": `solid`,
                            "--border-top-width": `1.3px`,
                            backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                          },
                        }),
                      ],
                    }),
                    f(_.div, {
                      className: `framer-jvuzse`,
                      "data-framer-name": `Progressive bar`,
                      layoutDependency: D,
                      layoutId: `mZLuBBjY0`,
                      children: [
                        f(_.div, {
                          className: `framer-1gkxuje`,
                          "data-framer-name": `Number + icon`,
                          layoutDependency: D,
                          layoutId: `xWhUAnuro`,
                          children: [
                            c(O, {
                              __fromCanvasComponent: !0,
                              children: c(a, {
                                children: f(_.p, {
                                  className: `framer-styles-preset-39n0yg`,
                                  "data-styles-preset": `sOCr7f6uI`,
                                  dir: `auto`,
                                  children: [
                                    c(_.span, {
                                      style: {
                                        "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0)))`,
                                      },
                                      children: `01`,
                                    }),
                                    ` / `,
                                    c(_.span, {
                                      style: {
                                        "--framer-text-color": `var(--extracted-3sq8v0, var(--token-480bf9ad-c548-4552-8157-da19a51f7fce, rgba(6, 6, 6, 0.6)))`,
                                      },
                                      children: `03`,
                                    }),
                                  ],
                                }),
                              }),
                              className: `framer-bgvrbj`,
                              fonts: [`Inter`],
                              layoutDependency: D,
                              layoutId: `NjjSLOTyp`,
                              style: {
                                "--extracted-1w3ko1f": `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                "--extracted-3sq8v0": `var(--token-480bf9ad-c548-4552-8157-da19a51f7fce, rgba(6, 6, 6, 0.6))`,
                                "--framer-link-text-color": `rgb(0, 153, 255)`,
                                "--framer-link-text-decoration": `underline`,
                              },
                              variants: {
                                IBhUgPjMx: {
                                  "--extracted-1w3ko1f": `var(--token-480bf9ad-c548-4552-8157-da19a51f7fce, rgba(6, 6, 6, 0.6))`,
                                  "--extracted-r6o4lv": `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                },
                                ikznm0yLh: {
                                  "--extracted-1w3ko1f": `var(--token-480bf9ad-c548-4552-8157-da19a51f7fce, rgba(6, 6, 6, 0.6))`,
                                  "--extracted-r6o4lv": `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                },
                              },
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                              ...Z(
                                {
                                  IBhUgPjMx: {
                                    children: c(a, {
                                      children: f(_.p, {
                                        className: `framer-styles-preset-39n0yg`,
                                        "data-styles-preset": `sOCr7f6uI`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0)))`,
                                        },
                                        children: [
                                          `02 / `,
                                          c(_.span, {
                                            style: {
                                              "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-480bf9ad-c548-4552-8157-da19a51f7fce, rgba(6, 6, 6, 0.6)))`,
                                            },
                                            children: `03`,
                                          }),
                                        ],
                                      }),
                                    }),
                                  },
                                  ikznm0yLh: {
                                    children: c(a, {
                                      children: f(_.p, {
                                        className: `framer-styles-preset-39n0yg`,
                                        "data-styles-preset": `sOCr7f6uI`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-color": `var(--extracted-r6o4lv, var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0)))`,
                                        },
                                        children: [
                                          `03 / `,
                                          c(_.span, {
                                            style: {
                                              "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-480bf9ad-c548-4552-8157-da19a51f7fce, rgba(6, 6, 6, 0.6)))`,
                                            },
                                            children: `03`,
                                          }),
                                        ],
                                      }),
                                    }),
                                  },
                                },
                                y,
                                C
                              ),
                            }),
                            f(_.div, {
                              className: `framer-1x8q7c4`,
                              "data-framer-name": `Arrow icon container`,
                              layoutDependency: D,
                              layoutId: `XxEveIrVB`,
                              children: [
                                c(_.div, {
                                  className: `framer-1v6ocmr`,
                                  "data-framer-name": `Icon container`,
                                  layoutDependency: D,
                                  layoutId: `bromTtA90`,
                                  ...Z(
                                    {
                                      IBhUgPjMx: { "data-highlight": !0, onTap: P },
                                      ikznm0yLh: { "data-highlight": !0, onTap: F },
                                    },
                                    y,
                                    C
                                  ),
                                  children: c(gn, {
                                    animated: !0,
                                    className: `framer-w1lmv7`,
                                    layoutDependency: D,
                                    layoutId: `a_6RKnIcF`,
                                    style: {
                                      "--szd5nr": `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                    },
                                  }),
                                }),
                                c(_.div, {
                                  className: `framer-1f0llxj`,
                                  "data-framer-name": `Icon container`,
                                  "data-highlight": !0,
                                  layoutDependency: D,
                                  layoutId: `T1rt2uLm0`,
                                  onTap: F,
                                  ...Z({ IBhUgPjMx: { onTap: I }, ikznm0yLh: { onTap: P } }, y, C),
                                  children: c(xn, {
                                    animated: !0,
                                    className: `framer-10i6ka7`,
                                    layoutDependency: D,
                                    layoutId: `w4cFkgfpk`,
                                    style: {
                                      "--szd5nr": `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                    },
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        R() &&
                          c(L, {
                            children: c(fe, {
                              className: `framer-ilwpqm-container`,
                              "data-framer-name": `Divider 1`,
                              isModuleExternal: !0,
                              layoutDependency: D,
                              layoutId: `mIv2C6RhS-container`,
                              name: `Divider 1`,
                              nodeId: `mIv2C6RhS`,
                              rendersWithMotion: !0,
                              scopeId: `kCUBz843D`,
                              children: c(Cn, {
                                direction: `left-to-right`,
                                duration: 3,
                                fillColor: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                fillHeight: 2,
                                fillWidthPercent: 100,
                                height: `100%`,
                                id: `mIv2C6RhS`,
                                layoutId: `mIv2C6RhS`,
                                name: `Divider 1`,
                                replay: !0,
                                style: { width: `100%` },
                                trackColor: `var(--token-561b5d75-ae0f-4302-a791-a2d3872e2c95, rgba(0, 0, 0, 0.1))`,
                                trackHeight: 2,
                                trigger: `onInView`,
                                width: `100%`,
                              }),
                            }),
                          }),
                        ie() &&
                          c(L, {
                            children: c(fe, {
                              className: `framer-17wbyxd-container`,
                              "data-framer-name": `Divider 2`,
                              isModuleExternal: !0,
                              layoutDependency: D,
                              layoutId: `SiFnwnyt4-container`,
                              name: `Divider 2`,
                              nodeId: `SiFnwnyt4`,
                              rendersWithMotion: !0,
                              scopeId: `kCUBz843D`,
                              children: c(Cn, {
                                direction: `left-to-right`,
                                duration: 3,
                                fillColor: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                fillHeight: 2,
                                fillWidthPercent: 100,
                                height: `100%`,
                                id: `SiFnwnyt4`,
                                layoutId: `SiFnwnyt4`,
                                name: `Divider 2`,
                                replay: !0,
                                style: { width: `100%` },
                                trackColor: `var(--token-561b5d75-ae0f-4302-a791-a2d3872e2c95, rgba(0, 0, 0, 0.1))`,
                                trackHeight: 2,
                                trigger: `onInView`,
                                width: `100%`,
                              }),
                            }),
                          }),
                        B() &&
                          c(L, {
                            children: c(fe, {
                              className: `framer-14fgfqi-container`,
                              "data-framer-name": `Divider 3`,
                              isModuleExternal: !0,
                              layoutDependency: D,
                              layoutId: `m70_sZnYU-container`,
                              name: `Divider 3`,
                              nodeId: `m70_sZnYU`,
                              rendersWithMotion: !0,
                              scopeId: `kCUBz843D`,
                              children: c(Cn, {
                                direction: `left-to-right`,
                                duration: 3,
                                fillColor: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                fillHeight: 2,
                                fillWidthPercent: 100,
                                height: `100%`,
                                id: `m70_sZnYU`,
                                layoutId: `m70_sZnYU`,
                                name: `Divider 3`,
                                replay: !0,
                                style: { width: `100%` },
                                trackColor: `var(--token-561b5d75-ae0f-4302-a791-a2d3872e2c95, rgba(0, 0, 0, 0.1))`,
                                trackHeight: 2,
                                trigger: `onInView`,
                                width: `100%`,
                              }),
                            }),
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
          `.framer-6pttY.framer-ly5o1v, .framer-6pttY .framer-ly5o1v { display: block; }`,
          `.framer-6pttY.framer-n0pq8i { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: 575px; justify-content: center; max-width: 500px; overflow: visible; padding: 0px; position: relative; width: 500px; }`,
          `.framer-6pttY .framer-15vaejw { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; height: 1px; justify-content: space-between; overflow: visible; padding: 24px; position: relative; width: 100%; }`,
          `.framer-6pttY .framer-1pwaikz { --framer-text-wrap-override: none; flex: none; height: auto; position: relative; width: 100%; }`,
          `.framer-6pttY .framer-u1rvwo, .framer-6pttY .framer-1p6aym8, .framer-6pttY .framer-18bem3u, .framer-6pttY .framer-ornkb8 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
          `.framer-6pttY .framer-ymuczg { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
          `.framer-6pttY .framer-11hjiq1 { aspect-ratio: 1 / 1; flex: none; height: auto; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 48px; will-change: var(--framer-will-change-filter-override, filter); }`,
          `.framer-6pttY .framer-xx6e8r { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; }`,
          `.framer-6pttY .framer-1qtal7 { flex: none; gap: 10px; height: 9px; left: -4px; overflow: visible; position: absolute; top: -4px; width: 9px; z-index: 1; }`,
          `.framer-6pttY .framer-1wm5x0j { bottom: -4px; flex: none; height: 9px; left: -4px; overflow: visible; position: absolute; width: 9px; z-index: 1; }`,
          `.framer-6pttY .framer-1rzudo7 { flex: none; gap: 10px; height: 9px; overflow: visible; position: absolute; right: -4px; top: -4px; width: 9px; z-index: 1; }`,
          `.framer-6pttY .framer-hfaap4 { bottom: -4px; flex: none; gap: 10px; height: 9px; overflow: visible; position: absolute; right: -4px; width: 9px; z-index: 1; }`,
          `.framer-6pttY .framer-jvuzse { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
          `.framer-6pttY .framer-1gkxuje { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
          `.framer-6pttY .framer-bgvrbj { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
          `.framer-6pttY .framer-1x8q7c4 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }`,
          `.framer-6pttY .framer-1v6ocmr { align-content: center; align-items: center; aspect-ratio: 1 / 1; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: auto; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 24px; }`,
          `.framer-6pttY .framer-w1lmv7, .framer-6pttY .framer-10i6ka7 { aspect-ratio: 1 / 1; flex: 1 0 0px; height: auto; position: relative; width: 1px; }`,
          `.framer-6pttY .framer-1f0llxj { align-content: center; align-items: center; aspect-ratio: 1 / 1; cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: auto; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 24px; }`,
          `.framer-6pttY .framer-ilwpqm-container, .framer-6pttY .framer-17wbyxd-container, .framer-6pttY .framer-14fgfqi-container { flex: none; height: auto; position: relative; width: 100%; }`,
          `.framer-6pttY.framer-v-hgrrh2 .framer-1v6ocmr, .framer-6pttY.framer-v-jvwbu7 .framer-1v6ocmr { cursor: pointer; }`,
          ...En,
          ...ze,
          ...ge,
          ...Oe,
          `.framer-6pttY[data-border="true"]::after, .framer-6pttY [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-6pttY`
      )),
      (Q.displayName = `Testimonial`),
      (Q.defaultProps = { height: 575, width: 500 }),
      w(Q, {
        variant: {
          options: [`NHWET5FGi`, `IBhUgPjMx`, `ikznm0yLh`],
          optionTitles: [`1`, `2`, `3`],
          title: `Variant`,
          type: H.Enum,
        },
      }),
      A(
        Q,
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
          ...kn,
          ...An,
          ...jn,
          ...D(Tn),
          ...D(Ve),
          ...D(ve),
          ...D(ke),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
function Un(e) {
  return e.showImage !== !0;
}
function Wn(e) {
  return e.showImageTwo !== !0;
}
function Gn(e) {
  return e.showImage !== !0 && e.showImageTwo !== !0;
}
function Kn(e) {
  let {
      content: n = qn,
      showQuotes: l = !0,
      balanceText: d = !0,
      accentOneText: p = `Out-of-the-box features`,
      accentTwoText: m = `ReadMe`,
      showImage: h = !1,
      imageAfterText: g = `bi-directional sync.`,
      image: v,
      showImageTwo: b = !1,
      imageTwoAfterText: x = `product team,`,
      imageTwo: S,
      imageWidth: C = 108,
      imageHeight: te = 72,
      imageRadius: w = `16px`,
      imageGap: T = -18,
      imageTransition: E = { type: `spring`, stiffness: 400, damping: 30, mass: 2 },
      background: D = `#05054B`,
      textColor: O = `#FFFDF7`,
      dimColor: k = `#252F80`,
      accentOneColor: A = `#E85BD8`,
      accentTwoColor: j = `#00A8F7`,
      font: M = {
        fontFamily: `Georgia`,
        fontSize: 58,
        fontWeight: 600,
        lineHeight: `1.16em`,
        letterSpacing: `-0.025em`,
        textAlign: `left`,
      },
      padding: N = `24px 30px`,
      radius: P = `0px`,
      animate: F = !0,
      scrollStart: ne = 15,
      scrollEnd: I = 72,
      revealSpread: re = 8,
      transitionDuration: L = 80,
      style: R,
    } = e,
    z = r(null),
    B = ie(),
    { scrollYProgress: ae } = y({ target: z, offset: [`start end`, `end start`] }),
    V = t(() => {
      let e = [],
        t = n.toLowerCase(),
        r = [],
        i = (e, n) => {
          let i = e.trim().toLowerCase();
          if (!i) return;
          let a = t.indexOf(i);
          a >= 0 && r.push({ start: a, end: a + i.length, color: n });
        };
      (i(p, A), i(m, j));
      let a = [],
        o = (e, r, i) => {
          if (!e) return;
          let o = r.trim().toLowerCase(),
            s = o ? t.indexOf(o) : -1;
          a.push({ imageIndex: i, insertAt: s >= 0 ? s + o.length : n.length });
        };
      (o(h, g, 1),
        o(b, x, 2),
        a.sort((e, t) => e.insertAt - t.insertAt || e.imageIndex - t.imageIndex));
      let s = 0,
        c = !1,
        l = 0,
        u = (t, n = !1) => {
          for (; s < a.length && (n || a[s].insertAt <= t); )
            (e.push({ type: `image`, imageIndex: a[s].imageIndex, start: l, length: 4 }),
              (l += 4),
              (s += 1),
              (c = !0));
        },
        d = (e) => r.find((t) => e >= t.start && e < t.end)?.color || O;
      u(0);
      let f = /\s+|\S+/g,
        _;
      for (; (_ = f.exec(n)) !== null; ) {
        let t = _[0];
        if (/^\s+$/.test(t)) {
          if (c) {
            let n = t.startsWith(` `) ? t.slice(1) : t;
            (n && e.push({ type: `space`, text: n }), (c = !1));
          } else e.push({ type: `space`, text: t });
          continue;
        }
        let n = Array.from(t),
          r = n.map((e, t) => d(_.index + t));
        (e.push({ type: `word`, text: t, colors: r, start: l, length: n.length }),
          (l += n.length),
          u(_.index + t.length));
      }
      return (u(n.length, !0), { tokens: e, totalUnits: Math.max(1, l) });
    }, [n, p, m, g, h, x, b, O, A, j]),
    [H, oe] = o(+!!B),
    se = u(
      (e) => {
        if (B || !F) {
          oe(1);
          return;
        }
        let t = Math.max(0, Math.min(0.95, ne / 100)),
          n = Math.max(t + 0.01, Math.min(1, I / 100)),
          r = Math.max(0, Math.min(1, (e - t) / (n - t)));
        s(() => oe(r));
      },
      [F, B, ne, I]
    );
  (ee(ae, `change`, se),
    i(() => {
      se(ae.get());
    }, [ae, se]));
  let ce = Math.max(0.005, re / 100),
    le = (e) => Math.max(0, Math.min(1, (H - e / V.totalUnits) / ce)),
    U = (e, t) => {
      let n = le(e.start) >= 0.72,
        r = B || n,
        i = e.imageIndex === 2 ? S : v;
      return c(
        _.span,
        {
          initial: !1,
          animate: r
            ? { width: C, height: te, marginLeft: T, marginRight: T, opacity: 1, scale: 1 }
            : { width: 0, height: 0, marginLeft: 0, marginRight: 0, opacity: 0, scale: 0 },
          transition: r ? E : { duration: 0.12, ease: `easeOut` },
          "aria-hidden": !r,
          "aria-label": r ? i?.alt || `Inline quote image` : void 0,
          role: r && i?.src ? `img` : void 0,
          style: {
            display: `inline-flex`,
            maxWidth: `45%`,
            verticalAlign: `middle`,
            overflow: `hidden`,
            borderRadius: w,
            background: v?.src ? `transparent` : `linear-gradient(135deg, #E85BD8, #00A8F7)`,
            transformOrigin: `50% 50%`,
            willChange: `width, height, margin, transform, opacity`,
          },
          children:
            i?.src &&
            c(`img`, {
              src: i.src,
              srcSet: i.srcSet,
              alt: i.alt || ``,
              style: { width: `100%`, height: `100%`, display: `block`, objectFit: `cover` },
            }),
        },
        t
      );
    },
    ue = V.tokens
      .filter((e) => e.type === `word`)
      .map((e) => e.text)
      .join(` `),
    W = M.textAlign || `left`;
  return f(`blockquote`, {
    ref: z,
    "aria-label": ue,
    style: {
      ...R,
      ...M,
      position: `relative`,
      width: `100%`,
      height: `100%`,
      minWidth: 0,
      margin: 0,
      boxSizing: `border-box`,
      overflow: `hidden`,
      padding: N,
      borderRadius: P,
      background: D,
      color: O,
      textAlign: W,
      whiteSpace: `pre-wrap`,
      textWrap: d ? `balance` : `wrap`,
    },
    children: [
      l &&
        c(`span`, {
          "aria-hidden": `true`,
          style: { color: O, display: `inline`, marginRight: `0.16em` },
          children: `“`,
        }),
      f(`span`, {
        "aria-hidden": `true`,
        children: [
          V.tokens.map((e, t) =>
            e.type === `space`
              ? c(a, { children: e.text }, `space-${t}`)
              : e.type === `image`
                ? U(e, `image-${t}`)
                : c(
                    `span`,
                    {
                      style: { display: `inline-block`, whiteSpace: `nowrap` },
                      children: Array.from(e.text).map((t, n) => {
                        let r = le(e.start + n);
                        return f(
                          `span`,
                          {
                            style: { position: `relative`, display: `inline-block`, color: k },
                            children: [
                              t,
                              c(`span`, {
                                "aria-hidden": `true`,
                                style: {
                                  position: `absolute`,
                                  inset: 0,
                                  color: e.colors[n] || O,
                                  opacity: r,
                                  transition: `opacity ${Math.max(0, L)}ms linear`,
                                },
                                children: t,
                              }),
                            ],
                          },
                          n
                        );
                      }),
                    },
                    `word-${t}`
                  )
          ),
          l &&
            f(`span`, {
              style: { color: k, position: `relative`, display: `inline-block` },
              children: [
                `”`,
                c(`span`, {
                  "aria-hidden": `true`,
                  style: {
                    position: `absolute`,
                    inset: 0,
                    color: O,
                    opacity: le(V.totalUnits - 1),
                    transition: `opacity ${Math.max(0, L)}ms linear`,
                  },
                  children: `”`,
                }),
              ],
            }),
        ],
      }),
    ],
  });
}
var qn,
  Jn = e(() => {
    (p(),
      n(),
      T(),
      S(),
      (qn = `Out-of-the-box features that actually move the needle, collaborative editing for every product team, and bi-directional sync. ReadMe was the obvious choice for getting to best-in-class developer experience.`),
      w(Kn, {
        content: {
          type: H.String,
          title: `Content`,
          defaultValue: qn,
          displayTextArea: !0,
          description: `Enter plain text. Accent phrases and image placement are configured separately below.`,
        },
        showQuotes: { type: H.Boolean, title: `Quote Marks`, defaultValue: !0 },
        balanceText: {
          type: H.Boolean,
          title: `Balance Text`,
          defaultValue: !0,
          description: `Balances line lengths to reduce widow words on the final line.`,
        },
        accentOneText: {
          type: H.String,
          title: `Accent 1 Text`,
          defaultValue: `Out-of-the-box features`,
          description: `Exact phrase to color with Accent 1.`,
        },
        accentTwoText: {
          type: H.String,
          title: `Accent 2 Text`,
          defaultValue: `ReadMe`,
          description: `Exact phrase to color with Accent 2.`,
        },
        showImage: { type: H.Boolean, title: `Image 1`, defaultValue: !1 },
        imageAfterText: {
          type: H.String,
          title: `Image 1 After`,
          defaultValue: `bi-directional sync.`,
          description: `Enter an exact phrase from Content. If not found, the image appears at the end.`,
          hidden: Un,
        },
        image: { type: H.ResponsiveImage, title: `Image 1 Asset`, hidden: Un },
        showImageTwo: { type: H.Boolean, title: `Image 2`, defaultValue: !1 },
        imageTwoAfterText: {
          type: H.String,
          title: `Image 2 After`,
          defaultValue: `product team,`,
          description: `Enter an exact phrase from Content. If not found, the image appears at the end.`,
          hidden: Wn,
        },
        imageTwo: { type: H.ResponsiveImage, title: `Image 2 Asset`, hidden: Wn },
        imageWidth: {
          type: H.Number,
          title: `Image Width`,
          defaultValue: 108,
          min: 24,
          max: 500,
          step: 2,
          unit: `px`,
          hidden: Gn,
        },
        imageHeight: {
          type: H.Number,
          title: `Image Height`,
          defaultValue: 72,
          min: 24,
          max: 400,
          step: 2,
          unit: `px`,
          hidden: Gn,
        },
        imageRadius: {
          type: H.BorderRadius,
          title: `Image Radius`,
          defaultValue: `16px`,
          hidden: Gn,
        },
        imageGap: {
          type: H.Number,
          title: `Image Spacing`,
          defaultValue: -18,
          min: -60,
          max: 40,
          step: 1,
          unit: `px`,
          hidden: Gn,
          description: `Use negative values to trim transparent space around the images.`,
        },
        imageTransition: {
          type: H.Transition,
          title: `Image Spring`,
          defaultValue: { type: `spring`, stiffness: 400, damping: 30, mass: 2 },
          hidden: Gn,
        },
        font: {
          type: H.Font,
          title: `Font`,
          controls: `extended`,
          defaultFontType: `serif`,
          displayTextAlignment: !0,
          displayFontSize: !0,
          defaultValue: {
            fontSize: `58px`,
            lineHeight: `1.16em`,
            letterSpacing: `-0.025em`,
            textAlign: `left`,
          },
        },
        background: { type: H.Color, title: `Background`, defaultValue: `#05054B` },
        textColor: { type: H.Color, title: `Text`, defaultValue: `#FFFDF7` },
        dimColor: { type: H.Color, title: `Upcoming Text`, defaultValue: `#252F80` },
        accentOneColor: { type: H.Color, title: `Accent 1`, defaultValue: `#E85BD8` },
        accentTwoColor: { type: H.Color, title: `Accent 2`, defaultValue: `#00A8F7` },
        padding: { type: H.Padding, title: `Padding`, defaultValue: `24px 30px` },
        radius: { type: H.BorderRadius, title: `Radius`, defaultValue: `0px` },
        animate: { type: H.Boolean, title: `Scroll Reveal`, defaultValue: !0 },
        scrollStart: {
          type: H.Number,
          title: `Reveal Start`,
          defaultValue: 15,
          min: 0,
          max: 90,
          step: 1,
          unit: `%`,
          hidden: ({ animate: e }) => !e,
        },
        scrollEnd: {
          type: H.Number,
          title: `Reveal End`,
          defaultValue: 72,
          min: 10,
          max: 100,
          step: 1,
          unit: `%`,
          hidden: ({ animate: e }) => !e,
        },
        revealSpread: {
          type: H.Number,
          title: `Reveal Spread`,
          defaultValue: 8,
          min: 1,
          max: 30,
          step: 1,
          unit: `%`,
          hidden: ({ animate: e }) => !e,
        },
        transitionDuration: {
          type: H.Number,
          title: `Smoothness`,
          defaultValue: 80,
          min: 0,
          max: 500,
          step: 10,
          unit: `ms`,
          hidden: ({ animate: e }) => !e,
        },
      }));
  }),
  Yn,
  Xn,
  Zn,
  Qn,
  $n,
  er,
  tr,
  nr,
  rr,
  ir,
  ar,
  or,
  sr,
  cr,
  lr,
  ur,
  dr,
  fr,
  $,
  pr,
  mr,
  hr,
  gr,
  _r,
  vr,
  yr,
  br,
  xr,
  Sr,
  Cr,
  wr,
  Tr,
  Er,
  Dr,
  Or,
  kr,
  Ar,
  jr;
e(() => {
  (p(),
    T(),
    S(),
    n(),
    _e(),
    It(),
    fn(),
    Hn(),
    qe(),
    Ye(),
    Ze(),
    ye(),
    Jn(),
    et(),
    tt(),
    je(),
    ot(),
    (Yn = E(J)),
    (Xn = E(he)),
    (Zn = G(N)),
    (Qn = E(X)),
    ($n = E(Je)),
    (er = E(Kn)),
    (tr = G(U)),
    (nr = E(Xe)),
    (rr = E(Qe)),
    (ir = G(_.div)),
    (ar = E(Q)),
    (or = E(be)),
    (sr = {
      iXecpxkLq: `(max-width: 809.98px)`,
      PJRujm5PP: `(min-width: 810px) and (max-width: 1199.98px)`,
      WQLkyLRf1: `(min-width: 1200px)`,
    }),
    (cr = () => typeof document < `u`),
    (lr = []),
    (ur = `framer-UCx3k`),
    (dr = {
      iXecpxkLq: `framer-v-mnux8n`,
      PJRujm5PP: `framer-v-1k6wnv5`,
      WQLkyLRf1: `framer-v-72rtr7`,
    }),
    (fr = (e, t, n) => (e && t ? `position` : n)),
    ($ = (...e) => {
      for (let t of e) if (t && typeof t == `string`) return t;
    }),
    (pr = (e, t) => {
      if (!(!e || typeof e != `object`)) return { ...e, alt: t };
    }),
    (mr = {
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
    (hr = { damping: 30, delay: 0.2, mass: 2, stiffness: 400, type: `spring` }),
    (gr = { delay: 0, duration: 2, ease: [0.44, 0, 0.56, 1], type: `tween` }),
    (_r = {
      opacity: 1,
      rotate: 10,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      x: 0,
      y: 0,
    }),
    (vr = { damping: 30, delay: 0.4, mass: 2, stiffness: 400, type: `spring` }),
    (yr = {
      opacity: 1,
      rotate: -20,
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      skewX: 0,
      skewY: 0,
      x: 0,
      y: 0,
    }),
    (br = (e, t, n) => {
      if (typeof e != `string`) return ``;
      let r = new Date(e);
      if (isNaN(r.getTime())) return ``;
      let i = `en-US`;
      try {
        return r.toLocaleString(n || i, t);
      } catch {
        return r.toLocaleString(i, t);
      }
    }),
    (xr = { dateStyle: `medium`, timeZone: `UTC` }),
    (Sr = (e, t) => br(e, xr, t)),
    (Cr = (e) =>
      typeof e == `object` && e && typeof e.src == `string`
        ? e
        : typeof e == `string`
          ? { src: e }
          : void 0),
    (wr = (e, t) =>
      typeof e == `string` && typeof t == `string` ? e.toLowerCase() === t.toLowerCase() : e === t),
    (Tr = () => ({
      from: { alias: `qqQh283V4`, data: $e, type: `Collection` },
      limit: { type: `LiteralValue`, value: 3 },
      select: [
        { collection: `qqQh283V4`, name: `TYhwnj7r2`, type: `Identifier` },
        { collection: `qqQh283V4`, name: `M54Wn1knr`, type: `Identifier` },
        { collection: `qqQh283V4`, name: `LmAp7etgs`, type: `Identifier` },
        { collection: `qqQh283V4`, name: `LOzVFfwch`, type: `Identifier` },
        { collection: `qqQh283V4`, name: `HSDJeIiUe`, type: `Identifier` },
        { collection: `qqQh283V4`, name: `FL0Qq3lDp`, type: `Identifier` },
        { collection: `qqQh283V4`, name: `WXOoGY91l`, type: `Identifier` },
        { collection: `qqQh283V4`, name: `id`, type: `Identifier` },
      ],
    })),
    (Er = ({ query: e, pageSize: t, children: n }) => n(B(e))),
    (Dr = { Desktop: `WQLkyLRf1`, Phone: `iXecpxkLq`, Tablet: `PJRujm5PP` }),
    (Or = ({ value: e }) =>
      F()
        ? null
        : c(`style`, { dangerouslySetInnerHTML: { __html: e }, "data-framer-html-style": `` })),
    (kr = ({ height: e, id: t, width: n, ...r }) => ({
      ...r,
      variant: Dr[r.variant] ?? r.variant ?? `WQLkyLRf1`,
    })),
    (Ar = me(
      l(function (e, n) {
        let i = r(null),
          o = n ?? i,
          s = h(),
          { activeLocale: l, setLocale: u } = ne(),
          p = ce(),
          { style: g, className: v, layoutId: y, variant: S, ...ee } = kr(e);
        I(t(() => at({}, l), [l]));
        let [C, te] = le(S, sr, !1),
          w = z(ur, it, Pe),
          T = d(P)?.isLayoutTemplate,
          E = !!d(b)?.transition?.layout,
          D = fr(T, E),
          k = () => !cr() || C !== `iXecpxkLq`,
          A = () => !cr() || C === `iXecpxkLq`;
        re();
        let j = ue();
        return (
          oe({}),
          c(P.Provider, {
            value: {
              activeVariantId: C,
              humanReadableVariantMap: Dr,
              primaryVariantId: `WQLkyLRf1`,
              variantClassNames: dr,
            },
            children: f(x, {
              id: y ?? s,
              children: [
                c(Or, {
                  value: `html body { background: var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255)); }`,
                }),
                c(_.div, {
                  ...ee,
                  className: z(w, `framer-72rtr7`, v),
                  ref: o,
                  style: { ...g },
                  children: f(_.main, {
                    className: `framer-1yqc2l0`,
                    "data-framer-name": `Main`,
                    layout: D,
                    children: [
                      f(`section`, {
                        className: `framer-k5ju24`,
                        "data-framer-name": `Hero`,
                        children: [
                          k() &&
                            c(W, {
                              breakpoint: C,
                              overrides: { PJRujm5PP: { width: `600px` } },
                              children: c(L, {
                                height: 400,
                                width: `700px`,
                                y: (p?.y || 0) + 0 + 0 + 0 + 0 + 300,
                                children: c(N, {
                                  className: `framer-j7zcv1-container hidden-mnux8n`,
                                  nodeId: `VdCtAlfn1`,
                                  scopeId: `augiA20Il`,
                                  children: c(J, {
                                    BTLihrKAK: !0,
                                    height: `100%`,
                                    id: `VdCtAlfn1`,
                                    layoutId: `VdCtAlfn1`,
                                    style: { height: `100%`, width: `100%` },
                                    variant: $(`kLfs1JdkZ`),
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            }),
                          c(L, {
                            children: c(Zn, {
                              __framer__adjustPosition: !1,
                              __framer__offset: 0,
                              __framer__parallaxTransformEnabled: !0,
                              __framer__speed: 80,
                              __perspectiveFX: !1,
                              __targetOpacity: 1,
                              className: `framer-1evup6g-container`,
                              "data-code-component-plugin-id": `api`,
                              "data-framer-name": `AnimatedRibbons`,
                              isAuthoredByUser: !0,
                              name: `AnimatedRibbons`,
                              nodeId: `jynxFeaeC`,
                              rendersWithMotion: !0,
                              scopeId: `augiA20Il`,
                              children: c(W, {
                                breakpoint: C,
                                overrides: {
                                  iXecpxkLq: {
                                    redPlacement: { rotation: 0, scale: 1, x: 10, y: 0 },
                                    strokeWidth: 40,
                                  },
                                  PJRujm5PP: {
                                    redPlacement: { rotation: 0, scale: 1, x: 10, y: 80 },
                                  },
                                },
                                children: c(he, {
                                  animate: !0,
                                  animationTrigger: `onLoad`,
                                  background: `rgba(255, 249, 242, 0)`,
                                  blue: `rgb(23, 207, 105)`,
                                  bluePlacement: { rotation: 90, scale: 0.85, x: -110, y: -150 },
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
                                  id: `jynxFeaeC`,
                                  inViewAmount: 30,
                                  layoutId: `jynxFeaeC`,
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
                                    end: `rgb(97, 250, 166)`,
                                    middle: `rgb(23, 207, 105)`,
                                    start: `rgb(23, 207, 105)`,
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
                                  playOnce: !0,
                                  red: `rgb(244, 81, 59)`,
                                  redPlacement: { rotation: 0, scale: 1, x: 10, y: 180 },
                                  rounded: !0,
                                  scrollEnd: 90,
                                  scrollReverse: !1,
                                  scrollStagger: 6,
                                  scrollStart: 10,
                                  stagger: 0.32,
                                  startDelay: 0.7,
                                  strokeWidth: 20,
                                  style: { height: `100%`, width: `100%` },
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          A() &&
                            c(W, {
                              breakpoint: C,
                              overrides: {
                                iXecpxkLq: {
                                  height: 474,
                                  width: `calc(${p?.width || `100vw`} - 48px)`,
                                  y: (p?.y || 0) + 0 + 0 + 0 + 0 + 100,
                                },
                              },
                              children: c(L, {
                                children: c(N, {
                                  className: `framer-ite295-container hidden-72rtr7 hidden-1k6wnv5`,
                                  nodeId: `MqlQIAlTq`,
                                  scopeId: `augiA20Il`,
                                  children: c(X, {
                                    BTLihrKAK: !1,
                                    height: `100%`,
                                    id: `MqlQIAlTq`,
                                    layoutId: `MqlQIAlTq`,
                                    style: { height: `100%`, width: `100%` },
                                    variant: $(`SAgcoQ701`),
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            }),
                        ],
                      }),
                      c(`section`, {
                        className: `framer-et38pt`,
                        "data-framer-name": `About me`,
                        children: c(`div`, {
                          className: `framer-1ikzrer`,
                          "data-framer-name": `Content container`,
                          children: f(`div`, {
                            className: `framer-1af1sbd`,
                            "data-framer-name": `Content`,
                            children: [
                              c(W, {
                                breakpoint: C,
                                overrides: {
                                  iXecpxkLq: { y: (p?.y || 0) + 0 + 0 + 0 + 1e3 + 0 + 60 + 0 + 0 },
                                  PJRujm5PP: { y: (p?.y || 0) + 0 + 0 + 0 + 1e3 + 0 + 60 + 0 + 0 },
                                },
                                children: c(L, {
                                  height: 38,
                                  y: (p?.y || 0) + 0 + 0 + 0 + 1e3 + 0 + 100 + 0 + 0,
                                  children: c(N, {
                                    className: `framer-9lk6q9-container`,
                                    nodeId: `KmlzhBUMq`,
                                    scopeId: `augiA20Il`,
                                    children: c(Je, {
                                      DGSKZCOkB: {
                                        borderColor: `var(--token-3886f447-d2f4-4544-8901-fa714ec88a15, rgb(3, 151, 84))`,
                                        borderStyle: `solid`,
                                        borderWidth: 1.3,
                                      },
                                      height: `100%`,
                                      id: `KmlzhBUMq`,
                                      layoutId: `KmlzhBUMq`,
                                      QjrPXpzFN: `More about me`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              f(`div`, {
                                className: `framer-nzwzae`,
                                "data-border": !0,
                                "data-framer-name": `About us container`,
                                children: [
                                  c(L, {
                                    children: c(N, {
                                      className: `framer-15mhb98-container`,
                                      "data-code-component-plugin-id": `api`,
                                      isAuthoredByUser: !0,
                                      nodeId: `rgRiAd9zu`,
                                      scopeId: `augiA20Il`,
                                      children: c(W, {
                                        breakpoint: C,
                                        overrides: {
                                          iXecpxkLq: {
                                            font: {
                                              fontFamily: `"PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif`,
                                              fontSize: `32px`,
                                              fontStyle: `normal`,
                                              fontWeight: 500,
                                              letterSpacing: `-0.01em`,
                                              lineHeight: `1.2em`,
                                              textAlign: `start`,
                                            },
                                          },
                                          PJRujm5PP: {
                                            font: {
                                              fontFamily: `"PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif`,
                                              fontSize: `36px`,
                                              fontStyle: `normal`,
                                              fontWeight: 500,
                                              letterSpacing: `-0.01em`,
                                              lineHeight: `1.2em`,
                                              textAlign: `start`,
                                            },
                                          },
                                        },
                                        children: c(Kn, {
                                          accentOneColor: `var(--token-3886f447-d2f4-4544-8901-fa714ec88a15, rgb(3, 151, 84))`,
                                          accentOneText: `Product designer`,
                                          accentTwoColor: `var(--token-3886f447-d2f4-4544-8901-fa714ec88a15, rgb(3, 151, 84))`,
                                          accentTwoText: `building`,
                                          animate: !0,
                                          background: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                                          balanceText: !0,
                                          content: `I’m a product designer and Framer creator with a strong focus on building intuitive, scalable, and user-centered digital experiences.`,
                                          dimColor: `var(--token-0e6d8c72-4d2f-48d0-9718-d8fff1b839ca, rgba(0, 0, 0, 0.05))`,
                                          font: {
                                            fontFamily: `"PP Neue Montreal Medium", "PP Neue Montreal Medium Placeholder", sans-serif`,
                                            fontSize: `44px`,
                                            fontStyle: `normal`,
                                            fontWeight: 500,
                                            letterSpacing: `-0.01em`,
                                            lineHeight: `1.2em`,
                                            textAlign: `start`,
                                          },
                                          height: `100%`,
                                          id: `rgRiAd9zu`,
                                          image: pr(
                                            {
                                              pixelHeight: 2831,
                                              pixelWidth: 2831,
                                              src: `../../assets/images/bMMZH91XfFQP9Y1D3y89NsX1Bc-9d2036.png`,
                                              srcSet: `../../assets/images/bMMZH91XfFQP9Y1D3y89NsX1Bc.png 512w,../../assets/images/bMMZH91XfFQP9Y1D3y89NsX1Bc-31e6ed.png 1024w,../../assets/images/bMMZH91XfFQP9Y1D3y89NsX1Bc-cd3519.png 2048w,../../assets/images/bMMZH91XfFQP9Y1D3y89NsX1Bc-9d2036.png 2831w`,
                                            },
                                            ``
                                          ),
                                          imageAfterText: `bi-directional sync.`,
                                          imageGap: -18,
                                          imageHeight: 72,
                                          imageRadius: `16px`,
                                          imageTransition: {
                                            damping: 30,
                                            delay: 0,
                                            mass: 2,
                                            stiffness: 400,
                                            type: `spring`,
                                          },
                                          imageTwoAfterText: `product team,`,
                                          imageWidth: 108,
                                          layoutId: `rgRiAd9zu`,
                                          padding: `0px`,
                                          radius: `0px`,
                                          revealSpread: 8,
                                          scrollEnd: 72,
                                          scrollStart: 15,
                                          showImage: !1,
                                          showImageTwo: !1,
                                          showQuotes: !1,
                                          style: { width: `100%` },
                                          textColor: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                          transitionDuration: 380,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  c(W, {
                                    breakpoint: C,
                                    overrides: {
                                      iXecpxkLq: {
                                        background: {
                                          alt: ``,
                                          fit: `fill`,
                                          intrinsicHeight: 2831,
                                          intrinsicWidth: 2831,
                                          loading: K(
                                            (p?.y || 0) + 0 + 0 + 0 + 1e3 + 0 + 60 + 0 + 78 + -40
                                          ),
                                          pixelHeight: 2831,
                                          pixelWidth: 2831,
                                          sizes: `100px`,
                                          src: `../../assets/images/bMMZH91XfFQP9Y1D3y89NsX1Bc-9d2036.png`,
                                          srcSet: `../../assets/images/bMMZH91XfFQP9Y1D3y89NsX1Bc.png 512w,../../assets/images/bMMZH91XfFQP9Y1D3y89NsX1Bc-31e6ed.png 1024w,../../assets/images/bMMZH91XfFQP9Y1D3y89NsX1Bc-cd3519.png 2048w,../../assets/images/bMMZH91XfFQP9Y1D3y89NsX1Bc-9d2036.png 2831w`,
                                        },
                                      },
                                      PJRujm5PP: {
                                        background: {
                                          alt: ``,
                                          fit: `fill`,
                                          intrinsicHeight: 2831,
                                          intrinsicWidth: 2831,
                                          loading: K(
                                            (p?.y || 0) + 0 + 0 + 0 + 1e3 + 0 + 60 + 0 + 98 + -64
                                          ),
                                          pixelHeight: 2831,
                                          pixelWidth: 2831,
                                          sizes: `150px`,
                                          src: `../../assets/images/bMMZH91XfFQP9Y1D3y89NsX1Bc-9d2036.png`,
                                          srcSet: `../../assets/images/bMMZH91XfFQP9Y1D3y89NsX1Bc.png 512w,../../assets/images/bMMZH91XfFQP9Y1D3y89NsX1Bc-31e6ed.png 1024w,../../assets/images/bMMZH91XfFQP9Y1D3y89NsX1Bc-cd3519.png 2048w,../../assets/images/bMMZH91XfFQP9Y1D3y89NsX1Bc-9d2036.png 2831w`,
                                        },
                                      },
                                    },
                                    children: c(tr, {
                                      __framer__animate: { transition: hr },
                                      __framer__animateOnce: !0,
                                      __framer__enter: mr,
                                      __framer__loop: _r,
                                      __framer__loopEffectEnabled: !0,
                                      __framer__loopPauseOffscreen: !0,
                                      __framer__loopRepeatDelay: 0,
                                      __framer__loopRepeatType: `mirror`,
                                      __framer__loopTransition: gr,
                                      __framer__styleAppearEffectEnabled: !0,
                                      __framer__threshold: 0.5,
                                      __perspectiveFX: !1,
                                      __targetOpacity: 1,
                                      background: {
                                        alt: ``,
                                        fit: `fill`,
                                        intrinsicHeight: 2831,
                                        intrinsicWidth: 2831,
                                        loading: K(
                                          (p?.y || 0) + 0 + 0 + 0 + 1e3 + 0 + 100 + 0 + 98 + -64
                                        ),
                                        pixelHeight: 2831,
                                        pixelWidth: 2831,
                                        sizes: `150px`,
                                        src: `../../assets/images/bMMZH91XfFQP9Y1D3y89NsX1Bc-9d2036.png`,
                                        srcSet: `../../assets/images/bMMZH91XfFQP9Y1D3y89NsX1Bc.png 512w,../../assets/images/bMMZH91XfFQP9Y1D3y89NsX1Bc-31e6ed.png 1024w,../../assets/images/bMMZH91XfFQP9Y1D3y89NsX1Bc-cd3519.png 2048w,../../assets/images/bMMZH91XfFQP9Y1D3y89NsX1Bc-9d2036.png 2831w`,
                                      },
                                      className: `framer-6e30qg`,
                                    }),
                                  }),
                                  c(W, {
                                    breakpoint: C,
                                    overrides: {
                                      iXecpxkLq: {
                                        background: {
                                          alt: ``,
                                          fit: `fill`,
                                          intrinsicHeight: 3310,
                                          intrinsicWidth: 3685,
                                          loading: K(
                                            (p?.y || 0) +
                                              0 +
                                              0 +
                                              0 +
                                              1e3 +
                                              0 +
                                              60 +
                                              0 +
                                              78 +
                                              484 -
                                              60
                                          ),
                                          pixelHeight: 3310,
                                          pixelWidth: 3685,
                                          sizes: `100px`,
                                          src: `../../assets/images/ZMQJ6vG1Sz9r06CEtQSmZ0rbYo0-dfd3a3.png`,
                                          srcSet: `../../assets/images/ZMQJ6vG1Sz9r06CEtQSmZ0rbYo0.png 512w,../../assets/images/ZMQJ6vG1Sz9r06CEtQSmZ0rbYo0-56c2b4.png 1024w,../../assets/images/ZMQJ6vG1Sz9r06CEtQSmZ0rbYo0-bc79e0.png 2048w,../../assets/images/ZMQJ6vG1Sz9r06CEtQSmZ0rbYo0-dfd3a3.png 3685w`,
                                        },
                                      },
                                      PJRujm5PP: {
                                        background: {
                                          alt: ``,
                                          fit: `fill`,
                                          intrinsicHeight: 3310,
                                          intrinsicWidth: 3685,
                                          loading: K(
                                            (p?.y || 0) +
                                              0 +
                                              0 +
                                              0 +
                                              1e3 +
                                              0 +
                                              60 +
                                              0 +
                                              98 +
                                              500 -
                                              86
                                          ),
                                          pixelHeight: 3310,
                                          pixelWidth: 3685,
                                          sizes: `150px`,
                                          src: `../../assets/images/ZMQJ6vG1Sz9r06CEtQSmZ0rbYo0-dfd3a3.png`,
                                          srcSet: `../../assets/images/ZMQJ6vG1Sz9r06CEtQSmZ0rbYo0.png 512w,../../assets/images/ZMQJ6vG1Sz9r06CEtQSmZ0rbYo0-56c2b4.png 1024w,../../assets/images/ZMQJ6vG1Sz9r06CEtQSmZ0rbYo0-bc79e0.png 2048w,../../assets/images/ZMQJ6vG1Sz9r06CEtQSmZ0rbYo0-dfd3a3.png 3685w`,
                                        },
                                      },
                                    },
                                    children: c(tr, {
                                      __framer__animate: { transition: vr },
                                      __framer__animateOnce: !0,
                                      __framer__enter: mr,
                                      __framer__loop: yr,
                                      __framer__loopEffectEnabled: !0,
                                      __framer__loopPauseOffscreen: !0,
                                      __framer__loopRepeatDelay: 0,
                                      __framer__loopRepeatType: `mirror`,
                                      __framer__loopTransition: gr,
                                      __framer__styleAppearEffectEnabled: !0,
                                      __framer__threshold: 0.5,
                                      __perspectiveFX: !1,
                                      __targetOpacity: 1,
                                      background: {
                                        alt: ``,
                                        fit: `fill`,
                                        intrinsicHeight: 3310,
                                        intrinsicWidth: 3685,
                                        loading: K(
                                          (p?.y || 0) +
                                            0 +
                                            0 +
                                            0 +
                                            1e3 +
                                            0 +
                                            100 +
                                            0 +
                                            98 +
                                            540 -
                                            86
                                        ),
                                        pixelHeight: 3310,
                                        pixelWidth: 3685,
                                        sizes: `150px`,
                                        src: `../../assets/images/ZMQJ6vG1Sz9r06CEtQSmZ0rbYo0-dfd3a3.png`,
                                        srcSet: `../../assets/images/ZMQJ6vG1Sz9r06CEtQSmZ0rbYo0.png 512w,../../assets/images/ZMQJ6vG1Sz9r06CEtQSmZ0rbYo0-56c2b4.png 1024w,../../assets/images/ZMQJ6vG1Sz9r06CEtQSmZ0rbYo0-bc79e0.png 2048w,../../assets/images/ZMQJ6vG1Sz9r06CEtQSmZ0rbYo0-dfd3a3.png 3685w`,
                                      },
                                      className: `framer-fdx5rc`,
                                    }),
                                  }),
                                  c(`div`, {
                                    className: `framer-zkasf6`,
                                    "data-border": !0,
                                    "data-framer-name": `Corner rectangle`,
                                  }),
                                  c(`div`, {
                                    className: `framer-1o8ldlw`,
                                    "data-border": !0,
                                    "data-framer-name": `Corner rectangle`,
                                  }),
                                  c(`div`, {
                                    className: `framer-1kezyzs`,
                                    "data-border": !0,
                                    "data-framer-name": `Corner rectangle`,
                                  }),
                                  c(`div`, {
                                    className: `framer-130ifhj`,
                                    "data-border": !0,
                                    "data-framer-name": `Corner rectangle`,
                                  }),
                                ],
                              }),
                              c(pe, {
                                links: [
                                  {
                                    href: { webPageId: `mFOF3J6qv` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { webPageId: `mFOF3J6qv` },
                                    implicitPathVariables: void 0,
                                  },
                                  {
                                    href: { webPageId: `mFOF3J6qv` },
                                    implicitPathVariables: void 0,
                                  },
                                ],
                                children: (e) =>
                                  c(W, {
                                    breakpoint: C,
                                    overrides: {
                                      iXecpxkLq: {
                                        y: (p?.y || 0) + 0 + 0 + 0 + 1e3 + 0 + 60 + 0 + 602,
                                      },
                                      PJRujm5PP: {
                                        y: (p?.y || 0) + 0 + 0 + 0 + 1e3 + 0 + 60 + 0 + 658,
                                      },
                                    },
                                    children: c(L, {
                                      height: 44,
                                      y: (p?.y || 0) + 0 + 0 + 0 + 1e3 + 0 + 100 + 0 + 698,
                                      children: c(N, {
                                        className: `framer-1bmawqs-container`,
                                        nodeId: `CUdLWijv3`,
                                        scopeId: `augiA20Il`,
                                        children: c(W, {
                                          breakpoint: C,
                                          overrides: {
                                            iXecpxkLq: { dMHX0yNTO: e[2] },
                                            PJRujm5PP: { dMHX0yNTO: e[1] },
                                          },
                                          children: c(Xe, {
                                            dMHX0yNTO: e[0],
                                            height: `100%`,
                                            id: `CUdLWijv3`,
                                            layoutId: `CUdLWijv3`,
                                            Ug9y9ravf: `Ready my full story`,
                                            variant: $(`PnqZMj4XE`),
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                              }),
                            ],
                          }),
                        }),
                      }),
                      c(`section`, {
                        className: `framer-1klfbm5`,
                        "data-framer-name": `Projects`,
                        children: f(`div`, {
                          className: `framer-a0zqn1`,
                          "data-framer-name": `Content container`,
                          children: [
                            f(`div`, {
                              className: `framer-cmnrf4`,
                              "data-framer-name": `Content`,
                              children: [
                                f(`div`, {
                                  className: `framer-1anzp2m`,
                                  "data-framer-name": `Heading + tag`,
                                  children: [
                                    c(W, {
                                      breakpoint: C,
                                      overrides: {
                                        iXecpxkLq: {
                                          y:
                                            (p?.y || 0) +
                                            0 +
                                            0 +
                                            0 +
                                            1766 +
                                            0 +
                                            60 +
                                            0 +
                                            0 +
                                            0 +
                                            0 +
                                            0,
                                        },
                                        PJRujm5PP: {
                                          y:
                                            (p?.y || 0) +
                                            0 +
                                            0 +
                                            0 +
                                            1822 +
                                            0 +
                                            60 +
                                            0 +
                                            0 +
                                            0 +
                                            0 +
                                            0,
                                        },
                                      },
                                      children: c(L, {
                                        height: 38,
                                        y:
                                          (p?.y || 0) +
                                          0 +
                                          0 +
                                          0 +
                                          1942 +
                                          0 +
                                          100 +
                                          0 +
                                          0 +
                                          0 +
                                          0 +
                                          0,
                                        children: c(N, {
                                          className: `framer-mvz5x0-container`,
                                          nodeId: `tDZQKfchg`,
                                          scopeId: `augiA20Il`,
                                          children: c(Je, {
                                            DGSKZCOkB: {
                                              borderColor: `var(--token-040d3d86-1538-4ae9-a142-5059428f767b, rgb(132, 39, 222))`,
                                              borderStyle: `solid`,
                                              borderWidth: 1.3,
                                            },
                                            height: `100%`,
                                            id: `tDZQKfchg`,
                                            layoutId: `tDZQKfchg`,
                                            QjrPXpzFN: `Featured projects`,
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                    c(O, {
                                      __fromCanvasComponent: !0,
                                      children: c(a, {
                                        children: c(`h2`, {
                                          className: `framer-styles-preset-1ruejzg`,
                                          "data-styles-preset": `hdoSeWIfx`,
                                          dir: `auto`,
                                          children: `Work i am proud of`,
                                        }),
                                      }),
                                      className: `framer-vkswj9`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                c(`div`, {
                                  className: `framer-s1nvq6`,
                                  children: c(ae, {
                                    children: c(Er, {
                                      query: Tr(),
                                      children: (e, t, n) => {
                                        let r = e?.length ?? 0,
                                          i = wr(r, 0);
                                        return f(m, {
                                          children: [
                                            e?.map(
                                              (
                                                {
                                                  FL0Qq3lDp: e,
                                                  HSDJeIiUe: t,
                                                  id: n,
                                                  LmAp7etgs: r,
                                                  LOzVFfwch: i,
                                                  M54Wn1knr: a,
                                                  TYhwnj7r2: o,
                                                  WXOoGY91l: s,
                                                },
                                                l
                                              ) => (
                                                (o ??= ``),
                                                (r ??= ``),
                                                (i ??= ``),
                                                (e ??= ``),
                                                (s ??= ``),
                                                c(
                                                  x,
                                                  {
                                                    id: `qqQh283V4-${n}`,
                                                    children: c(M.Provider, {
                                                      value: { FL0Qq3lDp: e },
                                                      children: c(`div`, {
                                                        className: `framer-vwcf5y`,
                                                        children: c(pe, {
                                                          links: [
                                                            {
                                                              href: {
                                                                pathVariables: { FL0Qq3lDp: e },
                                                                webPageId: `QgHoedvje`,
                                                              },
                                                              implicitPathVariables: void 0,
                                                            },
                                                            {
                                                              href: {
                                                                pathVariables: { FL0Qq3lDp: e },
                                                                webPageId: `QgHoedvje`,
                                                              },
                                                              implicitPathVariables: void 0,
                                                            },
                                                            {
                                                              href: {
                                                                pathVariables: { FL0Qq3lDp: e },
                                                                webPageId: `QgHoedvje`,
                                                              },
                                                              implicitPathVariables: void 0,
                                                            },
                                                          ],
                                                          children: (e) =>
                                                            c(W, {
                                                              breakpoint: C,
                                                              overrides: {
                                                                iXecpxkLq: {
                                                                  width: `min(max(min(max(${p?.width || `100vw`}, 1px) - 32px, 500px), 1px), 1000px)`,
                                                                  y:
                                                                    (p?.y || 0) +
                                                                    0 +
                                                                    0 +
                                                                    0 +
                                                                    1766 +
                                                                    0 +
                                                                    60 +
                                                                    0 +
                                                                    0 +
                                                                    194 +
                                                                    0 +
                                                                    1326 +
                                                                    0,
                                                                },
                                                                PJRujm5PP: {
                                                                  width: `min(max(min(max(${p?.width || `100vw`}, 1px) - 64px, 900px), 1px), 1000px)`,
                                                                  y:
                                                                    (p?.y || 0) +
                                                                    0 +
                                                                    0 +
                                                                    0 +
                                                                    1822 +
                                                                    0 +
                                                                    60 +
                                                                    0 +
                                                                    0 +
                                                                    194 +
                                                                    0 +
                                                                    1326 +
                                                                    0,
                                                                },
                                                              },
                                                              children: c(L, {
                                                                height: 583,
                                                                width: `1000px`,
                                                                y:
                                                                  (p?.y || 0) +
                                                                  0 +
                                                                  0 +
                                                                  0 +
                                                                  1942 +
                                                                  0 +
                                                                  100 +
                                                                  0 +
                                                                  0 +
                                                                  194 +
                                                                  0 +
                                                                  1326 +
                                                                  0,
                                                                children: c(N, {
                                                                  className: `framer-ek7uch-container`,
                                                                  nodeId: `wvFayGywd`,
                                                                  scopeId: `augiA20Il`,
                                                                  children: c(W, {
                                                                    breakpoint: C,
                                                                    overrides: {
                                                                      iXecpxkLq: {
                                                                        style: {
                                                                          maxWidth: `100%`,
                                                                          width: `100%`,
                                                                        },
                                                                        variant: $(`ErESZjmgW`),
                                                                        WVLX19MhQ: e[2],
                                                                      },
                                                                      PJRujm5PP: {
                                                                        style: {
                                                                          maxWidth: `100%`,
                                                                          width: `100%`,
                                                                        },
                                                                        variant: $(`rY6tPrQUP`),
                                                                        WVLX19MhQ: e[1],
                                                                      },
                                                                    },
                                                                    children: c(Qe, {
                                                                      DcFxBMRSs: Cr(t),
                                                                      E4_lKDt7_: i,
                                                                      FpTBll0n9: o,
                                                                      height: `100%`,
                                                                      id: `wvFayGywd`,
                                                                      IXtKN5i0N: Sr(a, j),
                                                                      layoutId: `wvFayGywd`,
                                                                      qftrulWUh: r,
                                                                      style: { maxWidth: `100%` },
                                                                      variant: $(`oMry_A2FG`),
                                                                      width: `100%`,
                                                                      WVLX19MhQ: e[0],
                                                                      XfCx3ACTz: s,
                                                                    }),
                                                                  }),
                                                                }),
                                                              }),
                                                            }),
                                                        }),
                                                      }),
                                                    }),
                                                  },
                                                  n
                                                )
                                              )
                                            ),
                                            i !== !1 &&
                                              c(`div`, {
                                                className: `framer-1jq9nzw`,
                                                "data-border": !0,
                                                "data-framer-name": `Empty State`,
                                                children: c(O, {
                                                  __fromCanvasComponent: !0,
                                                  children: c(a, {
                                                    children: c(`p`, {
                                                      dir: `auto`,
                                                      style: {
                                                        "--framer-text-color": `rgb(153, 153, 153)`,
                                                      },
                                                      children: `No items`,
                                                    }),
                                                  }),
                                                  className: `framer-1lv58nj`,
                                                  fonts: [`Inter`],
                                                  verticalAlignment: `top`,
                                                  withExternalLayout: !0,
                                                }),
                                              }),
                                          ],
                                        });
                                      },
                                    }),
                                  }),
                                }),
                              ],
                            }),
                            c(L, {
                              children: c(N, {
                                className: `framer-108n6fy-container`,
                                "data-code-component-plugin-id": `api`,
                                "data-framer-name": `AnimatedRibbons`,
                                isAuthoredByUser: !0,
                                name: `AnimatedRibbons`,
                                nodeId: `UVlmuRZ8O`,
                                scopeId: `augiA20Il`,
                                children: c(W, {
                                  breakpoint: C,
                                  overrides: {
                                    iXecpxkLq: {
                                      redPlacement: { rotation: 0, scale: 1, x: 10, y: 0 },
                                      strokeWidth: 40,
                                    },
                                    PJRujm5PP: {
                                      redPlacement: { rotation: 0, scale: 1, x: 10, y: 80 },
                                    },
                                  },
                                  children: c(he, {
                                    animate: !0,
                                    animationTrigger: `scroll`,
                                    background: `rgba(255, 249, 242, 0)`,
                                    blue: `rgb(23, 207, 105)`,
                                    bluePlacement: { rotation: 110, scale: 0.85, x: -60, y: -150 },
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
                                    id: `UVlmuRZ8O`,
                                    inViewAmount: 15,
                                    layoutId: `UVlmuRZ8O`,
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
                                      end: `rgb(97, 250, 166)`,
                                      middle: `rgb(23, 207, 105)`,
                                      start: `rgb(23, 207, 105)`,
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
                                    pinkTopPlacement: { rotation: -70, scale: 1, x: -40, y: 240 },
                                    playOnce: !0,
                                    red: `rgb(244, 81, 59)`,
                                    redPlacement: { rotation: -40, scale: 1, x: 30, y: -240 },
                                    rounded: !0,
                                    scrollEnd: 90,
                                    scrollReverse: !1,
                                    scrollStagger: 6,
                                    scrollStart: 10,
                                    stagger: 0.32,
                                    startDelay: 0.3,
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
                      c(`section`, {
                        className: `framer-eefvod`,
                        "data-framer-name": `Services`,
                        children: c(`div`, {
                          className: `framer-j94fjj`,
                          "data-framer-name": `Content container`,
                          children: f(`div`, {
                            className: `framer-mdieos`,
                            "data-framer-name": `Content`,
                            children: [
                              f(`div`, {
                                className: `framer-j8i7g7`,
                                "data-framer-name": `Heading + tag`,
                                children: [
                                  c(W, {
                                    breakpoint: C,
                                    overrides: {
                                      iXecpxkLq: {
                                        y: (p?.y || 0) + 0 + 0 + 0 + 3989 + 0 + 60 + 0 + 0 + 0 + 0,
                                      },
                                      PJRujm5PP: {
                                        y: (p?.y || 0) + 0 + 0 + 0 + 4045 + 0 + 60 + 0 + 0 + 0 + 0,
                                      },
                                    },
                                    children: c(L, {
                                      height: 38,
                                      y: (p?.y || 0) + 0 + 0 + 0 + 4245 + 0 + 100 + 0 + 0 + 0 + 0,
                                      children: c(N, {
                                        className: `framer-12800bj-container`,
                                        nodeId: `TDfg2Qrh6`,
                                        scopeId: `augiA20Il`,
                                        children: c(Je, {
                                          DGSKZCOkB: {
                                            borderColor: `var(--token-9aada9b2-fd4a-476f-95d5-f2437acc074f, rgb(214, 141, 6))`,
                                            borderStyle: `solid`,
                                            borderWidth: 1.3,
                                          },
                                          height: `100%`,
                                          id: `TDfg2Qrh6`,
                                          layoutId: `TDfg2Qrh6`,
                                          QjrPXpzFN: `What I offer`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  c(O, {
                                    __fromCanvasComponent: !0,
                                    children: c(a, {
                                      children: c(`h2`, {
                                        className: `framer-styles-preset-1ruejzg`,
                                        "data-styles-preset": `hdoSeWIfx`,
                                        dir: `auto`,
                                        children: `How I can help`,
                                      }),
                                    }),
                                    className: `framer-1fjsdw6`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              f(`div`, {
                                className: `framer-17hbv6o`,
                                "data-framer-name": `Service card frame`,
                                children: [
                                  c(W, {
                                    breakpoint: C,
                                    overrides: {
                                      iXecpxkLq: {
                                        __framer__transformTargets: [
                                          {
                                            target: {
                                              opacity: 1,
                                              rotate: 0,
                                              rotateX: 0,
                                              rotateY: 0,
                                              scale: 1,
                                              skewX: 0,
                                              skewY: 0,
                                              x: 0,
                                              y: 200,
                                            },
                                          },
                                          {
                                            target: {
                                              opacity: 1,
                                              rotate: 4,
                                              rotateX: 0,
                                              rotateY: 0,
                                              scale: 1,
                                              skewX: 0,
                                              skewY: 0,
                                              x: 0,
                                              y: 0,
                                            },
                                          },
                                        ],
                                      },
                                      PJRujm5PP: {
                                        __framer__transformTargets: [
                                          {
                                            target: {
                                              opacity: 1,
                                              rotate: 0,
                                              rotateX: 0,
                                              rotateY: 0,
                                              scale: 1,
                                              skewX: 0,
                                              skewY: 0,
                                              x: 0,
                                              y: 200,
                                            },
                                          },
                                          {
                                            target: {
                                              opacity: 1,
                                              rotate: 3,
                                              rotateX: 0,
                                              rotateY: 0,
                                              scale: 1,
                                              skewX: 0,
                                              skewY: 0,
                                              x: 0,
                                              y: 0,
                                            },
                                          },
                                        ],
                                      },
                                    },
                                    children: f(ir, {
                                      __framer__spring: {
                                        damping: 60,
                                        delay: 0,
                                        duration: 0.3,
                                        ease: [0.44, 0, 0.56, 1],
                                        mass: 1,
                                        stagger: 0,
                                        stiffness: 400,
                                        type: `spring`,
                                      },
                                      __framer__styleTransformEffectEnabled: !0,
                                      __framer__transformTargets: [
                                        {
                                          target: {
                                            opacity: 1,
                                            rotate: 0,
                                            rotateX: 0,
                                            rotateY: 0,
                                            scale: 1,
                                            skewX: 0,
                                            skewY: 0,
                                            x: 0,
                                            y: 200,
                                          },
                                        },
                                        {
                                          target: {
                                            opacity: 1,
                                            rotate: 2,
                                            rotateX: 0,
                                            rotateY: 0,
                                            scale: 1,
                                            skewX: 0,
                                            skewY: 0,
                                            x: -350,
                                            y: 0,
                                          },
                                        },
                                      ],
                                      __framer__transformTrigger: `onInView`,
                                      __perspectiveFX: !1,
                                      __targetOpacity: 1,
                                      className: `framer-pi5af7`,
                                      children: [
                                        c(W, {
                                          breakpoint: C,
                                          overrides: {
                                            iXecpxkLq: {
                                              background: {
                                                alt: ``,
                                                fit: `fit`,
                                                intrinsicHeight: 1024,
                                                intrinsicWidth: 1536,
                                                loading: K(
                                                  (p?.y || 0) +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    3989 +
                                                    0 +
                                                    60 +
                                                    0 +
                                                    154 +
                                                    0 +
                                                    0 +
                                                    24 +
                                                    0
                                                ),
                                                pixelHeight: 1024,
                                                pixelWidth: 1536,
                                                positionX: `center`,
                                                positionY: `center`,
                                                sizes: `232px`,
                                                src: `../../assets/images/PThbyRGjsjFqOgrHW0pM9MFYWg-2c8dba.png`,
                                                srcSet: `../../assets/images/PThbyRGjsjFqOgrHW0pM9MFYWg.png 512w,../../assets/images/PThbyRGjsjFqOgrHW0pM9MFYWg-9f0878.png 1024w,../../assets/images/PThbyRGjsjFqOgrHW0pM9MFYWg-2c8dba.png 1536w`,
                                              },
                                            },
                                            PJRujm5PP: {
                                              background: {
                                                alt: ``,
                                                fit: `fit`,
                                                intrinsicHeight: 1024,
                                                intrinsicWidth: 1536,
                                                loading: K(
                                                  (p?.y || 0) +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    4045 +
                                                    0 +
                                                    60 +
                                                    0 +
                                                    174 +
                                                    0 +
                                                    0 +
                                                    24 +
                                                    0
                                                ),
                                                pixelHeight: 1024,
                                                pixelWidth: 1536,
                                                positionX: `center`,
                                                positionY: `center`,
                                                sizes: `232px`,
                                                src: `../../assets/images/PThbyRGjsjFqOgrHW0pM9MFYWg-2c8dba.png`,
                                                srcSet: `../../assets/images/PThbyRGjsjFqOgrHW0pM9MFYWg.png 512w,../../assets/images/PThbyRGjsjFqOgrHW0pM9MFYWg-9f0878.png 1024w,../../assets/images/PThbyRGjsjFqOgrHW0pM9MFYWg-2c8dba.png 1536w`,
                                              },
                                            },
                                          },
                                          children: c(U, {
                                            background: {
                                              alt: ``,
                                              fit: `fit`,
                                              intrinsicHeight: 1024,
                                              intrinsicWidth: 1536,
                                              loading: K(
                                                (p?.y || 0) +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  4245 +
                                                  0 +
                                                  100 +
                                                  0 +
                                                  174 +
                                                  0 +
                                                  0 +
                                                  24 +
                                                  0
                                              ),
                                              pixelHeight: 1024,
                                              pixelWidth: 1536,
                                              positionX: `center`,
                                              positionY: `center`,
                                              sizes: `232px`,
                                              src: `../../assets/images/PThbyRGjsjFqOgrHW0pM9MFYWg-2c8dba.png`,
                                              srcSet: `../../assets/images/PThbyRGjsjFqOgrHW0pM9MFYWg.png 512w,../../assets/images/PThbyRGjsjFqOgrHW0pM9MFYWg-9f0878.png 1024w,../../assets/images/PThbyRGjsjFqOgrHW0pM9MFYWg-2c8dba.png 1536w`,
                                            },
                                            className: `framer-1ad7g83`,
                                          }),
                                        }),
                                        c(O, {
                                          __fromCanvasComponent: !0,
                                          children: c(a, {
                                            children: f(`h3`, {
                                              className: `framer-styles-preset-oijlk2`,
                                              "data-styles-preset": `VcC5rCsZs`,
                                              dir: `auto`,
                                              style: { "--framer-text-alignment": `center` },
                                              children: [`Interaction `, c(`br`, {}), `design`],
                                            }),
                                          }),
                                          className: `framer-xbk2zu`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                  }),
                                  c(W, {
                                    breakpoint: C,
                                    overrides: {
                                      iXecpxkLq: {
                                        __framer__transformTargets: [
                                          {
                                            target: {
                                              opacity: 1,
                                              rotate: 0,
                                              rotateX: 0,
                                              rotateY: 0,
                                              scale: 1,
                                              skewX: 0,
                                              skewY: 0,
                                              x: 0,
                                              y: 100,
                                            },
                                          },
                                          {
                                            target: {
                                              opacity: 1,
                                              rotate: -5,
                                              rotateX: 0,
                                              rotateY: 0,
                                              scale: 1,
                                              skewX: 0,
                                              skewY: 0,
                                              x: 0,
                                              y: 0,
                                            },
                                          },
                                        ],
                                      },
                                      PJRujm5PP: {
                                        __framer__transformTargets: [
                                          {
                                            target: {
                                              opacity: 1,
                                              rotate: 0,
                                              rotateX: 0,
                                              rotateY: 0,
                                              scale: 1,
                                              skewX: 0,
                                              skewY: 0,
                                              x: 0,
                                              y: 100,
                                            },
                                          },
                                          {
                                            target: {
                                              opacity: 1,
                                              rotate: -5,
                                              rotateX: 0,
                                              rotateY: 0,
                                              scale: 1,
                                              skewX: 0,
                                              skewY: 0,
                                              x: 0,
                                              y: 0,
                                            },
                                          },
                                        ],
                                      },
                                    },
                                    children: f(ir, {
                                      __framer__spring: {
                                        damping: 60,
                                        delay: 0,
                                        duration: 0.3,
                                        ease: [0.44, 0, 0.56, 1],
                                        mass: 1,
                                        stagger: 0,
                                        stiffness: 400,
                                        type: `spring`,
                                      },
                                      __framer__styleTransformEffectEnabled: !0,
                                      __framer__transformTargets: [
                                        {
                                          target: {
                                            opacity: 1,
                                            rotate: 0,
                                            rotateX: 0,
                                            rotateY: 0,
                                            scale: 1,
                                            skewX: 0,
                                            skewY: 0,
                                            x: 0,
                                            y: 100,
                                          },
                                        },
                                        {
                                          target: {
                                            opacity: 1,
                                            rotate: -5,
                                            rotateX: 0,
                                            rotateY: 0,
                                            scale: 1,
                                            skewX: 0,
                                            skewY: 0,
                                            x: -100,
                                            y: 0,
                                          },
                                        },
                                      ],
                                      __framer__transformTrigger: `onInView`,
                                      __perspectiveFX: !1,
                                      __targetOpacity: 1,
                                      className: `framer-r0fo1g`,
                                      children: [
                                        c(W, {
                                          breakpoint: C,
                                          overrides: {
                                            iXecpxkLq: {
                                              background: {
                                                alt: ``,
                                                fit: `fit`,
                                                intrinsicHeight: 1024,
                                                intrinsicWidth: 1536,
                                                loading: K(
                                                  (p?.y || 0) +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    3989 +
                                                    0 +
                                                    60 +
                                                    0 +
                                                    154 +
                                                    0 +
                                                    400.8 +
                                                    24 +
                                                    0
                                                ),
                                                pixelHeight: 1024,
                                                pixelWidth: 1536,
                                                positionX: `center`,
                                                positionY: `center`,
                                                sizes: `232px`,
                                                src: `../../assets/images/fUOGkMjpaxheOKBADSKZMeXbCs-cd1a26.png`,
                                                srcSet: `../../assets/images/fUOGkMjpaxheOKBADSKZMeXbCs.png 512w,../../assets/images/fUOGkMjpaxheOKBADSKZMeXbCs-3841bc.png 1024w,../../assets/images/fUOGkMjpaxheOKBADSKZMeXbCs-cd1a26.png 1536w`,
                                              },
                                            },
                                            PJRujm5PP: {
                                              background: {
                                                alt: ``,
                                                fit: `fit`,
                                                intrinsicHeight: 1024,
                                                intrinsicWidth: 1536,
                                                loading: K(
                                                  (p?.y || 0) +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    4045 +
                                                    0 +
                                                    60 +
                                                    0 +
                                                    174 +
                                                    0 +
                                                    400.8 +
                                                    24 +
                                                    0
                                                ),
                                                pixelHeight: 1024,
                                                pixelWidth: 1536,
                                                positionX: `center`,
                                                positionY: `center`,
                                                sizes: `232px`,
                                                src: `../../assets/images/fUOGkMjpaxheOKBADSKZMeXbCs-cd1a26.png`,
                                                srcSet: `../../assets/images/fUOGkMjpaxheOKBADSKZMeXbCs.png 512w,../../assets/images/fUOGkMjpaxheOKBADSKZMeXbCs-3841bc.png 1024w,../../assets/images/fUOGkMjpaxheOKBADSKZMeXbCs-cd1a26.png 1536w`,
                                              },
                                            },
                                          },
                                          children: c(U, {
                                            background: {
                                              alt: ``,
                                              fit: `fit`,
                                              intrinsicHeight: 1024,
                                              intrinsicWidth: 1536,
                                              loading: K(
                                                (p?.y || 0) +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  4245 +
                                                  0 +
                                                  100 +
                                                  0 +
                                                  174 +
                                                  0 +
                                                  400.8 +
                                                  24 +
                                                  0
                                              ),
                                              pixelHeight: 1024,
                                              pixelWidth: 1536,
                                              positionX: `center`,
                                              positionY: `center`,
                                              sizes: `232px`,
                                              src: `../../assets/images/fUOGkMjpaxheOKBADSKZMeXbCs-cd1a26.png`,
                                              srcSet: `../../assets/images/fUOGkMjpaxheOKBADSKZMeXbCs.png 512w,../../assets/images/fUOGkMjpaxheOKBADSKZMeXbCs-3841bc.png 1024w,../../assets/images/fUOGkMjpaxheOKBADSKZMeXbCs-cd1a26.png 1536w`,
                                            },
                                            className: `framer-2540dn`,
                                          }),
                                        }),
                                        c(O, {
                                          __fromCanvasComponent: !0,
                                          children: c(a, {
                                            children: f(`h3`, {
                                              className: `framer-styles-preset-oijlk2`,
                                              "data-styles-preset": `VcC5rCsZs`,
                                              dir: `auto`,
                                              style: { "--framer-text-alignment": `center` },
                                              children: [
                                                c(`span`, {
                                                  style: {
                                                    "--framer-text-color": `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                                                  },
                                                  children: `User `,
                                                }),
                                                c(`br`, {}),
                                                c(`span`, {
                                                  style: {
                                                    "--framer-text-color": `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                                                  },
                                                  children: `research`,
                                                }),
                                              ],
                                            }),
                                          }),
                                          className: `framer-1hkjo49`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                  }),
                                  c(W, {
                                    breakpoint: C,
                                    overrides: {
                                      iXecpxkLq: {
                                        __framer__transformTargets: [
                                          {
                                            target: {
                                              opacity: 1,
                                              rotate: 0,
                                              rotateX: 0,
                                              rotateY: 0,
                                              scale: 1,
                                              skewX: 0,
                                              skewY: 0,
                                              x: 0,
                                              y: 100,
                                            },
                                          },
                                          {
                                            target: {
                                              opacity: 1,
                                              rotate: 2,
                                              rotateX: 0,
                                              rotateY: 0,
                                              scale: 1,
                                              skewX: 0,
                                              skewY: 0,
                                              x: 0,
                                              y: 0,
                                            },
                                          },
                                        ],
                                      },
                                      PJRujm5PP: {
                                        __framer__transformTargets: [
                                          {
                                            target: {
                                              opacity: 1,
                                              rotate: 0,
                                              rotateX: 0,
                                              rotateY: 0,
                                              scale: 1,
                                              skewX: 0,
                                              skewY: 0,
                                              x: 0,
                                              y: 100,
                                            },
                                          },
                                          {
                                            target: {
                                              opacity: 1,
                                              rotate: 2,
                                              rotateX: 0,
                                              rotateY: 0,
                                              scale: 1,
                                              skewX: 0,
                                              skewY: 0,
                                              x: 0,
                                              y: 0,
                                            },
                                          },
                                        ],
                                      },
                                    },
                                    children: f(ir, {
                                      __framer__spring: {
                                        damping: 60,
                                        delay: 0,
                                        duration: 0.3,
                                        ease: [0.44, 0, 0.56, 1],
                                        mass: 1,
                                        stagger: 0,
                                        stiffness: 400,
                                        type: `spring`,
                                      },
                                      __framer__styleTransformEffectEnabled: !0,
                                      __framer__transformTargets: [
                                        {
                                          target: {
                                            opacity: 1,
                                            rotate: 0,
                                            rotateX: 0,
                                            rotateY: 0,
                                            scale: 1,
                                            skewX: 0,
                                            skewY: 0,
                                            x: 0,
                                            y: 100,
                                          },
                                        },
                                        {
                                          target: {
                                            opacity: 1,
                                            rotate: 2,
                                            rotateX: 0,
                                            rotateY: 0,
                                            scale: 1,
                                            skewX: 0,
                                            skewY: 0,
                                            x: 150,
                                            y: 0,
                                          },
                                        },
                                      ],
                                      __framer__transformTrigger: `onInView`,
                                      __perspectiveFX: !1,
                                      __targetOpacity: 1,
                                      className: `framer-1d1tapn`,
                                      children: [
                                        c(W, {
                                          breakpoint: C,
                                          overrides: {
                                            iXecpxkLq: {
                                              background: {
                                                alt: ``,
                                                fit: `fit`,
                                                intrinsicHeight: 1024,
                                                intrinsicWidth: 1536,
                                                loading: K(
                                                  (p?.y || 0) +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    3989 +
                                                    0 +
                                                    60 +
                                                    0 +
                                                    154 +
                                                    0 +
                                                    801.6 +
                                                    24 +
                                                    0
                                                ),
                                                pixelHeight: 1024,
                                                pixelWidth: 1536,
                                                positionX: `center`,
                                                positionY: `center`,
                                                sizes: `232px`,
                                                src: `../../assets/images/cQjRhc5LdTED0OKUohD8ZLRh0w-8708ad.png`,
                                                srcSet: `../../assets/images/cQjRhc5LdTED0OKUohD8ZLRh0w.png 512w,../../assets/images/cQjRhc5LdTED0OKUohD8ZLRh0w-439e15.png 1024w,../../assets/images/cQjRhc5LdTED0OKUohD8ZLRh0w-8708ad.png 1536w`,
                                              },
                                            },
                                            PJRujm5PP: {
                                              background: {
                                                alt: ``,
                                                fit: `fit`,
                                                intrinsicHeight: 1024,
                                                intrinsicWidth: 1536,
                                                loading: K(
                                                  (p?.y || 0) +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    4045 +
                                                    0 +
                                                    60 +
                                                    0 +
                                                    174 +
                                                    0 +
                                                    801.6 +
                                                    24 +
                                                    0
                                                ),
                                                pixelHeight: 1024,
                                                pixelWidth: 1536,
                                                positionX: `center`,
                                                positionY: `center`,
                                                sizes: `232px`,
                                                src: `../../assets/images/cQjRhc5LdTED0OKUohD8ZLRh0w-8708ad.png`,
                                                srcSet: `../../assets/images/cQjRhc5LdTED0OKUohD8ZLRh0w.png 512w,../../assets/images/cQjRhc5LdTED0OKUohD8ZLRh0w-439e15.png 1024w,../../assets/images/cQjRhc5LdTED0OKUohD8ZLRh0w-8708ad.png 1536w`,
                                              },
                                            },
                                          },
                                          children: c(U, {
                                            background: {
                                              alt: ``,
                                              fit: `fit`,
                                              intrinsicHeight: 1024,
                                              intrinsicWidth: 1536,
                                              loading: K(
                                                (p?.y || 0) +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  4245 +
                                                  0 +
                                                  100 +
                                                  0 +
                                                  174 +
                                                  0 +
                                                  801.6 +
                                                  24 +
                                                  0
                                              ),
                                              pixelHeight: 1024,
                                              pixelWidth: 1536,
                                              positionX: `center`,
                                              positionY: `center`,
                                              sizes: `232px`,
                                              src: `../../assets/images/cQjRhc5LdTED0OKUohD8ZLRh0w-8708ad.png`,
                                              srcSet: `../../assets/images/cQjRhc5LdTED0OKUohD8ZLRh0w.png 512w,../../assets/images/cQjRhc5LdTED0OKUohD8ZLRh0w-439e15.png 1024w,../../assets/images/cQjRhc5LdTED0OKUohD8ZLRh0w-8708ad.png 1536w`,
                                            },
                                            className: `framer-10nvl9q`,
                                          }),
                                        }),
                                        c(O, {
                                          __fromCanvasComponent: !0,
                                          children: c(a, {
                                            children: f(`h3`, {
                                              className: `framer-styles-preset-oijlk2`,
                                              "data-styles-preset": `VcC5rCsZs`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-alignment": `center`,
                                                "--framer-text-color": `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                                              },
                                              children: [`AI `, c(`br`, {}), `prototyping`],
                                            }),
                                          }),
                                          className: `framer-76tk1g`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                  }),
                                  c(W, {
                                    breakpoint: C,
                                    overrides: {
                                      iXecpxkLq: {
                                        __framer__transformTargets: [
                                          {
                                            target: {
                                              opacity: 1,
                                              rotate: 0,
                                              rotateX: 0,
                                              rotateY: 0,
                                              scale: 1,
                                              skewX: 0,
                                              skewY: 0,
                                              x: 0,
                                              y: 100,
                                            },
                                          },
                                          {
                                            target: {
                                              opacity: 1,
                                              rotate: -3,
                                              rotateX: 0,
                                              rotateY: 0,
                                              scale: 1,
                                              skewX: 0,
                                              skewY: 0,
                                              x: 0,
                                              y: 0,
                                            },
                                          },
                                        ],
                                      },
                                      PJRujm5PP: {
                                        __framer__transformTargets: [
                                          {
                                            target: {
                                              opacity: 1,
                                              rotate: 0,
                                              rotateX: 0,
                                              rotateY: 0,
                                              scale: 1,
                                              skewX: 0,
                                              skewY: 0,
                                              x: 0,
                                              y: 100,
                                            },
                                          },
                                          {
                                            target: {
                                              opacity: 1,
                                              rotate: -3,
                                              rotateX: 0,
                                              rotateY: 0,
                                              scale: 1,
                                              skewX: 0,
                                              skewY: 0,
                                              x: 0,
                                              y: 0,
                                            },
                                          },
                                        ],
                                      },
                                    },
                                    children: f(ir, {
                                      __framer__spring: {
                                        damping: 60,
                                        delay: 0,
                                        duration: 0.3,
                                        ease: [0.44, 0, 0.56, 1],
                                        mass: 1,
                                        stagger: 0,
                                        stiffness: 400,
                                        type: `spring`,
                                      },
                                      __framer__styleTransformEffectEnabled: !0,
                                      __framer__transformTargets: [
                                        {
                                          target: {
                                            opacity: 1,
                                            rotate: 0,
                                            rotateX: 0,
                                            rotateY: 0,
                                            scale: 1,
                                            skewX: 0,
                                            skewY: 0,
                                            x: 0,
                                            y: 100,
                                          },
                                        },
                                        {
                                          target: {
                                            opacity: 1,
                                            rotate: -3,
                                            rotateX: 0,
                                            rotateY: 0,
                                            scale: 1,
                                            skewX: 0,
                                            skewY: 0,
                                            x: 350,
                                            y: 0,
                                          },
                                        },
                                      ],
                                      __framer__transformTrigger: `onInView`,
                                      __perspectiveFX: !1,
                                      __targetOpacity: 1,
                                      className: `framer-18w2ssn`,
                                      children: [
                                        c(W, {
                                          breakpoint: C,
                                          overrides: {
                                            iXecpxkLq: {
                                              background: {
                                                alt: ``,
                                                fit: `fit`,
                                                intrinsicHeight: 1024,
                                                intrinsicWidth: 1536,
                                                loading: K(
                                                  (p?.y || 0) +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    3989 +
                                                    0 +
                                                    60 +
                                                    0 +
                                                    154 +
                                                    0 +
                                                    1202.4 +
                                                    24 +
                                                    0
                                                ),
                                                pixelHeight: 1024,
                                                pixelWidth: 1536,
                                                positionX: `center`,
                                                positionY: `center`,
                                                sizes: `232px`,
                                                src: `../../assets/images/NDCbcFqm7KpnEDqv5T17cjqzw-92a94a.png`,
                                                srcSet: `../../assets/images/NDCbcFqm7KpnEDqv5T17cjqzw.png 512w,../../assets/images/NDCbcFqm7KpnEDqv5T17cjqzw-933c05.png 1024w,../../assets/images/NDCbcFqm7KpnEDqv5T17cjqzw-92a94a.png 1536w`,
                                              },
                                            },
                                            PJRujm5PP: {
                                              background: {
                                                alt: ``,
                                                fit: `fit`,
                                                intrinsicHeight: 1024,
                                                intrinsicWidth: 1536,
                                                loading: K(
                                                  (p?.y || 0) +
                                                    0 +
                                                    0 +
                                                    0 +
                                                    4045 +
                                                    0 +
                                                    60 +
                                                    0 +
                                                    174 +
                                                    0 +
                                                    1202.4 +
                                                    24 +
                                                    0
                                                ),
                                                pixelHeight: 1024,
                                                pixelWidth: 1536,
                                                positionX: `center`,
                                                positionY: `center`,
                                                sizes: `232px`,
                                                src: `../../assets/images/NDCbcFqm7KpnEDqv5T17cjqzw-92a94a.png`,
                                                srcSet: `../../assets/images/NDCbcFqm7KpnEDqv5T17cjqzw.png 512w,../../assets/images/NDCbcFqm7KpnEDqv5T17cjqzw-933c05.png 1024w,../../assets/images/NDCbcFqm7KpnEDqv5T17cjqzw-92a94a.png 1536w`,
                                              },
                                            },
                                          },
                                          children: c(U, {
                                            background: {
                                              alt: ``,
                                              fit: `fit`,
                                              intrinsicHeight: 1024,
                                              intrinsicWidth: 1536,
                                              loading: K(
                                                (p?.y || 0) +
                                                  0 +
                                                  0 +
                                                  0 +
                                                  4245 +
                                                  0 +
                                                  100 +
                                                  0 +
                                                  174 +
                                                  0 +
                                                  1202.4 +
                                                  24 +
                                                  0
                                              ),
                                              pixelHeight: 1024,
                                              pixelWidth: 1536,
                                              positionX: `center`,
                                              positionY: `center`,
                                              sizes: `232px`,
                                              src: `../../assets/images/NDCbcFqm7KpnEDqv5T17cjqzw-92a94a.png`,
                                              srcSet: `../../assets/images/NDCbcFqm7KpnEDqv5T17cjqzw.png 512w,../../assets/images/NDCbcFqm7KpnEDqv5T17cjqzw-933c05.png 1024w,../../assets/images/NDCbcFqm7KpnEDqv5T17cjqzw-92a94a.png 1536w`,
                                            },
                                            className: `framer-h8ygjr`,
                                          }),
                                        }),
                                        c(O, {
                                          __fromCanvasComponent: !0,
                                          children: c(a, {
                                            children: f(`h3`, {
                                              className: `framer-styles-preset-oijlk2`,
                                              "data-styles-preset": `VcC5rCsZs`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-alignment": `center`,
                                                "--framer-text-color": `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                                              },
                                              children: [`Motion`, c(`br`, {}), `design`],
                                            }),
                                          }),
                                          className: `framer-23tgsg`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                      }),
                      c(`section`, {
                        className: `framer-i6gafk`,
                        "data-framer-name": `Testimonials`,
                        children: c(`div`, {
                          className: `framer-9v5h6y`,
                          "data-framer-name": `Content container`,
                          children: f(`div`, {
                            className: `framer-81c6wx`,
                            "data-framer-name": `Content`,
                            children: [
                              f(`div`, {
                                className: `framer-1uzdkky`,
                                "data-framer-name": `Heading + tag`,
                                children: [
                                  c(W, {
                                    breakpoint: C,
                                    overrides: {
                                      iXecpxkLq: {
                                        y:
                                          (p?.y || 0) + 0 + 0 + 0 + 5786.2 + 0 + 60 + 0 + 0 + 0 + 0,
                                      },
                                      PJRujm5PP: {
                                        y:
                                          (p?.y || 0) + 0 + 0 + 0 + 5862.2 + 0 + 60 + 0 + 0 + 0 + 0,
                                      },
                                    },
                                    children: c(L, {
                                      height: 38,
                                      y: (p?.y || 0) + 0 + 0 + 0 + 6142.2 + 0 + 100 + 0 + 0 + 0 + 0,
                                      children: c(N, {
                                        className: `framer-n6php2-container`,
                                        nodeId: `z9Cd8iL4o`,
                                        scopeId: `augiA20Il`,
                                        children: c(Je, {
                                          DGSKZCOkB: {
                                            borderColor: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                                            borderStyle: `solid`,
                                            borderWidth: 1.3,
                                          },
                                          height: `100%`,
                                          id: `z9Cd8iL4o`,
                                          layoutId: `z9Cd8iL4o`,
                                          QjrPXpzFN: `Testimonials`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  c(W, {
                                    breakpoint: C,
                                    overrides: {
                                      iXecpxkLq: {
                                        children: c(a, {
                                          children: c(`h2`, {
                                            className: `framer-styles-preset-1ruejzg`,
                                            "data-styles-preset": `hdoSeWIfx`,
                                            dir: `auto`,
                                            style: { "--framer-text-alignment": `center` },
                                            children: `What it's like to work with me`,
                                          }),
                                        }),
                                      },
                                    },
                                    children: c(O, {
                                      __fromCanvasComponent: !0,
                                      children: c(a, {
                                        children: c(`h2`, {
                                          className: `framer-styles-preset-1ruejzg`,
                                          "data-styles-preset": `hdoSeWIfx`,
                                          dir: `auto`,
                                          children: `What it's like to work with me`,
                                        }),
                                      }),
                                      className: `framer-1w3eyj1`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                ],
                              }),
                              c(W, {
                                breakpoint: C,
                                overrides: {
                                  iXecpxkLq: {
                                    height: 499,
                                    width: `min(max(max(${p?.width || `100vw`}, 1px) - 32px, 1px), 500px)`,
                                    y: (p?.y || 0) + 0 + 0 + 0 + 5786.2 + 0 + 60 + 0 + 154,
                                  },
                                  PJRujm5PP: {
                                    height: 516,
                                    width: `min(min(max(max(${p?.width || `100vw`}, 1px) - 64px, 1px), 900px), 400px)`,
                                    y: (p?.y || 0) + 0 + 0 + 0 + 5862.2 + 0 + 60 + 0 + 174,
                                  },
                                },
                                children: c(L, {
                                  height: 575,
                                  width: `min(min(max(max(${p?.width || `100vw`}, 1px) - 80px, 1px), 1200px), 500px)`,
                                  y: (p?.y || 0) + 0 + 0 + 0 + 6142.2 + 0 + 100 + 0 + 174,
                                  children: c(N, {
                                    className: `framer-1sjsuhg-container`,
                                    nodeId: `tOgr8kXaC`,
                                    scopeId: `augiA20Il`,
                                    children: c(W, {
                                      breakpoint: C,
                                      overrides: {
                                        iXecpxkLq: {
                                          style: {
                                            height: `100%`,
                                            maxWidth: `100%`,
                                            width: `100%`,
                                          },
                                        },
                                        PJRujm5PP: {
                                          style: {
                                            height: `100%`,
                                            maxWidth: `100%`,
                                            width: `100%`,
                                          },
                                        },
                                      },
                                      children: c(Q, {
                                        height: `100%`,
                                        id: `tOgr8kXaC`,
                                        layoutId: `tOgr8kXaC`,
                                        style: { maxWidth: `100%`, width: `100%` },
                                        variant: $(`NHWET5FGi`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                              }),
                            ],
                          }),
                        }),
                      }),
                      c(L, {
                        children: c(N, {
                          className: `framer-bnv1pm-container`,
                          "data-code-component-plugin-id": `api`,
                          isAuthoredByUser: !0,
                          isModuleExternal: !0,
                          nodeId: `BzFpI4oPM`,
                          scopeId: `augiA20Il`,
                          children: c(be, {
                            background: `var(--token-8653b9f1-2239-467c-976d-78959f47dace, rgb(255, 249, 242))`,
                            crossColor: `var(--token-561b5d75-ae0f-4302-a791-a2d3872e2c95, rgba(0, 0, 0, 0.1))`,
                            crossSize: 5,
                            crossWidth: 0.7,
                            height: `100%`,
                            id: `BzFpI4oPM`,
                            layoutId: `BzFpI4oPM`,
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
                c(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      }),
      [
        `.framer-UCx3k.framer-lux5qc, .framer-UCx3k .framer-lux5qc { display: block; }`,
        `.framer-UCx3k.framer-72rtr7 { align-content: center; align-items: center; background-color: var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, #ffffff); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-UCx3k .framer-1yqc2l0 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-UCx3k .framer-k5ju24 { flex: none; height: 100vh; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 100%; z-index: 1; }`,
        `.framer-UCx3k .framer-j7zcv1-container { flex: none; height: 400px; left: calc(50.00000000000002% - 700px / 2); position: absolute; top: calc(50.00000000000002% - 400px / 2); width: 700px; z-index: 2; }`,
        `.framer-UCx3k .framer-1evup6g-container { bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; }`,
        `.framer-UCx3k .framer-ite295-container { flex: none; height: 474px; left: 24px; position: absolute; right: 24px; top: 100px; }`,
        `.framer-UCx3k .framer-et38pt, .framer-UCx3k .framer-1klfbm5, .framer-UCx3k .framer-eefvod, .framer-UCx3k .framer-i6gafk { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-UCx3k .framer-1ikzrer, .framer-UCx3k .framer-j94fjj, .framer-UCx3k .framer-9v5h6y { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 100px 40px 100px 40px; position: relative; width: 1px; }`,
        `.framer-UCx3k .framer-1af1sbd, .framer-UCx3k .framer-mdieos, .framer-UCx3k .framer-81c6wx { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 60px; height: min-content; justify-content: flex-start; max-width: 1200px; overflow: visible; padding: 0px; position: relative; width: 1px; }`,
        `.framer-UCx3k .framer-9lk6q9-container, .framer-UCx3k .framer-1bmawqs-container, .framer-UCx3k .framer-mvz5x0-container, .framer-UCx3k .framer-12800bj-container, .framer-UCx3k .framer-n6php2-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-UCx3k .framer-nzwzae { --border-bottom-width: 1.2px; --border-color: var(--token-3886f447-d2f4-4544-8901-fa714ec88a15, #039754); --border-left-width: 1.2px; --border-right-width: 1.2px; --border-style: solid; --border-top-width: 1.2px; align-content: center; align-items: center; background-color: var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, #ffffff); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; max-width: 700px; overflow: visible; padding: 60px; position: relative; width: 100%; }`,
        `.framer-UCx3k .framer-15mhb98-container { flex: none; height: auto; position: relative; width: 100%; z-index: 1; }`,
        `.framer-UCx3k .framer-6e30qg { -webkit-filter: grayscale(0.35) hue-rotate(162deg); aspect-ratio: 1 / 1; filter: grayscale(0.35) hue-rotate(162deg); flex: none; height: auto; left: -64px; overflow: var(--overflow-clip-fallback, clip); position: absolute; top: -64px; width: 150px; will-change: var(--framer-will-change-filter-override, filter); z-index: 2; }`,
        `.framer-UCx3k .framer-fdx5rc { -webkit-filter: hue-rotate(269deg); aspect-ratio: 1 / 1; bottom: -64px; filter: hue-rotate(269deg); flex: none; height: auto; overflow: var(--overflow-clip-fallback, clip); position: absolute; right: -64px; width: 150px; will-change: var(--framer-will-change-filter-override, filter); z-index: 2; }`,
        `.framer-UCx3k .framer-zkasf6 { --border-bottom-width: 1.3px; --border-color: var(--token-3886f447-d2f4-4544-8901-fa714ec88a15, #039754); --border-left-width: 1.3px; --border-right-width: 1.3px; --border-style: solid; --border-top-width: 1.3px; aspect-ratio: 1 / 1; background-color: var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, #ffffff); flex: none; gap: 10px; height: auto; left: -4px; overflow: visible; position: absolute; top: -4px; width: 9px; z-index: 1; }`,
        `.framer-UCx3k .framer-1o8ldlw { --border-bottom-width: 1.3px; --border-color: var(--token-3886f447-d2f4-4544-8901-fa714ec88a15, #039754); --border-left-width: 1.3px; --border-right-width: 1.3px; --border-style: solid; --border-top-width: 1.3px; background-color: var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, #ffffff); bottom: -4px; flex: none; height: 9px; left: -4px; overflow: visible; position: absolute; width: 9px; z-index: 1; }`,
        `.framer-UCx3k .framer-1kezyzs { --border-bottom-width: 1.3px; --border-color: var(--token-3886f447-d2f4-4544-8901-fa714ec88a15, #039754); --border-left-width: 1.3px; --border-right-width: 1.3px; --border-style: solid; --border-top-width: 1.3px; background-color: var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, #ffffff); flex: none; gap: 10px; height: 9px; overflow: visible; position: absolute; right: -4px; top: -4px; width: 9px; z-index: 1; }`,
        `.framer-UCx3k .framer-130ifhj { --border-bottom-width: 1.3px; --border-color: var(--token-3886f447-d2f4-4544-8901-fa714ec88a15, #039754); --border-left-width: 1.3px; --border-right-width: 1.3px; --border-style: solid; --border-top-width: 1.3px; aspect-ratio: 1 / 1; background-color: var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, #ffffff); bottom: -4px; flex: none; gap: 10px; height: auto; overflow: visible; position: absolute; right: -4px; width: 9px; z-index: 1; }`,
        `.framer-UCx3k .framer-a0zqn1 { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 100px 40px 100px 40px; position: relative; width: 1px; }`,
        `.framer-UCx3k .framer-cmnrf4 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 80px; height: min-content; justify-content: flex-start; max-width: 1200px; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-UCx3k .framer-1anzp2m { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-UCx3k .framer-vkswj9, .framer-UCx3k .framer-1fjsdw6, .framer-UCx3k .framer-1w3eyj1 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-UCx3k .framer-s1nvq6 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 80px; height: min-content; justify-content: center; padding: 0px; position: relative; width: min-content; }`,
        `.framer-UCx3k .framer-vwcf5y { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }`,
        `.framer-UCx3k .framer-ek7uch-container { flex: none; height: auto; max-width: 1000px; position: relative; width: auto; }`,
        `.framer-UCx3k .framer-1jq9nzw { --border-bottom-width: 1px; --border-color: rgba(136, 136, 136, 0.2); --border-left-width: 1px; --border-right-width: 1px; --border-style: dashed; --border-top-width: 1px; align-content: center; align-items: center; background-color: rgba(204, 204, 204, 0.2); border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-left-radius: 20px; border-top-right-radius: 20px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 100px; justify-content: center; min-height: 100%; min-width: 100%; padding: 10px; position: relative; width: min-content; }`,
        `.framer-UCx3k .framer-1lv58nj { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-UCx3k .framer-108n6fy-container { -webkit-mask: linear-gradient(0deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.8) 19.768655711206897%, rgb(0, 0, 0) 50.239089439655174%, rgba(0, 0, 0, 0.8) 80.56808997844827%, rgba(0, 0, 0, 0) 100%) add; bottom: 0px; flex: none; left: 0px; mask: linear-gradient(0deg, rgba(0,0,0,0) 0%, rgba(0, 0, 0, 0.8) 19.768655711206897%, rgb(0, 0, 0) 50.239089439655174%, rgba(0, 0, 0, 0.8) 80.56808997844827%, rgba(0, 0, 0, 0) 100%) add; position: absolute; right: 0px; top: 0px; z-index: 0; }`,
        `.framer-UCx3k .framer-j8i7g7 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: sticky; top: 150px; width: 100%; z-index: 1; }`,
        `.framer-UCx3k .framer-17hbv6o { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 80px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-UCx3k .framer-pi5af7 { align-content: center; align-items: center; background-color: var(--token-e1510d18-7953-4efa-8767-d3cb45534d35, #f4ac28); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 24px; position: sticky; top: 350px; width: 280px; z-index: 1; }`,
        `.framer-UCx3k .framer-1ad7g83, .framer-UCx3k .framer-2540dn, .framer-UCx3k .framer-10nvl9q, .framer-UCx3k .framer-h8ygjr { -webkit-filter: grayscale(0); filter: grayscale(0); flex: none; height: 186px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 100%; will-change: var(--framer-will-change-filter-override, filter); }`,
        `.framer-UCx3k .framer-xbk2zu, .framer-UCx3k .framer-1hkjo49, .framer-UCx3k .framer-76tk1g, .framer-UCx3k .framer-23tgsg { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-UCx3k .framer-r0fo1g { align-content: center; align-items: center; background-color: var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, #008ff0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 24px; position: sticky; top: 350px; width: 280px; z-index: 1; }`,
        `.framer-UCx3k .framer-1d1tapn { align-content: center; align-items: center; background-color: var(--token-040d3d86-1538-4ae9-a142-5059428f767b, #8427de); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 24px; position: sticky; top: 350px; width: 280px; z-index: 1; }`,
        `.framer-UCx3k .framer-18w2ssn { align-content: center; align-items: center; background-color: var(--token-3886f447-d2f4-4544-8901-fa714ec88a15, #039754); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 24px; position: sticky; top: 350px; width: 280px; z-index: 1; }`,
        `.framer-UCx3k .framer-1uzdkky { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-UCx3k .framer-1sjsuhg-container { flex: none; height: auto; max-width: 500px; position: relative; width: 100%; }`,
        `.framer-UCx3k .framer-bnv1pm-container { bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 0; }`,
        ...nt,
        ...Me,
        `.framer-UCx3k[data-border="true"]::after, .framer-UCx3k [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-UCx3k.framer-72rtr7 { width: 810px; } .framer-UCx3k .framer-j7zcv1-container { left: calc(50.00000000000002% - 600px / 2); width: 600px; } .framer-UCx3k .framer-1ikzrer, .framer-UCx3k .framer-a0zqn1, .framer-UCx3k .framer-j94fjj, .framer-UCx3k .framer-9v5h6y { padding: 60px 32px 60px 32px; } .framer-UCx3k .framer-1af1sbd, .framer-UCx3k .framer-cmnrf4, .framer-UCx3k .framer-mdieos, .framer-UCx3k .framer-81c6wx { max-width: 900px; } .framer-UCx3k .framer-nzwzae { max-width: 600px; padding: 40px; } .framer-UCx3k .framer-s1nvq6, .framer-UCx3k .framer-vwcf5y { width: 100%; } .framer-UCx3k .framer-ek7uch-container { flex: 1 0 0px; width: 1px; } .framer-UCx3k .framer-1sjsuhg-container { height: 516px; max-width: 400px; }}`,
        `@media (max-width: 809.98px) { .framer-UCx3k.framer-72rtr7 { width: 390px; } .framer-UCx3k .framer-1ikzrer, .framer-UCx3k .framer-a0zqn1, .framer-UCx3k .framer-j94fjj, .framer-UCx3k .framer-9v5h6y { padding: 60px 16px 60px 16px; } .framer-UCx3k .framer-1af1sbd, .framer-UCx3k .framer-mdieos, .framer-UCx3k .framer-81c6wx { gap: 40px; max-width: 500px; } .framer-UCx3k .framer-nzwzae { padding: 32px; } .framer-UCx3k .framer-6e30qg { left: -40px; top: -40px; width: 100px; } .framer-UCx3k .framer-fdx5rc { bottom: -40px; right: -40px; width: 100px; } .framer-UCx3k .framer-cmnrf4 { max-width: 500px; } .framer-UCx3k .framer-s1nvq6, .framer-UCx3k .framer-vwcf5y { width: 100%; } .framer-UCx3k .framer-ek7uch-container { flex: 1 0 0px; width: 1px; } .framer-UCx3k .framer-pi5af7, .framer-UCx3k .framer-r0fo1g, .framer-UCx3k .framer-1d1tapn, .framer-UCx3k .framer-18w2ssn { top: 250px; } .framer-UCx3k .framer-1w3eyj1 { --framer-text-wrap-override: balance; width: 100%; } .framer-UCx3k .framer-1sjsuhg-container { height: 499px; }}`,
      ],
      `framer-UCx3k`
    )),
    (Ar.displayName = `Home`),
    (Ar.defaultProps = { height: 7695.5, width: 1200 }),
    A(
      Ar,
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
        ...Yn,
        ...Xn,
        ...Qn,
        ...$n,
        ...er,
        ...nr,
        ...rr,
        ...ar,
        ...or,
        ...D(rt),
        ...D(Ne),
      ],
      { supportsExplicitInterCodegen: !0 }
    ),
    (Ar.loader = {
      load: (e, t) => {
        let n = t.locale,
          r = j.get(Tr(), n);
        return Promise.allSettled([
          r.preload(),
          R(J, {}, t),
          R(X, {}, t),
          R(Je, {}, t),
          R(Xe, {}, t),
          R(Q, {}, t),
          (async () => {
            let e = (await r.readMaybeAsync()) ?? [];
            return Promise.allSettled(e.flatMap((e) => R(Qe, {}, t)));
          })(),
        ]);
      },
    }),
    (jr = {
      exports: {
        Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
        default: {
          type: `reactComponent`,
          name: `FrameraugiA20Il`,
          slots: [],
          annotations: {
            framerComponentViewportWidth: `true`,
            framerIntrinsicHeight: `7695.5`,
            framerColorSyntax: `true`,
            framerScrollSections: `false`,
            framerResponsiveScreen: `true`,
            framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"PJRujm5PP":{"layout":["fixed","auto"]},"iXecpxkLq":{"layout":["fixed","auto"]}}}`,
            framerContractVersion: `1`,
            framerIntrinsicWidth: `1200`,
            framerAcceptsLayoutTemplate: `true`,
            framerDisplayContentsDiv: `false`,
            framerLayoutTemplateFlowEffect: `true`,
            framerImmutableVariables: `true`,
            framerAutoSizeImages: `true`,
          },
        },
        queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
        __FramerMetadata__: { type: `variable` },
      },
    }));
})();
export { jr as __FramerMetadata__, Ar as default, lr as queryParamNames };
//# sourceMappingURL=0TIYLlg0zDXV7XAkLjiGP7m8QWk9UIbo2J0FYBMTdmg.3jZC8gsf.mjs.map
