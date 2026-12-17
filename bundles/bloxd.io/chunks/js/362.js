export const id = 362;
export const ids = [362];
export const modules = {
  45863: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => uU,
      e: () => nU,
      i: () => wU,
      l: () => FU,
      o: () => pU,
      s: () => KU,
      u: () => TU
    });
    const nU = 1.001,
      FU = .501,
      OU = .025,
      pU = .75,
      KU = .375,
      TU = 1 - (1 - pU) / (1 - KU);
    const wU = .08,
      qU = 4;

    function uU() {
      const UU = FU,
        jU = OU,
        eU = UU - jU / 2,
        nU = (2 * UU - 2 * jU) / (2 * qU - 1),
        pU = [];
      for (const FU of [-eU, eU])
        for (const OU of [-eU, eU])
          for (let eU = 0; eU < qU; eU++) {
            const KU = -UU + jU + nU * (2 * eU + .5);
            pU.push([nU, jU, jU, KU, FU, OU]), pU.push([jU, nU, jU, FU, KU, OU]), pU.push([jU, jU, nU, FU, OU, KU])
          }
      for (const FU of [-eU, eU])
        for (const UU of [-eU, eU])
          for (const nU of [-eU, eU]) pU.push([jU, jU, jU, FU, UU, nU]);
      return pU
    }
  },
  45903: (UU, jU, eU) => {
    eU.d(jU, {
      C: () => LU,
      D: () => DU,
      G: () => HU,
      J: () => AU,
      L: () => WU,
      P: () => zU,
      R: () => FU,
      b: () => qU,
      c: () => TU,
      f: () => tU,
      j: () => wU,
      l: () => KU,
      p: () => pU,
      t: () => OU,
      x: () => lU,
      y: () => RU
    });
    var nU = eU(10025);

    function FU(UU) {
      return Math.floor(UU).toLocaleString("en-US")
    }
    const OU = 2e3,
      pU = .005,
      KU = .001,
      TU = 2,
      wU = "Fluid Tank",
      qU = "Coolant Mixer",
      uU = 144;

    function AU(UU) {
      const jU = UU.split("|")[0];
      return (0, nU.l)(jU) ? jU === nU.d ? "cryo" : "water" : null
    }
    const lU = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      JU = 63;

    function WU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const eU = jU ? function(UU, jU, eU) {
        const nU = lU.findIndex((nU => {
          let [FU, OU, pU] = nU;
          return FU === UU && OU === jU && pU === eU
        }));
        return nU < 0 ? 0 : 1 << nU
      }(jU[0], jU[1], jU[2]) : 0;
      return "maker" === UU ? {
        kind: UU,
        faces: eU
      } : "user" === UU ? {
        kind: UU,
        faces: JU & ~eU
      } : {
        kind: UU,
        faces: JU
      }
    }

    function aU(UU) {
      return "pipe" === UU || "tank" === UU || "maker" === UU
    }

    function zU(UU, jU, eU) {
      return 0 !== (UU.faces & 1 << eU) && 0 !== (jU.faces & 1 << (1 ^ eU)) && (aU(UU.kind) || aU(jU.kind))
    }
    const fU = (UU, jU, eU, nU) => ({
        input: UU,
        inputAmount: nU,
        output: jU,
        outputAmount: eU
      }),
      tU = {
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
          recipes: [fU("Uranium Grit", "Uranium Pellet", 1, 12), fU("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [fU("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: uU,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function HU(UU, jU) {
      return 1e3 * (null !== jU && void 0 !== jU ? jU : 0) / UU.opMs
    }

    function DU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const eU = HU(tU["Coolant Mixer"], uU) * jU;
      return UU <= 0 ? 0 : Math.ceil(UU / eU - 1e-9)
    }
    const RU = "baf2Water",
      LU = "baf2WaterRequest"
  },
  45894: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => VU,
      h: () => yU
    });
    var nU = eU(9945),
      FU = eU(9975);
    const OU = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var pU = eU(9993),
      KU = eU(45735),
      TU = eU(9986);
    const wU = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function qU(UU) {
      let [jU, eU] = UU;
      return [-eU, jU]
    }

    function uU(UU, jU) {
      return UU[0] === jU[0] && UU[1] === jU[1]
    }

    function AU(UU, jU) {
      return UU[0] * jU[0] + UU[1] * jU[1] === 0
    }
    const lU = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var JU = eU(10016);

    function WU(UU, jU, eU, nU, FU) {
      return jU < JU.k || jU >= JU.k + JU.o || Math.floor(UU / JU.s) === Math.floor(nU / JU.s) && Math.floor(eU / JU.s) === Math.floor(FU / JU.s)
    }
    const aU = "Splitter",
      zU = "Sorting Gate",
      fU = new Set(JU.F),
      tU = new Set([...JU.F, "Belt Loader", "Fast Loader", zU]),
      HU = new Set(JU.r),
      DU = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function RU(UU) {
      var jU, eU;
      return null !== (jU = null === (eU = nU.j[UU]) || void 0 === eU ? void 0 : eU.meta.rootName) && void 0 !== jU ? jU : ""
    }

    function LU(UU) {
      return RU(UU) === JU.f && (0, JU.S)(nU.j[UU].name)
    }
    var SU = eU(9983),
      cU = eU(10007);
    const NU = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function XU(UU) {
      var jU, eU;
      const FU = null === (jU = nU.j[UU]) || void 0 === jU ? void 0 : jU.meta;
      return (null === FU || void 0 === FU ? void 0 : FU.rootName) !== cU.o ? null : {
        rot: null !== (eU = FU.rot) && void 0 !== eU ? eU : 1,
        half: (0, cU.h)(FU.rootName, FU.metaStr)
      }
    }

    function oU(UU, jU, eU, nU) {
      return XU(UU(jU, eU, nU))
    }

    function EU(UU, jU) {
      return null !== jU ? (0, cU.d)(cU.o, UU, jU) : 1 === UU ? cU.o : `${cU.o}|meta|rot${UU}`
    }

    function BU(UU, jU, eU, nU, FU) {
      let {
        rot: OU,
        half: pU
      } = FU;
      const [KU, TU] = (0, cU.n)(OU, pU), wU = oU(UU, jU + KU, eU, nU + TU);
      return null !== wU && wU.rot === OU && wU.half === cU.s[pU]
    }
    var ZU = eU(10055);
    var rU = eU(45899),
      YU = eU(6329);

    function IU(UU) {
      const jU = nU.j[UU];
      if (void 0 === jU || 0 === UU) return null;
      const {
        rootName: eU,
        rot: FU,
        open: OU,
        metaStr: pU
      } = jU.meta;
      return "door" !== nU.j[eU].model || eU.startsWith("_") || null === FU || null === OU ? null : {
        root: eU,
        rot: FU,
        open: OU,
        hingeRight: (0, YU.g)(pU)
      }
    }

    function GU(UU) {
      let {
        root: jU,
        rot: eU,
        open: FU,
        hingeRight: OU
      } = UU;
      return OU ? (0, nU.m)((0, YU.k)(jU, eU, FU)) : 1 !== eU || FU ? (0, nU.m)(`${jU}|meta|rot${eU}|${FU?"open":"closed"}`) : (0, nU.m)(jU)
    }
    const hU = [new class {
      constructor() {
        this.reshapeOffsets = lU
      }
      handles(UU) {
        var jU;
        return "Stairs" === (null === (jU = nU.j[UU]) || void 0 === jU ? void 0 : jU.model)
      }
      affects(UU) {
        return this.handles(UU)
      }
      shape(UU, jU, eU, FU, OU) {
        const pU = this.stairsOf(OU),
          KU = this.cornerAt(UU, jU, eU, FU, pU),
          wU = pU.half === TU.e.top ? "top" : "bot";
        return (0, nU.m)(`${nU.j[OU].meta.rootName}|meta|rot${pU.rot}|${wU}${null===KU?"":`|${KU}`}`)
      }
      stairsOf(UU) {
        const {
          rot: jU,
          halfblockPlacement: eU
        } = nU.j[UU].meta;
        return {
          rot: jU,
          half: eU
        }
      }
      stairsAt(UU, jU, eU, nU) {
        const FU = UU(jU, eU, nU);
        return this.handles(FU) ? this.stairsOf(FU) : null
      }
      cornerAt(UU, jU, eU, nU, FU) {
        let {
          rot: OU,
          half: pU
        } = FU;
        const KU = wU[OU],
          TU = FU => {
            let [KU, TU] = FU;
            const wU = this.stairsAt(UU, jU + KU, eU, nU + TU);
            return null !== wU && wU.rot === OU && wU.half === pU
          },
          lU = this.stairsAt(UU, jU + KU[0], eU, nU + KU[1]);
        if (null !== lU && lU.half === pU) {
          const UU = wU[lU.rot];
          if (AU(KU, UU) && !TU([-UU[0], -UU[1]])) return uU(UU, qU(KU)) ? "outerLeft" : "outerRight"
        }
        const JU = this.stairsAt(UU, jU - KU[0], eU, nU - KU[1]);
        if (null !== JU && JU.half === pU) {
          const UU = wU[JU.rot];
          if (AU(KU, UU) && !TU(UU)) return uU(UU, qU(KU)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = OU, this.rootIds = new Set(FU.g.map((UU => (0, nU.m)(UU))))
      }
      handles(UU) {
        var jU;
        const eU = null === (jU = nU.j[UU]) || void 0 === jU ? void 0 : jU.meta;
        return void 0 !== eU && this.rootIds.has(eU.rootId)
      }
      affects(UU) {
        return this.handles(UU)
      }
      placedBy(UU) {
        return nU.j[UU].meta.rootName === FU.k ? null : FU.k
      }
      shape(UU, jU, eU, OU, pU) {
        const {
          rootId: KU,
          rootName: TU,
          rot: wU
        } = nU.j[pU].meta;
        let qU = 0;
        return FU.q[wU].forEach(((FU, pU) => {
          var TU;
          let [uU, AU, lU] = FU;
          const JU = null === (TU = nU.j[UU(jU + uU, eU + AU, OU + lU)]) || void 0 === TU ? void 0 : TU.meta;
          (null === JU || void 0 === JU ? void 0 : JU.rootId) === KU && JU.rot === wU && (qU |= 1 << pU)
        })), (0, nU.m)((0, FU.c)(TU, wU, qU))
      }
    }, ...pU.e.map((UU => new KU.d(UU))), new class {
      constructor() {
        this.reshapeOffsets = DU
      }
      handles(UU) {
        const jU = RU(UU);
        return fU.has(jU) || jU === JU.f
      }
      affects(UU) {
        const jU = RU(UU);
        return tU.has(jU) || HU.has(jU) || jU === aU || jU === JU.f || void 0 !== JU.c[jU]
      }
      shape(UU, jU, eU, FU, OU, pU) {
        const {
          rootName: KU,
          rot: TU
        } = nU.j[OU].meta;
        return KU === JU.f ? pU ? OU : function(UU, jU, eU, FU, OU) {
          const [pU, KU] = JU.d[OU - 1];
          for (let TU = 1; TU <= JU.B; TU++) {
            const [wU, qU] = [jU - pU * TU, FU - KU * TU], uU = UU(wU, eU, qU);
            if (RU(uU) === JU.f && nU.j[uU].meta.rot === OU && WU(jU, eU, FU, wU, qU)) return (0, nU.m)((0, JU.Z)(OU, !LU(uU)))
          }
          return (0, nU.m)((0, JU.Z)(OU, !1))
        }(UU, jU, eU, FU, TU) : (0, nU.m)((0, JU.I)(KU, TU, function(UU, jU, eU, FU, OU) {
          const [pU, KU] = JU.d[OU - 1], TU = (OU, pU) => function(UU, jU, eU) {
            var FU;
            const OU = null === (FU = nU.j[UU]) || void 0 === FU ? void 0 : FU.meta;
            if (!OU) return !1;
            const pU = OU.rootName,
              KU = tU.has(pU) || LU(UU);
            if (!KU && !HU.has(pU) && pU !== aU) return !1;
            const [TU, wU] = JU.d[OU.rot - 1];
            if (KU && TU === -jU && wU === -eU) return !0;
            if (HU.has(pU)) return TU === jU && wU === eU;
            const qU = nU.j[UU].name;
            return (pU === aU ? (0, JU.V)(qU, TU, wU) : pU === zU ? [(0, JU.M)(qU, TU, wU)] : []).some((UU => {
              let [nU, FU] = UU;
              return nU === -jU && FU === -eU
            }))
          }(UU(jU + OU, eU, FU + pU), OU, pU), wU = UU(jU - pU, eU, FU - KU), qU = RU(wU) === aU && nU.j[wU].meta.rot === OU, uU = 1 === JU.c[RU(UU(jU, eU - 1, FU))] || -1 === JU.c[RU(UU(jU, eU + 1, FU))];
          if (uU || qU || TU(-pU, -KU)) return null;
          const AU = TU(-KU, pU),
            lU = TU(KU, -pU);
          if (AU === lU) return null;
          return AU ? "turnLeft" : "turnRight"
        }(UU, jU, eU, FU, TU)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = NU, this.rootId = (0, nU.m)(cU.o)
      }
      handles(UU) {
        var jU;
        return (null === (jU = nU.j[UU]) || void 0 === jU ? void 0 : jU.meta.rootId) === this.rootId
      }
      affects(UU) {
        return this.handles(UU)
      }
      shape(UU, jU, eU, FU, OU, pU, KU) {
        const TU = XU(OU);
        return pU ? (0, nU.m)(EU(TU.rot, this.reshapedHalf(UU, jU, eU, FU, TU))) : (0, nU.m)(EU(TU.rot, KU ? null : this.placedHalf(UU, jU, eU, FU, TU.rot)))
      }
      placedHalf(UU, jU, eU, nU, FU) {
        const [OU, pU] = SU.d[FU];
        for (const [KU, TU] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const wU = jU + TU * OU,
            qU = nU + TU * pU,
            uU = oU(UU, wU, eU, qU);
          if (null !== uU && uU.rot === FU && (null === uU.half || !BU(UU, wU, eU, qU, uU))) return KU
        }
        return null
      }
      reshapedHalf(UU, jU, eU, nU, FU) {
        if (null !== FU.half && BU(UU, jU, eU, nU, FU)) return FU.half;
        for (const OU of ["right", "left"]) {
          const [pU, KU] = (0, cU.n)(FU.rot, OU), TU = oU(UU, jU + pU, eU, nU + KU);
          if (null !== TU && TU.rot === FU.rot && TU.half === cU.s[OU]) return OU
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(UU) {
        var jU;
        const eU = null === (jU = nU.j[UU]) || void 0 === jU ? void 0 : jU.meta;
        return void 0 !== eU && (0, ZU.e)(eU.rootName, nU.j)
      }
      affects() {
        return !1
      }
      shape(UU, jU, eU, FU, OU, pU, KU) {
        if (pU) return OU;
        const {
          rootId: TU,
          rootName: wU
        } = nU.j[OU].meta;
        return KU ? (0, nU.m)((0, ZU.g)(wU)) : TU
      }
    }, new rU.e, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(UU) {
        return null !== IU(UU)
      }
      affects() {
        return !1
      }
      shape(UU, jU, eU, nU, FU, OU, pU) {
        const KU = IU(FU);
        if (OU || null === KU) return FU;
        const [TU, wU] = SU.d[KU.rot], qU = IU(UU(jU + TU, eU, nU + wU)), uU = !pU && null !== qU && qU.root === KU.root && qU.rot === KU.rot && !qU.hingeRight;
        return GU({
          ...KU,
          hingeRight: uU
        })
      }
    }];

    function VU(UU, jU, eU, nU, FU) {
      let OU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const KU of hU)
        if (KU.handles(FU)) return KU.shape(UU, jU, eU, nU, FU, OU, pU);
      return FU
    }

    function yU(UU) {
      for (const nU of hU) {
        var jU, eU;
        if (nU.handles(UU)) return null !== (jU = null === (eU = nU.placedBy) || void 0 === eU ? void 0 : eU.call(nU, UU)) && void 0 !== jU ? jU : null
      }
      return null
    }
  },
  45899: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => cU,
      g: () => HU,
      j: () => tU
    });
    var nU = eU(9945),
      FU = eU(9967),
      OU = eU(10025),
      pU = eU(45903),
      KU = eU(10016);
    const TU = (0, pU.L)("pipe"),
      wU = (0, pU.L)("tank"),
      qU = (0, pU.L)("port"),
      uU = "Reactor Port";

    function AU(UU, jU, eU) {
      const nU = new Set([OU.e, OU.d, uU, ...jU, ...eU, ...UU ? [pU.j] : []]);
      return {
        makers: new Set(jU),
        roots: nU
      }
    }
    const lU = {
        water: AU(!0, ["Condenser"], ["Centrifuge", "Synthesizer", pU.b]),
        cryo: AU(!1, [pU.b], [])
      },
      JU = new Set([...lU.water.roots, ...lU.cryo.roots]),
      WU = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      aU = FU.d.map((UU => WU[UU])),
      zU = aU.map((UU => {
        let [jU, eU, nU] = UU;
        return pU.x.findIndex((UU => {
          let [FU, OU, pU] = UU;
          return FU === jU && OU === eU && pU === nU
        }))
      }));

    function fU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const eU = nU.j[UU],
        FU = null === eU || void 0 === eU ? void 0 : eU.meta.rootName,
        AU = lU[jU];
      if (!FU || !AU.roots.has(FU)) return null;
      if ((0, OU.l)(FU)) return (0, pU.J)(eU.name) === jU ? TU : null;
      if (FU === pU.j) return wU;
      if (FU === uU) return eU.name.endsWith("|Water") ? qU : null;
      const [JU, WU] = KU.d[(eU.meta.rot || 1) - 1];
      return (0, pU.L)(AU.makers.has(FU) ? "maker" : "user", [-JU, 0, -WU])
    }

    function tU(UU, jU, eU, FU) {
      let OU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: KU
      } = lU[OU];
      return aU.some(((wU, qU) => {
        var uU, AU;
        let [lU, JU, WU] = wU;
        const aU = UU(jU + lU, eU + JU, FU + WU),
          tU = fU(aU, OU);
        return null !== tU && KU.has(null !== (uU = null === (AU = nU.j[aU]) || void 0 === AU ? void 0 : AU.meta.rootName) && void 0 !== uU ? uU : "") && !(0, pU.P)(TU, tU, zU[qU])
      }))
    }

    function HU(UU) {
      const jU = nU.j[UU];
      return jU ? (0, pU.J)(jU.name) : null
    }
    let DU = null;

    function RU(UU) {
      if (!DU) {
        DU = new Map;
        for (const UU of ["water", "cryo"])
          for (let jU = 0; jU < 64; jU++)
            for (const eU of [!1, !0]) DU.set((0, OU.m)(UU, jU, eU), {
              FA: UU,
              mask: jU,
              full: eU
            })
      }
      return DU.get(UU)
    }
    const LU = new Map(Array.from({
      length: OU.h + 1
    }, ((UU, jU) => [(0, OU.o)(jU), jU])));

    function SU(UU, jU, eU, FU, OU, pU) {
      return aU.some(((KU, TU) => {
        var wU, qU, uU;
        let [AU, lU, JU] = KU;
        if (0 === (pU >> TU & 1)) return !1;
        const WU = null !== (wU = null === (qU = nU.j[UU(jU + AU, eU + lU, FU + JU)]) || void 0 === qU ? void 0 : qU.name) && void 0 !== wU ? wU : "",
          aU = RU(WU);
        return aU ? aU.FA === OU && aU.full : (null !== (uU = function(UU) {
          var jU;
          return null !== (jU = LU.get(UU)) && void 0 !== jU ? jU : null
        }(WU)) && void 0 !== uU ? uU : 0) > 0
      }))
    }
    class cU {
      constructor() {
        this.reshapeOffsets = aU
      }
      handles(UU) {
        return null !== HU(UU)
      }
      affects(UU) {
        var jU, eU;
        return JU.has(null !== (jU = null === (eU = nU.j[UU]) || void 0 === eU ? void 0 : eU.meta.rootName) && void 0 !== jU ? jU : "")
      }
      placedBy(UU) {
        var jU;
        return (null === (jU = nU.j[UU]) || void 0 === jU ? void 0 : jU.meta.rootName) === OU.d ? OU.e : null
      }
      shape(UU, jU, eU, FU, KU, wU) {
        var qU, uU, AU;
        const lU = null !== (qU = null === (uU = nU.j[KU]) || void 0 === uU ? void 0 : uU.name) && void 0 !== qU ? qU : "",
          JU = wU || lU !== OU.e ? null !== (AU = (0, pU.J)(lU)) && void 0 !== AU ? AU : "water" : function(UU, jU, eU, nU) {
            return aU.some(((FU, OU) => {
              let [KU, wU, qU] = FU;
              const uU = fU(UU(jU + KU, eU + wU, nU + qU), "cryo");
              return null !== uU && "port" !== uU.kind && (0, pU.P)(TU, uU, zU[OU])
            })) ? "cryo" : "water"
          }(UU, jU, eU, FU),
          WU = function(UU, jU, eU, nU) {
            let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              OU = 0;
            return aU.forEach(((KU, wU) => {
              let [qU, uU, AU] = KU;
              const lU = fU(UU(jU + qU, eU + uU, nU + AU), FU);
              lU && (0, pU.P)(TU, lU, zU[wU]) && (OU |= 1 << wU)
            })), OU
          }(UU, jU, eU, FU, JU),
          tU = wU ? function(UU) {
            var jU;
            return !0 === (null === (jU = RU(UU)) || void 0 === jU ? void 0 : jU.full)
          }(lU) : SU(UU, jU, eU, FU, JU, WU);
        return (0, nU.m)((0, OU.m)(JU, WU, tU))
      }
    }
  },
  45689: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU,
      f: () => OU
    });
    const nU = ["Chest", "Loot Chest", "Moonstone Chest"],
      FU = [{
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

    function OU(UU) {
      return FU.find((jU => jU.exactMatch ? UU === jU.name : UU.includes(jU.name)))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);