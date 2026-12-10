export const id = 10;
export const ids = [10];
export const modules = {
  40631: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Qs,
      h: () => ls,
      k: () => xs,
      m: () => ms,
      o: () => Ps,
      p: () => Cs,
      r: () => Ms
    });
    var us = Gs(37308),
      ns = Gs(3925),
      cs = Gs(3932),
      Es = Gs(11239),
      Ks = Gs(1730),
      bs = Gs(40146),
      os = Gs(67),
      Zs = Gs(81),
      Us = Gs(1481);

    function Ps() {
      var ss;
      return (0, Ks.k)(ns.h, (0, ns.F)()), (0, Us.jsx)(Us.Fragment, {
        children: null === (ss = (0, ns.F)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function xs(ss) {
      var ws;
      let {
        show: Gs
      } = ss;
      (0, Ks.k)(ns.h, (0, ns.F)());
      const bs = null === (ws = (0, ns.F)()) || void 0 === ws ? void 0 : ws.menu;
      return (0, os.useEffect)((() => {
        var ss;
        Gs || (null === bs || void 0 === bs || null === (ss = bs.onClose) || void 0 === ss || ss.call(bs), (0, cs.m)())
      }), [Gs, bs]), (0, os.useEffect)((() => Gs ? (0, Es.c)(cs.v, cs.f) : void 0), [Gs]), (0, Us.jsx)(us.e, {
        showing: Gs,
        globallyUniqueKey: "clientGameMenu",
        children: null === bs || void 0 === bs ? void 0 : bs.content
      })
    }
    const qs = new Map;

    function ks(ss) {
      let ws = qs.get(ss);
      return ws || (ws = new bs.e, qs.set(ss, ws)), ws
    }

    function Qs(ss) {
      let {
        placement: ws = "bottom"
      } = ss;
      const Gs = (0, os.useRef)(null);
      return (0, os.useLayoutEffect)((() => ks(ws).claim(Gs.current)), [ws]), (0, Us.jsx)("div", {
        ref: Gs,
        id: `clientGameHud-${ws}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ms(ss) {
      return (0, bs.i)(ks(ss))
    }

    function ls(ss) {
      let {
        children: ws,
        placement: Gs = "bottom"
      } = ss;
      const us = Ms(Gs);
      return us ? (0, Zs.createPortal)(ws, us) : null
    }
    const Cs = new bs.e;

    function ms() {
      const ss = (0, bs.i)(Cs);
      return (0, Us.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, Us.jsx)(Qs, {
          placement: "topCentre"
        })
      })
    }
  },
  7185: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ps
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1656),
      Es = Gs(1749),
      Ks = Gs(4630),
      bs = Gs(763),
      os = Gs(4592),
      Zs = Gs(5881),
      Us = Gs(1481);

    function Ps(ss) {
      let {
        game: ws
      } = ss;
      const Gs = (0, bs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        us = (0, os.f)(ws, Gs),
        Ps = (0, Ks.h)(us),
        xs = void 0 !== Ps.blurhash;
      return (0, Us.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Ps.isLoading && !xs && (0, Us.jsx)(Es.d, {
          loaderType: "Secondary"
        }), !Ps.failed && (null !== Ps.src || xs) && (0, Us.jsx)("div", {
          className: ns()("SchematicImage", Zs.g, {
            SchematicImageFadeIn: Ps.fadeIn && !xs
          }),
          style: (0, Zs.e)(Ps),
          children: (0, Us.jsx)(Zs.d, {
            image: Ps
          })
        }), Ps.failed && (0, Us.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Us.jsx)(cs.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7190: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(1481);

    function Ks(ss) {
      let {
        columns: ws,
        rows: Gs,
        getRowKey: ns,
        renderRow: Ks,
        className: bs
      } = ss;
      return (0, Es.jsxs)("table", {
        className: cs()("Table", bs),
        children: [(0, Es.jsx)("thead", {
          children: (0, Es.jsx)("tr", {
            children: ws.map((ss => (0, Es.jsx)("th", {
              children: ss.header
            }, ss.key)))
          })
        }), (0, Es.jsx)("tbody", {
          children: Gs.map(((ss, ws) => (0, Es.jsx)(us.Fragment, {
            children: Ks(ss, ws)
          }, ns(ss))))
        })]
      })
    }
  },
  40704: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es
    });
    var us = Gs(11249),
      ns = Gs(2365),
      cs = Gs(1730);

    function Es(ss) {
      (0, ns.b)("shotDamageToShow", ss);
      const ws = (0, us.f)(ss);
      (0, cs.i)("yourAttackHit", ws), (0, cs.i)("localGunHitmarker", ss), (0, cs.i)("damagedByOtherPlayer", ws)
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
  40639: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => bs
    });
    var us = Gs(119),
      ns = Gs(22),
      cs = Gs(2365),
      Es = Gs(1583),
      Ks = Gs(1817);

    function bs() {
      const ss = (0, Ks.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: ws,
          review: Gs
        } = (0, cs.f)("connectedGame");
      return () => {
        Gs ? (0, Ks.navigateToHomePage)() : (0, Es.Z)((() => {
          (0, ns.p)("inGameReplay"), ss((0, us.b)(ws))
        }), "video_start")
      }
    }
  },
  11239: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      c: () => ns
    });
    let us = null;
    const ns = function(ss) {
        const ws = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return us = ws, () => {
          us === ws && (us = null)
        }
      },
      cs = () => {
        var ss;
        return null !== (ss = us) && void 0 !== ss && ss.canCycle() ? us.cycle : null
      }
  },
  40445: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Zs,
      e: () => cs,
      f: () => Ps,
      g: () => Ks,
      k: () => bs,
      m: () => xs,
      p: () => os
    });
    var us = Gs(25),
      ns = Gs(1593);
    const cs = "clientGameKillfeedChanged";
    let Es = null;

    function Ks() {
      return (0, ns.c)() ? null : Es
    }

    function bs() {
      us.j.bo(cs)
    }

    function os(ss) {
      return Es = ss, bs(), () => {
        Es === ss && (Es = null, bs())
      }
    }
    const Zs = "clientGameHeldItemLabelChanged";
    let Us = null;

    function Ps() {
      return (0, ns.c)() ? null : Us
    }

    function xs(ss) {
      return Us = ss, us.j.bo(Zs), () => {
        Us === ss && (Us = null, us.j.bo(Zs))
      }
    }
  },
  40146: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      i: () => cs
    });
    var us = Gs(67);
    class ns {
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

    function cs(ss) {
      const [ws, Gs] = (0, us.useState)((() => ss.get()));
      return (0, us.useEffect)((() => (Gs(ss.get()), ss.subscribe((() => {
        Gs(ss.get())
      })))), [ss]), ws
    }
  },
  40936: (ss, ws, Gs) => {
    function us(ss) {
      return ss.includes("Leaf Bed")
    }

    function ns(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !us(ss)
    }

    function cs(ss) {
      return ss.includes(" Strongbed")
    }

    function Es(ss) {
      return us(ss) || ns(ss) || cs(ss)
    }
    Gs.d(ws, {
      e: () => Es,
      i: () => us,
      j: () => cs,
      k: () => ns
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);