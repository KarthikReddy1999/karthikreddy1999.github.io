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
  o as l,
  s as ee,
  v as te,
} from "./react.D20wc1Tc.mjs";
import { S as u, a as ne, r as d, t as f } from "./motion.dIZRJ3xm.mjs";
import {
  G as p,
  L as m,
  R as h,
  S as g,
  T as _,
  Z as re,
  _ as ie,
  a as v,
  c as y,
  ct as b,
  dt as ae,
  ft as oe,
  ht as se,
  i as x,
  j as S,
  k as C,
  mt as w,
  n as ce,
  ot as le,
  rt as ue,
  st as de,
  ut as fe,
  v as T,
  x as pe,
  yt as E,
} from "./framer.9TKoOL6R.mjs";
import { a as D, i as me, o as O, r as k } from "./shared-lib.CsLclAem.mjs";
import { i as A, n as he, r as j, t as ge } from "./YxLEVfgsz.Cv_xCNWE.mjs";
import { n as M, t as N } from "./u_kdSy6zO.DoHPAQCY.mjs";
import { a as _e, r as ve } from "./Tq4iFPNqU.BbQdxYtn.mjs";
import ye, { t as be } from "./yh-s3mYuhpNWopZ5LbwmmhxpcjpGZfewN5uihxHTlp0.D9YEW0xk.mjs";
var P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q, $, xe;
e(() => {
  (l(),
    p(),
    f(),
    n(),
    me(),
    M(),
    O(),
    ve(),
    A(),
    be(),
    (P = m(N)),
    (F = m(D)),
    (I = m(k)),
    (L = {
      L8Qir9I6Q: `(min-width: 810px) and (max-width: 1199.98px)`,
      uq4pH0Ivn: `(min-width: 1200px)`,
      YSl_h0_zM: `(max-width: 809.98px)`,
    }),
    (R = []),
    (z = `framer-v2n5K`),
    (B = {
      L8Qir9I6Q: `framer-v-b9qfqg`,
      uq4pH0Ivn: `framer-v-4d5phk`,
      YSl_h0_zM: `framer-v-11j8lea`,
    }),
    (V = (e, t, n) => (e && t ? `position` : n)),
    (H = (e, t, n) => {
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
    (U = { dateStyle: `medium`, timeZone: `UTC` }),
    (W = (e, t) => H(e, U, t)),
    (G = (e) =>
      typeof e == `object` && e && typeof e.src == `string`
        ? e
        : typeof e == `string`
          ? { src: e }
          : void 0),
    (K = (...e) => {
      for (let t of e) if (t && typeof t == `string`) return t;
    }),
    (q = (e, t) =>
      typeof e == `string` && typeof t == `string` ? e.toLowerCase() === t.toLowerCase() : e === t),
    (J = () => ({
      from: { alias: `qoGwRs6SI`, data: _e, type: `Collection` },
      select: [
        { collection: `qoGwRs6SI`, name: `TYhwnj7r2`, type: `Identifier` },
        { collection: `qoGwRs6SI`, name: `M54Wn1knr`, type: `Identifier` },
        { collection: `qoGwRs6SI`, name: `LmAp7etgs`, type: `Identifier` },
        { collection: `qoGwRs6SI`, name: `LOzVFfwch`, type: `Identifier` },
        { collection: `qoGwRs6SI`, name: `HSDJeIiUe`, type: `Identifier` },
        { collection: `qoGwRs6SI`, name: `FL0Qq3lDp`, type: `Identifier` },
        { collection: `qoGwRs6SI`, name: `WXOoGY91l`, type: `Identifier` },
        { collection: `qoGwRs6SI`, name: `id`, type: `Identifier` },
      ],
    })),
    (Y = ({ query: e, pageSize: t, children: n }) => n(w(e))),
    (X = { Desktop: `uq4pH0Ivn`, Phone: `YSl_h0_zM`, Tablet: `L8Qir9I6Q` }),
    (Z = ({ value: e }) =>
      b()
        ? null
        : a(`style`, { dangerouslySetInnerHTML: { __html: e }, "data-framer-html-style": `` })),
    (Q = ({ height: e, id: t, width: n, ...r }) => ({
      ...r,
      variant: X[r.variant] ?? r.variant ?? `uq4pH0Ivn`,
    })),
    ($ = E(
      o(function (e, n) {
        let o = r(null),
          l = n ?? o,
          f = te(),
          { activeLocale: p, setLocale: m } = ae(),
          h = ue(),
          { style: _, className: re, layoutId: b, variant: S, ...w } = Q(e);
        oe(t(() => ye({}, p), [p]));
        let [E, me] = de(S, L, !1),
          O = C(z, ge),
          A = s(y)?.isLayoutTemplate,
          he = !!s(ne)?.transition?.layout,
          j = V(A, he),
          M = fe();
        return (
          se(),
          le({}),
          a(y.Provider, {
            value: {
              activeVariantId: E,
              humanReadableVariantMap: X,
              primaryVariantId: `uq4pH0Ivn`,
              variantClassNames: B,
            },
            children: c(d, {
              id: b ?? f,
              children: [
                a(Z, { value: `html body { background: rgb(255, 255, 255); }` }),
                a(u.div, {
                  ...w,
                  className: C(O, `framer-4d5phk`, re),
                  ref: l,
                  style: { ..._ },
                  children: c(u.main, {
                    className: `framer-1a41x5j`,
                    "data-framer-name": `Main`,
                    layout: j,
                    children: [
                      a(`section`, {
                        className: `framer-uvsx5b`,
                        "data-framer-name": `Projects`,
                        children: c(`div`, {
                          className: `framer-h2jc6d`,
                          "data-framer-name": `Content container`,
                          children: [
                            c(`div`, {
                              className: `framer-12ljp3a`,
                              "data-framer-name": `Content`,
                              children: [
                                a(`div`, {
                                  className: `framer-1j8tebx`,
                                  "data-framer-name": `Heading + tag`,
                                  children: a(T, {
                                    breakpoint: E,
                                    overrides: {
                                      YSl_h0_zM: {
                                        children: a(i, {
                                          children: a(`h1`, {
                                            className: `framer-styles-preset-q7xfa`,
                                            "data-styles-preset": `YxLEVfgsz`,
                                            dir: `auto`,
                                            style: { "--framer-text-alignment": `center` },
                                            children: `Projects worth exploring`,
                                          }),
                                        }),
                                      },
                                    },
                                    children: a(g, {
                                      __fromCanvasComponent: !0,
                                      children: a(i, {
                                        children: a(`h1`, {
                                          className: `framer-styles-preset-q7xfa`,
                                          "data-styles-preset": `YxLEVfgsz`,
                                          dir: `auto`,
                                          children: `Projects worth exploring`,
                                        }),
                                      }),
                                      className: `framer-cru6c0`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                }),
                                a(`div`, {
                                  className: `framer-17khwb9`,
                                  children: a(ce, {
                                    children: a(Y, {
                                      query: J(),
                                      children: (e, t, n) => {
                                        let r = e?.length ?? 0,
                                          o = q(r, 0);
                                        return c(ee, {
                                          children: [
                                            e?.map(
                                              (
                                                {
                                                  FL0Qq3lDp: e,
                                                  HSDJeIiUe: t,
                                                  id: n,
                                                  LmAp7etgs: r,
                                                  LOzVFfwch: i,
                                                  M54Wn1knr: o,
                                                  TYhwnj7r2: s,
                                                  WXOoGY91l: c,
                                                },
                                                l
                                              ) => (
                                                (s ??= ``),
                                                (r ??= ``),
                                                (i ??= ``),
                                                (e ??= ``),
                                                (c ??= ``),
                                                a(
                                                  d,
                                                  {
                                                    id: `qoGwRs6SI-${n}`,
                                                    children: a(ie.Provider, {
                                                      value: { FL0Qq3lDp: e },
                                                      children: a(`div`, {
                                                        className: `framer-10l40tc`,
                                                        children: a(pe, {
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
                                                            a(T, {
                                                              breakpoint: E,
                                                              overrides: {
                                                                L8Qir9I6Q: {
                                                                  width: `min(max(min(max(${h?.width || `100vw`} - 40px, 1px) - 64px, 900px), 1px), 1000px)`,
                                                                },
                                                                YSl_h0_zM: {
                                                                  width: `min(max(min(max(${h?.width || `100vw`} - 40px, 1px) - 32px, 500px), 1px), 1000px)`,
                                                                  y:
                                                                    (h?.y || 0) +
                                                                    160 +
                                                                    0 +
                                                                    0 +
                                                                    0 +
                                                                    0 +
                                                                    150 +
                                                                    0 +
                                                                    0 +
                                                                    130.6 +
                                                                    0 +
                                                                    2079 +
                                                                    0,
                                                                },
                                                              },
                                                              children: a(x, {
                                                                height: 583,
                                                                width: `1000px`,
                                                                y:
                                                                  (h?.y || 0) +
                                                                  160 +
                                                                  0 +
                                                                  0 +
                                                                  0 +
                                                                  0 +
                                                                  200 +
                                                                  0 +
                                                                  0 +
                                                                  130.6 +
                                                                  0 +
                                                                  2079 +
                                                                  0,
                                                                children: a(v, {
                                                                  className: `framer-a4lbgx-container`,
                                                                  nodeId: `gU3vOsbqk`,
                                                                  scopeId: `XwlkX_tMG`,
                                                                  children: a(T, {
                                                                    breakpoint: E,
                                                                    overrides: {
                                                                      L8Qir9I6Q: {
                                                                        style: {
                                                                          maxWidth: `100%`,
                                                                          width: `100%`,
                                                                        },
                                                                        variant: K(`rY6tPrQUP`),
                                                                        WVLX19MhQ: e[1],
                                                                      },
                                                                      YSl_h0_zM: {
                                                                        style: {
                                                                          maxWidth: `100%`,
                                                                          width: `100%`,
                                                                        },
                                                                        variant: K(`ErESZjmgW`),
                                                                        WVLX19MhQ: e[2],
                                                                      },
                                                                    },
                                                                    children: a(N, {
                                                                      DcFxBMRSs: G(t),
                                                                      E4_lKDt7_: i,
                                                                      FpTBll0n9: s,
                                                                      height: `100%`,
                                                                      id: `gU3vOsbqk`,
                                                                      IXtKN5i0N: W(o, M),
                                                                      layoutId: `gU3vOsbqk`,
                                                                      qftrulWUh: r,
                                                                      style: { maxWidth: `100%` },
                                                                      variant: K(`oMry_A2FG`),
                                                                      width: `100%`,
                                                                      WVLX19MhQ: e[0],
                                                                      XfCx3ACTz: c,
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
                                            o !== !1 &&
                                              a(`div`, {
                                                className: `framer-jaithp`,
                                                "data-border": !0,
                                                "data-framer-name": `Empty State`,
                                                children: a(g, {
                                                  __fromCanvasComponent: !0,
                                                  children: a(i, {
                                                    children: a(`p`, {
                                                      dir: `auto`,
                                                      style: {
                                                        "--framer-text-color": `rgb(153, 153, 153)`,
                                                      },
                                                      children: `No items`,
                                                    }),
                                                  }),
                                                  className: `framer-fc8qbh`,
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
                            a(x, {
                              children: a(v, {
                                className: `framer-101f4h2-container`,
                                "data-code-component-plugin-id": `api`,
                                "data-framer-name": `AnimatedRibbons`,
                                isAuthoredByUser: !0,
                                name: `AnimatedRibbons`,
                                nodeId: `O3v1p2aUZ`,
                                scopeId: `XwlkX_tMG`,
                                children: a(T, {
                                  breakpoint: E,
                                  overrides: {
                                    L8Qir9I6Q: {
                                      redPlacement: { rotation: 0, scale: 1, x: 10, y: 80 },
                                    },
                                    YSl_h0_zM: {
                                      redPlacement: { rotation: 0, scale: 1, x: 10, y: 0 },
                                      strokeWidth: 40,
                                    },
                                  },
                                  children: a(D, {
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
                                    id: `O3v1p2aUZ`,
                                    inViewAmount: 15,
                                    layoutId: `O3v1p2aUZ`,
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
                      a(x, {
                        children: a(v, {
                          className: `framer-1t0u6g4-container`,
                          "data-code-component-plugin-id": `api`,
                          isAuthoredByUser: !0,
                          isModuleExternal: !0,
                          nodeId: `UEHTN6DO3`,
                          scopeId: `XwlkX_tMG`,
                          children: a(k, {
                            background: `var(--token-8653b9f1-2239-467c-976d-78959f47dace, rgb(255, 249, 242))`,
                            crossColor: `var(--token-561b5d75-ae0f-4302-a791-a2d3872e2c95, rgba(0, 0, 0, 0.1))`,
                            crossSize: 5,
                            crossWidth: 0.7,
                            height: `100%`,
                            id: `UEHTN6DO3`,
                            layoutId: `UEHTN6DO3`,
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
                a(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      }),
      [
        `.framer-v2n5K.framer-9k3jei, .framer-v2n5K .framer-9k3jei { display: block; }`,
        `.framer-v2n5K.framer-4d5phk { align-content: center; align-items: center; background-color: #ffffff; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 160px 20px 160px 20px; position: relative; width: 1200px; }`,
        `.framer-v2n5K .framer-1a41x5j { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-v2n5K .framer-uvsx5b { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-v2n5K .framer-h2jc6d { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 200px 40px 100px 40px; position: relative; width: 1px; }`,
        `.framer-v2n5K .framer-12ljp3a { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 80px; height: min-content; justify-content: flex-start; max-width: 1200px; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-v2n5K .framer-1j8tebx { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
        `.framer-v2n5K .framer-cru6c0 { --framer-link-text-color: #0099ff; --framer-link-text-decoration: underline; flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-v2n5K .framer-17khwb9 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 80px; height: min-content; justify-content: center; padding: 0px; position: relative; width: min-content; }`,
        `.framer-v2n5K .framer-10l40tc { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }`,
        `.framer-v2n5K .framer-a4lbgx-container { flex: none; height: auto; max-width: 1000px; position: relative; width: auto; }`,
        `.framer-v2n5K .framer-jaithp { --border-bottom-width: 1px; --border-color: rgba(136, 136, 136, 0.2); --border-left-width: 1px; --border-right-width: 1px; --border-style: dashed; --border-top-width: 1px; align-content: center; align-items: center; background-color: rgba(204, 204, 204, 0.2); border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-left-radius: 20px; border-top-right-radius: 20px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 100px; justify-content: center; min-height: 100%; min-width: 100%; padding: 10px; position: relative; width: min-content; }`,
        `.framer-v2n5K .framer-fc8qbh { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-v2n5K .framer-101f4h2-container { -webkit-mask: linear-gradient(0deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.8) 19.768655711206897%, rgb(0, 0, 0) 50.239089439655174%, rgba(0, 0, 0, 0.8) 80.56808997844827%, rgba(0, 0, 0, 0) 100%) add; bottom: 0px; flex: none; left: 0px; mask: linear-gradient(0deg, rgba(0,0,0,0) 0%, rgba(0, 0, 0, 0.8) 19.768655711206897%, rgb(0, 0, 0) 50.239089439655174%, rgba(0, 0, 0, 0.8) 80.56808997844827%, rgba(0, 0, 0, 0) 100%) add; position: absolute; right: 0px; top: 0px; z-index: 0; }`,
        `.framer-v2n5K .framer-1t0u6g4-container { bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 0; }`,
        ...he,
        `.framer-v2n5K[data-border="true"]::after, .framer-v2n5K [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-v2n5K.framer-4d5phk { width: 810px; } .framer-v2n5K .framer-h2jc6d { padding: 200px 32px 60px 32px; } .framer-v2n5K .framer-12ljp3a { max-width: 900px; } .framer-v2n5K .framer-17khwb9, .framer-v2n5K .framer-10l40tc { width: 100%; } .framer-v2n5K .framer-a4lbgx-container { flex: 1 0 0px; width: 1px; }}`,
        `@media (max-width: 809.98px) { .framer-v2n5K.framer-4d5phk { width: 390px; } .framer-v2n5K .framer-h2jc6d { padding: 150px 16px 60px 16px; } .framer-v2n5K .framer-12ljp3a { max-width: 500px; } .framer-v2n5K .framer-1j8tebx, .framer-v2n5K .framer-17khwb9, .framer-v2n5K .framer-10l40tc { width: 100%; } .framer-v2n5K .framer-cru6c0 { --framer-text-wrap-override: balance; width: 100%; } .framer-v2n5K .framer-a4lbgx-container { flex: 1 0 0px; width: 1px; }}`,
      ],
      `framer-v2n5K`
    )),
    ($.displayName = `Projects`),
    ($.defaultProps = { height: 3774, width: 1200 }),
    _(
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
        ...P,
        ...F,
        ...I,
        ...h(j),
      ],
      { supportsExplicitInterCodegen: !0 }
    ),
    ($.loader = {
      load: (e, t) => {
        let n = t.locale,
          r = re.get(J(), n);
        return Promise.allSettled([
          r.preload(),
          (async () => {
            let e = (await r.readMaybeAsync()) ?? [];
            return Promise.allSettled(e.flatMap((e) => S(N, {}, t)));
          })(),
        ]);
      },
    }),
    (xe = {
      exports: {
        queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
        default: {
          type: `reactComponent`,
          name: `FramerXwlkX_tMG`,
          slots: [],
          annotations: {
            framerScrollSections: `false`,
            framerAutoSizeImages: `true`,
            framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"L8Qir9I6Q":{"layout":["fixed","auto"]},"YSl_h0_zM":{"layout":["fixed","auto"]}}}`,
            framerContractVersion: `1`,
            framerColorSyntax: `true`,
            framerComponentViewportWidth: `true`,
            framerIntrinsicHeight: `3774`,
            framerDisplayContentsDiv: `false`,
            framerLayoutTemplateFlowEffect: `true`,
            framerResponsiveScreen: `true`,
            framerIntrinsicWidth: `1200`,
            framerImmutableVariables: `true`,
            framerAcceptsLayoutTemplate: `true`,
          },
        },
        Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
        __FramerMetadata__: { type: `variable` },
      },
    }));
})();
export { xe as __FramerMetadata__, $ as default, R as queryParamNames };
//# sourceMappingURL=aPqUn3fiG--okanfGcudmQiR_NIEoNmC7ucjPMvPOFk.CbTSEmdn.mjs.map
