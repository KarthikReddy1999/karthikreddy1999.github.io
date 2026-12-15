import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import { C as t, c as n, g as r, o as i } from "./react.D20wc1Tc.mjs";
import { S as a } from "./motion.dIZRJ3xm.mjs";
import { E as o, G as s, gt as c, k as l, o as u, yt as d } from "./framer.9TKoOL6R.mjs";
var f,
  p,
  m,
  h,
  g,
  _,
  v,
  y = e(() => {
    (i(),
      s(),
      t(),
      (f = `var(--framer-icon-mask)`),
      (p = r(function (e, t) {
        return n(`svg`, { ...e, ref: t, children: e.children });
      })),
      (m = a.create(p)),
      (h = r((e, t) => {
        let { animated: r, layoutId: i, children: a, ...o } = e;
        return r
          ? n(m, { ...o, layoutId: i, ref: t, children: a })
          : n(`svg`, { ...o, ref: t, children: a });
      })),
      (g = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0.75 18 C 0.336 18 0 17.664 0 17.25 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 17.25 0 C 17.664 0 18 0.336 18 0.75 L 18 17.25 C 18 17.664 17.664 18 17.25 18 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="18px" id="ubm8tT7Gs" transform="translate(3 3)" width="18px"/><path d="M 0.75 18 C 0.336 18 0 17.664 0 17.25 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 17.25 0 C 17.664 0 18 0.336 18 0.75 L 18 17.25 C 18 17.664 17.664 18 17.25 18 Z" fill="transparent" height="18px" id="uLIbokj1X" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(3 3)" width="18px"/><path d="M 0 0 L 0 6" fill="transparent" height="6px" id="wcL4Xtw6S" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(11.25 10.5)" width="1px"/><path d="M 0 0 L 0 6" fill="transparent" height="6px" id="haFqKG9T6" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(8.25 10.5)" width="1px"/><path d="M 0 2.625 C 0 1.175 1.175 0 2.625 0 C 4.075 0 5.25 1.175 5.25 2.625 L 5.25 6" fill="transparent" height="6px" id="ldXP7NTX2" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(11.25 10.5)" width="5.25px"/><path d="M 0 1.125 C 0 0.504 0.504 0 1.125 0 C 1.746 0 2.25 0.504 2.25 1.125 C 2.25 1.746 1.746 2.25 1.125 2.25 C 0.504 2.25 0 1.746 0 1.125 Z" fill="var(--21h8s6, rgb(0, 0, 0))" height="2.25px" id="M86o3vn0T" transform="translate(7.125 6.75)" width="2.25px"/></svg>`),
      (_ = ({ alpha: e, color: t, height: n, id: r, width: i, width1: a, ...o }) => ({
        ...o,
        ezTt3ayMo: t ?? o.ezTt3ayMo ?? `rgb(0, 0, 0)`,
        lschgej4H: a ?? o.lschgej4H ?? 1.5,
        qxTvv_EBh: e ?? o.qxTvv_EBh,
      })),
      (v = d(
        r(function (e, t) {
          let {
              style: r,
              className: i,
              layoutId: a,
              variant: o,
              ezTt3ayMo: s,
              lschgej4H: u,
              qxTvv_EBh: d,
              ...f
            } = _(e),
            p = c(`4033599021`, g);
          return n(h, {
            ...f,
            className: l(`framer-qVh2c`, i),
            layoutId: a,
            ref: t,
            role: `presentation`,
            style: { "--1m6trwb": d, "--21h8s6": s, "--pgex8v": u, ...r },
            viewBox: `0 0 24 24`,
            children: n(`use`, { href: p }),
          });
        }),
        [
          `.framer-qVh2c { -webkit-mask: ${f}; aspect-ratio: 1; display: block; mask: ${f}; width: 24px; }`,
        ],
        `framer-qVh2c`
      )),
      (v.displayName = `Linkedin Logo`),
      o(v, {
        ezTt3ayMo: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: u.Color },
        lschgej4H: {
          defaultValue: 1.5,
          displayStepper: !0,
          hidden: !1,
          max: 6,
          min: 0,
          step: 0.5,
          title: `Width`,
          type: u.Number,
        },
        qxTvv_EBh: {
          defaultValue: 0,
          displayStepper: !0,
          hidden: !1,
          max: 1,
          min: 0,
          step: 0.1,
          title: `Alpha`,
          type: u.Number,
        },
      }));
  }),
  b,
  x,
  S,
  C,
  w,
  T,
  E,
  D = e(() => {
    (i(),
      s(),
      t(),
      (b = `var(--framer-icon-mask)`),
      (x = r(function (e, t) {
        return n(`svg`, { ...e, ref: t, children: e.children });
      })),
      (S = a.create(x)),
      (C = r((e, t) => {
        let { animated: r, layoutId: i, children: a, ...o } = e;
        return r
          ? n(S, { ...o, layoutId: i, ref: t, children: a })
          : n(`svg`, { ...o, ref: t, children: a });
      })),
      (w = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 0 L 4.5 0 L 15 16.5 L 10.5 16.5 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="16.5px" id="wBdJ15Yu6" transform="translate(4.5 3.75)" width="15px"/><path d="M 0 0 L 4.5 0 L 15 16.5 L 10.5 16.5 Z" fill="transparent" height="16.5px" id="El8uvQLqv" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(4.5 3.75)" width="15px"/><path d="M 6.176 0 L 0 6.794" fill="transparent" height="6.7940624999999955px" id="AHSzdg78i" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(4.5 13.456)" width="6.176249999999996px"/><path d="M 6.176 0 L 0 6.794" fill="transparent" height="6.794062499999999px" id="h4GjUNYzh" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(13.324 3.75)" width="6.176249999999996px"/></svg>`),
      (T = ({ alpha: e, color: t, height: n, id: r, width: i, width1: a, ...o }) => ({
        ...o,
        ezTt3ayMo: t ?? o.ezTt3ayMo ?? `rgb(0, 0, 0)`,
        lschgej4H: a ?? o.lschgej4H ?? 1.5,
        qxTvv_EBh: e ?? o.qxTvv_EBh,
      })),
      (E = d(
        r(function (e, t) {
          let {
              style: r,
              className: i,
              layoutId: a,
              variant: o,
              ezTt3ayMo: s,
              lschgej4H: u,
              qxTvv_EBh: d,
              ...f
            } = T(e),
            p = c(`1688045918`, w);
          return n(C, {
            ...f,
            className: l(`framer-QMsyA`, i),
            layoutId: a,
            ref: t,
            role: `presentation`,
            style: { "--1m6trwb": d, "--21h8s6": s, "--pgex8v": u, ...r },
            viewBox: `0 0 24 24`,
            children: n(`use`, { href: p }),
          });
        }),
        [
          `.framer-QMsyA { -webkit-mask: ${b}; aspect-ratio: 1; display: block; mask: ${b}; width: 24px; }`,
        ],
        `framer-QMsyA`
      )),
      (E.displayName = `X Logo`),
      o(E, {
        ezTt3ayMo: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: u.Color },
        lschgej4H: {
          defaultValue: 1.5,
          displayStepper: !0,
          hidden: !1,
          max: 6,
          min: 0,
          step: 0.5,
          title: `Width`,
          type: u.Number,
        },
        qxTvv_EBh: {
          defaultValue: 0,
          displayStepper: !0,
          hidden: !1,
          max: 1,
          min: 0,
          step: 0.1,
          title: `Alpha`,
          type: u.Number,
        },
      }));
  });
export { y as i, D as n, v as r, E as t };
//# sourceMappingURL=Xx_sbLkzD.Cj2-m2Bg.mjs.map
