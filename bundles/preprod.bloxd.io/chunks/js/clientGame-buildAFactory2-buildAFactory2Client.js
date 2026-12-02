export const id = 12;
export const ids = [12];
export const modules = {
  39510: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => wV,
      g: () => nV,
      i: () => bV,
      m: () => cV
    });
    var tV = PV(36429),
      pV = PV(3750),
      fV = PV(3759),
      IV = PV(10445),
      SV = PV(1728),
      gV = PV(70),
      jV = PV(87),
      ZV = PV(1452);

    function cV() {
      var VV;
      return (0, SV.j)(pV.f, (0, pV.C)()), (0, ZV.jsx)(ZV.Fragment, {
        children: null === (VV = (0, pV.C)()) || void 0 === VV ? void 0 : VV.content
      })
    }

    function bV(VV) {
      var XV;
      let {
        show: PV
      } = VV;
      (0, SV.j)(pV.f, (0, pV.C)());
      const jV = null === (XV = (0, pV.C)()) || void 0 === XV ? void 0 : XV.menu;
      return (0, gV.useEffect)((() => {
        var VV;
        PV || (null === jV || void 0 === jV || null === (VV = jV.onClose) || void 0 === VV || VV.call(jV), (0, fV.p)())
      }), [PV, jV]), (0, gV.useEffect)((() => PV ? (0, IV.d)(fV.v, fV.g) : void 0), [PV]), (0, ZV.jsx)(tV.b, {
        showing: PV,
        globallyUniqueKey: "clientGameMenu",
        children: null === jV || void 0 === jV ? void 0 : jV.content
      })
    }
    const kV = new Map,
      LV = new Set;

    function TV(VV, XV) {
      XV ? kV.set(VV, XV) : kV.delete(VV);
      for (const PV of LV) PV()
    }

    function wV(VV) {
      let {
        placement: XV = "bottom"
      } = VV;
      const PV = (0, gV.useRef)(null);
      return (0, gV.useLayoutEffect)((() => {
        const VV = PV.current;
        return TV(XV, VV), () => {
          kV.get(XV) === VV && TV(XV, null)
        }
      }), [XV]), (0, ZV.jsx)("div", {
        ref: PV,
        id: `clientGameHud-${XV}`,
        style: {
          display: "contents"
        }
      })
    }

    function nV(VV) {
      let {
        children: XV,
        placement: PV = "bottom"
      } = VV;
      const [tV, pV] = (0, gV.useState)((() => {
        var VV;
        return null !== (VV = kV.get(PV)) && void 0 !== VV ? VV : null
      }));
      return (0, gV.useEffect)((() => {
        const VV = () => {
          var VV;
          pV(null !== (VV = kV.get(PV)) && void 0 !== VV ? VV : null)
        };
        return LV.add(VV), VV(), () => {
          LV.delete(VV)
        }
      }), [PV]), tV ? (0, jV.createPortal)(XV, tV) : null
    }
  },
  36429: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV
    });
    var tV = PV(5852),
      pV = PV(5858);

    function fV(VV) {
      let {
        children: XV,
        showing: PV,
        globallyUniqueKey: fV,
        alwaysMountChildren: IV = !1,
        doGameplayStartStopOnShow: SV = !0,
        keepsMovement: gV = !1
      } = VV;
      return (0, pV.b)(!0, PV, fV, gV), (0, tV.c)(SV, PV), PV || IV ? XV : null
    }
  },
  10445: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      d: () => pV
    });
    let tV = null;
    const pV = function(VV) {
        const XV = {
          cycle: VV,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tV = XV, () => {
          tV === XV && (tV = null)
        }
      },
      fV = () => {
        var VV;
        return null !== (VV = tV) && void 0 !== VV && VV.canCycle() ? tV.cycle : null
      }
  },
  39691: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV,
      g: () => fV
    });
    const tV = new Map;

    function pV(VV) {
      var XV;
      return null === VV ? null : null !== (XV = tV.get(VV)) && void 0 !== XV ? XV : null
    }

    function fV(VV, XV) {
      return tV.set(VV, XV), () => {
        tV.get(VV) === XV && tV.delete(VV)
      }
    }
  },
  41347: (VV, XV, PV) => {
    PV.d(XV, {
      A: () => YV,
      B: () => bV,
      E: () => TV,
      F: () => nV,
      J: () => pV,
      e: () => ZV,
      f: () => gV,
      g: () => sV,
      j: () => jV,
      n: () => SV,
      p: () => IV,
      r: () => fV,
      t: () => kV,
      v: () => CV,
      w: () => lV,
      y: () => UV
    });
    var tV = PV(11123);

    function pV(VV) {
      return Math.floor(VV).toLocaleString("en-US")
    }
    const fV = 2e3,
      IV = .005,
      SV = .001,
      gV = 2,
      jV = "Fluid Tank",
      ZV = "Coolant Mixer",
      cV = 144;

    function bV(VV) {
      const XV = VV.split("|")[0];
      return (0, tV.o)(XV) ? XV === tV.d ? "cryo" : "water" : null
    }
    const kV = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      LV = 63;

    function TV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const PV = XV ? function(VV, XV, PV) {
        const tV = kV.findIndex((tV => {
          let [pV, fV, IV] = tV;
          return pV === VV && fV === XV && IV === PV
        }));
        return tV < 0 ? 0 : 1 << tV
      }(XV[0], XV[1], XV[2]) : 0;
      return "maker" === VV ? {
        kind: VV,
        faces: PV
      } : "user" === VV ? {
        kind: VV,
        faces: LV & ~PV
      } : {
        kind: VV,
        faces: LV
      }
    }

    function wV(VV) {
      return "pipe" === VV || "tank" === VV || "maker" === VV
    }

    function nV(VV, XV, PV) {
      return 0 !== (VV.faces & 1 << PV) && 0 !== (XV.faces & 1 << (1 ^ PV)) && (wV(VV.kind) || wV(XV.kind))
    }
    const eV = (VV, XV, PV, tV) => ({
        input: VV,
        inputAmount: tV,
        output: XV,
        outputAmount: PV
      }),
      sV = {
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
          recipes: [eV("Uranium Grit", "Uranium Pellet", 1, 12), eV("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [eV("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: cV,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function YV(VV, XV) {
      return 1e3 * (null !== XV && void 0 !== XV ? XV : 0) / VV.opMs
    }

    function UV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const PV = YV(sV["Coolant Mixer"], cV) * XV;
      return VV <= 0 ? 0 : Math.ceil(VV / PV - 1e-9)
    }
    const CV = "baf2Water",
      lV = "baf2WaterRequest"
  },
  41345: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => OV,
      h: () => YV,
      k: () => sV
    });
    var tV = PV(11060),
      pV = PV(11082),
      fV = PV(11123),
      IV = PV(41347),
      SV = PV(11119);
    const gV = (0, IV.E)("pipe"),
      jV = (0, IV.E)("tank"),
      ZV = (0, IV.E)("port"),
      cV = "Reactor Port";

    function bV(VV, XV, PV) {
      const tV = new Set([fV.h, fV.d, cV, ...XV, ...PV, ...VV ? [IV.j] : []]);
      return {
        makers: new Set(XV),
        roots: tV
      }
    }
    const kV = {
        water: bV(!0, ["Condenser"], ["Centrifuge", "Synthesizer", IV.e]),
        cryo: bV(!1, [IV.e], [])
      },
      LV = new Set([...kV.water.roots, ...kV.cryo.roots]),
      TV = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      wV = pV.g.map((VV => TV[VV])),
      nV = wV.map((VV => {
        let [XV, PV, tV] = VV;
        return IV.t.findIndex((VV => {
          let [pV, fV, IV] = VV;
          return pV === XV && fV === PV && IV === tV
        }))
      }));

    function eV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const PV = tV.j[VV],
        pV = null === PV || void 0 === PV ? void 0 : PV.meta.rootName,
        bV = kV[XV];
      if (!pV || !bV.roots.has(pV)) return null;
      if ((0, fV.o)(pV)) return (0, IV.B)(PV.name) === XV ? gV : null;
      if (pV === IV.j) return jV;
      if (pV === cV) return PV.name.endsWith("|Water") ? ZV : null;
      const [LV, TV] = SV.i[(PV.meta.rot || 1) - 1];
      return (0, IV.E)(bV.makers.has(pV) ? "maker" : "user", [-LV, 0, -TV])
    }

    function sV(VV, XV, PV, pV) {
      let fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: SV
      } = kV[fV];
      return wV.some(((jV, ZV) => {
        var cV, bV;
        let [kV, LV, TV] = jV;
        const wV = VV(XV + kV, PV + LV, pV + TV),
          sV = eV(wV, fV);
        return null !== sV && SV.has(null !== (cV = null === (bV = tV.j[wV]) || void 0 === bV ? void 0 : bV.meta.rootName) && void 0 !== cV ? cV : "") && !(0, IV.F)(gV, sV, nV[ZV])
      }))
    }

    function YV(VV) {
      const XV = tV.j[VV];
      return XV ? (0, IV.B)(XV.name) : null
    }
    let UV = null;

    function CV(VV) {
      if (!UV) {
        UV = new Map;
        for (const VV of ["water", "cryo"])
          for (let XV = 0; XV < 64; XV++)
            for (const PV of [!1, !0]) UV.set((0, fV.s)(VV, XV, PV), {
              Fk: VV,
              mask: XV,
              full: PV
            })
      }
      return UV.get(VV)
    }
    const lV = new Map(Array.from({
      length: fV.l + 1
    }, ((VV, XV) => [(0, fV.u)(XV), XV])));

    function EV(VV, XV, PV, pV, fV, IV) {
      return wV.some(((SV, gV) => {
        var jV, ZV, cV;
        let [bV, kV, LV] = SV;
        if (0 === (IV >> gV & 1)) return !1;
        const TV = null !== (jV = null === (ZV = tV.j[VV(XV + bV, PV + kV, pV + LV)]) || void 0 === ZV ? void 0 : ZV.name) && void 0 !== jV ? jV : "",
          wV = CV(TV);
        return wV ? wV.Fk === fV && wV.full : (null !== (cV = function(VV) {
          var XV;
          return null !== (XV = lV.get(VV)) && void 0 !== XV ? XV : null
        }(TV)) && void 0 !== cV ? cV : 0) > 0
      }))
    }
    class OV {
      constructor() {
        this.reshapeOffsets = wV
      }
      handles(VV) {
        return null !== YV(VV)
      }
      affects(VV) {
        var XV, PV;
        return LV.has(null !== (XV = null === (PV = tV.j[VV]) || void 0 === PV ? void 0 : PV.meta.rootName) && void 0 !== XV ? XV : "")
      }
      placedBy(VV) {
        var XV;
        return (null === (XV = tV.j[VV]) || void 0 === XV ? void 0 : XV.meta.rootName) === fV.d ? fV.h : null
      }
      shape(VV, XV, PV, pV, SV, jV) {
        var ZV, cV, bV;
        const kV = null !== (ZV = null === (cV = tV.j[SV]) || void 0 === cV ? void 0 : cV.name) && void 0 !== ZV ? ZV : "",
          LV = jV || kV !== fV.h ? null !== (bV = (0, IV.B)(kV)) && void 0 !== bV ? bV : "water" : function(VV, XV, PV, tV) {
            return wV.some(((pV, fV) => {
              let [SV, jV, ZV] = pV;
              const cV = eV(VV(XV + SV, PV + jV, tV + ZV), "cryo");
              return null !== cV && "port" !== cV.kind && (0, IV.F)(gV, cV, nV[fV])
            })) ? "cryo" : "water"
          }(VV, XV, PV, pV),
          TV = function(VV, XV, PV, tV) {
            let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              fV = 0;
            return wV.forEach(((SV, jV) => {
              let [ZV, cV, bV] = SV;
              const kV = eV(VV(XV + ZV, PV + cV, tV + bV), pV);
              kV && (0, IV.F)(gV, kV, nV[jV]) && (fV |= 1 << jV)
            })), fV
          }(VV, XV, PV, pV, LV),
          sV = jV ? function(VV) {
            var XV;
            return !0 === (null === (XV = CV(VV)) || void 0 === XV ? void 0 : XV.full)
          }(kV) : EV(VV, XV, PV, pV, LV, TV);
        return (0, tV.m)((0, fV.s)(LV, TV, sV))
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);