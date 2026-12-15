import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import {
  A as t,
  C as n,
  D as r,
  I as i,
  M as a,
  N as o,
  P as s,
  R as c,
  _ as l,
  c as u,
  g as d,
  k as f,
  l as p,
  o as m,
  v as h,
} from "./react.D20wc1Tc.mjs";
import { F as g, S as _, a as v, r as y, t as b } from "./motion.dIZRJ3xm.mjs";
import {
  E as x,
  G as S,
  L as C,
  T as w,
  dt as T,
  i as E,
  k as D,
  lt as O,
  o as k,
  rt as A,
  vt as j,
  w as M,
  yt as N,
} from "./framer.9TKoOL6R.mjs";
function P(e) {
  let {
      text: t = `Ideas become real, one character at a time.`,
      font: n = {
        fontFamily: `Inter`,
        fontSize: 48,
        fontWeight: 600,
        lineHeight: `1.05em`,
        letterSpacing: `-0.035em`,
        textAlign: `left`,
      },
      color: i = `#111111`,
      loop: o = !0,
      trigger: d = `inView`,
      viewportAmount: f = 50,
      playOnce: m = !0,
      typingSpeed: _ = 70,
      deletingSpeed: v = 38,
      startDelay: y = 300,
      holdDuration: b = 1200,
      showCursor: x = !0,
      cursorStyle: S = `bar`,
      cursorColor: C = `#111111`,
      cursorBlink: w = !0,
      blinkSpeed: T = 700,
      wrap: E = !0,
      style: D,
    } = e,
    k = r(null),
    A = O(),
    j = g(k, { once: m, amount: Math.max(0.05, Math.min(1, f / 100)) }),
    M = d === `load` || j,
    [N, P] = s(t),
    F = `typewriterBlink${h().replace(/:/g, ``)}`;
  a(() => {
    if (A || c === void 0) {
      P(t);
      return;
    }
    if (!M) {
      P(``);
      return;
    }
    let e,
      n = !1,
      r = Math.max(8, _),
      i = Math.max(8, v),
      a = (t, r) => {
        e = c.setTimeout(
          () => {
            n || t();
          },
          Math.max(0, r)
        );
      },
      s = (e) => {
        if ((l(() => P(t.slice(0, e))), e < t.length)) {
          a(() => s(e + 1), r);
          return;
        }
        o && a(() => u(t.length), b);
      },
      u = (e) => {
        (l(() => P(t.slice(0, e))), e > 0 ? a(() => u(e - 1), i) : a(() => s(1), y));
      };
    return (
      l(() => P(``)),
      a(() => s(1), y),
      () => {
        ((n = !0), e !== void 0 && c.clearTimeout(e));
      }
    );
  }, [t, o, _, v, y, b, A, M]);
  let I = n.textAlign || `left`,
    L = I === `center` ? `center` : I === `right` ? `flex-end` : `flex-start`,
    R =
      S === `block`
        ? { width: `0.58em`, height: `1em`, background: C, opacity: 0.3 }
        : S === `underscore`
          ? { width: `0.58em`, height: `0.075em`, marginTop: `0.86em`, background: C }
          : { width: `0.075em`, height: `1em`, background: C };
  return p(`div`, {
    ref: k,
    role: `text`,
    "aria-label": t,
    style: {
      ...D,
      ...n,
      position: `relative`,
      width: `100%`,
      height: `100%`,
      minWidth: 1,
      display: `flex`,
      alignItems: `center`,
      justifyContent: L,
      overflow: `hidden`,
      color: i,
    },
    children: [
      u(`style`, {
        children: `
                @keyframes ${F} {
                    0%, 46% { opacity: 1; }
                    47%, 100% { opacity: 0; }
                }
            `,
      }),
      p(`span`, {
        "aria-hidden": `true`,
        style: {
          display: `inline-flex`,
          alignItems: `baseline`,
          maxWidth: `100%`,
          whiteSpace: E ? `pre-wrap` : `pre`,
          overflowWrap: E ? `anywhere` : `normal`,
        },
        children: [
          u(`span`, { children: N }),
          x &&
            u(`span`, {
              style: {
                ...R,
                display: `inline-block`,
                flex: `0 0 auto`,
                marginLeft: `0.08em`,
                animation: w && !A ? `${F} ${Math.max(200, T)}ms steps(1, end) infinite` : `none`,
              },
            }),
        ],
      }),
    ],
  });
}
var F = e(() => {
    (i(),
      m(),
      n(),
      S(),
      b(),
      x(P, {
        text: {
          type: k.String,
          title: `Text`,
          defaultValue: `Ideas become real, one character at a time.`,
          displayTextArea: !0,
        },
        font: {
          type: k.Font,
          title: `Font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          displayTextAlignment: !0,
          displayFontSize: !0,
          defaultValue: {
            variant: `Semibold`,
            fontSize: `48px`,
            lineHeight: `1.05em`,
            letterSpacing: `-0.035em`,
            textAlign: `left`,
          },
        },
        color: { type: k.Color, title: `Text Color`, defaultValue: `#111111` },
        loop: { type: k.Boolean, title: `Loop`, defaultValue: !0 },
        trigger: {
          type: k.Enum,
          title: `Animation Trigger`,
          defaultValue: `inView`,
          options: [`load`, `inView`],
          optionTitles: [`Page Load`, `Component In View`],
          displaySegmentedControl: !0,
        },
        viewportAmount: {
          type: k.Number,
          title: `Visible Amount`,
          defaultValue: 50,
          min: 5,
          max: 100,
          step: 5,
          unit: `%`,
          hidden: ({ trigger: e }) => e !== `inView`,
        },
        playOnce: {
          type: k.Boolean,
          title: `Play Once`,
          defaultValue: !0,
          hidden: ({ trigger: e }) => e !== `inView`,
        },
        typingSpeed: {
          type: k.Number,
          title: `Type Speed`,
          defaultValue: 70,
          min: 8,
          max: 500,
          step: 1,
          unit: `ms`,
        },
        deletingSpeed: {
          type: k.Number,
          title: `Delete Speed`,
          defaultValue: 38,
          min: 8,
          max: 500,
          step: 1,
          unit: `ms`,
          hidden: ({ loop: e }) => !e,
        },
        startDelay: {
          type: k.Number,
          title: `Animation Delay`,
          defaultValue: 300,
          min: 0,
          max: 5e3,
          step: 50,
          unit: `ms`,
        },
        holdDuration: {
          type: k.Number,
          title: `Hold Time`,
          defaultValue: 1200,
          min: 0,
          max: 1e4,
          step: 100,
          unit: `ms`,
          hidden: ({ loop: e }) => !e,
        },
        wrap: { type: k.Boolean, title: `Text Wrap`, defaultValue: !0 },
        showCursor: { type: k.Boolean, title: `Cursor`, defaultValue: !0 },
        cursorStyle: {
          type: k.Enum,
          title: `Cursor Style`,
          defaultValue: `bar`,
          options: [`bar`, `block`, `underscore`],
          optionTitles: [`Bar`, `Block`, `Underscore`],
          displaySegmentedControl: !0,
          hidden: ({ showCursor: e }) => !e,
        },
        cursorColor: {
          type: k.Color,
          title: `Cursor Color`,
          defaultValue: `#111111`,
          hidden: ({ showCursor: e }) => !e,
        },
        cursorBlink: {
          type: k.Boolean,
          title: `Blink`,
          defaultValue: !0,
          hidden: ({ showCursor: e }) => !e,
        },
        blinkSpeed: {
          type: k.Number,
          title: `Blink Speed`,
          defaultValue: 700,
          min: 200,
          max: 2e3,
          step: 50,
          unit: `ms`,
          hidden: ({ showCursor: e, cursorBlink: t }) => !e || t !== !0,
        },
      }));
  }),
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G = e(() => {
    (m(),
      S(),
      b(),
      n(),
      F(),
      (I = C(P)),
      (L = `framer-SrPcj`),
      (R = { m1Yrmcncx: `framer-v-qht50z` }),
      (z = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (B = ({ value: e, children: n }) => {
        let r = f(v),
          i = e ?? r.transition,
          a = t(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return u(v.Provider, { value: a, children: n });
      }),
      (V = _.create(o)),
      (H = ({ frameColor: e, height: t, id: n, text: r, width: i, ...a }) => ({
        ...a,
        DGSKZCOkB: e ??
          a.DGSKZCOkB ?? {
            borderColor: `var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240)) /* {"name":"Figma stroke"} */`,
            borderStyle: `solid`,
            borderWidth: 1.3,
          },
        QjrPXpzFN: r ?? a.QjrPXpzFN ?? `More about me`,
      })),
      (U = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (W = N(
        d(function (e, t) {
          let n = r(null),
            i = t ?? n,
            a = h(),
            { activeLocale: o, setLocale: s } = T();
          A();
          let {
              style: c,
              className: l,
              layoutId: d,
              variant: f,
              QjrPXpzFN: m,
              DGSKZCOkB: g,
              ...v
            } = H(e),
            {
              baseVariant: b,
              classNames: x,
              clearLoadingGesture: S,
              gestureHandlers: C,
              gestureVariant: w,
              isLoading: O,
              setGestureState: k,
              setVariant: N,
              variants: F,
            } = j({ defaultVariant: `m1Yrmcncx`, ref: i, variant: f, variantClassNames: R }),
            I = U(e, F),
            W = D(L);
          return u(y, {
            id: d ?? a,
            children: u(V, {
              animate: F,
              initial: !1,
              children: u(B, {
                value: z,
                children: p(_.div, {
                  ...v,
                  ...C,
                  className: D(W, `framer-qht50z`, l, x),
                  "data-border": !0,
                  "data-framer-name": `Desktop`,
                  layoutDependency: I,
                  layoutId: `m1Yrmcncx`,
                  ref: i,
                  style: {
                    "--border-bottom-width": (g?.borderBottomWidth ?? g?.borderWidth) + `px`,
                    "--border-color": g?.borderColor,
                    "--border-left-width": (g?.borderLeftWidth ?? g?.borderWidth) + `px`,
                    "--border-right-width": (g?.borderRightWidth ?? g?.borderWidth) + `px`,
                    "--border-style": g?.borderStyle,
                    "--border-top-width": (g?.borderTopWidth ?? g?.borderWidth) + `px`,
                    ...c,
                  },
                  children: [
                    u(E, {
                      children: u(M, {
                        className: `framer-b1ge6s-container`,
                        "data-code-component-plugin-id": `api`,
                        isAuthoredByUser: !0,
                        layoutDependency: I,
                        layoutId: `hcSz66DAl-container`,
                        nodeId: `hcSz66DAl`,
                        rendersWithMotion: !0,
                        scopeId: `m6niSD043`,
                        children: u(P, {
                          blinkSpeed: 700,
                          color: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                          cursorBlink: !1,
                          cursorColor: `var(--token-9a0d4a11-50be-4427-8bd5-52f24bcd6833, rgb(0, 0, 0))`,
                          cursorStyle: `underscore`,
                          deletingSpeed: 38,
                          font: {
                            fontFamily: `"Inter", "Inter Placeholder", sans-serif`,
                            fontSize: `20px`,
                            fontStyle: `normal`,
                            fontWeight: 400,
                            letterSpacing: `-0.035em`,
                            lineHeight: `1.05em`,
                            textAlign: `left`,
                          },
                          height: `100%`,
                          holdDuration: 1200,
                          id: `hcSz66DAl`,
                          layoutId: `hcSz66DAl`,
                          loop: !1,
                          playOnce: !0,
                          showCursor: !0,
                          startDelay: 300,
                          text: m,
                          trigger: `inView`,
                          typingSpeed: 70,
                          viewportAmount: 50,
                          width: `100%`,
                          wrap: !1,
                        }),
                      }),
                    }),
                    u(_.div, {
                      className: `framer-gj4tng`,
                      "data-border": !0,
                      "data-framer-name": `Corner rectangle`,
                      layoutDependency: I,
                      layoutId: `axB458Saa`,
                      style: {
                        "--border-bottom-width": (g?.borderBottomWidth ?? g?.borderWidth) + `px`,
                        "--border-color": g?.borderColor,
                        "--border-left-width": (g?.borderLeftWidth ?? g?.borderWidth) + `px`,
                        "--border-right-width": (g?.borderRightWidth ?? g?.borderWidth) + `px`,
                        "--border-style": g?.borderStyle,
                        "--border-top-width": (g?.borderTopWidth ?? g?.borderWidth) + `px`,
                        backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                      },
                    }),
                    u(_.div, {
                      className: `framer-17w49es`,
                      "data-border": !0,
                      "data-framer-name": `Corner rectangle`,
                      layoutDependency: I,
                      layoutId: `kIPDJXFBM`,
                      style: {
                        "--border-bottom-width": (g?.borderBottomWidth ?? g?.borderWidth) + `px`,
                        "--border-color": g?.borderColor,
                        "--border-left-width": (g?.borderLeftWidth ?? g?.borderWidth) + `px`,
                        "--border-right-width": (g?.borderRightWidth ?? g?.borderWidth) + `px`,
                        "--border-style": g?.borderStyle,
                        "--border-top-width": (g?.borderTopWidth ?? g?.borderWidth) + `px`,
                        backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                      },
                    }),
                    u(_.div, {
                      className: `framer-1quamv9`,
                      "data-border": !0,
                      "data-framer-name": `Corner rectangle`,
                      layoutDependency: I,
                      layoutId: `DWl3oi51e`,
                      style: {
                        "--border-bottom-width": (g?.borderBottomWidth ?? g?.borderWidth) + `px`,
                        "--border-color": g?.borderColor,
                        "--border-left-width": (g?.borderLeftWidth ?? g?.borderWidth) + `px`,
                        "--border-right-width": (g?.borderRightWidth ?? g?.borderWidth) + `px`,
                        "--border-style": g?.borderStyle,
                        "--border-top-width": (g?.borderTopWidth ?? g?.borderWidth) + `px`,
                        backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                      },
                    }),
                    u(_.div, {
                      className: `framer-1prpsez`,
                      "data-border": !0,
                      "data-framer-name": `Corner rectangle`,
                      layoutDependency: I,
                      layoutId: `MNJAJ2d6e`,
                      style: {
                        "--border-bottom-width": (g?.borderBottomWidth ?? g?.borderWidth) + `px`,
                        "--border-color": g?.borderColor,
                        "--border-left-width": (g?.borderLeftWidth ?? g?.borderWidth) + `px`,
                        "--border-right-width": (g?.borderRightWidth ?? g?.borderWidth) + `px`,
                        "--border-style": g?.borderStyle,
                        "--border-top-width": (g?.borderTopWidth ?? g?.borderWidth) + `px`,
                        backgroundColor: `var(--token-ff14f010-34c5-4ada-b047-4cbbbdde5f72, rgb(255, 255, 255))`,
                      },
                    }),
                  ],
                }),
              }),
            }),
          });
        }),
        [
          `.framer-SrPcj.framer-vu4wi3, .framer-SrPcj .framer-vu4wi3 { display: block; }`,
          `.framer-SrPcj.framer-qht50z { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 324px; height: min-content; justify-content: center; overflow: visible; padding: 8px; position: relative; width: min-content; }`,
          `.framer-SrPcj .framer-b1ge6s-container { flex: none; height: auto; position: relative; width: auto; }`,
          `.framer-SrPcj .framer-gj4tng { flex: none; gap: 10px; height: 9px; left: -4px; overflow: visible; position: absolute; top: -4px; width: 9px; z-index: 1; }`,
          `.framer-SrPcj .framer-17w49es { bottom: -4px; flex: none; height: 9px; left: -4px; overflow: visible; position: absolute; width: 9px; z-index: 1; }`,
          `.framer-SrPcj .framer-1quamv9 { flex: none; gap: 10px; height: 9px; overflow: visible; position: absolute; right: -4px; top: -4px; width: 9px; z-index: 1; }`,
          `.framer-SrPcj .framer-1prpsez { bottom: -4px; flex: none; gap: 10px; height: 9px; overflow: visible; position: absolute; right: -4px; width: 9px; z-index: 1; }`,
          `.framer-SrPcj[data-border="true"]::after, .framer-SrPcj [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        ],
        `framer-SrPcj`
      )),
      (W.displayName = `Tag`),
      (W.defaultProps = { height: 39, width: 163 }),
      x(W, {
        QjrPXpzFN: {
          defaultValue: `More about me`,
          displayTextArea: !0,
          title: `Text`,
          type: k.String,
        },
        onQjrPXpzFNChange: { changes: `QjrPXpzFN`, type: k.ChangeHandler },
        DGSKZCOkB: {
          defaultValue: {
            borderColor: `var(--token-1e67be23-8764-44ff-affe-9a6b377702e4, rgb(0, 143, 240)) /* {"name":"Figma stroke"} */`,
            borderStyle: `solid`,
            borderWidth: 1.3,
          },
          title: `Frame color`,
          type: k.Border,
        },
      }),
      w(
        W,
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
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  });
export { G as n, W as t };
//# sourceMappingURL=m6niSD043.ByBPRVA1.mjs.map
