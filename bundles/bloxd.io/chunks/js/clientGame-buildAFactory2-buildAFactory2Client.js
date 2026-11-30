export const id = 11;
export const ids = [11];
export const modules = {
  38680: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ms,
      f: () => ys,
      h: () => as,
      k: () => Hs
    });
    var Ts = fs(35709),
      ws = fs(3551),
      Ds = fs(3557),
      Ks = fs(10086),
      ls = fs(1600),
      Fs = fs(53),
      vs = fs(73),
      Us = fs(1357);

    function Hs() {
      var ss;
      return (0, ls.i)(ws.f, (0, ws.v)()), (0, Us.jsx)(Us.Fragment, {
        children: null === (ss = (0, ws.v)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function as(ss) {
      var Qs;
      let {
        show: fs
      } = ss;
      (0, ls.i)(ws.f, (0, ws.v)());
      const vs = null === (Qs = (0, ws.v)()) || void 0 === Qs ? void 0 : Qs.menu;
      return (0, Fs.useEffect)((() => {
        var ss;
        fs || (null === vs || void 0 === vs || null === (ss = vs.onClose) || void 0 === ss || ss.call(vs), (0, Ds.o)())
      }), [fs, vs]), (0, Fs.useEffect)((() => fs ? (0, Ks.g)(Ds.y, Ds.c) : void 0), [fs]), (0, Us.jsx)(Ts.d, {
        showing: fs,
        globallyUniqueKey: "clientGameMenu",
        children: null === vs || void 0 === vs ? void 0 : vs.content
      })
    }
    const Bs = new Map,
      Os = new Set;

    function As(ss, Qs) {
      Qs ? Bs.set(ss, Qs) : Bs.delete(ss);
      for (const fs of Os) fs()
    }

    function Ms(ss) {
      let {
        placement: Qs = "bottom"
      } = ss;
      const fs = (0, Fs.useRef)(null);
      return (0, Fs.useLayoutEffect)((() => {
        const ss = fs.current;
        return As(Qs, ss), () => {
          Bs.get(Qs) === ss && As(Qs, null)
        }
      }), [Qs]), (0, Us.jsx)("div", {
        ref: fs,
        id: `clientGameHud-${Qs}`,
        style: {
          display: "contents"
        }
      })
    }

    function ys(ss) {
      let {
        children: Qs,
        placement: fs = "bottom"
      } = ss;
      const [Ts, ws] = (0, Fs.useState)((() => {
        var ss;
        return null !== (ss = Bs.get(fs)) && void 0 !== ss ? ss : null
      }));
      return (0, Fs.useEffect)((() => {
        const ss = () => {
          var ss;
          ws(null !== (ss = Bs.get(fs)) && void 0 !== ss ? ss : null)
        };
        return Os.add(ss), ss(), () => {
          Os.delete(ss)
        }
      }), [fs]), Ts ? (0, vs.createPortal)(Qs, Ts) : null
    }
  },
  35709: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds
    });
    var Ts = fs(5587),
      ws = fs(5591);

    function Ds(ss) {
      let {
        children: Qs,
        showing: fs,
        globallyUniqueKey: Ds,
        alwaysMountChildren: Ks = !1,
        doGameplayStartStopOnShow: ls = !0,
        keepsMovement: Fs = !1
      } = ss;
      return (0, ws.b)(!0, fs, Ds, Fs), (0, Ts.b)(ls, fs), fs || Ks ? Qs : null
    }
  },
  10086: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      g: () => ws
    });
    let Ts = null;
    const ws = function(ss) {
        const Qs = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Ts = Qs, () => {
          Ts === Qs && (Ts = null)
        }
      },
      Ds = () => {
        var ss;
        return null !== (ss = Ts) && void 0 !== ss && ss.canCycle() ? Ts.cycle : null
      }
  },
  38810: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws,
      f: () => Ds
    });
    const Ts = new Map;

    function ws(ss) {
      var Qs;
      return null === ss ? null : null !== (Qs = Ts.get(ss)) && void 0 !== Qs ? Qs : null
    }

    function Ds(ss, Qs) {
      return Ts.set(ss, Qs), () => {
        Ts.get(ss) === Qs && Ts.delete(ss)
      }
    }
  },
  40435: (ss, Qs, fs) => {
    fs.d(Qs, {
      B: () => Ns,
      C: () => as,
      G: () => As,
      H: () => ys,
      I: () => ws,
      b: () => Us,
      c: () => Fs,
      f: () => ns,
      j: () => vs,
      l: () => ls,
      n: () => Ks,
      p: () => Ds,
      r: () => Cs,
      t: () => Bs,
      v: () => Gs,
      w: () => ks,
      z: () => cs
    });
    var Ts = fs(10749);

    function ws(ss) {
      return Math.floor(ss).toLocaleString("en-US")
    }
    const Ds = 2e3,
      Ks = .005,
      ls = .001,
      Fs = 2,
      vs = "Fluid Tank",
      Us = "Coolant Mixer",
      Hs = 144;

    function as(ss) {
      const Qs = ss.split("|")[0];
      return (0, Ts.k)(Qs) ? Qs === Ts.c ? "cryo" : "water" : null
    }
    const Bs = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Os = 63;

    function As(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const fs = Qs ? function(ss, Qs, fs) {
        const Ts = Bs.findIndex((Ts => {
          let [ws, Ds, Ks] = Ts;
          return ws === ss && Ds === Qs && Ks === fs
        }));
        return Ts < 0 ? 0 : 1 << Ts
      }(Qs[0], Qs[1], Qs[2]) : 0;
      return "maker" === ss ? {
        kind: ss,
        faces: fs
      } : "user" === ss ? {
        kind: ss,
        faces: Os & ~fs
      } : {
        kind: ss,
        faces: Os
      }
    }

    function Ms(ss) {
      return "pipe" === ss || "tank" === ss || "maker" === ss
    }

    function ys(ss, Qs, fs) {
      return 0 !== (ss.faces & 1 << fs) && 0 !== (Qs.faces & 1 << (1 ^ fs)) && (Ms(ss.kind) || Ms(Qs.kind))
    }
    const es = (ss, Qs, fs, Ts) => ({
        input: ss,
        inputAmount: Ts,
        output: Qs,
        outputAmount: fs
      }),
      ns = {
        Condenser: {
          kind: "Condenser",
          opMs: 2e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [],
          recipes: [],
          powerPerOp: 60,
          fluidMade: 12,
          couplable: !0,
          couplerSlot: 0
        },
        Centrifuge: {
          kind: "Centrifuge",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [es("Uranium Grit", "Uranium Pellet", 1, 12), es("Spent Pellet", "Plutonium Pellet", 1, 4)],
          powerPerOp: 600,
          waterPerOp: 24
        },
        Synthesizer: {
          kind: "Synthesizer",
          opMs: 6e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 120,
          waterPerOp: 12,
          synth: !0
        },
        "Coolant Mixer": {
          kind: "Coolant Mixer",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [],
          recipes: [es("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Hs,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function Ns(ss, Qs) {
      return 1e3 * (null !== Qs && void 0 !== Qs ? Qs : 0) / ss.opMs
    }

    function cs(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const fs = Ns(ns["Coolant Mixer"], Hs) * Qs;
      return ss <= 0 ? 0 : Math.ceil(ss / fs - 1e-9)
    }
    const Gs = "baf2Water",
      Cs = "baf2waterclose",
      ks = "baf2wateropen"
  },
  40427: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => hs,
      i: () => Ns,
      l: () => ns
    });
    var Ts = fs(10664),
      ws = fs(10692),
      Ds = fs(10749),
      Ks = fs(40435),
      ls = fs(10745);
    const Fs = (0, Ks.G)("pipe"),
      vs = (0, Ks.G)("tank"),
      Us = (0, Ks.G)("port"),
      Hs = "Reactor Port";

    function as(ss, Qs, fs) {
      const Ts = new Set([Ds.e, Ds.c, Hs, ...Qs, ...fs, ...ss ? [Ks.j] : []]);
      return {
        makers: new Set(Qs),
        roots: Ts
      }
    }
    const Bs = {
        water: as(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Ks.b]),
        cryo: as(!1, [Ks.b], [])
      },
      Os = new Set([...Bs.water.roots, ...Bs.cryo.roots]),
      As = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Ms = ws.i.map((ss => As[ss])),
      ys = Ms.map((ss => {
        let [Qs, fs, Ts] = ss;
        return Ks.t.findIndex((ss => {
          let [ws, Ds, Ks] = ss;
          return ws === Qs && Ds === fs && Ks === Ts
        }))
      }));

    function es(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const fs = Ts.i[ss],
        ws = null === fs || void 0 === fs ? void 0 : fs.meta.rootName,
        as = Bs[Qs];
      if (!ws || !as.roots.has(ws)) return null;
      if ((0, Ds.k)(ws)) return (0, Ks.C)(fs.name) === Qs ? Fs : null;
      if (ws === Ks.j) return vs;
      if (ws === Hs) return fs.name.endsWith("|Water") ? Us : null;
      const [Os, As] = ls.i[(fs.meta.rot || 1) - 1];
      return (0, Ks.G)(as.makers.has(ws) ? "maker" : "user", [-Os, 0, -As])
    }

    function ns(ss, Qs, fs, ws) {
      let Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: ls
      } = Bs[Ds];
      return Ms.some(((vs, Us) => {
        var Hs, as;
        let [Bs, Os, As] = vs;
        const Ms = ss(Qs + Bs, fs + Os, ws + As),
          ns = es(Ms, Ds);
        return null !== ns && ls.has(null !== (Hs = null === (as = Ts.i[Ms]) || void 0 === as ? void 0 : as.meta.rootName) && void 0 !== Hs ? Hs : "") && !(0, Ks.H)(Fs, ns, ys[Us])
      }))
    }

    function Ns(ss) {
      const Qs = Ts.i[ss];
      return Qs ? (0, Ks.C)(Qs.name) : null
    }
    let cs = null;

    function Gs(ss) {
      if (!cs) {
        cs = new Map;
        for (const ss of ["water", "cryo"])
          for (let Qs = 0; Qs < 64; Qs++)
            for (const fs of [!1, !0]) cs.set((0, Ds.l)(ss, Qs, fs), {
              CB: ss,
              mask: Qs,
              full: fs
            })
      }
      return cs.get(ss)
    }
    const Cs = new Map(Array.from({
      length: Ds.g + 1
    }, ((ss, Qs) => [(0, Ds.n)(Qs), Qs])));

    function ks(ss, Qs, fs, ws, Ds, Ks) {
      return Ms.some(((ls, Fs) => {
        var vs, Us, Hs;
        let [as, Bs, Os] = ls;
        if (0 === (Ks >> Fs & 1)) return !1;
        const As = null !== (vs = null === (Us = Ts.i[ss(Qs + as, fs + Bs, ws + Os)]) || void 0 === Us ? void 0 : Us.name) && void 0 !== vs ? vs : "",
          Ms = Gs(As);
        return Ms ? Ms.CB === Ds && Ms.full : (null !== (Hs = function(ss) {
          var Qs;
          return null !== (Qs = Cs.get(ss)) && void 0 !== Qs ? Qs : null
        }(As)) && void 0 !== Hs ? Hs : 0) > 0
      }))
    }
    class hs {
      constructor() {
        this.reshapeOffsets = Ms
      }
      handles(ss) {
        return null !== Ns(ss)
      }
      affects(ss) {
        var Qs, fs;
        return Os.has(null !== (Qs = null === (fs = Ts.i[ss]) || void 0 === fs ? void 0 : fs.meta.rootName) && void 0 !== Qs ? Qs : "")
      }
      placedBy(ss) {
        var Qs;
        return (null === (Qs = Ts.i[ss]) || void 0 === Qs ? void 0 : Qs.meta.rootName) === Ds.c ? Ds.e : null
      }
      shape(ss, Qs, fs, ws, ls, vs) {
        var Us, Hs, as;
        const Bs = null !== (Us = null === (Hs = Ts.i[ls]) || void 0 === Hs ? void 0 : Hs.name) && void 0 !== Us ? Us : "",
          Os = vs || Bs !== Ds.e ? null !== (as = (0, Ks.C)(Bs)) && void 0 !== as ? as : "water" : function(ss, Qs, fs, Ts) {
            return Ms.some(((ws, Ds) => {
              let [ls, vs, Us] = ws;
              const Hs = es(ss(Qs + ls, fs + vs, Ts + Us), "cryo");
              return null !== Hs && "port" !== Hs.kind && (0, Ks.H)(Fs, Hs, ys[Ds])
            })) ? "cryo" : "water"
          }(ss, Qs, fs, ws),
          As = function(ss, Qs, fs, Ts) {
            let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Ds = 0;
            return Ms.forEach(((ls, vs) => {
              let [Us, Hs, as] = ls;
              const Bs = es(ss(Qs + Us, fs + Hs, Ts + as), ws);
              Bs && (0, Ks.H)(Fs, Bs, ys[vs]) && (Ds |= 1 << vs)
            })), Ds
          }(ss, Qs, fs, ws, Os),
          ns = vs ? function(ss) {
            var Qs;
            return !0 === (null === (Qs = Gs(ss)) || void 0 === Qs ? void 0 : Qs.full)
          }(Bs) : ks(ss, Qs, fs, ws, Os, As);
        return (0, Ts.l)((0, Ds.l)(Os, As, ns))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);