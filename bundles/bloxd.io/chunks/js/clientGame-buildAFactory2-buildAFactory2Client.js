export const id = 11;
export const ids = [11];
export const modules = {
  38128: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => eX,
      c: () => bX,
      d: () => hX,
      e: () => dX
    });
    var fX = CX(35490),
      aX = CX(3483),
      nX = CX(3490),
      AX = CX(9891),
      oX = CX(1585),
      iX = CX(58),
      LX = CX(82),
      cX = CX(1373);

    function dX() {
      var XX;
      return (0, oX.d)(aX.f, (0, aX.v)()), (0, cX.jsx)(cX.Fragment, {
        children: null === (XX = (0, aX.v)()) || void 0 === XX ? void 0 : XX.content
      })
    }

    function hX(XX) {
      var RX;
      let {
        show: CX
      } = XX;
      (0, oX.d)(aX.f, (0, aX.v)());
      const LX = null === (RX = (0, aX.v)()) || void 0 === RX ? void 0 : RX.menu;
      return (0, iX.useEffect)((() => {
        var XX;
        CX || (null === LX || void 0 === LX || null === (XX = LX.onClose) || void 0 === XX || XX.call(LX), (0, nX.r)())
      }), [CX, LX]), (0, iX.useEffect)((() => CX ? (0, AX.e)(nX.A, nX.f) : void 0), [CX]), (0, cX.jsx)(fX.d, {
        showing: CX,
        globallyUniqueKey: "clientGameMenu",
        children: null === LX || void 0 === LX ? void 0 : LX.content
      })
    }
    const PX = new Map,
      GX = new Set;

    function NX(XX, RX) {
      RX ? PX.set(XX, RX) : PX.delete(XX);
      for (const CX of GX) CX()
    }

    function eX(XX) {
      let {
        placement: RX = "bottom"
      } = XX;
      const CX = (0, iX.useRef)(null);
      return (0, iX.useLayoutEffect)((() => {
        const XX = CX.current;
        return NX(RX, XX), () => {
          PX.get(RX) === XX && NX(RX, null)
        }
      }), [RX]), (0, cX.jsx)("div", {
        ref: CX,
        id: `clientGameHud-${RX}`,
        style: {
          display: "contents"
        }
      })
    }

    function bX(XX) {
      let {
        children: RX,
        placement: CX = "bottom"
      } = XX;
      const [fX, aX] = (0, iX.useState)((() => {
        var XX;
        return null !== (XX = PX.get(CX)) && void 0 !== XX ? XX : null
      }));
      return (0, iX.useEffect)((() => {
        const XX = () => {
          var XX;
          aX(null !== (XX = PX.get(CX)) && void 0 !== XX ? XX : null)
        };
        return GX.add(XX), XX(), () => {
          GX.delete(XX)
        }
      }), [CX]), fX ? (0, LX.createPortal)(RX, fX) : null
    }
  },
  35490: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX
    });
    var fX = CX(5237),
      aX = CX(5241);

    function nX(XX) {
      let {
        children: RX,
        showing: CX,
        globallyUniqueKey: nX,
        alwaysMountChildren: AX = !1,
        doGameplayStartStopOnShow: oX = !0,
        keepsMovement: iX = !1
      } = XX;
      return (0, aX.d)(!0, CX, nX, iX), (0, fX.e)(oX, CX), CX || AX ? RX : null
    }
  },
  9891: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      e: () => aX
    });
    let fX = null;
    const aX = function(XX) {
        const RX = {
          cycle: XX,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return fX = RX, () => {
          fX === RX && (fX = null)
        }
      },
      nX = () => {
        var XX;
        return null !== (XX = fX) && void 0 !== XX && XX.canCycle() ? fX.cycle : null
      }
  },
  38282: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX,
      f: () => nX
    });
    const fX = new Map;

    function aX(XX) {
      var RX;
      return null === XX ? null : null !== (RX = fX.get(XX)) && void 0 !== RX ? RX : null
    }

    function nX(XX, RX) {
      return fX.set(XX, RX), () => {
        fX.get(XX) === RX && fX.delete(XX)
      }
    }
  },
  39930: (XX, RX, CX) => {
    CX.d(RX, {
      A: () => jX,
      C: () => uX,
      G: () => hX,
      H: () => NX,
      L: () => bX,
      O: () => aX,
      b: () => cX,
      c: () => iX,
      e: () => TX,
      f: () => LX,
      i: () => oX,
      k: () => AX,
      l: () => nX,
      o: () => zX,
      r: () => PX,
      v: () => SX,
      w: () => WX
    });
    var fX = CX(5776);

    function aX(XX) {
      return Math.floor(XX).toLocaleString("en-US")
    }
    const nX = 2e3,
      AX = .005,
      oX = .001,
      iX = 2,
      LX = "Fluid Tank",
      cX = "Coolant Mixer",
      dX = 144;

    function hX(XX) {
      const RX = XX.split("|")[0];
      return (0, fX.j)(RX) ? RX === fX.e ? "cryo" : "water" : null
    }
    const PX = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      GX = 63;

    function NX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const CX = RX ? function(XX, RX, CX) {
        const fX = PX.findIndex((fX => {
          let [aX, nX, AX] = fX;
          return aX === XX && nX === RX && AX === CX
        }));
        return fX < 0 ? 0 : 1 << fX
      }(RX[0], RX[1], RX[2]) : 0;
      return "maker" === XX ? {
        kind: XX,
        faces: CX
      } : "user" === XX ? {
        kind: XX,
        faces: GX & ~CX
      } : {
        kind: XX,
        faces: GX
      }
    }

    function eX(XX) {
      return "pipe" === XX || "tank" === XX || "maker" === XX
    }

    function bX(XX, RX, CX) {
      return 0 !== (XX.faces & 1 << CX) && 0 !== (RX.faces & 1 << (1 ^ CX)) && (eX(XX.kind) || eX(RX.kind))
    }
    const QX = (XX, RX, CX, fX) => ({
        input: XX,
        inputAmount: fX,
        output: RX,
        outputAmount: CX
      }),
      TX = {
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
          recipes: [QX("Uranium Grit", "Uranium Pellet", 1, 12), QX("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [QX("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: dX,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function uX(XX, RX) {
      return 1e3 * (null !== RX && void 0 !== RX ? RX : 0) / XX.opMs
    }

    function jX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const CX = uX(TX["Coolant Mixer"], dX) * RX;
      return XX <= 0 ? 0 : Math.ceil(XX / CX - 1e-9)
    }
    const SX = "baf2Water",
      zX = "baf2waterclose",
      WX = "baf2wateropen"
  },
  39926: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => ZX,
      e: () => uX,
      h: () => TX
    });
    var fX = CX(5691),
      aX = CX(5714),
      nX = CX(5776),
      AX = CX(39930),
      oX = CX(5774);
    const iX = (0, AX.H)("pipe"),
      LX = (0, AX.H)("tank"),
      cX = (0, AX.H)("port"),
      dX = "Reactor Port";

    function hX(XX, RX, CX) {
      const fX = new Set([nX.f, nX.e, dX, ...RX, ...CX, ...XX ? [AX.f] : []]);
      return {
        makers: new Set(RX),
        roots: fX
      }
    }
    const PX = {
        water: hX(!0, ["Condenser"], ["Centrifuge", "Synthesizer", AX.b]),
        cryo: hX(!1, [AX.b], [])
      },
      GX = new Set([...PX.water.roots, ...PX.cryo.roots]),
      NX = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      eX = aX.e.map((XX => NX[XX])),
      bX = eX.map((XX => {
        let [RX, CX, fX] = XX;
        return AX.r.findIndex((XX => {
          let [aX, nX, AX] = XX;
          return aX === RX && nX === CX && AX === fX
        }))
      }));

    function QX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const CX = fX.k[XX],
        aX = null === CX || void 0 === CX ? void 0 : CX.meta.rootName,
        hX = PX[RX];
      if (!aX || !hX.roots.has(aX)) return null;
      if ((0, nX.j)(aX)) return (0, AX.G)(CX.name) === RX ? iX : null;
      if (aX === AX.f) return LX;
      if (aX === dX) return CX.name.endsWith("|Water") ? cX : null;
      const [GX, NX] = oX.h[(CX.meta.rot || 1) - 1];
      return (0, AX.H)(hX.makers.has(aX) ? "maker" : "user", [-GX, 0, -NX])
    }

    function TX(XX, RX, CX, aX) {
      let nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: oX
      } = PX[nX];
      return eX.some(((LX, cX) => {
        var dX, hX;
        let [PX, GX, NX] = LX;
        const eX = XX(RX + PX, CX + GX, aX + NX),
          TX = QX(eX, nX);
        return null !== TX && oX.has(null !== (dX = null === (hX = fX.k[eX]) || void 0 === hX ? void 0 : hX.meta.rootName) && void 0 !== dX ? dX : "") && !(0, AX.L)(iX, TX, bX[cX])
      }))
    }

    function uX(XX) {
      const RX = fX.k[XX];
      return RX ? (0, AX.G)(RX.name) : null
    }
    let jX = null;

    function SX(XX) {
      if (!jX) {
        jX = new Map;
        for (const XX of ["water", "cryo"])
          for (let RX = 0; RX < 64; RX++)
            for (const CX of [!1, !0]) jX.set((0, nX.k)(XX, RX, CX), {
              DP: XX,
              mask: RX,
              full: CX
            })
      }
      return jX.get(XX)
    }
    const zX = new Map(Array.from({
      length: nX.h + 1
    }, ((XX, RX) => [(0, nX.o)(RX), RX])));

    function WX(XX, RX, CX, aX, nX, AX) {
      return eX.some(((oX, iX) => {
        var LX, cX, dX;
        let [hX, PX, GX] = oX;
        if (0 === (AX >> iX & 1)) return !1;
        const NX = null !== (LX = null === (cX = fX.k[XX(RX + hX, CX + PX, aX + GX)]) || void 0 === cX ? void 0 : cX.name) && void 0 !== LX ? LX : "",
          eX = SX(NX);
        return eX ? eX.DP === nX && eX.full : (null !== (dX = function(XX) {
          var RX;
          return null !== (RX = zX.get(XX)) && void 0 !== RX ? RX : null
        }(NX)) && void 0 !== dX ? dX : 0) > 0
      }))
    }
    class ZX {
      constructor() {
        this.reshapeOffsets = eX
      }
      handles(XX) {
        return null !== uX(XX)
      }
      affects(XX) {
        var RX, CX;
        return GX.has(null !== (RX = null === (CX = fX.k[XX]) || void 0 === CX ? void 0 : CX.meta.rootName) && void 0 !== RX ? RX : "")
      }
      placedBy(XX) {
        var RX;
        return (null === (RX = fX.k[XX]) || void 0 === RX ? void 0 : RX.meta.rootName) === nX.e ? nX.f : null
      }
      shape(XX, RX, CX, aX, oX, LX) {
        var cX, dX, hX;
        const PX = null !== (cX = null === (dX = fX.k[oX]) || void 0 === dX ? void 0 : dX.name) && void 0 !== cX ? cX : "",
          GX = LX || PX !== nX.f ? null !== (hX = (0, AX.G)(PX)) && void 0 !== hX ? hX : "water" : function(XX, RX, CX, fX) {
            return eX.some(((aX, nX) => {
              let [oX, LX, cX] = aX;
              const dX = QX(XX(RX + oX, CX + LX, fX + cX), "cryo");
              return null !== dX && "port" !== dX.kind && (0, AX.L)(iX, dX, bX[nX])
            })) ? "cryo" : "water"
          }(XX, RX, CX, aX),
          NX = function(XX, RX, CX, fX) {
            let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              nX = 0;
            return eX.forEach(((oX, LX) => {
              let [cX, dX, hX] = oX;
              const PX = QX(XX(RX + cX, CX + dX, fX + hX), aX);
              PX && (0, AX.L)(iX, PX, bX[LX]) && (nX |= 1 << LX)
            })), nX
          }(XX, RX, CX, aX, GX),
          TX = LX ? function(XX) {
            var RX;
            return !0 === (null === (RX = SX(XX)) || void 0 === RX ? void 0 : RX.full)
          }(PX) : WX(XX, RX, CX, aX, GX, NX);
        return (0, fX.n)((0, nX.k)(GX, NX, TX))
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);