export const id = 11;
export const ids = [11];
export const modules = {
  38177: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => gJ,
      g: () => pJ,
      h: () => SJ,
      i: () => hJ
    });
    var eJ = cJ(35462),
      sJ = cJ(3511),
      nJ = cJ(3516),
      WJ = cJ(10020),
      PJ = cJ(1532),
      xJ = cJ(45),
      FJ = cJ(56),
      iJ = cJ(1317);

    function hJ() {
      var JJ;
      return (0, PJ.h)(sJ.g, (0, sJ.z)()), (0, iJ.jsx)(iJ.Fragment, {
        children: null === (JJ = (0, sJ.z)()) || void 0 === JJ ? void 0 : JJ.content
      })
    }

    function SJ(JJ) {
      var ZJ;
      let {
        show: cJ
      } = JJ;
      (0, PJ.h)(sJ.g, (0, sJ.z)());
      const FJ = null === (ZJ = (0, sJ.z)()) || void 0 === ZJ ? void 0 : ZJ.menu;
      return (0, xJ.useEffect)((() => {
        var JJ;
        cJ || (null === FJ || void 0 === FJ || null === (JJ = FJ.onClose) || void 0 === JJ || JJ.call(FJ), (0, nJ.p)())
      }), [cJ, FJ]), (0, xJ.useEffect)((() => cJ ? (0, WJ.f)(nJ.x, nJ.h) : void 0), [cJ]), (0, iJ.jsx)(eJ.e, {
        showing: cJ,
        globallyUniqueKey: "clientGameMenu",
        children: null === FJ || void 0 === FJ ? void 0 : FJ.content
      })
    }
    const RJ = new Map,
      CJ = new Set;

    function tJ(JJ, ZJ) {
      ZJ ? RJ.set(JJ, ZJ) : RJ.delete(JJ);
      for (const cJ of CJ) cJ()
    }

    function gJ(JJ) {
      let {
        placement: ZJ = "bottom"
      } = JJ;
      const cJ = (0, xJ.useRef)(null);
      return (0, xJ.useLayoutEffect)((() => {
        const JJ = cJ.current;
        return tJ(ZJ, JJ), () => {
          RJ.get(ZJ) === JJ && tJ(ZJ, null)
        }
      }), [ZJ]), (0, iJ.jsx)("div", {
        ref: cJ,
        id: `clientGameHud-${ZJ}`,
        style: {
          display: "contents"
        }
      })
    }

    function pJ(JJ) {
      let {
        children: ZJ,
        placement: cJ = "bottom"
      } = JJ;
      const [eJ, sJ] = (0, xJ.useState)((() => {
        var JJ;
        return null !== (JJ = RJ.get(cJ)) && void 0 !== JJ ? JJ : null
      }));
      return (0, xJ.useEffect)((() => {
        const JJ = () => {
          var JJ;
          sJ(null !== (JJ = RJ.get(cJ)) && void 0 !== JJ ? JJ : null)
        };
        return CJ.add(JJ), JJ(), () => {
          CJ.delete(JJ)
        }
      }), [cJ]), eJ ? (0, FJ.createPortal)(ZJ, eJ) : null
    }
  },
  35462: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ
    });
    var eJ = cJ(5345),
      sJ = cJ(5353);

    function nJ(JJ) {
      let {
        children: ZJ,
        showing: cJ,
        globallyUniqueKey: nJ,
        alwaysMountChildren: WJ = !1,
        doGameplayStartStopOnShow: PJ = !0,
        keepsMovement: xJ = !1
      } = JJ;
      return (0, sJ.c)(!0, cJ, nJ, xJ), (0, eJ.d)(PJ, cJ), cJ || WJ ? ZJ : null
    }
  },
  10020: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      f: () => sJ
    });
    let eJ = null;
    const sJ = function(JJ) {
        const ZJ = {
          cycle: JJ,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return eJ = ZJ, () => {
          eJ === ZJ && (eJ = null)
        }
      },
      nJ = () => {
        var JJ;
        return null !== (JJ = eJ) && void 0 !== JJ && JJ.canCycle() ? eJ.cycle : null
      }
  },
  38307: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ,
      f: () => nJ
    });
    const eJ = new Map;

    function sJ(JJ) {
      var ZJ;
      return null === JJ ? null : null !== (ZJ = eJ.get(JJ)) && void 0 !== ZJ ? ZJ : null
    }

    function nJ(JJ, ZJ) {
      return eJ.set(JJ, ZJ), () => {
        eJ.get(JJ) === ZJ && eJ.delete(JJ)
      }
    }
  },
  39916: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      A: () => bJ,
      B: () => wJ,
      F: () => IJ,
      G: () => SJ,
      J: () => tJ,
      K: () => pJ,
      N: () => sJ,
      c: () => iJ,
      e: () => xJ,
      g: () => jJ,
      h: () => FJ,
      i: () => PJ,
      k: () => WJ,
      n: () => nJ,
      r: () => AJ,
      t: () => RJ,
      x: () => LJ
    });
    var eJ = cJ(5919);

    function sJ(JJ) {
      return Math.floor(JJ).toLocaleString("en-US")
    }
    const nJ = 2e3,
      WJ = .005,
      PJ = .001,
      xJ = 2,
      FJ = "Fluid Tank",
      iJ = "Coolant Mixer",
      hJ = 144;

    function SJ(JJ) {
      const ZJ = JJ.split("|")[0];
      return (0, eJ.m)(ZJ) ? ZJ === eJ.e ? "cryo" : "water" : null
    }
    const RJ = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      CJ = 63;

    function tJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const cJ = ZJ ? function(JJ, ZJ, cJ) {
        const eJ = RJ.findIndex((eJ => {
          let [sJ, nJ, WJ] = eJ;
          return sJ === JJ && nJ === ZJ && WJ === cJ
        }));
        return eJ < 0 ? 0 : 1 << eJ
      }(ZJ[0], ZJ[1], ZJ[2]) : 0;
      return "maker" === JJ ? {
        kind: JJ,
        faces: cJ
      } : "user" === JJ ? {
        kind: JJ,
        faces: CJ & ~cJ
      } : {
        kind: JJ,
        faces: CJ
      }
    }

    function gJ(JJ) {
      return "pipe" === JJ || "tank" === JJ || "maker" === JJ
    }

    function pJ(JJ, ZJ, cJ) {
      return 0 !== (JJ.faces & 1 << cJ) && 0 !== (ZJ.faces & 1 << (1 ^ cJ)) && (gJ(JJ.kind) || gJ(ZJ.kind))
    }
    const qJ = (JJ, ZJ, cJ, eJ) => ({
        input: JJ,
        inputAmount: eJ,
        output: ZJ,
        outputAmount: cJ
      }),
      jJ = {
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
          recipes: [qJ("Uranium Grit", "Uranium Pellet", 1, 12), qJ("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [qJ("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: hJ,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function IJ(JJ, ZJ) {
      return 1e3 * (null !== ZJ && void 0 !== ZJ ? ZJ : 0) / JJ.opMs
    }

    function wJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const cJ = IJ(jJ["Coolant Mixer"], hJ) * ZJ;
      return JJ <= 0 ? 0 : Math.ceil(JJ / cJ - 1e-9)
    }
    const LJ = "baf2Water",
      AJ = "baf2waterclose",
      bJ = "baf2wateropen"
  },
  39914: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => EJ,
      g: () => IJ,
      j: () => jJ
    });
    var eJ = cJ(5835),
      sJ = cJ(5851),
      nJ = cJ(5919),
      WJ = cJ(39916),
      PJ = cJ(5910);
    const xJ = (0, WJ.J)("pipe"),
      FJ = (0, WJ.J)("tank"),
      iJ = (0, WJ.J)("port"),
      hJ = "Reactor Port";

    function SJ(JJ, ZJ, cJ) {
      const eJ = new Set([nJ.h, nJ.e, hJ, ...ZJ, ...cJ, ...JJ ? [WJ.h] : []]);
      return {
        makers: new Set(ZJ),
        roots: eJ
      }
    }
    const RJ = {
        water: SJ(!0, ["Condenser"], ["Centrifuge", "Synthesizer", WJ.c]),
        cryo: SJ(!1, [WJ.c], [])
      },
      CJ = new Set([...RJ.water.roots, ...RJ.cryo.roots]),
      tJ = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      gJ = sJ.d.map((JJ => tJ[JJ])),
      pJ = gJ.map((JJ => {
        let [ZJ, cJ, eJ] = JJ;
        return WJ.t.findIndex((JJ => {
          let [sJ, nJ, WJ] = JJ;
          return sJ === ZJ && nJ === cJ && WJ === eJ
        }))
      }));

    function qJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const cJ = eJ.k[JJ],
        sJ = null === cJ || void 0 === cJ ? void 0 : cJ.meta.rootName,
        SJ = RJ[ZJ];
      if (!sJ || !SJ.roots.has(sJ)) return null;
      if ((0, nJ.m)(sJ)) return (0, WJ.G)(cJ.name) === ZJ ? xJ : null;
      if (sJ === WJ.h) return FJ;
      if (sJ === hJ) return cJ.name.endsWith("|Water") ? iJ : null;
      const [CJ, tJ] = PJ.e[(cJ.meta.rot || 1) - 1];
      return (0, WJ.J)(SJ.makers.has(sJ) ? "maker" : "user", [-CJ, 0, -tJ])
    }

    function jJ(JJ, ZJ, cJ, sJ) {
      let nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: PJ
      } = RJ[nJ];
      return gJ.some(((FJ, iJ) => {
        var hJ, SJ;
        let [RJ, CJ, tJ] = FJ;
        const gJ = JJ(ZJ + RJ, cJ + CJ, sJ + tJ),
          jJ = qJ(gJ, nJ);
        return null !== jJ && PJ.has(null !== (hJ = null === (SJ = eJ.k[gJ]) || void 0 === SJ ? void 0 : SJ.meta.rootName) && void 0 !== hJ ? hJ : "") && !(0, WJ.K)(xJ, jJ, pJ[iJ])
      }))
    }

    function IJ(JJ) {
      const ZJ = eJ.k[JJ];
      return ZJ ? (0, WJ.G)(ZJ.name) : null
    }
    let wJ = null;

    function LJ(JJ) {
      if (!wJ) {
        wJ = new Map;
        for (const JJ of ["water", "cryo"])
          for (let ZJ = 0; ZJ < 64; ZJ++)
            for (const cJ of [!1, !0]) wJ.set((0, nJ.o)(JJ, ZJ, cJ), {
              BR: JJ,
              mask: ZJ,
              full: cJ
            })
      }
      return wJ.get(JJ)
    }
    const AJ = new Map(Array.from({
      length: nJ.j + 1
    }, ((JJ, ZJ) => [(0, nJ.q)(ZJ), ZJ])));

    function bJ(JJ, ZJ, cJ, sJ, nJ, WJ) {
      return gJ.some(((PJ, xJ) => {
        var FJ, iJ, hJ;
        let [SJ, RJ, CJ] = PJ;
        if (0 === (WJ >> xJ & 1)) return !1;
        const tJ = null !== (FJ = null === (iJ = eJ.k[JJ(ZJ + SJ, cJ + RJ, sJ + CJ)]) || void 0 === iJ ? void 0 : iJ.name) && void 0 !== FJ ? FJ : "",
          gJ = LJ(tJ);
        return gJ ? gJ.BR === nJ && gJ.full : (null !== (hJ = function(JJ) {
          var ZJ;
          return null !== (ZJ = AJ.get(JJ)) && void 0 !== ZJ ? ZJ : null
        }(tJ)) && void 0 !== hJ ? hJ : 0) > 0
      }))
    }
    class EJ {
      constructor() {
        this.reshapeOffsets = gJ
      }
      handles(JJ) {
        return null !== IJ(JJ)
      }
      affects(JJ) {
        var ZJ, cJ;
        return CJ.has(null !== (ZJ = null === (cJ = eJ.k[JJ]) || void 0 === cJ ? void 0 : cJ.meta.rootName) && void 0 !== ZJ ? ZJ : "")
      }
      placedBy(JJ) {
        var ZJ;
        return (null === (ZJ = eJ.k[JJ]) || void 0 === ZJ ? void 0 : ZJ.meta.rootName) === nJ.e ? nJ.h : null
      }
      shape(JJ, ZJ, cJ, sJ, PJ, FJ) {
        var iJ, hJ, SJ;
        const RJ = null !== (iJ = null === (hJ = eJ.k[PJ]) || void 0 === hJ ? void 0 : hJ.name) && void 0 !== iJ ? iJ : "",
          CJ = FJ || RJ !== nJ.h ? null !== (SJ = (0, WJ.G)(RJ)) && void 0 !== SJ ? SJ : "water" : function(JJ, ZJ, cJ, eJ) {
            return gJ.some(((sJ, nJ) => {
              let [PJ, FJ, iJ] = sJ;
              const hJ = qJ(JJ(ZJ + PJ, cJ + FJ, eJ + iJ), "cryo");
              return null !== hJ && "port" !== hJ.kind && (0, WJ.K)(xJ, hJ, pJ[nJ])
            })) ? "cryo" : "water"
          }(JJ, ZJ, cJ, sJ),
          tJ = function(JJ, ZJ, cJ, eJ) {
            let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              nJ = 0;
            return gJ.forEach(((PJ, FJ) => {
              let [iJ, hJ, SJ] = PJ;
              const RJ = qJ(JJ(ZJ + iJ, cJ + hJ, eJ + SJ), sJ);
              RJ && (0, WJ.K)(xJ, RJ, pJ[FJ]) && (nJ |= 1 << FJ)
            })), nJ
          }(JJ, ZJ, cJ, sJ, CJ),
          jJ = FJ ? function(JJ) {
            var ZJ;
            return !0 === (null === (ZJ = LJ(JJ)) || void 0 === ZJ ? void 0 : ZJ.full)
          }(RJ) : bJ(JJ, ZJ, cJ, sJ, CJ, tJ);
        return (0, eJ.m)((0, nJ.o)(CJ, tJ, jJ))
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);