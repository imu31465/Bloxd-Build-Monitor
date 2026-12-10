export const id = 22;
export const ids = [22];
export const modules = {
  37308: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(6339),
      ns = Gs(6342);

    function cs(ss) {
      let {
        children: ws,
        showing: Gs,
        globallyUniqueKey: cs,
        alwaysMountChildren: Es = !1,
        doGameplayStartStopOnShow: Ks = !0,
        keepsMovement: bs = !1
      } = ss;
      return (0, ns.d)(!0, Gs, cs, bs), (0, us.d)(Ks, Gs), Gs || Es ? ws : null
    }
  },
  37527: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => bs,
      g: () => os,
      i: () => Zs,
      l: () => Us,
      p: () => Ps,
      q: () => Cs
    });
    var us = Gs(67),
      ns = Gs(4504),
      cs = Gs(4020),
      Es = Gs(25),
      Ks = Gs(5979);
    const bs = 8,
      os = "InGameHeaderContainer",
      Zs = "TopRightElements",
      Us = "TopRightAlerts";

    function Ps(ss) {
      const [ws] = (0, ns.e)(), [Gs, cs] = (0, us.useState)(!1);
      return (0, us.useLayoutEffect)((() => {
        if (!ss) return;
        const ws = document.querySelector(`.${os}`),
          Gs = document.querySelector(`.${Zs}`),
          us = () => {
            const us = ss.getBoundingClientRect(),
              ns = ws ? ws.getBoundingClientRect().right : 0,
              Es = Gs ? Gs.getBoundingClientRect().left : window.innerWidth,
              Ks = us.left < ns + bs,
              os = us.right > Es - bs;
            cs(Ks || os)
          };
        us();
        const ns = new ResizeObserver(us);
        return ns.observe(ss), ws && ns.observe(ws), Gs && ns.observe(Gs), () => {
          ns.disconnect()
        }
      }), [ss, ws]), Gs
    }
    const xs = `.InGameUi .${os}`,
      qs = [xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      ks = `.InGameUi .${Zs}`,
      Qs = `${ks} .${Ks.b}`,
      Ms = 1e3,
      ls = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function Cs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ns = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Ks, os] = (0, us.useState)(ls), Zs = (0, us.useRef)(null);
      return (0, us.useLayoutEffect)((() => {
        if (!ss) return;
        const us = new ResizeObserver((() => {
          ms()
        }));
        us.observe(ss), ws && ws !== ss && us.observe(ws);
        let Ks = [],
          Ps = null;

        function ls(ss, ws, Gs) {
          os((us => us.top === ss && us.bottom === ws && us.belowToasts === Gs ? us : {
            top: ss,
            bottom: ws,
            belowToasts: Gs
          }))
        }

        function Cs(ss) {
          var Gs, us;
          const ns = null !== (Gs = null === ws || void 0 === ws || null === (us = ws.offsetParent) || void 0 === us ? void 0 : us.getBoundingClientRect().top) && void 0 !== Gs ? Gs : 0;
          return Math.ceil(ss + bs / 2) - Math.round(ns)
        }

        function ms() {
          var ws;
          const cs = ss.getBoundingClientRect(),
            Es = Math.ceil(cs.bottom),
            os = function() {
              var ss, ws;
              const Gs = qs.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              Ps = ns ? document.querySelector(Qs) : null;
              const cs = null === (ss = Ps) || void 0 === ss ? void 0 : ss.closest(ks),
                Es = null === (ws = Ps) || void 0 === ws ? void 0 : ws.closest(`.${Us}`),
                bs = Ps && cs && Es ? [...Gs, Ps, cs, Es] : Gs;
              for (const ns of bs) Ks.includes(ns) || us.observe(ns);
              for (const ns of Ks) bs.includes(ns) || us.unobserve(ns);
              return Ks = bs, Gs
            }(),
            Zs = function(ss) {
              if (!Ps) return null;
              const ws = Ps.getBoundingClientRect();
              return ws.height <= 0 ? null : Array.from(Ps.querySelectorAll(".NotificationToast")).some((ws => {
                const Gs = ws.getBoundingClientRect();
                return Gs.width > 0 && ss.left < Gs.right + bs && ss.right > Gs.left - bs
              })) ? Cs(ws.bottom) : null
            }(cs),
            Ms = os.filter((ss => {
              const ws = ss.getBoundingClientRect();
              return ws.width > 0 && ws.height > 0 && cs.left < ws.right + bs && cs.right > ws.left - bs
            }));
          if (0 === Ms.length && !Gs) return void ls(null, Es, Zs);
          const ms = os.find((ss => ss.matches(xs)));
          ls(Cs(Math.max(null !== (ws = null === ms || void 0 === ms ? void 0 : ms.getBoundingClientRect().bottom) && void 0 !== ws ? ws : 0, ...Ms.map((ss => ss.getBoundingClientRect().bottom)))), Es, Zs)
        }
        Zs.current = ms;
        const gs = setInterval(ms, Ms);
        ms(), window.addEventListener("resize", ms);
        const rs = (0, Es.n)(cs.f, ms);
        return () => {
          Zs.current = null, us.disconnect(), clearInterval(gs), window.removeEventListener("resize", ms), rs()
        }
      }), [ss, ws, Gs, ns]), (0, us.useLayoutEffect)((() => {
        var ss;
        null === (ss = Zs.current) || void 0 === ss || ss.call(Zs)
      }), [Ks.top, Ks.belowToasts]), Ks
    }
  },
  40655: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      g: () => ns,
      k: () => cs
    });
    var us = Gs(67);

    function ns(ss) {
      return Ks(ss, bs)
    }

    function cs(ss) {
      return Ks(ss, os)
    }

    function Es(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function Ks(ss, ws) {
      const [, Gs] = (0, us.useState)(null);
      return (0, us.useEffect)((() => {
        if (0 === ss) return;
        const us = window.setInterval((() => {
          const us = ws(ss);
          Gs((ws => (null === ws || void 0 === ws ? void 0 : ws.endsAt) === ss && ws.value === us ? ws : {
            endsAt: ss,
            value: us
          }))
        }), 250);
        return () => {
          window.clearInterval(us)
        }
      }), [ss, ws]), ws(ss)
    }

    function bs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function os(ss) {
      return Math.max(0, Math.ceil(bs(ss)))
    }
  },
  40696: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns
    });
    const us = [{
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

    function ns(ss, ws, Gs) {
      const ns = Math.abs(ss - ws),
        cs = Date.now() - Gs;
      for (const Es of us)
        if (ss < Es.maxDist) return ns >= Es.hardUpdateDist || cs > Es.timeBetweenSoftChecks && ns >= Es.softUpdateDist;
      return !1
    }
  },
  42505: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs,
      c: () => Es,
      g: () => Ks,
      k: () => os,
      n: () => Us,
      o: () => Ps,
      r: () => Zs
    });
    const us = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      ns = [0, 1, 2, 0, 2, 3],
      cs = [4, 5];

    function Es(ss, ws, Gs, us, ns) {
      for (let Es = 0; Es < 6; Es++) cs.includes(Es) === ns && xs(ss, ws, Gs, us, Es)
    }

    function Ks(ss, ws, Gs, us) {
      for (let ns = 0; ns < 6; ns++) xs(ss, ws, Gs, us, ns)
    }

    function bs(ss, ws, Gs, us, ns) {
      for (let cs = 0; cs < 3; cs++) {
        const [Es, bs] = [(cs + 1) % 3, (cs + 2) % 3];
        for (const os of [-1, 1])
          for (const Zs of [-1, 1]) {
            const Us = [Gs[0], Gs[1], Gs[2]];
            Us[Es] += os * us[Es] / 2, Us[bs] += Zs * us[bs] / 2;
            const Ps = [ns, ns, ns];
            Ps[cs] = us[cs] + ns, Ks(ss, ws, Us, Ps)
          }
      }
    }

    function os(ss, ws, Gs, cs, Es) {
      for (let Ks = 0; Ks < 6; Ks++)
        for (const bs of [0, 1]) {
          const [os, Zs, Us] = [bs + 2, bs + 1, (bs + 3) % 4], Ps = ss.length / 3;
          for (const [ws, ns] of [
              [bs, Zs],
              [os, Zs],
              [os, Us],
              [bs, Us]
            ])
            for (let bs = 0; bs < 3; bs++) {
              const os = us[3 * (4 * Ks + ws) + bs],
                Zs = us[3 * (4 * Ks + ns) + bs];
              ss.push((os + (Zs - os) * Es) * cs / 2 + Gs[bs])
            }
          for (const ss of ns) ws.push(Ps + ss)
        }
    }

    function Zs(ss, ws, Gs) {
      const us = [ws[0] - ss[0], ws[1] - ss[1], ws[2] - ss[2]],
        ns = [(ss[0] + ws[0]) / 2, (ss[1] + ws[1]) / 2, (ss[2] + ws[2]) / 2],
        cs = [];
      for (let Es = 0; Es < 3; Es++) {
        const Ks = (Es + 1) % 3,
          bs = (Es + 2) % 3;
        for (const os of [ss[Ks], ws[Ks]])
          for (const Zs of [ss[bs], ws[bs]]) {
            const ss = [0, 0, 0],
              ws = [Gs, Gs, Gs];
            ss[Es] = ns[Es], ws[Es] = us[Es] + Gs, ss[Ks] = os, ss[bs] = Zs, cs.push([ss, ws])
          }
      }
      return cs
    }

    function Us(ss, ws, Gs) {
      const us = ws[0][0],
        ns = [],
        cs = [];
      for (const [Es, bs] of ws) Ks(ns, cs, [Es[0] - us[0], Es[1] - us[1], Es[2] - us[2]], bs);
      return ss.createGameMesh({
        positions: ns,
        indices: cs
      }, Gs, us)
    }

    function Ps(ss, ws, Gs, us) {
      const ns = [],
        cs = [];
      for (const [Es, bs, os, Zs, Us, Ps] of ws) Ks(ns, cs, [Zs + .5, Us + .5, Ps + .5], [Es, bs, os]);
      return ss.createGameMesh({
        positions: ns,
        indices: cs
      }, Gs, us)
    }

    function xs(ss, ws, Gs, cs, Es) {
      let [Ks, bs, os] = Gs, [Zs, Us, Ps] = cs;
      const xs = ss.length / 3;
      for (let ns = 4 * Es; ns < 4 * Es + 4; ns++) ss.push(us[3 * ns] * Zs / 2 + Ks, us[3 * ns + 1] * Us / 2 + bs, us[3 * ns + 2] * Ps / 2 + os);
      for (const us of ns) ws.push(xs + us)
    }
  },
  42461: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      e: () => Ks
    });
    var us = Gs(418),
      ns = Gs(37345),
      cs = Gs(5624);

    function Es(ss) {
      const ws = (0, cs.c)(ss);
      return (0, us.cc)(ss, void 0 === ws ? void 0 : (0, ns.displayNameOf)(ws))
    }

    function Ks(ss, ws) {
      return ss(Es(ws))
    }
  },
  42466: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      f: () => Ks,
      j: () => Es
    });
    var us = Gs(1173);
    const ns = "(max-height: 420px), (max-width: 650px)";

    function cs() {
      return (0, us.d)(ns)
    }

    function Es(ss) {
      return (0, us.g)(ns, ss)
    }

    function Ks() {
      return (0, us.f)(ns)
    }
  },
  42474: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es,
      e: () => cs
    });
    const us = new WeakMap;

    function ns(ss) {
      let ws = us.get(ss);
      return ws || (ws = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, us.set(ss, ws)), ws
    }

    function cs(ss, ws) {
      const Gs = ns(ss);
      Gs.hidden !== ws && (Gs.hidden = ws, ss.hidden = ws)
    }

    function Es(ss, ws, Gs) {
      const us = ns(ss);
      us.x === ws && us.y === Gs || (us.x = ws, us.y = Gs, ss.style.translate = `${ws}vw ${Gs}vh`)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);