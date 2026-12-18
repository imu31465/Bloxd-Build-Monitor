export const id = 364;
export const ids = [364];
export const modules = {
  45348: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => xe,
      e: () => Me,
      i: () => se,
      l: () => qe,
      p: () => Ye,
      r: () => te,
      u: () => le
    });
    const Me = 1.001,
      qe = .501,
      ye = .025,
      Ye = .75,
      te = .375,
      le = 1 - (1 - Ye) / (1 - te);
    const se = .08,
      Qe = 4;

    function xe() {
      const ee = qe,
        Pe = ye,
        Ne = ee - Pe / 2,
        Me = (2 * ee - 2 * Pe) / (2 * Qe - 1),
        Ye = [];
      for (const qe of [-Ne, Ne])
        for (const ye of [-Ne, Ne])
          for (let Ne = 0; Ne < Qe; Ne++) {
            const te = -ee + Pe + Me * (2 * Ne + .5);
            Ye.push([Me, Pe, Pe, te, qe, ye]), Ye.push([Pe, Me, Pe, qe, te, ye]), Ye.push([Pe, Pe, Me, qe, ye, te])
          }
      for (const qe of [-Ne, Ne])
        for (const ee of [-Ne, Ne])
          for (const Me of [-Ne, Ne]) Ye.push([Pe, Pe, Pe, qe, ee, Me]);
      return Ye
    }
  },
  45392: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => Ze,
      D: () => Fe,
      F: () => Ve,
      G: () => Re,
      I: () => he,
      L: () => He,
      N: () => qe,
      d: () => Qe,
      f: () => le,
      h: () => de,
      i: () => se,
      m: () => te,
      p: () => Ye,
      r: () => ye,
      s: () => Le,
      w: () => Se
    });
    var Me = Ne(9827);

    function qe(ee) {
      return Math.floor(ee).toLocaleString("en-US")
    }
    const ye = 2e3,
      Ye = .005,
      te = .001,
      le = 2,
      se = "Fluid Tank",
      Qe = "Coolant Mixer",
      xe = 144;

    function Re(ee) {
      const Pe = ee.split("|")[0];
      return (0, Me.o)(Pe) ? Pe === Me.e ? "cryo" : "water" : null
    }
    const Le = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      me = 63;

    function he(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Ne = Pe ? function(ee, Pe, Ne) {
        const Me = Le.findIndex((Me => {
          let [qe, ye, Ye] = Me;
          return qe === ee && ye === Pe && Ye === Ne
        }));
        return Me < 0 ? 0 : 1 << Me
      }(Pe[0], Pe[1], Pe[2]) : 0;
      return "maker" === ee ? {
        kind: ee,
        faces: Ne
      } : "user" === ee ? {
        kind: ee,
        faces: me & ~Ne
      } : {
        kind: ee,
        faces: me
      }
    }

    function ue(ee) {
      return "pipe" === ee || "tank" === ee || "maker" === ee
    }

    function He(ee, Pe, Ne) {
      return 0 !== (ee.faces & 1 << Ne) && 0 !== (Pe.faces & 1 << (1 ^ Ne)) && (ue(ee.kind) || ue(Pe.kind))
    }
    const Xe = (ee, Pe, Ne, Me) => ({
        input: ee,
        inputAmount: Me,
        output: Pe,
        outputAmount: Ne
      }),
      de = {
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
          recipes: [Xe("Uranium Grit", "Uranium Pellet", 1, 12), Xe("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [Xe("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: xe,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function Ve(ee, Pe) {
      return 1e3 * (null !== Pe && void 0 !== Pe ? Pe : 0) / ee.opMs
    }

    function Fe(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Ne = Ve(de["Coolant Mixer"], xe) * Pe;
      return ee <= 0 ? 0 : Math.ceil(ee / Ne - 1e-9)
    }
    const Se = "baf2Water",
      Ze = "baf2WaterRequest"
  },
  45379: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ee,
      g: () => Te
    });
    var Me = Ne(9736),
      qe = Ne(9776);
    const ye = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var Ye = Ne(9792),
      te = Ne(45249),
      le = Ne(9787);
    const se = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function Qe(ee) {
      let [Pe, Ne] = ee;
      return [-Ne, Pe]
    }

    function xe(ee, Pe) {
      return ee[0] === Pe[0] && ee[1] === Pe[1]
    }

    function Re(ee, Pe) {
      return ee[0] * Pe[0] + ee[1] * Pe[1] === 0
    }
    const Le = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var me = Ne(9812);

    function he(ee, Pe, Ne, Me, qe) {
      return Pe < me.o || Pe >= me.o + me.q || Math.floor(ee / me.y) === Math.floor(Me / me.y) && Math.floor(Ne / me.y) === Math.floor(qe / me.y)
    }
    const ue = "Splitter",
      He = "Sorting Gate",
      Xe = new Set(me.K),
      de = new Set([...me.K, "Belt Loader", "Fast Loader", He]),
      Ve = new Set(me.u),
      Fe = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function Se(ee) {
      var Pe, Ne;
      return null !== (Pe = null === (Ne = Me.e[ee]) || void 0 === Ne ? void 0 : Ne.meta.rootName) && void 0 !== Pe ? Pe : ""
    }

    function Ze(ee) {
      return Se(ee) === me.i && (0, me.T)(Me.e[ee].name)
    }
    var je = Ne(9778),
      Ke = Ne(9802);
    const ze = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function We(ee) {
      var Pe, Ne;
      const qe = null === (Pe = Me.e[ee]) || void 0 === Pe ? void 0 : Pe.meta;
      return (null === qe || void 0 === qe ? void 0 : qe.rootName) !== Ke.l ? null : {
        rot: null !== (Ne = qe.rot) && void 0 !== Ne ? Ne : 1,
        half: (0, Ke.h)(qe.rootName, qe.metaStr)
      }
    }

    function ke(ee, Pe, Ne, Me) {
      return We(ee(Pe, Ne, Me))
    }

    function De(ee, Pe) {
      return null !== Pe ? (0, Ke.e)(Ke.l, ee, Pe) : 1 === ee ? Ke.l : `${Ke.l}|meta|rot${ee}`
    }

    function Je(ee, Pe, Ne, Me, qe) {
      let {
        rot: ye,
        half: Ye
      } = qe;
      const [te, le] = (0, Ke.k)(ye, Ye), se = ke(ee, Pe + te, Ne, Me + le);
      return null !== se && se.rot === ye && se.half === Ke.m[Ye]
    }
    var ve = Ne(9855);
    var pe = Ne(45387),
      Ae = Ne(6263);

    function ne(ee) {
      const Pe = Me.e[ee];
      if (void 0 === Pe || 0 === ee) return null;
      const {
        rootName: Ne,
        rot: qe,
        open: ye,
        metaStr: Ye
      } = Pe.meta;
      return "door" !== Me.e[Ne].model || Ne.startsWith("_") || null === qe || null === ye ? null : {
        root: Ne,
        rot: qe,
        open: ye,
        hingeRight: (0, Ae.l)(Ye)
      }
    }

    function Ue(ee) {
      let {
        root: Pe,
        rot: Ne,
        open: qe,
        hingeRight: ye
      } = ee;
      return ye ? (0, Me.h)((0, Ae.q)(Pe, Ne, qe)) : 1 !== Ne || qe ? (0, Me.h)(`${Pe}|meta|rot${Ne}|${qe?"open":"closed"}`) : (0, Me.h)(Pe)
    }
    const we = [new class {
      constructor() {
        this.reshapeOffsets = Le
      }
      handles(ee) {
        var Pe;
        return "Stairs" === (null === (Pe = Me.e[ee]) || void 0 === Pe ? void 0 : Pe.model)
      }
      affects(ee) {
        return this.handles(ee)
      }
      shape(ee, Pe, Ne, qe, ye) {
        const Ye = this.stairsOf(ye),
          te = this.cornerAt(ee, Pe, Ne, qe, Ye),
          se = Ye.half === le.d.top ? "top" : "bot";
        return (0, Me.h)(`${Me.e[ye].meta.rootName}|meta|rot${Ye.rot}|${se}${null===te?"":`|${te}`}`)
      }
      stairsOf(ee) {
        const {
          rot: Pe,
          halfblockPlacement: Ne
        } = Me.e[ee].meta;
        return {
          rot: Pe,
          half: Ne
        }
      }
      stairsAt(ee, Pe, Ne, Me) {
        const qe = ee(Pe, Ne, Me);
        return this.handles(qe) ? this.stairsOf(qe) : null
      }
      cornerAt(ee, Pe, Ne, Me, qe) {
        let {
          rot: ye,
          half: Ye
        } = qe;
        const te = se[ye],
          le = qe => {
            let [te, le] = qe;
            const se = this.stairsAt(ee, Pe + te, Ne, Me + le);
            return null !== se && se.rot === ye && se.half === Ye
          },
          Le = this.stairsAt(ee, Pe + te[0], Ne, Me + te[1]);
        if (null !== Le && Le.half === Ye) {
          const ee = se[Le.rot];
          if (Re(te, ee) && !le([-ee[0], -ee[1]])) return xe(ee, Qe(te)) ? "outerLeft" : "outerRight"
        }
        const me = this.stairsAt(ee, Pe - te[0], Ne, Me - te[1]);
        if (null !== me && me.half === Ye) {
          const ee = se[me.rot];
          if (Re(te, ee) && !le(ee)) return xe(ee, Qe(te)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = ye, this.rootIds = new Set(qe.g.map((ee => (0, Me.h)(ee))))
      }
      handles(ee) {
        var Pe;
        const Ne = null === (Pe = Me.e[ee]) || void 0 === Pe ? void 0 : Pe.meta;
        return void 0 !== Ne && this.rootIds.has(Ne.rootId)
      }
      affects(ee) {
        return this.handles(ee)
      }
      placedBy(ee) {
        return Me.e[ee].meta.rootName === qe.o ? null : qe.o
      }
      shape(ee, Pe, Ne, ye, Ye) {
        const {
          rootId: te,
          rootName: le,
          rot: se
        } = Me.e[Ye].meta;
        let Qe = 0;
        return qe.u[se].forEach(((qe, Ye) => {
          var le;
          let [xe, Re, Le] = qe;
          const me = null === (le = Me.e[ee(Pe + xe, Ne + Re, ye + Le)]) || void 0 === le ? void 0 : le.meta;
          (null === me || void 0 === me ? void 0 : me.rootId) === te && me.rot === se && (Qe |= 1 << Ye)
        })), (0, Me.h)((0, qe.f)(le, se, Qe))
      }
    }, ...Ye.d.map((ee => new te.d(ee))), new class {
      constructor() {
        this.reshapeOffsets = Fe
      }
      handles(ee) {
        const Pe = Se(ee);
        return Xe.has(Pe) || Pe === me.i
      }
      affects(ee) {
        const Pe = Se(ee);
        return de.has(Pe) || Ve.has(Pe) || Pe === ue || Pe === me.i || void 0 !== me.c[Pe]
      }
      shape(ee, Pe, Ne, qe, ye, Ye) {
        const {
          rootName: te,
          rot: le
        } = Me.e[ye].meta;
        return te === me.i ? Ye ? ye : function(ee, Pe, Ne, qe, ye) {
          const [Ye, te] = me.f[ye - 1];
          for (let le = 1; le <= me.H; le++) {
            const [se, Qe] = [Pe - Ye * le, qe - te * le], xe = ee(se, Ne, Qe);
            if (Se(xe) === me.i && Me.e[xe].meta.rot === ye && he(Pe, Ne, qe, se, Qe)) return (0, Me.h)((0, me.ab)(ye, !Ze(xe)))
          }
          return (0, Me.h)((0, me.ab)(ye, !1))
        }(ee, Pe, Ne, qe, le) : (0, Me.h)((0, me.O)(te, le, function(ee, Pe, Ne, qe, ye) {
          const [Ye, te] = me.f[ye - 1], le = (ye, Ye) => function(ee, Pe, Ne) {
            var qe;
            const ye = null === (qe = Me.e[ee]) || void 0 === qe ? void 0 : qe.meta;
            if (!ye) return !1;
            const Ye = ye.rootName,
              te = de.has(Ye) || Ze(ee);
            if (!te && !Ve.has(Ye) && Ye !== ue) return !1;
            const [le, se] = me.f[ye.rot - 1];
            if (te && le === -Pe && se === -Ne) return !0;
            if (Ve.has(Ye)) return le === Pe && se === Ne;
            const Qe = Me.e[ee].name;
            return (Ye === ue ? (0, me.Y)(Qe, le, se) : Ye === He ? [(0, me.P)(Qe, le, se)] : []).some((ee => {
              let [Me, qe] = ee;
              return Me === -Pe && qe === -Ne
            }))
          }(ee(Pe + ye, Ne, qe + Ye), ye, Ye), se = ee(Pe - Ye, Ne, qe - te), Qe = Se(se) === ue && Me.e[se].meta.rot === ye, xe = 1 === me.c[Se(ee(Pe, Ne - 1, qe))] || -1 === me.c[Se(ee(Pe, Ne + 1, qe))];
          if (xe || Qe || le(-Ye, -te)) return null;
          const Re = le(-te, Ye),
            Le = le(te, -Ye);
          if (Re === Le) return null;
          return Re ? "turnLeft" : "turnRight"
        }(ee, Pe, Ne, qe, le)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = ze, this.rootId = (0, Me.h)(Ke.l)
      }
      handles(ee) {
        var Pe;
        return (null === (Pe = Me.e[ee]) || void 0 === Pe ? void 0 : Pe.meta.rootId) === this.rootId
      }
      affects(ee) {
        return this.handles(ee)
      }
      shape(ee, Pe, Ne, qe, ye, Ye, te) {
        const le = We(ye);
        return Ye ? (0, Me.h)(De(le.rot, this.reshapedHalf(ee, Pe, Ne, qe, le))) : (0, Me.h)(De(le.rot, te ? null : this.placedHalf(ee, Pe, Ne, qe, le.rot)))
      }
      placedHalf(ee, Pe, Ne, Me, qe) {
        const [ye, Ye] = je.d[qe];
        for (const [te, le] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const se = Pe + le * ye,
            Qe = Me + le * Ye,
            xe = ke(ee, se, Ne, Qe);
          if (null !== xe && xe.rot === qe && (null === xe.half || !Je(ee, se, Ne, Qe, xe))) return te
        }
        return null
      }
      reshapedHalf(ee, Pe, Ne, Me, qe) {
        if (null !== qe.half && Je(ee, Pe, Ne, Me, qe)) return qe.half;
        for (const ye of ["right", "left"]) {
          const [Ye, te] = (0, Ke.k)(qe.rot, ye), le = ke(ee, Pe + Ye, Ne, Me + te);
          if (null !== le && le.rot === qe.rot && le.half === Ke.m[ye]) return ye
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(ee) {
        var Pe;
        const Ne = null === (Pe = Me.e[ee]) || void 0 === Pe ? void 0 : Pe.meta;
        return void 0 !== Ne && (0, ve.d)(Ne.rootName, Me.e)
      }
      affects() {
        return !1
      }
      shape(ee, Pe, Ne, qe, ye, Ye, te) {
        if (Ye) return ye;
        const {
          rootId: le,
          rootName: se
        } = Me.e[ye].meta;
        return te ? (0, Me.h)((0, ve.e)(se)) : le
      }
    }, new pe.e, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(ee) {
        return null !== ne(ee)
      }
      affects() {
        return !1
      }
      shape(ee, Pe, Ne, Me, qe, ye, Ye) {
        const te = ne(qe);
        if (ye || null === te) return qe;
        const [le, se] = je.d[te.rot], Qe = ne(ee(Pe + le, Ne, Me + se)), xe = !Ye && null !== Qe && Qe.root === te.root && Qe.rot === te.rot && !Qe.hingeRight;
        return Ue({
          ...te,
          hingeRight: xe
        })
      }
    }];

    function Ee(ee, Pe, Ne, Me, qe) {
      let ye = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ye = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const te of we)
        if (te.handles(qe)) return te.shape(ee, Pe, Ne, Me, qe, ye, Ye);
      return qe
    }

    function Te(ee) {
      for (const Me of we) {
        var Pe, Ne;
        if (Me.handles(ee)) return null !== (Pe = null === (Ne = Me.placedBy) || void 0 === Ne ? void 0 : Ne.call(Me, ee)) && void 0 !== Pe ? Pe : null
      }
      return null
    }
  },
  45387: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ke,
      g: () => Ve,
      h: () => de
    });
    var Me = Ne(9736),
      qe = Ne(9764),
      ye = Ne(9827),
      Ye = Ne(45392),
      te = Ne(9812);
    const le = (0, Ye.I)("pipe"),
      se = (0, Ye.I)("tank"),
      Qe = (0, Ye.I)("port"),
      xe = "Reactor Port";

    function Re(ee, Pe, Ne) {
      const Me = new Set([ye.g, ye.e, xe, ...Pe, ...Ne, ...ee ? [Ye.i] : []]);
      return {
        makers: new Set(Pe),
        roots: Me
      }
    }
    const Le = {
        water: Re(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Ye.d]),
        cryo: Re(!1, [Ye.d], [])
      },
      me = new Set([...Le.water.roots, ...Le.cryo.roots]),
      he = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      ue = qe.f.map((ee => he[ee])),
      He = ue.map((ee => {
        let [Pe, Ne, Me] = ee;
        return Ye.s.findIndex((ee => {
          let [qe, ye, Ye] = ee;
          return qe === Pe && ye === Ne && Ye === Me
        }))
      }));

    function Xe(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const Ne = Me.e[ee],
        qe = null === Ne || void 0 === Ne ? void 0 : Ne.meta.rootName,
        Re = Le[Pe];
      if (!qe || !Re.roots.has(qe)) return null;
      if ((0, ye.o)(qe)) return (0, Ye.G)(Ne.name) === Pe ? le : null;
      if (qe === Ye.i) return se;
      if (qe === xe) return Ne.name.endsWith("|Water") ? Qe : null;
      const [me, he] = te.f[(Ne.meta.rot || 1) - 1];
      return (0, Ye.I)(Re.makers.has(qe) ? "maker" : "user", [-me, 0, -he])
    }

    function de(ee, Pe, Ne, qe) {
      let ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: te
      } = Le[ye];
      return ue.some(((se, Qe) => {
        var xe, Re;
        let [Le, me, he] = se;
        const ue = ee(Pe + Le, Ne + me, qe + he),
          de = Xe(ue, ye);
        return null !== de && te.has(null !== (xe = null === (Re = Me.e[ue]) || void 0 === Re ? void 0 : Re.meta.rootName) && void 0 !== xe ? xe : "") && !(0, Ye.L)(le, de, He[Qe])
      }))
    }

    function Ve(ee) {
      const Pe = Me.e[ee];
      return Pe ? (0, Ye.G)(Pe.name) : null
    }
    let Fe = null;

    function Se(ee) {
      if (!Fe) {
        Fe = new Map;
        for (const ee of ["water", "cryo"])
          for (let Pe = 0; Pe < 64; Pe++)
            for (const Ne of [!1, !0]) Fe.set((0, ye.q)(ee, Pe, Ne), {
              dR: ee,
              mask: Pe,
              full: Ne
            })
      }
      return Fe.get(ee)
    }
    const Ze = new Map(Array.from({
      length: ye.k + 1
    }, ((ee, Pe) => [(0, ye.r)(Pe), Pe])));

    function je(ee, Pe, Ne, qe, ye, Ye) {
      return ue.some(((te, le) => {
        var se, Qe, xe;
        let [Re, Le, me] = te;
        if (0 === (Ye >> le & 1)) return !1;
        const he = null !== (se = null === (Qe = Me.e[ee(Pe + Re, Ne + Le, qe + me)]) || void 0 === Qe ? void 0 : Qe.name) && void 0 !== se ? se : "",
          ue = Se(he);
        return ue ? ue.dR === ye && ue.full : (null !== (xe = function(ee) {
          var Pe;
          return null !== (Pe = Ze.get(ee)) && void 0 !== Pe ? Pe : null
        }(he)) && void 0 !== xe ? xe : 0) > 0
      }))
    }
    class Ke {
      constructor() {
        this.reshapeOffsets = ue
      }
      handles(ee) {
        return null !== Ve(ee)
      }
      affects(ee) {
        var Pe, Ne;
        return me.has(null !== (Pe = null === (Ne = Me.e[ee]) || void 0 === Ne ? void 0 : Ne.meta.rootName) && void 0 !== Pe ? Pe : "")
      }
      placedBy(ee) {
        var Pe;
        return (null === (Pe = Me.e[ee]) || void 0 === Pe ? void 0 : Pe.meta.rootName) === ye.e ? ye.g : null
      }
      shape(ee, Pe, Ne, qe, te, se) {
        var Qe, xe, Re;
        const Le = null !== (Qe = null === (xe = Me.e[te]) || void 0 === xe ? void 0 : xe.name) && void 0 !== Qe ? Qe : "",
          me = se || Le !== ye.g ? null !== (Re = (0, Ye.G)(Le)) && void 0 !== Re ? Re : "water" : function(ee, Pe, Ne, Me) {
            return ue.some(((qe, ye) => {
              let [te, se, Qe] = qe;
              const xe = Xe(ee(Pe + te, Ne + se, Me + Qe), "cryo");
              return null !== xe && "port" !== xe.kind && (0, Ye.L)(le, xe, He[ye])
            })) ? "cryo" : "water"
          }(ee, Pe, Ne, qe),
          he = function(ee, Pe, Ne, Me) {
            let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              ye = 0;
            return ue.forEach(((te, se) => {
              let [Qe, xe, Re] = te;
              const Le = Xe(ee(Pe + Qe, Ne + xe, Me + Re), qe);
              Le && (0, Ye.L)(le, Le, He[se]) && (ye |= 1 << se)
            })), ye
          }(ee, Pe, Ne, qe, me),
          de = se ? function(ee) {
            var Pe;
            return !0 === (null === (Pe = Se(ee)) || void 0 === Pe ? void 0 : Pe.full)
          }(Le) : je(ee, Pe, Ne, qe, me, he);
        return (0, Me.h)((0, ye.q)(me, he, de))
      }
    }
  },
  45191: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me,
      c: () => ye
    });
    const Me = ["Chest", "Loot Chest", "Moonstone Chest"],
      qe = [{
        name: "Workbench",
        exactMatch: !0
      }, {
        name: "Furnace",
        exactMatch: !0
      }, {
        name: "Artisan Bench",
        exactMatch: !0
      }, {
        name: "Potion Table",
        exactMatch: !0
      }, {
        name: "Salvaging Table",
        exactMatch: !0
      }, {
        name: "Enchanting Table",
        exactMatch: !1
      }];

    function ye(ee) {
      return qe.find((Pe => Pe.exactMatch ? ee === Pe.name : ee.includes(Pe.name)))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);