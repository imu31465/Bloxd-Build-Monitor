export const id = 12;
export const ids = [12];
export const modules = {
  38984: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => ZF,
      h: () => yF,
      j: () => gF,
      k: () => qF
    });
    var HF = pF(36028),
      oF = pF(3581),
      vF = pF(3590),
      WF = pF(10248),
      tF = pF(1659),
      KF = pF(51),
      zF = pF(68),
      CF = pF(1429);

    function qF() {
      var FF;
      return (0, tF.j)(oF.g, (0, oF.B)()), (0, CF.jsx)(CF.Fragment, {
        children: null === (FF = (0, oF.B)()) || void 0 === FF ? void 0 : FF.content
      })
    }

    function gF(FF) {
      var jF;
      let {
        show: pF
      } = FF;
      (0, tF.j)(oF.g, (0, oF.B)());
      const zF = null === (jF = (0, oF.B)()) || void 0 === jF ? void 0 : jF.menu;
      return (0, KF.useEffect)((() => {
        var FF;
        pF || (null === zF || void 0 === zF || null === (FF = zF.onClose) || void 0 === FF || FF.call(zF), (0, vF.o)())
      }), [pF, zF]), (0, KF.useEffect)((() => pF ? (0, WF.g)(vF.u, vF.f) : void 0), [pF]), (0, CF.jsx)(HF.b, {
        showing: pF,
        globallyUniqueKey: "clientGameMenu",
        children: null === zF || void 0 === zF ? void 0 : zF.content
      })
    }
    const iF = new Map,
      lF = new Set;

    function sF(FF, jF) {
      jF ? iF.set(FF, jF) : iF.delete(FF);
      for (const pF of lF) pF()
    }

    function ZF(FF) {
      let {
        placement: jF = "bottom"
      } = FF;
      const pF = (0, KF.useRef)(null);
      return (0, KF.useLayoutEffect)((() => {
        const FF = pF.current;
        return sF(jF, FF), () => {
          iF.get(jF) === FF && sF(jF, null)
        }
      }), [jF]), (0, CF.jsx)("div", {
        ref: pF,
        id: `clientGameHud-${jF}`,
        style: {
          display: "contents"
        }
      })
    }

    function yF(FF) {
      let {
        children: jF,
        placement: pF = "bottom"
      } = FF;
      const [HF, oF] = (0, KF.useState)((() => {
        var FF;
        return null !== (FF = iF.get(pF)) && void 0 !== FF ? FF : null
      }));
      return (0, KF.useEffect)((() => {
        const FF = () => {
          var FF;
          oF(null !== (FF = iF.get(pF)) && void 0 !== FF ? FF : null)
        };
        return lF.add(FF), FF(), () => {
          lF.delete(FF)
        }
      }), [pF]), HF ? (0, zF.createPortal)(jF, HF) : null
    }
  },
  36028: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(5696),
      oF = pF(5701);

    function vF(FF) {
      let {
        children: jF,
        showing: pF,
        globallyUniqueKey: vF,
        alwaysMountChildren: WF = !1,
        doGameplayStartStopOnShow: tF = !0,
        keepsMovement: KF = !1
      } = FF;
      return (0, oF.b)(!0, pF, vF, KF), (0, HF.d)(tF, pF), pF || WF ? jF : null
    }
  },
  10248: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF,
      g: () => oF
    });
    let HF = null;
    const oF = function(FF) {
        const jF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return HF = jF, () => {
          HF === jF && (HF = null)
        }
      },
      vF = () => {
        var FF;
        return null !== (FF = HF) && void 0 !== FF && FF.canCycle() ? HF.cycle : null
      }
  },
  39122: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF,
      f: () => vF
    });
    const HF = new Map;

    function oF(FF) {
      var jF;
      return null === FF ? null : null !== (jF = HF.get(FF)) && void 0 !== jF ? jF : null
    }

    function vF(FF, jF) {
      return HF.set(FF, jF), () => {
        HF.get(FF) === jF && HF.delete(FF)
      }
    }
  },
  40744: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => iF,
      E: () => bF,
      G: () => YF,
      J: () => hF,
      L: () => DF,
      P: () => gF,
      S: () => sF,
      W: () => yF,
      Y: () => oF,
      c: () => CF,
      f: () => KF,
      i: () => RF,
      m: () => zF,
      p: () => tF,
      s: () => WF,
      t: () => vF,
      w: () => OF
    });
    var HF = pF(10893);

    function oF(FF) {
      return Math.floor(FF).toLocaleString("en-US")
    }
    const vF = 2e3,
      WF = .005,
      tF = .001,
      KF = 2,
      zF = "Fluid Tank",
      CF = "Coolant Mixer",
      qF = 144;

    function gF(FF) {
      const jF = FF.split("|")[0];
      return (0, HF.i)(jF) ? jF === HF.e ? "cryo" : "water" : null
    }
    const iF = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      lF = 63;

    function sF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const pF = jF ? function(FF, jF, pF) {
        const HF = iF.findIndex((HF => {
          let [oF, vF, WF] = HF;
          return oF === FF && vF === jF && WF === pF
        }));
        return HF < 0 ? 0 : 1 << HF
      }(jF[0], jF[1], jF[2]) : 0;
      return "maker" === FF ? {
        kind: FF,
        faces: pF
      } : "user" === FF ? {
        kind: FF,
        faces: lF & ~pF
      } : {
        kind: FF,
        faces: lF
      }
    }

    function ZF(FF) {
      return "pipe" === FF || "tank" === FF || "maker" === FF
    }

    function yF(FF, jF, pF) {
      return 0 !== (FF.faces & 1 << pF) && 0 !== (jF.faces & 1 << (1 ^ pF)) && (ZF(FF.kind) || ZF(jF.kind))
    }
    const JF = (FF, jF, pF, HF) => ({
        input: FF,
        inputAmount: HF,
        output: jF,
        outputAmount: pF
      }),
      RF = {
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
          recipes: [JF("Uranium Grit", "Uranium Pellet", 1, 12), JF("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [JF("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: qF,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function DF(FF, jF) {
      return 1e3 * (null !== jF && void 0 !== jF ? jF : 0) / FF.opMs
    }

    function hF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const pF = DF(RF["Coolant Mixer"], qF) * jF;
      return FF <= 0 ? 0 : Math.ceil(FF / pF - 1e-9)
    }
    const bF = "baf2Water",
      OF = "baf2waterclose",
      YF = "baf2wateropen"
  },
  40737: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => XF,
      g: () => DF,
      i: () => RF
    });
    var HF = pF(10797),
      oF = pF(10816),
      vF = pF(10893),
      WF = pF(40744),
      tF = pF(10890);
    const KF = (0, WF.S)("pipe"),
      zF = (0, WF.S)("tank"),
      CF = (0, WF.S)("port"),
      qF = "Reactor Port";

    function gF(FF, jF, pF) {
      const HF = new Set([vF.f, vF.e, qF, ...jF, ...pF, ...FF ? [WF.m] : []]);
      return {
        makers: new Set(jF),
        roots: HF
      }
    }
    const iF = {
        water: gF(!0, ["Condenser"], ["Centrifuge", "Synthesizer", WF.c]),
        cryo: gF(!1, [WF.c], [])
      },
      lF = new Set([...iF.water.roots, ...iF.cryo.roots]),
      sF = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      ZF = oF.h.map((FF => sF[FF])),
      yF = ZF.map((FF => {
        let [jF, pF, HF] = FF;
        return WF.A.findIndex((FF => {
          let [oF, vF, WF] = FF;
          return oF === jF && vF === pF && WF === HF
        }))
      }));

    function JF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const pF = HF.i[FF],
        oF = null === pF || void 0 === pF ? void 0 : pF.meta.rootName,
        gF = iF[jF];
      if (!oF || !gF.roots.has(oF)) return null;
      if ((0, vF.i)(oF)) return (0, WF.P)(pF.name) === jF ? KF : null;
      if (oF === WF.m) return zF;
      if (oF === qF) return pF.name.endsWith("|Water") ? CF : null;
      const [lF, sF] = tF.g[(pF.meta.rot || 1) - 1];
      return (0, WF.S)(gF.makers.has(oF) ? "maker" : "user", [-lF, 0, -sF])
    }

    function RF(FF, jF, pF, oF) {
      let vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: tF
      } = iF[vF];
      return ZF.some(((zF, CF) => {
        var qF, gF;
        let [iF, lF, sF] = zF;
        const ZF = FF(jF + iF, pF + lF, oF + sF),
          RF = JF(ZF, vF);
        return null !== RF && tF.has(null !== (qF = null === (gF = HF.i[ZF]) || void 0 === gF ? void 0 : gF.meta.rootName) && void 0 !== qF ? qF : "") && !(0, WF.W)(KF, RF, yF[CF])
      }))
    }

    function DF(FF) {
      const jF = HF.i[FF];
      return jF ? (0, WF.P)(jF.name) : null
    }
    let hF = null;

    function bF(FF) {
      if (!hF) {
        hF = new Map;
        for (const FF of ["water", "cryo"])
          for (let jF = 0; jF < 64; jF++)
            for (const pF of [!1, !0]) hF.set((0, vF.l)(FF, jF, pF), {
              Ii: FF,
              mask: jF,
              full: pF
            })
      }
      return hF.get(FF)
    }
    const OF = new Map(Array.from({
      length: vF.h + 1
    }, ((FF, jF) => [(0, vF.o)(jF), jF])));

    function YF(FF, jF, pF, oF, vF, WF) {
      return ZF.some(((tF, KF) => {
        var zF, CF, qF;
        let [gF, iF, lF] = tF;
        if (0 === (WF >> KF & 1)) return !1;
        const sF = null !== (zF = null === (CF = HF.i[FF(jF + gF, pF + iF, oF + lF)]) || void 0 === CF ? void 0 : CF.name) && void 0 !== zF ? zF : "",
          ZF = bF(sF);
        return ZF ? ZF.Ii === vF && ZF.full : (null !== (qF = function(FF) {
          var jF;
          return null !== (jF = OF.get(FF)) && void 0 !== jF ? jF : null
        }(sF)) && void 0 !== qF ? qF : 0) > 0
      }))
    }
    class XF {
      constructor() {
        this.reshapeOffsets = ZF
      }
      handles(FF) {
        return null !== DF(FF)
      }
      affects(FF) {
        var jF, pF;
        return lF.has(null !== (jF = null === (pF = HF.i[FF]) || void 0 === pF ? void 0 : pF.meta.rootName) && void 0 !== jF ? jF : "")
      }
      placedBy(FF) {
        var jF;
        return (null === (jF = HF.i[FF]) || void 0 === jF ? void 0 : jF.meta.rootName) === vF.e ? vF.f : null
      }
      shape(FF, jF, pF, oF, tF, zF) {
        var CF, qF, gF;
        const iF = null !== (CF = null === (qF = HF.i[tF]) || void 0 === qF ? void 0 : qF.name) && void 0 !== CF ? CF : "",
          lF = zF || iF !== vF.f ? null !== (gF = (0, WF.P)(iF)) && void 0 !== gF ? gF : "water" : function(FF, jF, pF, HF) {
            return ZF.some(((oF, vF) => {
              let [tF, zF, CF] = oF;
              const qF = JF(FF(jF + tF, pF + zF, HF + CF), "cryo");
              return null !== qF && "port" !== qF.kind && (0, WF.W)(KF, qF, yF[vF])
            })) ? "cryo" : "water"
          }(FF, jF, pF, oF),
          sF = function(FF, jF, pF, HF) {
            let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              vF = 0;
            return ZF.forEach(((tF, zF) => {
              let [CF, qF, gF] = tF;
              const iF = JF(FF(jF + CF, pF + qF, HF + gF), oF);
              iF && (0, WF.W)(KF, iF, yF[zF]) && (vF |= 1 << zF)
            })), vF
          }(FF, jF, pF, oF, lF),
          RF = zF ? function(FF) {
            var jF;
            return !0 === (null === (jF = bF(FF)) || void 0 === jF ? void 0 : jF.full)
          }(iF) : YF(FF, jF, pF, oF, lF, sF);
        return (0, HF.l)((0, vF.l)(lF, sF, RF))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);