export const id = 34;
export const ids = [34];
export const modules = {
  39810: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Fs,
      h: () => is,
      j: () => Ks,
      m: () => Ns
    });
    var fs = xs(36659),
      Bs = xs(3872),
      Gs = xs(3875),
      Ys = xs(10785),
      Xs = xs(1765),
      rs = xs(66),
      Es = xs(88),
      qs = xs(1518);

    function Ns() {
      var ss;
      return (0, Xs.f)(Bs.i, (0, Bs.A)()), (0, qs.jsx)(qs.Fragment, {
        children: null === (ss = (0, Bs.A)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function Ks(ss) {
      var ds;
      let {
        show: xs
      } = ss;
      (0, Xs.f)(Bs.i, (0, Bs.A)());
      const Es = null === (ds = (0, Bs.A)()) || void 0 === ds ? void 0 : ds.menu;
      return (0, rs.useEffect)((() => {
        var ss;
        xs || (null === Es || void 0 === Es || null === (ss = Es.onClose) || void 0 === ss || ss.call(Es), (0, Gs.r)())
      }), [xs, Es]), (0, rs.useEffect)((() => xs ? (0, Ys.i)(Gs.A, Gs.f) : void 0), [xs]), (0, qs.jsx)(fs.e, {
        showing: xs,
        globallyUniqueKey: "clientGameMenu",
        children: null === Es || void 0 === Es ? void 0 : Es.content
      })
    }
    const ws = new Map,
      Ls = new Set;

    function Vs(ss, ds) {
      ds ? ws.set(ss, ds) : ws.delete(ss);
      for (const xs of Ls) xs()
    }

    function Fs(ss) {
      let {
        placement: ds = "bottom"
      } = ss;
      const xs = (0, rs.useRef)(null);
      return (0, rs.useLayoutEffect)((() => {
        const ss = xs.current;
        return Vs(ds, ss), () => {
          ws.get(ds) === ss && Vs(ds, null)
        }
      }), [ds]), (0, qs.jsx)("div", {
        ref: xs,
        id: `clientGameHud-${ds}`,
        style: {
          display: "contents"
        }
      })
    }

    function is(ss) {
      let {
        children: ds,
        placement: xs = "bottom"
      } = ss;
      const [fs, Bs] = (0, rs.useState)((() => {
        var ss;
        return null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null
      }));
      return (0, rs.useEffect)((() => {
        const ss = () => {
          var ss;
          Bs(null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null)
        };
        return Ls.add(ss), ss(), () => {
          Ls.delete(ss)
        }
      }), [xs]), fs ? (0, Es.createPortal)(ds, fs) : null
    }
  },
  36659: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = xs(5946),
      Bs = xs(5948);

    function Gs(ss) {
      let {
        children: ds,
        showing: xs,
        globallyUniqueKey: Gs,
        alwaysMountChildren: Ys = !1,
        doGameplayStartStopOnShow: Xs = !0,
        keepsMovement: rs = !1
      } = ss;
      return (0, Bs.c)(!0, xs, Gs, rs), (0, fs.d)(Xs, xs), xs || Ys ? ds : null
    }
  },
  36875: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs,
      g: () => rs,
      k: () => Es,
      o: () => qs,
      s: () => Ls
    });
    var fs = xs(66),
      Bs = xs(4986),
      Gs = xs(3953),
      Ys = xs(19);
    const Xs = 8,
      rs = "InGameHeaderContainer",
      Es = "TopRightElements";

    function qs(ss) {
      const [ds] = (0, Bs.b)(), [xs, Gs] = (0, fs.useState)(!1);
      return (0, fs.useLayoutEffect)((() => {
        if (!ss) return;
        const ds = document.querySelector(`.${rs}`),
          xs = document.querySelector(`.${Es}`),
          fs = () => {
            const fs = ss.getBoundingClientRect(),
              Bs = ds ? ds.getBoundingClientRect().right : 0,
              Ys = xs ? xs.getBoundingClientRect().left : window.innerWidth,
              rs = fs.left < Bs + Xs,
              Es = fs.right > Ys - Xs;
            Gs(rs || Es)
          };
        fs();
        const Bs = new ResizeObserver(fs);
        return Bs.observe(ss), ds && Bs.observe(ds), xs && Bs.observe(xs), () => {
          Bs.disconnect()
        }
      }), [ss, ds]), xs
    }
    const Ns = `.InGameUi .${rs}`,
      Ks = [Ns, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      ws = 1e3;

    function Ls(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [Bs, rs] = (0, fs.useState)(null);
      return (0, fs.useLayoutEffect)((() => {
        if (!ss) return;
        const fs = new ResizeObserver((() => {
          Es()
        }));
        fs.observe(ss), ds && ds !== ss && fs.observe(ds);
        let Bs = [];

        function Es() {
          var Gs, Ys, Es;
          const qs = ss.getBoundingClientRect(),
            ws = function() {
              const ss = Ks.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const ds of ss) Bs.includes(ds) || fs.observe(ds);
              for (const ds of Bs) ss.includes(ds) || fs.unobserve(ds);
              return Bs = ss, ss
            }(),
            Ls = ws.filter((ss => {
              const ds = ss.getBoundingClientRect();
              return ds.width > 0 && ds.height > 0 && qs.left < ds.right + Xs && qs.right > ds.left - Xs
            }));
          if (0 === Ls.length && !xs) return void rs(null);
          const Vs = ws.find((ss => ss.matches(Ns))),
            Fs = Math.max(null !== (Gs = null === Vs || void 0 === Vs ? void 0 : Vs.getBoundingClientRect().bottom) && void 0 !== Gs ? Gs : 0, ...Ls.map((ss => ss.getBoundingClientRect().bottom))),
            is = null !== (Ys = null === ds || void 0 === ds || null === (Es = ds.offsetParent) || void 0 === Es ? void 0 : Es.getBoundingClientRect().top) && void 0 !== Ys ? Ys : 0;
          rs(Math.ceil(Fs + Xs / 2) - Math.round(is))
        }
        const qs = setInterval(Es, ws);
        Es(), window.addEventListener("resize", Es);
        const Ls = (0, Ys.m)(Gs.e, Es);
        return () => {
          fs.disconnect(), clearInterval(qs), window.removeEventListener("resize", Es), Ls()
        }
      }), [ss, ds, xs]), Bs
    }
  },
  39838: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys,
      d: () => Bs,
      f: () => Gs
    });
    var fs = xs(66);

    function Bs(ss) {
      return Xs(ss, rs)
    }

    function Gs(ss) {
      return Xs(ss, Es)
    }

    function Ys(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function Xs(ss, ds) {
      const [, xs] = (0, fs.useState)(null);
      return (0, fs.useEffect)((() => {
        if (0 === ss) return;
        const fs = window.setInterval((() => {
          const fs = ds(ss);
          xs((ds => (null === ds || void 0 === ds ? void 0 : ds.endsAt) === ss && ds.value === fs ? ds : {
            endsAt: ss,
            value: fs
          }))
        }), 250);
        return () => {
          window.clearInterval(fs)
        }
      }), [ss, ds]), ds(ss)
    }

    function rs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function Es(ss) {
      return Math.max(0, Math.ceil(rs(ss)))
    }
  },
  10785: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      i: () => Bs
    });
    let fs = null;
    const Bs = function(ss) {
        const ds = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return fs = ds, () => {
          fs === ds && (fs = null)
        }
      },
      Gs = () => {
        var ss;
        return null !== (ss = fs) && void 0 !== ss && ss.canCycle() ? fs.cycle : null
      }
  },
  41827: (ss, ds, xs) => {
    function fs(ss, ds, xs) {
      var fs;
      const {
        width: Bs,
        height: Gs
      } = xs, Ys = null !== (fs = ss.text) && void 0 !== fs ? fs : ss, Xs = (Ys.x / 100 - .5) * Bs, rs = (Ys.y / 100 - .5) * Gs, Es = Bs / 2 - ds.x;
      if (null !== ss.text && Math.abs(Xs) <= Es && rs >= ds.top - Gs / 2 && rs <= Gs / 2 - ds.bottom) return {
        x: Ys.x,
        y: Ys.y
      };
      const qs = Math.min(0 === Xs ? 1 / 0 : Es / Math.abs(Xs), rs > 0 ? (Gs / 2 - ds.bottom) / rs : rs < 0 ? (ds.top - Gs / 2) / rs : 1 / 0);
      return !Number.isFinite(qs) || qs < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Xs * qs / Bs * 100,
        y: 50 + rs * qs / Gs * 100
      }
    }
    xs.d(ds, {
      d: () => fs
    })
  },
  41767: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys,
      g: () => Gs
    });
    const fs = new WeakMap;

    function Bs(ss) {
      let ds = fs.get(ss);
      return ds || (ds = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, fs.set(ss, ds)), ds
    }

    function Gs(ss, ds) {
      const xs = Bs(ss);
      xs.hidden !== ds && (xs.hidden = ds, ss.hidden = ds)
    }

    function Ys(ss, ds, xs) {
      const fs = Bs(ss);
      fs.x === ds && fs.y === xs || (fs.x = ds, fs.y = xs, ss.style.translate = `${ds}vw ${xs}vh`)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);