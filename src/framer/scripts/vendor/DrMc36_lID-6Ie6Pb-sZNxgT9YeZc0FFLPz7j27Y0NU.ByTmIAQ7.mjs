import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import {
  A as t,
  C as n,
  D as r,
  N as ee,
  c as i,
  g as a,
  k as o,
  l as s,
  o as c,
  v as te,
} from "./react.D20wc1Tc.mjs";
import { S as l, a as u, r as ne, t as d } from "./motion.dIZRJ3xm.mjs";
import {
  G as f,
  L as p,
  R as m,
  S as re,
  T as h,
  a as g,
  c as _,
  ct as v,
  dt as ie,
  ft as ae,
  i as y,
  j as b,
  k as x,
  ot as S,
  rt as C,
  st as w,
  v as T,
  yt as E,
} from "./framer.9TKoOL6R.mjs";
import { a as D, i as O, o as k, r as A } from "./shared-lib.CsLclAem.mjs";
import { i as j, n as M, r as N, t as P } from "./vmoSMyLy7.C3YcO-by.mjs";
import { n as F, t as I } from "./m6niSD043.ByBPRVA1.mjs";
import { n as L, t as R } from "./oU1uE_Hax.C-XmZks8.mjs";
import oe, { t as se } from "./_UwbTIRwKZFCo1MuJs7U-ueImiZDJnIrr0X1fWy2o2k.D9kk4HTp.mjs";
var z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q, $;
e(() => {
  (c(),
    f(),
    d(),
    n(),
    O(),
    F(),
    L(),
    k(),
    j(),
    se(),
    (z = p(I)),
    (B = p(R)),
    (V = p(D)),
    (H = p(A)),
    (U = {
      i7j9i6scS: `(min-width: 810px) and (max-width: 1199.98px)`,
      vJ2ZxeEzZ: `(min-width: 1200px)`,
      x8kKxAUO2: `(max-width: 809.98px)`,
    }),
    (W = []),
    (G = `framer-XQBjb`),
    (K = {
      i7j9i6scS: `framer-v-x0fg6a`,
      vJ2ZxeEzZ: `framer-v-dbz0r9`,
      x8kKxAUO2: `framer-v-1fpdfti`,
    }),
    (q = (e, t, n) => (e && t ? `position` : n)),
    (J = (...e) => {
      for (let t of e) if (t && typeof t == `string`) return t;
    }),
    (Y = { Desktop: `vJ2ZxeEzZ`, Phone: `x8kKxAUO2`, Tablet: `i7j9i6scS` }),
    (X = ({ value: e }) =>
      v()
        ? null
        : i(`style`, { dangerouslySetInnerHTML: { __html: e }, "data-framer-html-style": `` })),
    (Z = ({ height: e, id: t, width: n, ...r }) => ({
      ...r,
      variant: Y[r.variant] ?? r.variant ?? `vJ2ZxeEzZ`,
    })),
    (Q = E(
      a(function (e, n) {
        let a = r(null),
          c = n ?? a,
          d = te(),
          { activeLocale: f, setLocale: p } = ie(),
          m = C(),
          { style: h, className: v, layoutId: b, variant: E, ...O } = Z(e);
        ae(t(() => oe({}, f), [f]));
        let [k, j] = w(E, U, !1),
          M = x(G, P),
          N = o(_)?.isLayoutTemplate,
          F = !!o(u)?.transition?.layout,
          L = q(N, F);
        return (
          S({}),
          i(_.Provider, {
            value: {
              activeVariantId: k,
              humanReadableVariantMap: Y,
              primaryVariantId: `vJ2ZxeEzZ`,
              variantClassNames: K,
            },
            children: s(ne, {
              id: b ?? d,
              children: [
                i(X, { value: `html body { background: rgb(255, 255, 255); }` }),
                i(l.div, {
                  ...O,
                  className: x(M, `framer-dbz0r9`, v),
                  ref: c,
                  style: { ...h },
                  children: s(l.main, {
                    className: `framer-ubz7x7`,
                    "data-framer-name": `Main`,
                    layout: L,
                    children: [
                      i(`section`, {
                        className: `framer-j20amk`,
                        "data-framer-name": `Hero`,
                        children: s(`div`, {
                          className: `framer-1xnvf0h`,
                          "data-framer-name": `Content container`,
                          children: [
                            s(`div`, {
                              className: `framer-qw12tq`,
                              "data-framer-name": `Content`,
                              children: [
                                i(T, {
                                  breakpoint: k,
                                  overrides: {
                                    i7j9i6scS: {
                                      y: (m?.y || 0) + 0 + 0 + 0 + 0 + 0 + 60 + 0 + 0 + 343.8,
                                    },
                                    x8kKxAUO2: {
                                      y: (m?.y || 0) + 0 + 0 + 0 + 0 + 0 + 60 + 343.8 + 0 + 0,
                                    },
                                  },
                                  children: i(y, {
                                    height: 38,
                                    y: (m?.y || 0) + 0 + 0 + 0 + 0 + 0 + 100 + 0 + 0 + 303.8,
                                    children: i(g, {
                                      className: `framer-3elvc3-container`,
                                      nodeId: `pPr2U7xOK`,
                                      scopeId: `hXvtk5niM`,
                                      children: i(I, {
                                        DGSKZCOkB: {
                                          borderColor: `var(--token-3886f447-d2f4-4544-8901-fa714ec88a15, rgb(3, 151, 84))`,
                                          borderStyle: `solid`,
                                          borderWidth: 1.3,
                                        },
                                        height: `100%`,
                                        id: `pPr2U7xOK`,
                                        layoutId: `pPr2U7xOK`,
                                        QjrPXpzFN: `404 error`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                                i(re, {
                                  __fromCanvasComponent: !0,
                                  children: i(ee, {
                                    children: i(`h1`, {
                                      className: `framer-styles-preset-18vpnm8`,
                                      "data-styles-preset": `vmoSMyLy7`,
                                      dir: `auto`,
                                      children: `Page not found`,
                                    }),
                                  }),
                                  className: `framer-12iw54o`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                i(T, {
                                  breakpoint: k,
                                  overrides: {
                                    i7j9i6scS: {
                                      y: (m?.y || 0) + 0 + 0 + 0 + 0 + 0 + 60 + 0 + 0 + 492.2,
                                    },
                                    x8kKxAUO2: {
                                      y: (m?.y || 0) + 0 + 0 + 0 + 0 + 0 + 60 + 343.8 + 0 + 148.4,
                                    },
                                  },
                                  children: i(y, {
                                    height: 44,
                                    y: (m?.y || 0) + 0 + 0 + 0 + 0 + 0 + 100 + 0 + 0 + 452.2,
                                    children: i(g, {
                                      className: `framer-xyuy20-container`,
                                      nodeId: `GP9K6LE69`,
                                      scopeId: `hXvtk5niM`,
                                      children: i(R, {
                                        height: `100%`,
                                        id: `GP9K6LE69`,
                                        layoutId: `GP9K6LE69`,
                                        Ug9y9ravf: `Back to home`,
                                        variant: J(`PnqZMj4XE`),
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                              ],
                            }),
                            i(y, {
                              children: i(g, {
                                className: `framer-p8wa0x-container`,
                                "data-code-component-plugin-id": `api`,
                                "data-framer-name": `AnimatedRibbons`,
                                isAuthoredByUser: !0,
                                name: `AnimatedRibbons`,
                                nodeId: `MNJY1JGJ0`,
                                scopeId: `hXvtk5niM`,
                                children: i(T, {
                                  breakpoint: k,
                                  overrides: {
                                    i7j9i6scS: {
                                      redPlacement: { rotation: 0, scale: 1, x: 10, y: 80 },
                                    },
                                    x8kKxAUO2: {
                                      redPlacement: { rotation: 0, scale: 1, x: 10, y: 0 },
                                      strokeWidth: 40,
                                    },
                                  },
                                  children: i(D, {
                                    animate: !0,
                                    animationTrigger: `onLoad`,
                                    background: `rgba(255, 249, 242, 0)`,
                                    blue: `rgb(23, 207, 105)`,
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
                                    id: `MNJY1JGJ0`,
                                    inViewAmount: 30,
                                    layoutId: `MNJY1JGJ0`,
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
                      i(y, {
                        children: i(g, {
                          className: `framer-1s0pp4a-container`,
                          "data-code-component-plugin-id": `api`,
                          isAuthoredByUser: !0,
                          isModuleExternal: !0,
                          nodeId: `hZ2F9esVU`,
                          scopeId: `hXvtk5niM`,
                          children: i(A, {
                            background: `var(--token-8653b9f1-2239-467c-976d-78959f47dace, rgb(255, 249, 242))`,
                            crossColor: `var(--token-561b5d75-ae0f-4302-a791-a2d3872e2c95, rgba(0, 0, 0, 0.1))`,
                            crossSize: 5,
                            crossWidth: 0.7,
                            height: `100%`,
                            id: `hZ2F9esVU`,
                            layoutId: `hZ2F9esVU`,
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
                i(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      }),
      [
        `.framer-XQBjb.framer-1ulnb4w, .framer-XQBjb .framer-1ulnb4w { display: block; }`,
        `.framer-XQBjb.framer-dbz0r9 { align-content: center; align-items: center; background-color: #ffffff; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 1000px; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-XQBjb .framer-ubz7x7 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-XQBjb .framer-j20amk { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 100vh; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-XQBjb .framer-1xnvf0h { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 100vh; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 100px 40px 100px 40px; position: relative; width: 1px; }`,
        `.framer-XQBjb .framer-qw12tq { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: 1px; justify-content: center; max-width: 1000px; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-XQBjb .framer-3elvc3-container, .framer-XQBjb .framer-xyuy20-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-XQBjb .framer-12iw54o { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-XQBjb .framer-p8wa0x-container, .framer-XQBjb .framer-1s0pp4a-container { bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 0; }`,
        ...M,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-XQBjb.framer-dbz0r9 { width: 810px; } .framer-XQBjb .framer-1xnvf0h { padding: 60px 32px 60px 32px; } .framer-XQBjb .framer-qw12tq { max-width: 800px; }}`,
        `@media (max-width: 809.98px) { .framer-XQBjb.framer-dbz0r9 { width: 390px; } .framer-XQBjb .framer-j20amk { height: min-content; } .framer-XQBjb .framer-1xnvf0h { padding: 60px 16px 60px 16px; } .framer-XQBjb .framer-qw12tq { flex: none; height: min-content; justify-content: flex-start; }}`,
      ],
      `framer-XQBjb`
    )),
    (Q.displayName = `404`),
    (Q.defaultProps = { height: 1572, width: 1200 }),
    h(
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
        ...z,
        ...B,
        ...V,
        ...H,
        ...m(N),
      ],
      { supportsExplicitInterCodegen: !0 }
    ),
    (Q.loader = { load: (e, t) => (t.locale, Promise.allSettled([b(I, {}, t), b(R, {}, t)])) }),
    ($ = {
      exports: {
        default: {
          type: `reactComponent`,
          name: `FramerhXvtk5niM`,
          slots: [],
          annotations: {
            framerIntrinsicWidth: `1200`,
            framerComponentViewportWidth: `true`,
            framerScrollSections: `false`,
            framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","fixed"]},"i7j9i6scS":{"layout":["fixed","fixed"]},"x8kKxAUO2":{"layout":["fixed","fixed"]}}}`,
            framerAutoSizeImages: `true`,
            framerIntrinsicHeight: `1572`,
            framerAcceptsLayoutTemplate: `true`,
            framerColorSyntax: `true`,
            framerResponsiveScreen: `true`,
            framerLayoutTemplateFlowEffect: `true`,
            framerImmutableVariables: `true`,
            framerContractVersion: `1`,
            framerDisplayContentsDiv: `false`,
          },
        },
        queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
        Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
        __FramerMetadata__: { type: `variable` },
      },
    }));
})();
export { $ as __FramerMetadata__, Q as default, W as queryParamNames };
//# sourceMappingURL=DrMc36_lID-6Ie6Pb-sZNxgT9YeZc0FFLPz7j27Y0NU.ByTmIAQ7.mjs.map
