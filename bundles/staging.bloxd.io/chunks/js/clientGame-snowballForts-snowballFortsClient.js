export const id = 34;
export const ids = [34];
export const modules = {
  39585: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => is,
      g: () => ts,
      i: () => os,
      k: () => Zs,
      m: () => ds,
      n: () => Gs,
      q: () => Ds
    });
    var Ps = qs(36418),
      as = qs(3841),
      Ys = qs(3844),
      bs = qs(10662),
      gs = qs(1777),
      vs = qs(39587),
      Fs = qs(60),
      zs = qs(74),
      Xs = qs(1552);

    function ds() {
      var ss;
      return (0, gs.i)(as.g, (0, as.z)()), (0, Xs.jsx)(Xs.Fragment, {
        children: null === (ss = (0, as.z)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function os(ss) {
      var Ms;
      let {
        show: qs
      } = ss;
      (0, gs.i)(as.g, (0, as.z)());
      const vs = null === (Ms = (0, as.z)()) || void 0 === Ms ? void 0 : Ms.menu;
      return (0, Fs.useEffect)((() => {
        var ss;
        qs || (null === vs || void 0 === vs || null === (ss = vs.onClose) || void 0 === ss || ss.call(vs), (0, Ys.o)())
      }), [qs, vs]), (0, Fs.useEffect)((() => qs ? (0, bs.e)(Ys.x, Ys.c) : void 0), [qs]), (0, Xs.jsx)(Ps.b, {
        showing: qs,
        globallyUniqueKey: "clientGameMenu",
        children: null === vs || void 0 === vs ? void 0 : vs.content
      })
    }
    const Bs = new Map;

    function Os(ss) {
      let Ms = Bs.get(ss);
      return Ms || (Ms = new vs.c, Bs.set(ss, Ms)), Ms
    }

    function is(ss) {
      let {
        placement: Ms = "bottom"
      } = ss;
      const qs = (0, Fs.useRef)(null);
      return (0, Fs.useLayoutEffect)((() => Os(Ms).claim(qs.current)), [Ms]), (0, Xs.jsx)("div", {
        ref: qs,
        id: `clientGameHud-${Ms}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ds(ss) {
      return (0, vs.e)(Os(ss))
    }

    function ts(ss) {
      let {
        children: Ms,
        placement: qs = "bottom"
      } = ss;
      const Ps = Ds(qs);
      return Ps ? (0, zs.createPortal)(Ms, Ps) : null
    }
    const Gs = new vs.c;

    function Zs() {
      const ss = (0, vs.e)(Gs);
      return (0, Xs.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, Xs.jsx)(is, {
          placement: "topCentre"
        })
      })
    }
  },
  36418: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(5879),
      as = qs(5881);

    function Ys(ss) {
      let {
        children: Ms,
        showing: qs,
        globallyUniqueKey: Ys,
        alwaysMountChildren: bs = !1,
        doGameplayStartStopOnShow: gs = !0,
        keepsMovement: vs = !1
      } = ss;
      return (0, as.c)(!0, qs, Ys, vs), (0, Ps.d)(gs, qs), qs || bs ? Ms : null
    }
  },
  36604: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      e: () => vs,
      g: () => Fs,
      k: () => zs,
      o: () => Os
    });
    var Ps = qs(60),
      as = qs(4921),
      Ys = qs(3933),
      bs = qs(28);
    const gs = 8,
      vs = "InGameHeaderContainer",
      Fs = "TopRightElements";

    function zs(ss) {
      const [Ms] = (0, as.d)(), [qs, Ys] = (0, Ps.useState)(!1);
      return (0, Ps.useLayoutEffect)((() => {
        if (!ss) return;
        const Ms = document.querySelector(`.${vs}`),
          qs = document.querySelector(`.${Fs}`),
          Ps = () => {
            const Ps = ss.getBoundingClientRect(),
              as = Ms ? Ms.getBoundingClientRect().right : 0,
              bs = qs ? qs.getBoundingClientRect().left : window.innerWidth,
              vs = Ps.left < as + gs,
              Fs = Ps.right > bs - gs;
            Ys(vs || Fs)
          };
        Ps();
        const as = new ResizeObserver(Ps);
        return as.observe(ss), Ms && as.observe(Ms), qs && as.observe(qs), () => {
          as.disconnect()
        }
      }), [ss, Ms]), qs
    }
    const Xs = `.InGameUi .${vs}`,
      ds = [Xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      os = 1e3,
      Bs = {
        top: null,
        bottom: null
      };

    function Os(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [as, vs] = (0, Ps.useState)(Bs), Fs = (0, Ps.useRef)(null);
      return (0, Ps.useLayoutEffect)((() => {
        if (!ss) return;
        const Ps = new ResizeObserver((() => {
          Bs()
        }));
        Ps.observe(ss), Ms && Ms !== ss && Ps.observe(Ms);
        let as = [];

        function zs(ss, Ms) {
          vs((qs => qs.top === ss && qs.bottom === Ms ? qs : {
            top: ss,
            bottom: Ms
          }))
        }

        function Bs() {
          var Ys, bs, vs;
          const Fs = ss.getBoundingClientRect(),
            os = Math.ceil(Fs.bottom),
            Bs = function() {
              const ss = ds.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const Ms of ss) as.includes(Ms) || Ps.observe(Ms);
              for (const Ms of as) ss.includes(Ms) || Ps.unobserve(Ms);
              return as = ss, ss
            }(),
            Os = Bs.filter((ss => {
              const Ms = ss.getBoundingClientRect();
              return Ms.width > 0 && Ms.height > 0 && Fs.left < Ms.right + gs && Fs.right > Ms.left - gs
            }));
          if (0 === Os.length && !qs) return void zs(null, os);
          const is = Bs.find((ss => ss.matches(Xs))),
            Ds = Math.max(null !== (Ys = null === is || void 0 === is ? void 0 : is.getBoundingClientRect().bottom) && void 0 !== Ys ? Ys : 0, ...Os.map((ss => ss.getBoundingClientRect().bottom))),
            ts = null !== (bs = null === Ms || void 0 === Ms || null === (vs = Ms.offsetParent) || void 0 === vs ? void 0 : vs.getBoundingClientRect().top) && void 0 !== bs ? bs : 0;
          zs(Math.ceil(Ds + gs / 2) - Math.round(ts), os)
        }
        Fs.current = Bs;
        const Os = setInterval(Bs, os);
        Bs(), window.addEventListener("resize", Bs);
        const is = (0, bs.o)(Ys.c, Bs);
        return () => {
          Fs.current = null, Ps.disconnect(), clearInterval(Os), window.removeEventListener("resize", Bs), is()
        }
      }), [ss, Ms, qs]), (0, Ps.useLayoutEffect)((() => {
        var ss;
        null === (ss = Fs.current) || void 0 === ss || ss.call(Fs)
      }), [as.top]), as
    }
  },
  39622: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      h: () => as,
      l: () => Ys
    });
    var Ps = qs(60);

    function as(ss) {
      return gs(ss, vs)
    }

    function Ys(ss) {
      return gs(ss, Fs)
    }

    function bs(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function gs(ss, Ms) {
      const [, qs] = (0, Ps.useState)(null);
      return (0, Ps.useEffect)((() => {
        if (0 === ss) return;
        const Ps = window.setInterval((() => {
          const Ps = Ms(ss);
          qs((Ms => (null === Ms || void 0 === Ms ? void 0 : Ms.endsAt) === ss && Ms.value === Ps ? Ms : {
            endsAt: ss,
            value: Ps
          }))
        }), 250);
        return () => {
          window.clearInterval(Ps)
        }
      }), [ss, Ms]), Ms(ss)
    }

    function vs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function Fs(ss) {
      return Math.max(0, Math.ceil(vs(ss)))
    }
  },
  10662: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      e: () => as
    });
    let Ps = null;
    const as = function(ss) {
        const Ms = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Ps = Ms, () => {
          Ps === Ms && (Ps = null)
        }
      },
      Ys = () => {
        var ss;
        return null !== (ss = Ps) && void 0 !== ss && ss.canCycle() ? Ps.cycle : null
      }
  },
  41594: (ss, Ms, qs) => {
    function Ps(ss, Ms, qs) {
      var Ps;
      const {
        width: as,
        height: Ys
      } = qs, bs = null !== (Ps = ss.text) && void 0 !== Ps ? Ps : ss, gs = (bs.x / 100 - .5) * as, vs = (bs.y / 100 - .5) * Ys, Fs = as / 2 - Ms.x;
      if (null !== ss.text && Math.abs(gs) <= Fs && vs >= Ms.top - Ys / 2 && vs <= Ys / 2 - Ms.bottom) return {
        x: bs.x,
        y: bs.y
      };
      const zs = Math.min(0 === gs ? 1 / 0 : Fs / Math.abs(gs), vs > 0 ? (Ys / 2 - Ms.bottom) / vs : vs < 0 ? (Ms.top - Ys / 2) / vs : 1 / 0);
      return !Number.isFinite(zs) || zs < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + gs * zs / as * 100,
        y: 50 + vs * zs / Ys * 100
      }
    }
    qs.d(Ms, {
      e: () => Ps
    })
  },
  39587: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      e: () => Ys
    });
    var Ps = qs(60);
    class as {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ss) {
        if (ss !== this.value) {
          this.value = ss;
          for (const ss of this.listeners) ss()
        }
      }
      claim(ss) {
        return this.set(ss), () => {
          this.value === ss && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
    }

    function Ys(ss) {
      const [Ms, qs] = (0, Ps.useState)((() => ss.get()));
      return (0, Ps.useEffect)((() => (qs(ss.get()), ss.subscribe((() => {
        qs(ss.get())
      })))), [ss]), Ms
    }
  },
  41551: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs,
      g: () => Ys
    });
    const Ps = new WeakMap;

    function as(ss) {
      let Ms = Ps.get(ss);
      return Ms || (Ms = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, Ps.set(ss, Ms)), Ms
    }

    function Ys(ss, Ms) {
      const qs = as(ss);
      qs.hidden !== Ms && (qs.hidden = Ms, ss.hidden = Ms)
    }

    function bs(ss, Ms, qs) {
      const Ps = as(ss);
      Ps.x === Ms && Ps.y === qs || (Ps.x = Ms, Ps.y = qs, ss.style.translate = `${Ms}vw ${qs}vh`)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);