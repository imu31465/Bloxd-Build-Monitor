export const id = 12;
export const ids = [12];
export const modules = {
  39134: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Oe,
      i: () => Re,
      l: () => ke,
      o: () => Ke
    });
    var Be = Pe(36108),
      fe = Pe(3547),
      Ee = Pe(3551),
      Ne = Pe(10155),
      Qe = Pe(1697),
      Fe = Pe(59),
      ge = Pe(80),
      Ue = Pe(1456);

    function Ke() {
      var ee;
      return (0, Qe.i)(fe.g, (0, fe.F)()), (0, Ue.jsx)(Ue.Fragment, {
        children: null === (ee = (0, fe.F)()) || void 0 === ee ? void 0 : ee.content
      })
    }

    function ke(ee) {
      var Me;
      let {
        show: Pe
      } = ee;
      (0, Qe.i)(fe.g, (0, fe.F)());
      const ge = null === (Me = (0, fe.F)()) || void 0 === Me ? void 0 : Me.menu;
      return (0, Fe.useEffect)((() => {
        var ee;
        Pe || (null === ge || void 0 === ge || null === (ee = ge.onClose) || void 0 === ee || ee.call(ge), (0, Ee.r)())
      }), [Pe, ge]), (0, Fe.useEffect)((() => Pe ? (0, Ne.f)(Ee.z, Ee.g) : void 0), [Pe]), (0, Ue.jsx)(Be.d, {
        showing: Pe,
        globallyUniqueKey: "clientGameMenu",
        children: null === ge || void 0 === ge ? void 0 : ge.content
      })
    }
    const ie = new Map,
      de = new Set;

    function me(ee, Me) {
      Me ? ie.set(ee, Me) : ie.delete(ee);
      for (const Pe of de) Pe()
    }

    function Oe(ee) {
      let {
        placement: Me = "bottom"
      } = ee;
      const Pe = (0, Fe.useRef)(null);
      return (0, Fe.useLayoutEffect)((() => {
        const ee = Pe.current;
        return me(Me, ee), () => {
          ie.get(Me) === ee && me(Me, null)
        }
      }), [Me]), (0, Ue.jsx)("div", {
        ref: Pe,
        id: `clientGameHud-${Me}`,
        style: {
          display: "contents"
        }
      })
    }

    function Re(ee) {
      let {
        children: Me,
        placement: Pe = "bottom"
      } = ee;
      const [Be, fe] = (0, Fe.useState)((() => {
        var ee;
        return null !== (ee = ie.get(Pe)) && void 0 !== ee ? ee : null
      }));
      return (0, Fe.useEffect)((() => {
        const ee = () => {
          var ee;
          fe(null !== (ee = ie.get(Pe)) && void 0 !== ee ? ee : null)
        };
        return de.add(ee), ee(), () => {
          de.delete(ee)
        }
      }), [Pe]), Be ? (0, ge.createPortal)(Me, Be) : null
    }
  },
  36108: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee
    });
    var Be = Pe(5525),
      fe = Pe(5533);

    function Ee(ee) {
      let {
        children: Me,
        showing: Pe,
        globallyUniqueKey: Ee,
        alwaysMountChildren: Ne = !1,
        doGameplayStartStopOnShow: Qe = !0,
        keepsMovement: Fe = !1
      } = ee;
      return (0, fe.b)(!0, Pe, Ee, Fe), (0, Be.b)(Qe, Pe), Pe || Ne ? Me : null
    }
  },
  10155: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      f: () => fe
    });
    let Be = null;
    const fe = function(ee) {
        const Me = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Be = Me, () => {
          Be === Me && (Be = null)
        }
      },
      Ee = () => {
        var ee;
        return null !== (ee = Be) && void 0 !== ee && ee.canCycle() ? Be.cycle : null
      }
  },
  39290: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => fe,
      d: () => Ee
    });
    const Be = new Map;

    function fe(ee) {
      var Me;
      return null === ee ? null : null !== (Me = Be.get(ee)) && void 0 !== Me ? Me : null
    }

    function Ee(ee, Me) {
      return Be.set(ee, Me), () => {
        Be.get(ee) === Me && Be.delete(ee)
      }
    }
  },
  40971: (ee, Me, Pe) => {
    Pe.d(Me, {
      D: () => Ie,
      G: () => be,
      K: () => re,
      O: () => Se,
      R: () => ke,
      V: () => me,
      Y: () => Re,
      _: () => fe,
      e: () => Ue,
      g: () => Fe,
      k: () => Ze,
      o: () => ge,
      r: () => Qe,
      s: () => Ne,
      v: () => Ee,
      y: () => De,
      z: () => ie
    });
    var Be = Pe(10795);

    function fe(ee) {
      return Math.floor(ee).toLocaleString("en-US")
    }
    const Ee = 2e3,
      Ne = .005,
      Qe = .001,
      Fe = 2,
      ge = "Fluid Tank",
      Ue = "Coolant Mixer",
      Ke = 144;

    function ke(ee) {
      const Me = ee.split("|")[0];
      return (0, Be.k)(Me) ? Me === Be.d ? "cryo" : "water" : null
    }
    const ie = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      de = 63;

    function me(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Pe = Me ? function(ee, Me, Pe) {
        const Be = ie.findIndex((Be => {
          let [fe, Ee, Ne] = Be;
          return fe === ee && Ee === Me && Ne === Pe
        }));
        return Be < 0 ? 0 : 1 << Be
      }(Me[0], Me[1], Me[2]) : 0;
      return "maker" === ee ? {
        kind: ee,
        faces: Pe
      } : "user" === ee ? {
        kind: ee,
        faces: de & ~Pe
      } : {
        kind: ee,
        faces: de
      }
    }

    function Oe(ee) {
      return "pipe" === ee || "tank" === ee || "maker" === ee
    }

    function Re(ee, Me, Pe) {
      return 0 !== (ee.faces & 1 << Pe) && 0 !== (Me.faces & 1 << (1 ^ Pe)) && (Oe(ee.kind) || Oe(Me.kind))
    }
    const ue = (ee, Me, Pe, Be) => ({
        input: ee,
        inputAmount: Be,
        output: Me,
        outputAmount: Pe
      }),
      Ze = {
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
          recipes: [ue("Uranium Grit", "Uranium Pellet", 1, 12), ue("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [ue("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Ke,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function Se(ee, Me) {
      return 1e3 * (null !== Me && void 0 !== Me ? Me : 0) / ee.opMs
    }

    function re(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Pe = Se(Ze["Coolant Mixer"], Ke) * Me;
      return ee <= 0 ? 0 : Math.ceil(ee / Pe - 1e-9)
    }
    const Ie = "baf2Water",
      De = "baf2waterclose",
      be = "baf2wateropen"
  },
  40968: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ve,
      d: () => Se,
      e: () => Ze
    });
    var Be = Pe(10699),
      fe = Pe(10724),
      Ee = Pe(10795),
      Ne = Pe(40971),
      Qe = Pe(10793);
    const Fe = (0, Ne.V)("pipe"),
      ge = (0, Ne.V)("tank"),
      Ue = (0, Ne.V)("port"),
      Ke = "Reactor Port";

    function ke(ee, Me, Pe) {
      const Be = new Set([Ee.g, Ee.d, Ke, ...Me, ...Pe, ...ee ? [Ne.o] : []]);
      return {
        makers: new Set(Me),
        roots: Be
      }
    }
    const ie = {
        water: ke(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Ne.e]),
        cryo: ke(!1, [Ne.e], [])
      },
      de = new Set([...ie.water.roots, ...ie.cryo.roots]),
      me = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Oe = fe.e.map((ee => me[ee])),
      Re = Oe.map((ee => {
        let [Me, Pe, Be] = ee;
        return Ne.z.findIndex((ee => {
          let [fe, Ee, Ne] = ee;
          return fe === Me && Ee === Pe && Ne === Be
        }))
      }));

    function ue(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const Pe = Be.h[ee],
        fe = null === Pe || void 0 === Pe ? void 0 : Pe.meta.rootName,
        ke = ie[Me];
      if (!fe || !ke.roots.has(fe)) return null;
      if ((0, Ee.k)(fe)) return (0, Ne.R)(Pe.name) === Me ? Fe : null;
      if (fe === Ne.o) return ge;
      if (fe === Ke) return Pe.name.endsWith("|Water") ? Ue : null;
      const [de, me] = Qe.f[(Pe.meta.rot || 1) - 1];
      return (0, Ne.V)(ke.makers.has(fe) ? "maker" : "user", [-de, 0, -me])
    }

    function Ze(ee, Me, Pe, fe) {
      let Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Qe
      } = ie[Ee];
      return Oe.some(((ge, Ue) => {
        var Ke, ke;
        let [ie, de, me] = ge;
        const Oe = ee(Me + ie, Pe + de, fe + me),
          Ze = ue(Oe, Ee);
        return null !== Ze && Qe.has(null !== (Ke = null === (ke = Be.h[Oe]) || void 0 === ke ? void 0 : ke.meta.rootName) && void 0 !== Ke ? Ke : "") && !(0, Ne.Y)(Fe, Ze, Re[Ue])
      }))
    }

    function Se(ee) {
      const Me = Be.h[ee];
      return Me ? (0, Ne.R)(Me.name) : null
    }
    let re = null;

    function Ie(ee) {
      if (!re) {
        re = new Map;
        for (const ee of ["water", "cryo"])
          for (let Me = 0; Me < 64; Me++)
            for (const Pe of [!1, !0]) re.set((0, Ee.m)(ee, Me, Pe), {
              Si: ee,
              mask: Me,
              full: Pe
            })
      }
      return re.get(ee)
    }
    const De = new Map(Array.from({
      length: Ee.i + 1
    }, ((ee, Me) => [(0, Ee.n)(Me), Me])));

    function be(ee, Me, Pe, fe, Ee, Ne) {
      return Oe.some(((Qe, Fe) => {
        var ge, Ue, Ke;
        let [ke, ie, de] = Qe;
        if (0 === (Ne >> Fe & 1)) return !1;
        const me = null !== (ge = null === (Ue = Be.h[ee(Me + ke, Pe + ie, fe + de)]) || void 0 === Ue ? void 0 : Ue.name) && void 0 !== ge ? ge : "",
          Oe = Ie(me);
        return Oe ? Oe.Si === Ee && Oe.full : (null !== (Ke = function(ee) {
          var Me;
          return null !== (Me = De.get(ee)) && void 0 !== Me ? Me : null
        }(me)) && void 0 !== Ke ? Ke : 0) > 0
      }))
    }
    class ve {
      constructor() {
        this.reshapeOffsets = Oe
      }
      handles(ee) {
        return null !== Se(ee)
      }
      affects(ee) {
        var Me, Pe;
        return de.has(null !== (Me = null === (Pe = Be.h[ee]) || void 0 === Pe ? void 0 : Pe.meta.rootName) && void 0 !== Me ? Me : "")
      }
      placedBy(ee) {
        var Me;
        return (null === (Me = Be.h[ee]) || void 0 === Me ? void 0 : Me.meta.rootName) === Ee.d ? Ee.g : null
      }
      shape(ee, Me, Pe, fe, Qe, ge) {
        var Ue, Ke, ke;
        const ie = null !== (Ue = null === (Ke = Be.h[Qe]) || void 0 === Ke ? void 0 : Ke.name) && void 0 !== Ue ? Ue : "",
          de = ge || ie !== Ee.g ? null !== (ke = (0, Ne.R)(ie)) && void 0 !== ke ? ke : "water" : function(ee, Me, Pe, Be) {
            return Oe.some(((fe, Ee) => {
              let [Qe, ge, Ue] = fe;
              const Ke = ue(ee(Me + Qe, Pe + ge, Be + Ue), "cryo");
              return null !== Ke && "port" !== Ke.kind && (0, Ne.Y)(Fe, Ke, Re[Ee])
            })) ? "cryo" : "water"
          }(ee, Me, Pe, fe),
          me = function(ee, Me, Pe, Be) {
            let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Ee = 0;
            return Oe.forEach(((Qe, ge) => {
              let [Ue, Ke, ke] = Qe;
              const ie = ue(ee(Me + Ue, Pe + Ke, Be + ke), fe);
              ie && (0, Ne.Y)(Fe, ie, Re[ge]) && (Ee |= 1 << ge)
            })), Ee
          }(ee, Me, Pe, fe, de),
          Ze = ge ? function(ee) {
            var Me;
            return !0 === (null === (Me = Ie(ee)) || void 0 === Me ? void 0 : Me.full)
          }(ie) : be(ee, Me, Pe, fe, de, me);
        return (0, Be.j)((0, Ee.m)(de, me, Ze))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);