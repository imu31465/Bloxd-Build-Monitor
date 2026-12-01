export const id = 12;
export const ids = [12];
export const modules = {
  38839: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => er,
      g: () => Zr,
      j: () => yr,
      l: () => Nr
    });
    var pr = tr(35935),
      sr = tr(3672),
      Kr = tr(3677),
      Cr = tr(10141),
      br = tr(1669),
      kr = tr(72),
      Sr = tr(88),
      Rr = tr(1423);

    function Nr() {
      var rr;
      return (0, br.g)(sr.g, (0, sr.A)()), (0, Rr.jsx)(Rr.Fragment, {
        children: null === (rr = (0, sr.A)()) || void 0 === rr ? void 0 : rr.content
      })
    }

    function yr(rr) {
      var Lr;
      let {
        show: tr
      } = rr;
      (0, br.g)(sr.g, (0, sr.A)());
      const Sr = null === (Lr = (0, sr.A)()) || void 0 === Lr ? void 0 : Lr.menu;
      return (0, kr.useEffect)((() => {
        var rr;
        tr || (null === Sr || void 0 === Sr || null === (rr = Sr.onClose) || void 0 === rr || rr.call(Sr), (0, Kr.u)())
      }), [tr, Sr]), (0, kr.useEffect)((() => tr ? (0, Cr.d)(Kr.x, Kr.h) : void 0), [tr]), (0, Rr.jsx)(pr.c, {
        showing: tr,
        globallyUniqueKey: "clientGameMenu",
        children: null === Sr || void 0 === Sr ? void 0 : Sr.content
      })
    }
    const qr = new Map,
      Br = new Set;

    function ar(rr, Lr) {
      Lr ? qr.set(rr, Lr) : qr.delete(rr);
      for (const tr of Br) tr()
    }

    function er(rr) {
      let {
        placement: Lr = "bottom"
      } = rr;
      const tr = (0, kr.useRef)(null);
      return (0, kr.useLayoutEffect)((() => {
        const rr = tr.current;
        return ar(Lr, rr), () => {
          qr.get(Lr) === rr && ar(Lr, null)
        }
      }), [Lr]), (0, Rr.jsx)("div", {
        ref: tr,
        id: `clientGameHud-${Lr}`,
        style: {
          display: "contents"
        }
      })
    }

    function Zr(rr) {
      let {
        children: Lr,
        placement: tr = "bottom"
      } = rr;
      const [pr, sr] = (0, kr.useState)((() => {
        var rr;
        return null !== (rr = qr.get(tr)) && void 0 !== rr ? rr : null
      }));
      return (0, kr.useEffect)((() => {
        const rr = () => {
          var rr;
          sr(null !== (rr = qr.get(tr)) && void 0 !== rr ? rr : null)
        };
        return Br.add(rr), rr(), () => {
          Br.delete(rr)
        }
      }), [tr]), pr ? (0, Sr.createPortal)(Lr, pr) : null
    }
  },
  35935: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr
    });
    var pr = tr(5678),
      sr = tr(5684);

    function Kr(rr) {
      let {
        children: Lr,
        showing: tr,
        globallyUniqueKey: Kr,
        alwaysMountChildren: Cr = !1,
        doGameplayStartStopOnShow: br = !0,
        keepsMovement: kr = !1
      } = rr;
      return (0, sr.d)(!0, tr, Kr, kr), (0, pr.c)(br, tr), tr || Cr ? Lr : null
    }
  },
  10141: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      d: () => sr
    });
    let pr = null;
    const sr = function(rr) {
        const Lr = {
          cycle: rr,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return pr = Lr, () => {
          pr === Lr && (pr = null)
        }
      },
      Kr = () => {
        var rr;
        return null !== (rr = pr) && void 0 !== rr && rr.canCycle() ? pr.cycle : null
      }
  },
  38979: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => sr,
      g: () => Kr
    });
    const pr = new Map;

    function sr(rr) {
      var Lr;
      return null === rr ? null : null !== (Lr = pr.get(rr)) && void 0 !== Lr ? Lr : null
    }

    function Kr(rr, Lr) {
      return pr.set(rr, Lr), () => {
        pr.get(rr) === Lr && pr.delete(rr)
      }
    }
  },
  40681: (rr, Lr, tr) => {
    tr.d(Lr, {
      C: () => gr,
      D: () => lr,
      H: () => jr,
      J: () => xr,
      L: () => yr,
      O: () => ar,
      R: () => Zr,
      U: () => sr,
      d: () => Rr,
      g: () => kr,
      j: () => wr,
      l: () => Sr,
      p: () => br,
      s: () => Cr,
      w: () => Kr,
      x: () => cr,
      z: () => qr
    });
    var pr = tr(10728);

    function sr(rr) {
      return Math.floor(rr).toLocaleString("en-US")
    }
    const Kr = 2e3,
      Cr = .005,
      br = .001,
      kr = 2,
      Sr = "Fluid Tank",
      Rr = "Coolant Mixer",
      Nr = 144;

    function yr(rr) {
      const Lr = rr.split("|")[0];
      return (0, pr.i)(Lr) ? Lr === pr.e ? "cryo" : "water" : null
    }
    const qr = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Br = 63;

    function ar(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const tr = Lr ? function(rr, Lr, tr) {
        const pr = qr.findIndex((pr => {
          let [sr, Kr, Cr] = pr;
          return sr === rr && Kr === Lr && Cr === tr
        }));
        return pr < 0 ? 0 : 1 << pr
      }(Lr[0], Lr[1], Lr[2]) : 0;
      return "maker" === rr ? {
        kind: rr,
        faces: tr
      } : "user" === rr ? {
        kind: rr,
        faces: Br & ~tr
      } : {
        kind: rr,
        faces: Br
      }
    }

    function er(rr) {
      return "pipe" === rr || "tank" === rr || "maker" === rr
    }

    function Zr(rr, Lr, tr) {
      return 0 !== (rr.faces & 1 << tr) && 0 !== (Lr.faces & 1 << (1 ^ tr)) && (er(rr.kind) || er(Lr.kind))
    }
    const vr = (rr, Lr, tr, pr) => ({
        input: rr,
        inputAmount: pr,
        output: Lr,
        outputAmount: tr
      }),
      wr = {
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
          recipes: [vr("Uranium Grit", "Uranium Pellet", 1, 12), vr("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [vr("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Nr,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function xr(rr, Lr) {
      return 1e3 * (null !== Lr && void 0 !== Lr ? Lr : 0) / rr.opMs
    }

    function jr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const tr = xr(wr["Coolant Mixer"], Nr) * Lr;
      return rr <= 0 ? 0 : Math.ceil(rr / tr - 1e-9)
    }
    const gr = "baf2Water",
      cr = "baf2waterclose",
      lr = "baf2wateropen"
  },
  40676: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => fr,
      f: () => xr,
      g: () => wr
    });
    var pr = tr(10657),
      sr = tr(10671),
      Kr = tr(10728),
      Cr = tr(40681),
      br = tr(10720);
    const kr = (0, Cr.O)("pipe"),
      Sr = (0, Cr.O)("tank"),
      Rr = (0, Cr.O)("port"),
      Nr = "Reactor Port";

    function yr(rr, Lr, tr) {
      const pr = new Set([Kr.g, Kr.e, Nr, ...Lr, ...tr, ...rr ? [Cr.l] : []]);
      return {
        makers: new Set(Lr),
        roots: pr
      }
    }
    const qr = {
        water: yr(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Cr.d]),
        cryo: yr(!1, [Cr.d], [])
      },
      Br = new Set([...qr.water.roots, ...qr.cryo.roots]),
      ar = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      er = sr.f.map((rr => ar[rr])),
      Zr = er.map((rr => {
        let [Lr, tr, pr] = rr;
        return Cr.z.findIndex((rr => {
          let [sr, Kr, Cr] = rr;
          return sr === Lr && Kr === tr && Cr === pr
        }))
      }));

    function vr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const tr = pr.i[rr],
        sr = null === tr || void 0 === tr ? void 0 : tr.meta.rootName,
        yr = qr[Lr];
      if (!sr || !yr.roots.has(sr)) return null;
      if ((0, Kr.i)(sr)) return (0, Cr.L)(tr.name) === Lr ? kr : null;
      if (sr === Cr.l) return Sr;
      if (sr === Nr) return tr.name.endsWith("|Water") ? Rr : null;
      const [Br, ar] = br.f[(tr.meta.rot || 1) - 1];
      return (0, Cr.O)(yr.makers.has(sr) ? "maker" : "user", [-Br, 0, -ar])
    }

    function wr(rr, Lr, tr, sr) {
      let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: br
      } = qr[Kr];
      return er.some(((Sr, Rr) => {
        var Nr, yr;
        let [qr, Br, ar] = Sr;
        const er = rr(Lr + qr, tr + Br, sr + ar),
          wr = vr(er, Kr);
        return null !== wr && br.has(null !== (Nr = null === (yr = pr.i[er]) || void 0 === yr ? void 0 : yr.meta.rootName) && void 0 !== Nr ? Nr : "") && !(0, Cr.R)(kr, wr, Zr[Rr])
      }))
    }

    function xr(rr) {
      const Lr = pr.i[rr];
      return Lr ? (0, Cr.L)(Lr.name) : null
    }
    let jr = null;

    function gr(rr) {
      if (!jr) {
        jr = new Map;
        for (const rr of ["water", "cryo"])
          for (let Lr = 0; Lr < 64; Lr++)
            for (const tr of [!1, !0]) jr.set((0, Kr.j)(rr, Lr, tr), {
              oq: rr,
              mask: Lr,
              full: tr
            })
      }
      return jr.get(rr)
    }
    const cr = new Map(Array.from({
      length: Kr.h + 1
    }, ((rr, Lr) => [(0, Kr.l)(Lr), Lr])));

    function lr(rr, Lr, tr, sr, Kr, Cr) {
      return er.some(((br, kr) => {
        var Sr, Rr, Nr;
        let [yr, qr, Br] = br;
        if (0 === (Cr >> kr & 1)) return !1;
        const ar = null !== (Sr = null === (Rr = pr.i[rr(Lr + yr, tr + qr, sr + Br)]) || void 0 === Rr ? void 0 : Rr.name) && void 0 !== Sr ? Sr : "",
          er = gr(ar);
        return er ? er.oq === Kr && er.full : (null !== (Nr = function(rr) {
          var Lr;
          return null !== (Lr = cr.get(rr)) && void 0 !== Lr ? Lr : null
        }(ar)) && void 0 !== Nr ? Nr : 0) > 0
      }))
    }
    class fr {
      constructor() {
        this.reshapeOffsets = er
      }
      handles(rr) {
        return null !== xr(rr)
      }
      affects(rr) {
        var Lr, tr;
        return Br.has(null !== (Lr = null === (tr = pr.i[rr]) || void 0 === tr ? void 0 : tr.meta.rootName) && void 0 !== Lr ? Lr : "")
      }
      placedBy(rr) {
        var Lr;
        return (null === (Lr = pr.i[rr]) || void 0 === Lr ? void 0 : Lr.meta.rootName) === Kr.e ? Kr.g : null
      }
      shape(rr, Lr, tr, sr, br, Sr) {
        var Rr, Nr, yr;
        const qr = null !== (Rr = null === (Nr = pr.i[br]) || void 0 === Nr ? void 0 : Nr.name) && void 0 !== Rr ? Rr : "",
          Br = Sr || qr !== Kr.g ? null !== (yr = (0, Cr.L)(qr)) && void 0 !== yr ? yr : "water" : function(rr, Lr, tr, pr) {
            return er.some(((sr, Kr) => {
              let [br, Sr, Rr] = sr;
              const Nr = vr(rr(Lr + br, tr + Sr, pr + Rr), "cryo");
              return null !== Nr && "port" !== Nr.kind && (0, Cr.R)(kr, Nr, Zr[Kr])
            })) ? "cryo" : "water"
          }(rr, Lr, tr, sr),
          ar = function(rr, Lr, tr, pr) {
            let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Kr = 0;
            return er.forEach(((br, Sr) => {
              let [Rr, Nr, yr] = br;
              const qr = vr(rr(Lr + Rr, tr + Nr, pr + yr), sr);
              qr && (0, Cr.R)(kr, qr, Zr[Sr]) && (Kr |= 1 << Sr)
            })), Kr
          }(rr, Lr, tr, sr, Br),
          wr = Sr ? function(rr) {
            var Lr;
            return !0 === (null === (Lr = gr(rr)) || void 0 === Lr ? void 0 : Lr.full)
          }(qr) : lr(rr, Lr, tr, sr, Br, ar);
        return (0, pr.m)((0, Kr.j)(Br, ar, wr))
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);