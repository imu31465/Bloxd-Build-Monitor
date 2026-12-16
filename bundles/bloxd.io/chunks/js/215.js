export const id = 215;
export const ids = [215];
export const modules = {
  41992: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Zw,
      f: () => Ww,
      g: () => Qw,
      k: () => sw,
      m: () => ew,
      q: () => nw,
      u: () => gw
    });
    var Fw = Uw(38667),
      Dw = Uw(4349),
      uw = Uw(4355),
      jw = Uw(12061),
      pw = Uw(1938),
      ow = Uw(6620),
      Lw = Uw(76),
      Kw = Uw(97),
      tw = Uw(1428);

    function ew() {
      var ww;
      return (0, pw.m)(Dw.h, (0, Dw.I)()), (0, tw.jsx)(tw.Fragment, {
        children: null === (ww = (0, Dw.I)()) || void 0 === ww ? void 0 : ww.content
      })
    }

    function Qw(ww) {
      var Pw;
      let {
        show: Uw
      } = ww;
      (0, pw.m)(Dw.h, (0, Dw.I)());
      const ow = null === (Pw = (0, Dw.I)()) || void 0 === Pw ? void 0 : Pw.menu;
      return (0, Lw.useEffect)((() => {
        var ww;
        Uw || (null === ow || void 0 === ow || null === (ww = ow.onClose) || void 0 === ww || ww.call(ow), (0, uw.n)())
      }), [Uw, ow]), (0, Lw.useEffect)((() => Uw ? (0, jw.h)(uw.v, uw.f) : void 0), [Uw]), (0, tw.jsx)(Fw.d, {
        showing: Uw,
        globallyUniqueKey: "clientGameMenu",
        children: null === ow || void 0 === ow ? void 0 : ow.content
      })
    }
    const hw = new Map;

    function Ew(ww) {
      let Pw = hw.get(ww);
      return Pw || (Pw = new ow.c, hw.set(ww, Pw)), Pw
    }

    function Zw(ww) {
      let {
        placement: Pw = "bottom"
      } = ww;
      const Uw = (0, Lw.useRef)(null);
      return (0, Lw.useLayoutEffect)((() => Ew(Pw).claim(Uw.current)), [Pw]), (0, tw.jsx)("div", {
        ref: Uw,
        id: `clientGameHud-${Pw}`,
        style: {
          display: "contents"
        }
      })
    }

    function gw(ww) {
      return (0, ow.e)(Ew(ww))
    }

    function Ww(ww) {
      let {
        children: Pw,
        placement: Uw = "bottom"
      } = ww;
      const Fw = gw(Uw);
      return Fw ? (0, Kw.createPortal)(Pw, Fw) : null
    }
    const nw = new ow.c;

    function sw() {
      const ww = (0, ow.e)(nw);
      return (0, tw.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ww ? void 0 : {
          "--top-hud-floor": `${ww}px`
        },
        children: (0, tw.jsx)(Zw, {
          placement: "topCentre"
        })
      })
    }
  },
  38667: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw
    });
    var Fw = Uw(6987),
      Dw = Uw(6968);

    function uw(ww) {
      let {
        children: Pw,
        showing: Uw,
        globallyUniqueKey: uw,
        alwaysMountChildren: jw = !1,
        doGameplayStartStopOnShow: pw = !0,
        keepsMovement: ow = !1
      } = ww;
      return (0, Dw.d)(!0, Uw, uw, ow), (0, Fw.e)(pw, Uw), Uw || jw ? Pw : null
    }
  },
  42038: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => Hw,
      b: () => Ww,
      d: () => gw,
      h: () => Ew,
      i: () => Zw,
      j: () => ow,
      l: () => Lw,
      o: () => Kw,
      p: () => tw,
      s: () => nw,
      t: () => sw,
      x: () => aw,
      y: () => ew
    });
    var Fw = Uw(76),
      Dw = Uw(5033),
      uw = Uw(4447),
      jw = Uw(25),
      pw = Uw(6600);
    const ow = 8,
      Lw = "InGameHeaderContainer",
      Kw = "TopRightElements",
      tw = "TopRightAlerts";

    function ew(ww) {
      const [Pw] = (0, Dw.d)(), [Uw, uw] = (0, Fw.useState)(!1);
      return (0, Fw.useLayoutEffect)((() => {
        if (!ww) return;
        const Pw = document.querySelector(`.${Lw}`),
          Uw = document.querySelector(`.${Kw}`),
          Fw = () => {
            const Fw = ww.getBoundingClientRect(),
              Dw = Pw ? Pw.getBoundingClientRect().right : 0,
              jw = Uw ? Uw.getBoundingClientRect().left : window.innerWidth,
              pw = Fw.left < Dw + ow,
              Lw = Fw.right > jw - ow;
            uw(pw || Lw)
          };
        Fw();
        const Dw = new ResizeObserver(Fw);
        return Dw.observe(ww), Pw && Dw.observe(Pw), Uw && Dw.observe(Uw), () => {
          Dw.disconnect()
        }
      }), [ww, Pw]), Uw
    }
    const Qw = `.InGameUi .${Lw}`,
      hw = [Qw, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Ew = `.InGameUi .${Kw}`,
      Zw = `${Ew} .${pw.e}`,
      gw = "cornerPushed",
      Ww = 1e3;

    function nw(ww, Pw, Uw) {
      for (const Fw of Uw) Pw.includes(Fw) || ww.observe(Fw);
      for (const Fw of Pw) Uw.includes(Fw) || ww.unobserve(Fw);
      return Uw
    }

    function sw(ww, Pw) {
      return Aw(ww).some((ww => lw(ww, Pw)))
    }

    function aw(ww, Pw) {
      return Aw(ww).some((ww => {
        var Uw;
        return ww.getBoundingClientRect().bottom > Pw.top && 0 !== (null === (Uw = ww.closest(`.${pw.k}-exit`)) || void 0 === Uw ? void 0 : Uw.getBoundingClientRect().height) && lw(ww, Pw)
      }))
    }

    function Aw(ww) {
      return Array.from(ww.querySelectorAll(`:scope > .${pw.k} .NotificationToast`))
    }

    function lw(ww, Pw) {
      const Uw = ww.getBoundingClientRect(),
        Fw = new DOMMatrixReadOnly(getComputedStyle(ww).transform).m41;
      return Uw.width > 0 && Pw.left < Uw.right - Fw + ow && Pw.right > Uw.left - Fw - ow
    }
    const dw = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function Hw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww,
        Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Dw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [pw, Lw] = (0, Fw.useState)(dw), Kw = (0, Fw.useRef)(null);
      return (0, Fw.useLayoutEffect)((() => {
        if (!ww) return;
        const Fw = new ResizeObserver((() => {
          Aw()
        }));
        Fw.observe(ww), Pw && Pw !== ww && Fw.observe(Pw);
        let pw = [],
          ew = null;

        function gw(ww, Pw, Uw) {
          Lw((Fw => Fw.top === ww && Fw.bottom === Pw && Fw.belowToasts === Uw ? Fw : {
            top: ww,
            bottom: Pw,
            belowToasts: Uw
          }))
        }

        function aw(ww) {
          var Uw, Fw;
          const Dw = null !== (Uw = null === Pw || void 0 === Pw || null === (Fw = Pw.offsetParent) || void 0 === Fw ? void 0 : Fw.getBoundingClientRect().top) && void 0 !== Uw ? Uw : 0;
          return Math.ceil(ww + ow / 2) - Math.round(Dw)
        }

        function Aw() {
          var Pw;
          const uw = ww.getBoundingClientRect(),
            jw = Math.ceil(uw.bottom),
            Lw = function() {
              var ww, Pw;
              const Uw = hw.map((ww => document.querySelector(ww))).filter((ww => null !== ww));
              ew = Dw ? document.querySelector(Zw) : null;
              const uw = null === (ww = ew) || void 0 === ww ? void 0 : ww.closest(Ew),
                jw = null === (Pw = ew) || void 0 === Pw ? void 0 : Pw.closest(`.${tw}`);
              return pw = nw(Fw, pw, ew && uw && jw ? [...Uw, ew, uw, jw] : Uw), Uw
            }(),
            Kw = function(ww) {
              if (!ew) return null;
              const Pw = ew.getBoundingClientRect();
              return Pw.height <= 0 ? null : sw(ew, ww) ? aw(Pw.bottom) : null
            }(uw),
            Ww = Lw.filter((ww => {
              const Pw = ww.getBoundingClientRect();
              return Pw.width > 0 && Pw.height > 0 && uw.left < Pw.right + ow && uw.right > Pw.left - ow
            }));
          if (0 === Ww.length && !Uw) return void gw(null, jw, Kw);
          const Aw = Lw.find((ww => ww.matches(Qw)));
          gw(aw(Math.max(null !== (Pw = null === Aw || void 0 === Aw ? void 0 : Aw.getBoundingClientRect().bottom) && void 0 !== Pw ? Pw : 0, ...Ww.map((ww => ww.getBoundingClientRect().bottom)))), jw, Kw)
        }
        Kw.current = Aw;
        const lw = setInterval(Aw, Ww);
        Aw(), window.addEventListener("resize", Aw);
        const dw = (0, jw.o)(uw.f, Aw);
        return () => {
          Kw.current = null, Fw.disconnect(), clearInterval(lw), window.removeEventListener("resize", Aw), dw()
        }
      }), [ww, Pw, Uw, Dw]), (0, Fw.useLayoutEffect)((() => {
        var ww;
        null === (ww = Kw.current) || void 0 === ww || ww.call(Kw)
      }), [pw.top, pw.belowToasts]), pw
    }
  },
  12061: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      h: () => Dw
    });
    let Fw = null;
    const Dw = function(ww) {
        const Pw = {
          cycle: ww,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Fw = Pw, () => {
          Fw === Pw && (Fw = null)
        }
      },
      uw = () => {
        var ww;
        return null !== (ww = Fw) && void 0 !== ww && ww.canCycle() ? Fw.cycle : null
      }
  },
  66223: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ow,
      e: () => jw,
      i: () => pw,
      j: () => Lw,
      n: () => tw,
      q: () => ew,
      r: () => Kw
    });
    const Fw = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Dw = [0, 1, 2, 0, 2, 3],
      uw = [4, 5];

    function jw(ww, Pw, Uw, Fw, Dw) {
      for (let jw = 0; jw < 6; jw++) uw.includes(jw) === Dw && Qw(ww, Pw, Uw, Fw, jw)
    }

    function pw(ww, Pw, Uw, Fw) {
      for (let Dw = 0; Dw < 6; Dw++) Qw(ww, Pw, Uw, Fw, Dw)
    }

    function ow(ww, Pw, Uw, Fw, Dw) {
      for (let uw = 0; uw < 3; uw++) {
        const [jw, ow] = [(uw + 1) % 3, (uw + 2) % 3];
        for (const Lw of [-1, 1])
          for (const Kw of [-1, 1]) {
            const tw = [Uw[0], Uw[1], Uw[2]];
            tw[jw] += Lw * Fw[jw] / 2, tw[ow] += Kw * Fw[ow] / 2;
            const ew = [Dw, Dw, Dw];
            ew[uw] = Fw[uw] + Dw, pw(ww, Pw, tw, ew)
          }
      }
    }

    function Lw(ww, Pw, Uw, uw, jw) {
      for (let pw = 0; pw < 6; pw++)
        for (const ow of [0, 1]) {
          const [Lw, Kw, tw] = [ow + 2, ow + 1, (ow + 3) % 4], ew = ww.length / 3;
          for (const [Pw, Dw] of [
              [ow, Kw],
              [Lw, Kw],
              [Lw, tw],
              [ow, tw]
            ])
            for (let ow = 0; ow < 3; ow++) {
              const Lw = Fw[3 * (4 * pw + Pw) + ow],
                Kw = Fw[3 * (4 * pw + Dw) + ow];
              ww.push((Lw + (Kw - Lw) * jw) * uw / 2 + Uw[ow])
            }
          for (const ww of Dw) Pw.push(ew + ww)
        }
    }

    function Kw(ww, Pw, Uw) {
      const Fw = [Pw[0] - ww[0], Pw[1] - ww[1], Pw[2] - ww[2]],
        Dw = [(ww[0] + Pw[0]) / 2, (ww[1] + Pw[1]) / 2, (ww[2] + Pw[2]) / 2],
        uw = [];
      for (let jw = 0; jw < 3; jw++) {
        const pw = (jw + 1) % 3,
          ow = (jw + 2) % 3;
        for (const Lw of [ww[pw], Pw[pw]])
          for (const Kw of [ww[ow], Pw[ow]]) {
            const ww = [0, 0, 0],
              Pw = [Uw, Uw, Uw];
            ww[jw] = Dw[jw], Pw[jw] = Fw[jw] + Uw, ww[pw] = Lw, ww[ow] = Kw, uw.push([ww, Pw])
          }
      }
      return uw
    }

    function tw(ww, Pw, Uw) {
      const Fw = Pw[0][0],
        Dw = [],
        uw = [];
      for (const [jw, ow] of Pw) pw(Dw, uw, [jw[0] - Fw[0], jw[1] - Fw[1], jw[2] - Fw[2]], ow);
      return ww.createGameMesh({
        positions: Dw,
        indices: uw
      }, Uw, Fw)
    }

    function ew(ww, Pw, Uw, Fw) {
      const Dw = [],
        uw = [];
      for (const [jw, ow, Lw, Kw, tw, ew] of Pw) pw(Dw, uw, [Kw + .5, tw + .5, ew + .5], [jw, ow, Lw]);
      return ww.createGameMesh({
        positions: Dw,
        indices: uw
      }, Uw, Fw)
    }

    function Qw(ww, Pw, Uw, uw, jw) {
      let [pw, ow, Lw] = Uw, [Kw, tw, ew] = uw;
      const Qw = ww.length / 3;
      for (let Dw = 4 * jw; Dw < 4 * jw + 4; Dw++) ww.push(Fw[3 * Dw] * Kw / 2 + pw, Fw[3 * Dw + 1] * tw / 2 + ow, Fw[3 * Dw + 2] * ew / 2 + Lw);
      for (const Fw of Dw) Pw.push(Qw + Fw)
    }
  },
  66415: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw
    });
    var Fw = Uw(66406);
    const Dw = 5,
      uw = [0, 0, 0],
      jw = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function pw(ww, Pw, Uw, pw, ow, Lw) {
      let [Kw, tw, ew] = pw;
      const Qw = (Kw + .5 - Uw[0]) ** 2 + (tw - Uw[1]) ** 2 + (ew + .5 - Uw[2]) ** 2;
      let hw = null;
      Qw <= Lw ** 2 && (uw[0] = Kw + .5, uw[1] = tw + ow, uw[2] = ew + .5, hw = Pw.projectWorldPosToViewport(uw));
      const Ew = null !== hw && hw.x > -Dw && hw.x < 100 + Dw && hw.y > -Dw && hw.y < 100 + Dw;
      return (0, Fw.f)(ww, !Ew), Ew ? (jw.x = hw.x, jw.y = hw.y, jw.distSq = Qw, jw) : null
    }
  },
  66406: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      f: () => uw
    });
    const Fw = new WeakMap;

    function Dw(ww) {
      let Pw = Fw.get(ww);
      return Pw || (Pw = {
        hidden: ww.hidden,
        x: NaN,
        y: NaN
      }, Fw.set(ww, Pw)), Pw
    }

    function uw(ww, Pw) {
      const Uw = Dw(ww);
      Uw.hidden !== Pw && (Uw.hidden = Pw, ww.hidden = Pw)
    }

    function jw(ww, Pw, Uw) {
      const Fw = Dw(ww);
      Fw.x === Pw && Fw.y === Uw || (Fw.x = Pw, Fw.y = Uw, ww.style.translate = `${Pw}vw ${Uw}vh`)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);