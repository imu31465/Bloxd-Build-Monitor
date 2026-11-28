export const id = 11;
export const ids = [11];
export const modules = {
  38134: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => ot,
      f: () => rt,
      j: () => pt,
      m: () => Vt
    });
    var dt = bt(35445),
      qt = bt(3398),
      Kt = bt(3406),
      Wt = bt(9865),
      Dt = bt(1539),
      Qt = bt(44),
      Ct = bt(64),
      Jt = bt(1317);

    function Vt() {
      var tt;
      return (0, Dt.j)(qt.g, (0, qt.y)()), (0, Jt.jsx)(Jt.Fragment, {
        children: null === (tt = (0, qt.y)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function pt(tt) {
      var jt;
      let {
        show: bt
      } = tt;
      (0, Dt.j)(qt.g, (0, qt.y)());
      const Ct = null === (jt = (0, qt.y)()) || void 0 === jt ? void 0 : jt.menu;
      return (0, Qt.useEffect)((() => {
        var tt;
        bt || (null === Ct || void 0 === Ct || null === (tt = Ct.onClose) || void 0 === tt || tt.call(Ct), (0, Kt.p)())
      }), [bt, Ct]), (0, Qt.useEffect)((() => bt ? (0, Wt.g)(Kt.y, Kt.h) : void 0), [bt]), (0, Jt.jsx)(dt.c, {
        showing: bt,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ct || void 0 === Ct ? void 0 : Ct.content
      })
    }
    const It = new Map,
      Tt = new Set;

    function nt(tt, jt) {
      jt ? It.set(tt, jt) : It.delete(tt);
      for (const bt of Tt) bt()
    }

    function ot(tt) {
      let {
        placement: jt = "bottom"
      } = tt;
      const bt = (0, Qt.useRef)(null);
      return (0, Qt.useLayoutEffect)((() => {
        const tt = bt.current;
        return nt(jt, tt), () => {
          It.get(jt) === tt && nt(jt, null)
        }
      }), [jt]), (0, Jt.jsx)("div", {
        ref: bt,
        id: `clientGameHud-${jt}`,
        style: {
          display: "contents"
        }
      })
    }

    function rt(tt) {
      let {
        children: jt,
        placement: bt = "bottom"
      } = tt;
      const [dt, qt] = (0, Qt.useState)((() => {
        var tt;
        return null !== (tt = It.get(bt)) && void 0 !== tt ? tt : null
      }));
      return (0, Qt.useEffect)((() => {
        const tt = () => {
          var tt;
          qt(null !== (tt = It.get(bt)) && void 0 !== tt ? tt : null)
        };
        return Tt.add(tt), tt(), () => {
          Tt.delete(tt)
        }
      }), [bt]), dt ? (0, Ct.createPortal)(jt, dt) : null
    }
  },
  35445: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt
    });
    var dt = bt(5287),
      qt = bt(5289);

    function Kt(tt) {
      let {
        children: jt,
        showing: bt,
        globallyUniqueKey: Kt,
        alwaysMountChildren: Wt = !1,
        doGameplayStartStopOnShow: Dt = !0,
        keepsMovement: Qt = !1
      } = tt;
      return (0, qt.c)(!0, bt, Kt, Qt), (0, dt.e)(Dt, bt), bt || Wt ? jt : null
    }
  },
  9865: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      g: () => qt
    });
    let dt = null;
    const qt = function(tt) {
        const jt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dt = jt, () => {
          dt === jt && (dt = null)
        }
      },
      Kt = () => {
        var tt;
        return null !== (tt = dt) && void 0 !== tt && tt.canCycle() ? dt.cycle : null
      }
  },
  38274: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      e: () => Kt
    });
    const dt = new Map;

    function qt(tt) {
      var jt;
      return null === tt ? null : null !== (jt = dt.get(tt)) && void 0 !== jt ? jt : null
    }

    function Kt(tt, jt) {
      return dt.set(tt, jt), () => {
        dt.get(tt) === jt && dt.delete(tt)
      }
    }
  },
  39880: (tt, jt, bt) => {
    bt.d(jt, {
      B: () => Bt,
      E: () => Nt,
      H: () => lt,
      J: () => zt,
      K: () => pt,
      L: () => nt,
      M: () => rt,
      P: () => qt,
      d: () => Jt,
      g: () => Qt,
      k: () => Rt,
      n: () => Ct,
      p: () => Dt,
      r: () => Wt,
      t: () => Kt,
      x: () => Yt,
      z: () => It
    });
    var dt = bt(5835);

    function qt(tt) {
      return Math.floor(tt).toLocaleString("en-US")
    }
    const Kt = 2e3,
      Wt = .005,
      Dt = .001,
      Qt = 2,
      Ct = "Fluid Tank",
      Jt = "Coolant Mixer",
      Vt = 144;

    function pt(tt) {
      const jt = tt.split("|")[0];
      return (0, dt.i)(jt) ? jt === dt.c ? "cryo" : "water" : null
    }
    const It = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Tt = 63;

    function nt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const bt = jt ? function(tt, jt, bt) {
        const dt = It.findIndex((dt => {
          let [qt, Kt, Wt] = dt;
          return qt === tt && Kt === jt && Wt === bt
        }));
        return dt < 0 ? 0 : 1 << dt
      }(jt[0], jt[1], jt[2]) : 0;
      return "maker" === tt ? {
        kind: tt,
        faces: bt
      } : "user" === tt ? {
        kind: tt,
        faces: Tt & ~bt
      } : {
        kind: tt,
        faces: Tt
      }
    }

    function ot(tt) {
      return "pipe" === tt || "tank" === tt || "maker" === tt
    }

    function rt(tt, jt, bt) {
      return 0 !== (tt.faces & 1 << bt) && 0 !== (jt.faces & 1 << (1 ^ bt)) && (ot(tt.kind) || ot(jt.kind))
    }
    const it = (tt, jt, bt, dt) => ({
        input: tt,
        inputAmount: dt,
        output: jt,
        outputAmount: bt
      }),
      Rt = {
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
          recipes: [it("Uranium Grit", "Uranium Pellet", 1, 12), it("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [it("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Vt,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function zt(tt, jt) {
      return 1e3 * (null !== jt && void 0 !== jt ? jt : 0) / tt.opMs
    }

    function lt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const bt = zt(Rt["Coolant Mixer"], Vt) * jt;
      return tt <= 0 ? 0 : Math.ceil(tt / bt - 1e-9)
    }
    const Bt = "baf2Water",
      Yt = "baf2waterclose",
      Nt = "baf2wateropen"
  },
  39875: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => vt,
      i: () => zt,
      l: () => Rt
    });
    var dt = bt(5751),
      qt = bt(5770),
      Kt = bt(5835),
      Wt = bt(39880),
      Dt = bt(5830);
    const Qt = (0, Wt.L)("pipe"),
      Ct = (0, Wt.L)("tank"),
      Jt = (0, Wt.L)("port"),
      Vt = "Reactor Port";

    function pt(tt, jt, bt) {
      const dt = new Set([Kt.d, Kt.c, Vt, ...jt, ...bt, ...tt ? [Wt.n] : []]);
      return {
        makers: new Set(jt),
        roots: dt
      }
    }
    const It = {
        water: pt(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Wt.d]),
        cryo: pt(!1, [Wt.d], [])
      },
      Tt = new Set([...It.water.roots, ...It.cryo.roots]),
      nt = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      ot = qt.d.map((tt => nt[tt])),
      rt = ot.map((tt => {
        let [jt, bt, dt] = tt;
        return Wt.z.findIndex((tt => {
          let [qt, Kt, Wt] = tt;
          return qt === jt && Kt === bt && Wt === dt
        }))
      }));

    function it(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const bt = dt.h[tt],
        qt = null === bt || void 0 === bt ? void 0 : bt.meta.rootName,
        pt = It[jt];
      if (!qt || !pt.roots.has(qt)) return null;
      if ((0, Kt.i)(qt)) return (0, Wt.K)(bt.name) === jt ? Qt : null;
      if (qt === Wt.n) return Ct;
      if (qt === Vt) return bt.name.endsWith("|Water") ? Jt : null;
      const [Tt, nt] = Dt.f[(bt.meta.rot || 1) - 1];
      return (0, Wt.L)(pt.makers.has(qt) ? "maker" : "user", [-Tt, 0, -nt])
    }

    function Rt(tt, jt, bt, qt) {
      let Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Dt
      } = It[Kt];
      return ot.some(((Ct, Jt) => {
        var Vt, pt;
        let [It, Tt, nt] = Ct;
        const ot = tt(jt + It, bt + Tt, qt + nt),
          Rt = it(ot, Kt);
        return null !== Rt && Dt.has(null !== (Vt = null === (pt = dt.h[ot]) || void 0 === pt ? void 0 : pt.meta.rootName) && void 0 !== Vt ? Vt : "") && !(0, Wt.M)(Qt, Rt, rt[Jt])
      }))
    }

    function zt(tt) {
      const jt = dt.h[tt];
      return jt ? (0, Wt.K)(jt.name) : null
    }
    let lt = null;

    function Bt(tt) {
      if (!lt) {
        lt = new Map;
        for (const tt of ["water", "cryo"])
          for (let jt = 0; jt < 64; jt++)
            for (const bt of [!1, !0]) lt.set((0, Kt.l)(tt, jt, bt), {
              zp: tt,
              mask: jt,
              full: bt
            })
      }
      return lt.get(tt)
    }
    const Yt = new Map(Array.from({
      length: Kt.h + 1
    }, ((tt, jt) => [(0, Kt.o)(jt), jt])));

    function Nt(tt, jt, bt, qt, Kt, Wt) {
      return ot.some(((Dt, Qt) => {
        var Ct, Jt, Vt;
        let [pt, It, Tt] = Dt;
        if (0 === (Wt >> Qt & 1)) return !1;
        const nt = null !== (Ct = null === (Jt = dt.h[tt(jt + pt, bt + It, qt + Tt)]) || void 0 === Jt ? void 0 : Jt.name) && void 0 !== Ct ? Ct : "",
          ot = Bt(nt);
        return ot ? ot.zp === Kt && ot.full : (null !== (Vt = function(tt) {
          var jt;
          return null !== (jt = Yt.get(tt)) && void 0 !== jt ? jt : null
        }(nt)) && void 0 !== Vt ? Vt : 0) > 0
      }))
    }
    class vt {
      constructor() {
        this.reshapeOffsets = ot
      }
      handles(tt) {
        return null !== zt(tt)
      }
      affects(tt) {
        var jt, bt;
        return Tt.has(null !== (jt = null === (bt = dt.h[tt]) || void 0 === bt ? void 0 : bt.meta.rootName) && void 0 !== jt ? jt : "")
      }
      placedBy(tt) {
        var jt;
        return (null === (jt = dt.h[tt]) || void 0 === jt ? void 0 : jt.meta.rootName) === Kt.c ? Kt.d : null
      }
      shape(tt, jt, bt, qt, Dt, Ct) {
        var Jt, Vt, pt;
        const It = null !== (Jt = null === (Vt = dt.h[Dt]) || void 0 === Vt ? void 0 : Vt.name) && void 0 !== Jt ? Jt : "",
          Tt = Ct || It !== Kt.d ? null !== (pt = (0, Wt.K)(It)) && void 0 !== pt ? pt : "water" : function(tt, jt, bt, dt) {
            return ot.some(((qt, Kt) => {
              let [Dt, Ct, Jt] = qt;
              const Vt = it(tt(jt + Dt, bt + Ct, dt + Jt), "cryo");
              return null !== Vt && "port" !== Vt.kind && (0, Wt.M)(Qt, Vt, rt[Kt])
            })) ? "cryo" : "water"
          }(tt, jt, bt, qt),
          nt = function(tt, jt, bt, dt) {
            let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Kt = 0;
            return ot.forEach(((Dt, Ct) => {
              let [Jt, Vt, pt] = Dt;
              const It = it(tt(jt + Jt, bt + Vt, dt + pt), qt);
              It && (0, Wt.M)(Qt, It, rt[Ct]) && (Kt |= 1 << Ct)
            })), Kt
          }(tt, jt, bt, qt, Tt),
          Rt = Ct ? function(tt) {
            var jt;
            return !0 === (null === (jt = Bt(tt)) || void 0 === jt ? void 0 : jt.full)
          }(It) : Nt(tt, jt, bt, qt, Tt, nt);
        return (0, dt.j)((0, Kt.l)(Tt, nt, Rt))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);