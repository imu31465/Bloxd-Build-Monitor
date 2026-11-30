export const id = 11;
export const ids = [11];
export const modules = {
  38756: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => yC,
      f: () => iC,
      j: () => hC,
      m: () => cC
    });
    var oC = lC(35823),
      aC = lC(3597),
      PC = lC(3603),
      AC = lC(10116),
      KC = lC(1692),
      LC = lC(81),
      vC = lC(100),
      bC = lC(1431);

    function cC() {
      var CC;
      return (0, KC.k)(aC.g, (0, aC.w)()), (0, bC.jsx)(bC.Fragment, {
        children: null === (CC = (0, aC.w)()) || void 0 === CC ? void 0 : CC.content
      })
    }

    function hC(CC) {
      var DC;
      let {
        show: lC
      } = CC;
      (0, KC.k)(aC.g, (0, aC.w)());
      const vC = null === (DC = (0, aC.w)()) || void 0 === DC ? void 0 : DC.menu;
      return (0, LC.useEffect)((() => {
        var CC;
        lC || (null === vC || void 0 === vC || null === (CC = vC.onClose) || void 0 === CC || CC.call(vC), (0, PC.q)())
      }), [lC, vC]), (0, LC.useEffect)((() => lC ? (0, AC.g)(PC.B, PC.i) : void 0), [lC]), (0, bC.jsx)(oC.e, {
        showing: lC,
        globallyUniqueKey: "clientGameMenu",
        children: null === vC || void 0 === vC ? void 0 : vC.content
      })
    }
    const kC = new Map,
      QC = new Set;

    function rC(CC, DC) {
      DC ? kC.set(CC, DC) : kC.delete(CC);
      for (const lC of QC) lC()
    }

    function yC(CC) {
      let {
        placement: DC = "bottom"
      } = CC;
      const lC = (0, LC.useRef)(null);
      return (0, LC.useLayoutEffect)((() => {
        const CC = lC.current;
        return rC(DC, CC), () => {
          kC.get(DC) === CC && rC(DC, null)
        }
      }), [DC]), (0, bC.jsx)("div", {
        ref: lC,
        id: `clientGameHud-${DC}`,
        style: {
          display: "contents"
        }
      })
    }

    function iC(CC) {
      let {
        children: DC,
        placement: lC = "bottom"
      } = CC;
      const [oC, aC] = (0, LC.useState)((() => {
        var CC;
        return null !== (CC = kC.get(lC)) && void 0 !== CC ? CC : null
      }));
      return (0, LC.useEffect)((() => {
        const CC = () => {
          var CC;
          aC(null !== (CC = kC.get(lC)) && void 0 !== CC ? CC : null)
        };
        return QC.add(CC), CC(), () => {
          QC.delete(CC)
        }
      }), [lC]), oC ? (0, vC.createPortal)(DC, oC) : null
    }
  },
  35823: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC
    });
    var oC = lC(5590),
      aC = lC(5593);

    function PC(CC) {
      let {
        children: DC,
        showing: lC,
        globallyUniqueKey: PC,
        alwaysMountChildren: AC = !1,
        doGameplayStartStopOnShow: KC = !0,
        keepsMovement: LC = !1
      } = CC;
      return (0, aC.c)(!0, lC, PC, LC), (0, oC.c)(KC, lC), lC || AC ? DC : null
    }
  },
  10116: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      g: () => aC
    });
    let oC = null;
    const aC = function(CC) {
        const DC = {
          cycle: CC,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return oC = DC, () => {
          oC === DC && (oC = null)
        }
      },
      PC = () => {
        var CC;
        return null !== (CC = oC) && void 0 !== CC && CC.canCycle() ? oC.cycle : null
      }
  },
  38883: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      g: () => PC
    });
    const oC = new Map;

    function aC(CC) {
      var DC;
      return null === CC ? null : null !== (DC = oC.get(CC)) && void 0 !== DC ? DC : null
    }

    function PC(CC, DC) {
      return oC.set(CC, DC), () => {
        oC.get(CC) === DC && oC.delete(CC)
      }
    }
  },
  40497: (CC, DC, lC) => {
    lC.d(DC, {
      B: () => uC,
      D: () => xC,
      F: () => EC,
      I: () => hC,
      L: () => rC,
      M: () => iC,
      O: () => aC,
      c: () => bC,
      e: () => LC,
      i: () => RC,
      j: () => vC,
      n: () => KC,
      o: () => AC,
      s: () => PC,
      u: () => wC,
      w: () => kC,
      x: () => nC
    });
    var oC = lC(10796);

    function aC(CC) {
      return Math.floor(CC).toLocaleString("en-US")
    }
    const PC = 2e3,
      AC = .005,
      KC = .001,
      LC = 2,
      vC = "Fluid Tank",
      bC = "Coolant Mixer",
      cC = 144;

    function hC(CC) {
      const DC = CC.split("|")[0];
      return (0, oC.g)(DC) ? DC === oC.c ? "cryo" : "water" : null
    }
    const kC = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      QC = 63;

    function rC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const lC = DC ? function(CC, DC, lC) {
        const oC = kC.findIndex((oC => {
          let [aC, PC, AC] = oC;
          return aC === CC && PC === DC && AC === lC
        }));
        return oC < 0 ? 0 : 1 << oC
      }(DC[0], DC[1], DC[2]) : 0;
      return "maker" === CC ? {
        kind: CC,
        faces: lC
      } : "user" === CC ? {
        kind: CC,
        faces: QC & ~lC
      } : {
        kind: CC,
        faces: QC
      }
    }

    function yC(CC) {
      return "pipe" === CC || "tank" === CC || "maker" === CC
    }

    function iC(CC, DC, lC) {
      return 0 !== (CC.faces & 1 << lC) && 0 !== (DC.faces & 1 << (1 ^ lC)) && (yC(CC.kind) || yC(DC.kind))
    }
    const XC = (CC, DC, lC, oC) => ({
        input: CC,
        inputAmount: oC,
        output: DC,
        outputAmount: lC
      }),
      RC = {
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
          recipes: [XC("Uranium Grit", "Uranium Pellet", 1, 12), XC("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [XC("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: cC,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function EC(CC, DC) {
      return 1e3 * (null !== DC && void 0 !== DC ? DC : 0) / CC.opMs
    }

    function xC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const lC = EC(RC["Coolant Mixer"], cC) * DC;
      return CC <= 0 ? 0 : Math.ceil(CC / lC - 1e-9)
    }
    const nC = "baf2Water",
      wC = "baf2waterclose",
      uC = "baf2wateropen"
  },
  40489: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => jC,
      f: () => EC,
      g: () => RC
    });
    var oC = lC(10709),
      aC = lC(10727),
      PC = lC(10796),
      AC = lC(40497),
      KC = lC(10787);
    const LC = (0, AC.L)("pipe"),
      vC = (0, AC.L)("tank"),
      bC = (0, AC.L)("port"),
      cC = "Reactor Port";

    function hC(CC, DC, lC) {
      const oC = new Set([PC.e, PC.c, cC, ...DC, ...lC, ...CC ? [AC.j] : []]);
      return {
        makers: new Set(DC),
        roots: oC
      }
    }
    const kC = {
        water: hC(!0, ["Condenser"], ["Centrifuge", "Synthesizer", AC.c]),
        cryo: hC(!1, [AC.c], [])
      },
      QC = new Set([...kC.water.roots, ...kC.cryo.roots]),
      rC = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      yC = aC.d.map((CC => rC[CC])),
      iC = yC.map((CC => {
        let [DC, lC, oC] = CC;
        return AC.w.findIndex((CC => {
          let [aC, PC, AC] = CC;
          return aC === DC && PC === lC && AC === oC
        }))
      }));

    function XC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const lC = oC.j[CC],
        aC = null === lC || void 0 === lC ? void 0 : lC.meta.rootName,
        hC = kC[DC];
      if (!aC || !hC.roots.has(aC)) return null;
      if ((0, PC.g)(aC)) return (0, AC.I)(lC.name) === DC ? LC : null;
      if (aC === AC.j) return vC;
      if (aC === cC) return lC.name.endsWith("|Water") ? bC : null;
      const [QC, rC] = KC.e[(lC.meta.rot || 1) - 1];
      return (0, AC.L)(hC.makers.has(aC) ? "maker" : "user", [-QC, 0, -rC])
    }

    function RC(CC, DC, lC, aC) {
      let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: KC
      } = kC[PC];
      return yC.some(((vC, bC) => {
        var cC, hC;
        let [kC, QC, rC] = vC;
        const yC = CC(DC + kC, lC + QC, aC + rC),
          RC = XC(yC, PC);
        return null !== RC && KC.has(null !== (cC = null === (hC = oC.j[yC]) || void 0 === hC ? void 0 : hC.meta.rootName) && void 0 !== cC ? cC : "") && !(0, AC.M)(LC, RC, iC[bC])
      }))
    }

    function EC(CC) {
      const DC = oC.j[CC];
      return DC ? (0, AC.I)(DC.name) : null
    }
    let xC = null;

    function nC(CC) {
      if (!xC) {
        xC = new Map;
        for (const CC of ["water", "cryo"])
          for (let DC = 0; DC < 64; DC++)
            for (const lC of [!1, !0]) xC.set((0, PC.k)(CC, DC, lC), {
              Bk: CC,
              mask: DC,
              full: lC
            })
      }
      return xC.get(CC)
    }
    const wC = new Map(Array.from({
      length: PC.f + 1
    }, ((CC, DC) => [(0, PC.n)(DC), DC])));

    function uC(CC, DC, lC, aC, PC, AC) {
      return yC.some(((KC, LC) => {
        var vC, bC, cC;
        let [hC, kC, QC] = KC;
        if (0 === (AC >> LC & 1)) return !1;
        const rC = null !== (vC = null === (bC = oC.j[CC(DC + hC, lC + kC, aC + QC)]) || void 0 === bC ? void 0 : bC.name) && void 0 !== vC ? vC : "",
          yC = nC(rC);
        return yC ? yC.Bk === PC && yC.full : (null !== (cC = function(CC) {
          var DC;
          return null !== (DC = wC.get(CC)) && void 0 !== DC ? DC : null
        }(rC)) && void 0 !== cC ? cC : 0) > 0
      }))
    }
    class jC {
      constructor() {
        this.reshapeOffsets = yC
      }
      handles(CC) {
        return null !== EC(CC)
      }
      affects(CC) {
        var DC, lC;
        return QC.has(null !== (DC = null === (lC = oC.j[CC]) || void 0 === lC ? void 0 : lC.meta.rootName) && void 0 !== DC ? DC : "")
      }
      placedBy(CC) {
        var DC;
        return (null === (DC = oC.j[CC]) || void 0 === DC ? void 0 : DC.meta.rootName) === PC.c ? PC.e : null
      }
      shape(CC, DC, lC, aC, KC, vC) {
        var bC, cC, hC;
        const kC = null !== (bC = null === (cC = oC.j[KC]) || void 0 === cC ? void 0 : cC.name) && void 0 !== bC ? bC : "",
          QC = vC || kC !== PC.e ? null !== (hC = (0, AC.I)(kC)) && void 0 !== hC ? hC : "water" : function(CC, DC, lC, oC) {
            return yC.some(((aC, PC) => {
              let [KC, vC, bC] = aC;
              const cC = XC(CC(DC + KC, lC + vC, oC + bC), "cryo");
              return null !== cC && "port" !== cC.kind && (0, AC.M)(LC, cC, iC[PC])
            })) ? "cryo" : "water"
          }(CC, DC, lC, aC),
          rC = function(CC, DC, lC, oC) {
            let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              PC = 0;
            return yC.forEach(((KC, vC) => {
              let [bC, cC, hC] = KC;
              const kC = XC(CC(DC + bC, lC + cC, oC + hC), aC);
              kC && (0, AC.M)(LC, kC, iC[vC]) && (PC |= 1 << vC)
            })), PC
          }(CC, DC, lC, aC, QC),
          RC = vC ? function(CC) {
            var DC;
            return !0 === (null === (DC = nC(CC)) || void 0 === DC ? void 0 : DC.full)
          }(kC) : uC(CC, DC, lC, aC, QC, rC);
        return (0, oC.m)((0, PC.k)(QC, rC, RC))
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);