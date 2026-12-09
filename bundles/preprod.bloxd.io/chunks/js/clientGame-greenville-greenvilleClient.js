export const id = 22;
export const ids = [22];
export const modules = {
  37430: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At
    });
    var Lt = ht(6443),
      Rt = ht(6450);

    function At(tt) {
      let {
        children: pt,
        showing: ht,
        globallyUniqueKey: At,
        alwaysMountChildren: bt = !1,
        doGameplayStartStopOnShow: Ut = !0,
        keepsMovement: Gt = !1
      } = tt;
      return (0, Rt.b)(!0, ht, At, Gt), (0, Lt.d)(Ut, ht), ht || bt ? pt : null
    }
  },
  37614: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      f: () => et,
      i: () => kt,
      k: () => mt,
      o: () => Tt,
      r: () => ot
    });
    var Lt = ht(64),
      Rt = ht(4547),
      At = ht(4079),
      bt = ht(26),
      Ut = ht(6046);
    const Gt = 8,
      et = "InGameHeaderContainer",
      kt = "TopRightElements",
      mt = "TopRightAlerts";

    function Tt(tt) {
      const [pt] = (0, Rt.c)(), [ht, At] = (0, Lt.useState)(!1);
      return (0, Lt.useLayoutEffect)((() => {
        if (!tt) return;
        const pt = document.querySelector(`.${et}`),
          ht = document.querySelector(`.${kt}`),
          Lt = () => {
            const Lt = tt.getBoundingClientRect(),
              Rt = pt ? pt.getBoundingClientRect().right : 0,
              bt = ht ? ht.getBoundingClientRect().left : window.innerWidth,
              Ut = Lt.left < Rt + Gt,
              et = Lt.right > bt - Gt;
            At(Ut || et)
          };
        Lt();
        const Rt = new ResizeObserver(Lt);
        return Rt.observe(tt), pt && Rt.observe(pt), ht && Rt.observe(ht), () => {
          Rt.disconnect()
        }
      }), [tt, pt]), ht
    }
    const Ot = `.InGameUi .${et}`,
      rt = [Ot, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      ft = `.InGameUi .${kt}`,
      Kt = `${ft} .${Ut.c}`,
      it = 1e3,
      qt = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function ot(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt,
        ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Ut, et] = (0, Lt.useState)(qt), kt = (0, Lt.useRef)(null);
      return (0, Lt.useLayoutEffect)((() => {
        if (!tt) return;
        const Lt = new ResizeObserver((() => {
          It()
        }));
        Lt.observe(tt), pt && pt !== tt && Lt.observe(pt);
        let Ut = [],
          Tt = null;

        function qt(tt, pt, ht) {
          et((Lt => Lt.top === tt && Lt.bottom === pt && Lt.belowToasts === ht ? Lt : {
            top: tt,
            bottom: pt,
            belowToasts: ht
          }))
        }

        function ot(tt) {
          var ht, Lt;
          const Rt = null !== (ht = null === pt || void 0 === pt || null === (Lt = pt.offsetParent) || void 0 === Lt ? void 0 : Lt.getBoundingClientRect().top) && void 0 !== ht ? ht : 0;
          return Math.ceil(tt + Gt / 2) - Math.round(Rt)
        }

        function It() {
          var pt;
          const At = tt.getBoundingClientRect(),
            bt = Math.ceil(At.bottom),
            et = function() {
              var tt, pt;
              const ht = rt.map((tt => document.querySelector(tt))).filter((tt => null !== tt));
              Tt = Rt ? document.querySelector(Kt) : null;
              const At = null === (tt = Tt) || void 0 === tt ? void 0 : tt.closest(ft),
                bt = null === (pt = Tt) || void 0 === pt ? void 0 : pt.closest(`.${mt}`),
                Gt = Tt && At && bt ? [...ht, Tt, At, bt] : ht;
              for (const Rt of Gt) Ut.includes(Rt) || Lt.observe(Rt);
              for (const Rt of Ut) Gt.includes(Rt) || Lt.unobserve(Rt);
              return Ut = Gt, ht
            }(),
            kt = function(tt) {
              if (!Tt) return null;
              const pt = Tt.getBoundingClientRect();
              return pt.height <= 0 ? null : Array.from(Tt.querySelectorAll(".NotificationToast")).some((pt => {
                const ht = pt.getBoundingClientRect();
                return ht.width > 0 && tt.left < ht.right + Gt && tt.right > ht.left - Gt
              })) ? ot(pt.bottom) : null
            }(At),
            it = et.filter((tt => {
              const pt = tt.getBoundingClientRect();
              return pt.width > 0 && pt.height > 0 && At.left < pt.right + Gt && At.right > pt.left - Gt
            }));
          if (0 === it.length && !ht) return void qt(null, bt, kt);
          const It = et.find((tt => tt.matches(Ot)));
          qt(ot(Math.max(null !== (pt = null === It || void 0 === It ? void 0 : It.getBoundingClientRect().bottom) && void 0 !== pt ? pt : 0, ...it.map((tt => tt.getBoundingClientRect().bottom)))), bt, kt)
        }
        kt.current = It;
        const Qt = setInterval(It, it);
        It(), window.addEventListener("resize", It);
        const Yt = (0, bt.o)(At.f, It);
        return () => {
          kt.current = null, Lt.disconnect(), clearInterval(Qt), window.removeEventListener("resize", It), Yt()
        }
      }), [tt, pt, ht, Rt]), (0, Lt.useLayoutEffect)((() => {
        var tt;
        null === (tt = kt.current) || void 0 === tt || tt.call(kt)
      }), [Ut.top, Ut.belowToasts]), Ut
    }
  },
  40803: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      i: () => Rt,
      l: () => At
    });
    var Lt = ht(64);

    function Rt(tt) {
      return Ut(tt, Gt)
    }

    function At(tt) {
      return Ut(tt, et)
    }

    function bt(tt) {
      return `${Math.floor(tt/60)}:${String(tt%60).padStart(2,"0")}`
    }

    function Ut(tt, pt) {
      const [, ht] = (0, Lt.useState)(null);
      return (0, Lt.useEffect)((() => {
        if (0 === tt) return;
        const Lt = window.setInterval((() => {
          const Lt = pt(tt);
          ht((pt => (null === pt || void 0 === pt ? void 0 : pt.endsAt) === tt && pt.value === Lt ? pt : {
            endsAt: tt,
            value: Lt
          }))
        }), 250);
        return () => {
          window.clearInterval(Lt)
        }
      }), [tt, pt]), pt(tt)
    }

    function Gt(tt) {
      return (tt - performance.now()) / 1e3
    }

    function et(tt) {
      return Math.max(0, Math.ceil(Gt(tt)))
    }
  },
  40846: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt
    });
    const Lt = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function Rt(tt, pt, ht) {
      const Rt = Math.abs(tt - pt),
        At = Date.now() - ht;
      for (const bt of Lt)
        if (tt < bt.maxDist) return Rt >= bt.hardUpdateDist || At > bt.timeBetweenSoftChecks && Rt >= bt.softUpdateDist;
      return !1
    }
  },
  42736: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      f: () => bt,
      g: () => Ut,
      h: () => et,
      j: () => mt,
      m: () => Tt,
      o: () => kt
    });
    const Lt = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Rt = [0, 1, 2, 0, 2, 3],
      At = [4, 5];

    function bt(tt, pt, ht, Lt, Rt) {
      for (let bt = 0; bt < 6; bt++) At.includes(bt) === Rt && Ot(tt, pt, ht, Lt, bt)
    }

    function Ut(tt, pt, ht, Lt) {
      for (let Rt = 0; Rt < 6; Rt++) Ot(tt, pt, ht, Lt, Rt)
    }

    function Gt(tt, pt, ht, Lt, Rt) {
      for (let At = 0; At < 3; At++) {
        const [bt, Gt] = [(At + 1) % 3, (At + 2) % 3];
        for (const et of [-1, 1])
          for (const kt of [-1, 1]) {
            const mt = [ht[0], ht[1], ht[2]];
            mt[bt] += et * Lt[bt] / 2, mt[Gt] += kt * Lt[Gt] / 2;
            const Tt = [Rt, Rt, Rt];
            Tt[At] = Lt[At] + Rt, Ut(tt, pt, mt, Tt)
          }
      }
    }

    function et(tt, pt, ht, At, bt) {
      for (let Ut = 0; Ut < 6; Ut++)
        for (const Gt of [0, 1]) {
          const [et, kt, mt] = [Gt + 2, Gt + 1, (Gt + 3) % 4], Tt = tt.length / 3;
          for (const [pt, Rt] of [
              [Gt, kt],
              [et, kt],
              [et, mt],
              [Gt, mt]
            ])
            for (let Gt = 0; Gt < 3; Gt++) {
              const et = Lt[3 * (4 * Ut + pt) + Gt],
                kt = Lt[3 * (4 * Ut + Rt) + Gt];
              tt.push((et + (kt - et) * bt) * At / 2 + ht[Gt])
            }
          for (const tt of Rt) pt.push(Tt + tt)
        }
    }

    function kt(tt, pt, ht) {
      const Lt = [pt[0] - tt[0], pt[1] - tt[1], pt[2] - tt[2]],
        Rt = [(tt[0] + pt[0]) / 2, (tt[1] + pt[1]) / 2, (tt[2] + pt[2]) / 2],
        At = [];
      for (let bt = 0; bt < 3; bt++) {
        const Ut = (bt + 1) % 3,
          Gt = (bt + 2) % 3;
        for (const et of [tt[Ut], pt[Ut]])
          for (const kt of [tt[Gt], pt[Gt]]) {
            const tt = [0, 0, 0],
              pt = [ht, ht, ht];
            tt[bt] = Rt[bt], pt[bt] = Lt[bt] + ht, tt[Ut] = et, tt[Gt] = kt, At.push([tt, pt])
          }
      }
      return At
    }

    function mt(tt, pt, ht) {
      const Lt = pt[0][0],
        Rt = [],
        At = [];
      for (const [bt, Gt] of pt) Ut(Rt, At, [bt[0] - Lt[0], bt[1] - Lt[1], bt[2] - Lt[2]], Gt);
      return tt.createGameMesh({
        positions: Rt,
        indices: At
      }, ht, Lt)
    }

    function Tt(tt, pt, ht, Lt) {
      const Rt = [],
        At = [];
      for (const [bt, Gt, et, kt, mt, Tt] of pt) Ut(Rt, At, [kt + .5, mt + .5, Tt + .5], [bt, Gt, et]);
      return tt.createGameMesh({
        positions: Rt,
        indices: At
      }, ht, Lt)
    }

    function Ot(tt, pt, ht, At, bt) {
      let [Ut, Gt, et] = ht, [kt, mt, Tt] = At;
      const Ot = tt.length / 3;
      for (let Rt = 4 * bt; Rt < 4 * bt + 4; Rt++) tt.push(Lt[3 * Rt] * kt / 2 + Ut, Lt[3 * Rt + 1] * mt / 2 + Gt, Lt[3 * Rt + 2] * Tt / 2 + et);
      for (const Lt of Rt) pt.push(Ot + Lt)
    }
  },
  42698: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      f: () => Ut
    });
    var Lt = ht(432),
      Rt = ht(37457),
      At = ht(5678);

    function bt(tt) {
      const pt = (0, At.c)(tt);
      return (0, Lt.hc)(tt, void 0 === pt ? void 0 : (0, Rt.displayNameOf)(pt))
    }

    function Ut(tt, pt) {
      return tt(bt(pt))
    }
  },
  42707: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      f: () => Ut,
      h: () => bt
    });
    var Lt = ht(1192);
    const Rt = "(max-height: 420px), (max-width: 650px)";

    function At() {
      return (0, Lt.d)(Rt)
    }

    function bt(tt) {
      return (0, Lt.i)(Rt, tt)
    }

    function Ut() {
      return (0, Lt.f)(Rt)
    }
  },
  42711: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt,
      f: () => At
    });
    const Lt = new WeakMap;

    function Rt(tt) {
      let pt = Lt.get(tt);
      return pt || (pt = {
        hidden: tt.hidden,
        x: NaN,
        y: NaN
      }, Lt.set(tt, pt)), pt
    }

    function At(tt, pt) {
      const ht = Rt(tt);
      ht.hidden !== pt && (ht.hidden = pt, tt.hidden = pt)
    }

    function bt(tt, pt, ht) {
      const Lt = Rt(tt);
      Lt.x === pt && Lt.y === ht || (Lt.x = pt, Lt.y = ht, tt.style.translate = `${pt}vw ${ht}vh`)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);