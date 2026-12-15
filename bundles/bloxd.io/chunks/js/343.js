export const id = 343;
export const ids = [343];
export const modules = {
  44311: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => hO,
      f: () => kO,
      j: () => HO,
      m: () => LO,
      p: () => nO,
      t: () => dO,
      x: () => BO
    });
    const kO = 1.001,
      LO = .501,
      zO = .025,
      nO = .75,
      dO = .375,
      BO = 1 - (1 - nO) / (1 - dO);
    const HO = .08,
      QO = 4;

    function hO() {
      const OO = LO,
        yO = zO,
        EO = OO - yO / 2,
        kO = (2 * OO - 2 * yO) / (2 * QO - 1),
        nO = [];
      for (const LO of [-EO, EO])
        for (const zO of [-EO, EO])
          for (let EO = 0; EO < QO; EO++) {
            const dO = -OO + yO + kO * (2 * EO + .5);
            nO.push([kO, yO, yO, dO, LO, zO]), nO.push([yO, kO, yO, LO, dO, zO]), nO.push([yO, yO, kO, LO, zO, dO])
          }
      for (const LO of [-EO, EO])
        for (const OO of [-EO, EO])
          for (const kO of [-EO, EO]) nO.push([yO, yO, yO, LO, OO, kO]);
      return nO
    }
  },
  44351: (OO, yO, EO) => {
    EO.d(yO, {
      B: () => cO,
      E: () => KO,
      G: () => VO,
      I: () => wO,
      J: () => DO,
      L: () => LO,
      c: () => QO,
      f: () => BO,
      h: () => RO,
      j: () => HO,
      l: () => dO,
      m: () => nO,
      o: () => zO,
      p: () => tO,
      t: () => FO,
      x: () => fO
    });
    var kO = EO(12391);

    function LO(OO) {
      return Math.floor(OO).toLocaleString("en-US")
    }
    const zO = 2e3,
      nO = .005,
      dO = .001,
      BO = 2,
      HO = "Fluid Tank",
      QO = "Coolant Mixer",
      hO = 144;

    function VO(OO) {
      const yO = OO.split("|")[0];
      return (0, kO.m)(yO) ? yO === kO.e ? "cryo" : "water" : null
    }
    const tO = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      gO = 63;

    function wO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const EO = yO ? function(OO, yO, EO) {
        const kO = tO.findIndex((kO => {
          let [LO, zO, nO] = kO;
          return LO === OO && zO === yO && nO === EO
        }));
        return kO < 0 ? 0 : 1 << kO
      }(yO[0], yO[1], yO[2]) : 0;
      return "maker" === OO ? {
        kind: OO,
        faces: EO
      } : "user" === OO ? {
        kind: OO,
        faces: gO & ~EO
      } : {
        kind: OO,
        faces: gO
      }
    }

    function bO(OO) {
      return "pipe" === OO || "tank" === OO || "maker" === OO
    }

    function DO(OO, yO, EO) {
      return 0 !== (OO.faces & 1 << EO) && 0 !== (yO.faces & 1 << (1 ^ EO)) && (bO(OO.kind) || bO(yO.kind))
    }
    const UO = (OO, yO, EO, kO) => ({
        input: OO,
        inputAmount: kO,
        output: yO,
        outputAmount: EO
      }),
      RO = {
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
          recipes: [UO("Uranium Grit", "Uranium Pellet", 1, 12), UO("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [UO("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: hO,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function KO(OO, yO) {
      return 1e3 * (null !== yO && void 0 !== yO ? yO : 0) / OO.opMs
    }

    function cO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const EO = KO(RO["Coolant Mixer"], hO) * yO;
      return OO <= 0 ? 0 : Math.ceil(OO / EO - 1e-9)
    }
    const FO = "baf2Water",
      fO = "baf2WaterRequest"
  },
  44338: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => qO,
      g: () => xO
    });
    var kO = EO(12305),
      LO = EO(12325);
    const zO = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var nO = EO(12343),
      dO = EO(44172),
      BO = EO(12338);
    const HO = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function QO(OO) {
      let [yO, EO] = OO;
      return [-EO, yO]
    }

    function hO(OO, yO) {
      return OO[0] === yO[0] && OO[1] === yO[1]
    }

    function VO(OO, yO) {
      return OO[0] * yO[0] + OO[1] * yO[1] === 0
    }
    const tO = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var gO = EO(12378);

    function wO(OO, yO, EO, kO, LO) {
      return yO < gO.k || yO >= gO.k + gO.o || Math.floor(OO / gO.v) === Math.floor(kO / gO.v) && Math.floor(EO / gO.v) === Math.floor(LO / gO.v)
    }
    const bO = "Splitter",
      DO = "Sorting Gate",
      UO = new Set(gO.M),
      RO = new Set([...gO.M, "Belt Loader", "Fast Loader", DO]),
      KO = new Set(gO.r),
      cO = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function FO(OO) {
      var yO, EO;
      return null !== (yO = null === (EO = kO.h[OO]) || void 0 === EO ? void 0 : EO.meta.rootName) && void 0 !== yO ? yO : ""
    }

    function fO(OO) {
      return FO(OO) === gO.g && (0, gO.V)(kO.h[OO].name)
    }
    var GO = EO(12331),
      ZO = EO(12359);
    const vO = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function JO(OO) {
      var yO, EO;
      const LO = null === (yO = kO.h[OO]) || void 0 === yO ? void 0 : yO.meta;
      return (null === LO || void 0 === LO ? void 0 : LO.rootName) !== ZO.k ? null : {
        rot: null !== (EO = LO.rot) && void 0 !== EO ? EO : 1,
        half: (0, ZO.f)(LO.rootName, LO.metaStr)
      }
    }

    function pO(OO, yO, EO, kO) {
      return JO(OO(yO, EO, kO))
    }

    function mO(OO, yO) {
      return null !== yO ? (0, ZO.e)(ZO.k, OO, yO) : 1 === OO ? ZO.k : `${ZO.k}|meta|rot${OO}`
    }

    function jO(OO, yO, EO, kO, LO) {
      let {
        rot: zO,
        half: nO
      } = LO;
      const [dO, BO] = (0, ZO.j)(zO, nO), HO = pO(OO, yO + dO, EO, kO + BO);
      return null !== HO && HO.rot === zO && HO.half === ZO.n[nO]
    }
    var sO = EO(12418);
    var oO = EO(44345),
      iO = EO(12363);

    function lO(OO) {
      const yO = kO.h[OO];
      if (void 0 === yO || 0 === OO) return null;
      const {
        rootName: EO,
        rot: LO,
        open: zO,
        metaStr: nO
      } = yO.meta;
      return "door" !== kO.h[EO].model || EO.startsWith("_") || null === LO || null === zO ? null : {
        root: EO,
        rot: LO,
        open: zO,
        hingeRight: (0, iO.f)(nO)
      }
    }

    function TO(OO) {
      let {
        root: yO,
        rot: EO,
        open: LO,
        hingeRight: zO
      } = OO;
      return zO ? (0, kO.j)((0, iO.g)(yO, EO, LO)) : 1 !== EO || LO ? (0, kO.j)(`${yO}|meta|rot${EO}|${LO?"open":"closed"}`) : (0, kO.j)(yO)
    }
    const uO = [new class {
      constructor() {
        this.reshapeOffsets = tO
      }
      handles(OO) {
        var yO;
        return "Stairs" === (null === (yO = kO.h[OO]) || void 0 === yO ? void 0 : yO.model)
      }
      affects(OO) {
        return this.handles(OO)
      }
      shape(OO, yO, EO, LO, zO) {
        const nO = this.stairsOf(zO),
          dO = this.cornerAt(OO, yO, EO, LO, nO),
          HO = nO.half === BO.e.top ? "top" : "bot";
        return (0, kO.j)(`${kO.h[zO].meta.rootName}|meta|rot${nO.rot}|${HO}${null===dO?"":`|${dO}`}`)
      }
      stairsOf(OO) {
        const {
          rot: yO,
          halfblockPlacement: EO
        } = kO.h[OO].meta;
        return {
          rot: yO,
          half: EO
        }
      }
      stairsAt(OO, yO, EO, kO) {
        const LO = OO(yO, EO, kO);
        return this.handles(LO) ? this.stairsOf(LO) : null
      }
      cornerAt(OO, yO, EO, kO, LO) {
        let {
          rot: zO,
          half: nO
        } = LO;
        const dO = HO[zO],
          BO = LO => {
            let [dO, BO] = LO;
            const HO = this.stairsAt(OO, yO + dO, EO, kO + BO);
            return null !== HO && HO.rot === zO && HO.half === nO
          },
          tO = this.stairsAt(OO, yO + dO[0], EO, kO + dO[1]);
        if (null !== tO && tO.half === nO) {
          const OO = HO[tO.rot];
          if (VO(dO, OO) && !BO([-OO[0], -OO[1]])) return hO(OO, QO(dO)) ? "outerLeft" : "outerRight"
        }
        const gO = this.stairsAt(OO, yO - dO[0], EO, kO - dO[1]);
        if (null !== gO && gO.half === nO) {
          const OO = HO[gO.rot];
          if (VO(dO, OO) && !BO(OO)) return hO(OO, QO(dO)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = zO, this.rootIds = new Set(LO.j.map((OO => (0, kO.j)(OO))))
      }
      handles(OO) {
        var yO;
        const EO = null === (yO = kO.h[OO]) || void 0 === yO ? void 0 : yO.meta;
        return void 0 !== EO && this.rootIds.has(EO.rootId)
      }
      affects(OO) {
        return this.handles(OO)
      }
      placedBy(OO) {
        return kO.h[OO].meta.rootName === LO.s ? null : LO.s
      }
      shape(OO, yO, EO, zO, nO) {
        const {
          rootId: dO,
          rootName: BO,
          rot: HO
        } = kO.h[nO].meta;
        let QO = 0;
        return LO.B[HO].forEach(((LO, nO) => {
          var BO;
          let [hO, VO, tO] = LO;
          const gO = null === (BO = kO.h[OO(yO + hO, EO + VO, zO + tO)]) || void 0 === BO ? void 0 : BO.meta;
          (null === gO || void 0 === gO ? void 0 : gO.rootId) === dO && gO.rot === HO && (QO |= 1 << nO)
        })), (0, kO.j)((0, LO.f)(BO, HO, QO))
      }
    }, ...nO.d.map((OO => new dO.c(OO))), new class {
      constructor() {
        this.reshapeOffsets = cO
      }
      handles(OO) {
        const yO = FO(OO);
        return UO.has(yO) || yO === gO.g
      }
      affects(OO) {
        const yO = FO(OO);
        return RO.has(yO) || KO.has(yO) || yO === bO || yO === gO.g || void 0 !== gO.c[yO]
      }
      shape(OO, yO, EO, LO, zO, nO) {
        const {
          rootName: dO,
          rot: BO
        } = kO.h[zO].meta;
        return dO === gO.g ? nO ? zO : function(OO, yO, EO, LO, zO) {
          const [nO, dO] = gO.e[zO - 1];
          for (let BO = 1; BO <= gO.J; BO++) {
            const [HO, QO] = [yO - nO * BO, LO - dO * BO], hO = OO(HO, EO, QO);
            if (FO(hO) === gO.g && kO.h[hO].meta.rot === zO && wO(yO, EO, LO, HO, QO)) return (0, kO.j)((0, gO.ab)(zO, !fO(hO)))
          }
          return (0, kO.j)((0, gO.ab)(zO, !1))
        }(OO, yO, EO, LO, BO) : (0, kO.j)((0, gO.N)(dO, BO, function(OO, yO, EO, LO, zO) {
          const [nO, dO] = gO.e[zO - 1], BO = (zO, nO) => function(OO, yO, EO) {
            var LO;
            const zO = null === (LO = kO.h[OO]) || void 0 === LO ? void 0 : LO.meta;
            if (!zO) return !1;
            const nO = zO.rootName,
              dO = RO.has(nO) || fO(OO);
            if (!dO && !KO.has(nO) && nO !== bO) return !1;
            const [BO, HO] = gO.e[zO.rot - 1];
            if (dO && BO === -yO && HO === -EO) return !0;
            if (KO.has(nO)) return BO === yO && HO === EO;
            const QO = kO.h[OO].name;
            return (nO === bO ? (0, gO.Z)(QO, BO, HO) : nO === DO ? [(0, gO.Q)(QO, BO, HO)] : []).some((OO => {
              let [kO, LO] = OO;
              return kO === -yO && LO === -EO
            }))
          }(OO(yO + zO, EO, LO + nO), zO, nO), HO = OO(yO - nO, EO, LO - dO), QO = FO(HO) === bO && kO.h[HO].meta.rot === zO, hO = 1 === gO.c[FO(OO(yO, EO - 1, LO))] || -1 === gO.c[FO(OO(yO, EO + 1, LO))];
          if (hO || QO || BO(-nO, -dO)) return null;
          const VO = BO(-dO, nO),
            tO = BO(dO, -nO);
          if (VO === tO) return null;
          return VO ? "turnLeft" : "turnRight"
        }(OO, yO, EO, LO, BO)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = vO, this.rootId = (0, kO.j)(ZO.k)
      }
      handles(OO) {
        var yO;
        return (null === (yO = kO.h[OO]) || void 0 === yO ? void 0 : yO.meta.rootId) === this.rootId
      }
      affects(OO) {
        return this.handles(OO)
      }
      shape(OO, yO, EO, LO, zO, nO, dO) {
        const BO = JO(zO);
        return nO ? (0, kO.j)(mO(BO.rot, this.reshapedHalf(OO, yO, EO, LO, BO))) : (0, kO.j)(mO(BO.rot, dO ? null : this.placedHalf(OO, yO, EO, LO, BO.rot)))
      }
      placedHalf(OO, yO, EO, kO, LO) {
        const [zO, nO] = GO.d[LO];
        for (const [dO, BO] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const HO = yO + BO * zO,
            QO = kO + BO * nO,
            hO = pO(OO, HO, EO, QO);
          if (null !== hO && hO.rot === LO && (null === hO.half || !jO(OO, HO, EO, QO, hO))) return dO
        }
        return null
      }
      reshapedHalf(OO, yO, EO, kO, LO) {
        if (null !== LO.half && jO(OO, yO, EO, kO, LO)) return LO.half;
        for (const zO of ["right", "left"]) {
          const [nO, dO] = (0, ZO.j)(LO.rot, zO), BO = pO(OO, yO + nO, EO, kO + dO);
          if (null !== BO && BO.rot === LO.rot && BO.half === ZO.n[zO]) return zO
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(OO) {
        var yO;
        const EO = null === (yO = kO.h[OO]) || void 0 === yO ? void 0 : yO.meta;
        return void 0 !== EO && (0, sO.d)(EO.rootName, kO.h)
      }
      affects() {
        return !1
      }
      shape(OO, yO, EO, LO, zO, nO, dO) {
        if (nO) return zO;
        const {
          rootId: BO,
          rootName: HO
        } = kO.h[zO].meta;
        return dO ? (0, kO.j)((0, sO.e)(HO)) : BO
      }
    }, new oO.e, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(OO) {
        return null !== lO(OO)
      }
      affects() {
        return !1
      }
      shape(OO, yO, EO, kO, LO, zO, nO) {
        const dO = lO(LO);
        if (zO || null === dO) return LO;
        const [BO, HO] = GO.d[dO.rot], QO = lO(OO(yO + BO, EO, kO + HO)), hO = !nO && null !== QO && QO.root === dO.root && QO.rot === dO.rot && !QO.hingeRight;
        return TO({
          ...dO,
          hingeRight: hO
        })
      }
    }];

    function qO(OO, yO, EO, kO, LO) {
      let zO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        nO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const dO of uO)
        if (dO.handles(LO)) return dO.shape(OO, yO, EO, kO, LO, zO, nO);
      return LO
    }

    function xO(OO) {
      for (const kO of uO) {
        var yO, EO;
        if (kO.handles(OO)) return null !== (yO = null === (EO = kO.placedBy) || void 0 === EO ? void 0 : EO.call(kO, OO)) && void 0 !== yO ? yO : null
      }
      return null
    }
  },
  44345: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => ZO,
      h: () => KO,
      i: () => RO
    });
    var kO = EO(12305),
      LO = EO(12319),
      zO = EO(12391),
      nO = EO(44351),
      dO = EO(12378);
    const BO = (0, nO.I)("pipe"),
      HO = (0, nO.I)("tank"),
      QO = (0, nO.I)("port"),
      hO = "Reactor Port";

    function VO(OO, yO, EO) {
      const kO = new Set([zO.i, zO.e, hO, ...yO, ...EO, ...OO ? [nO.j] : []]);
      return {
        makers: new Set(yO),
        roots: kO
      }
    }
    const tO = {
        water: VO(!0, ["Condenser"], ["Centrifuge", "Synthesizer", nO.c]),
        cryo: VO(!1, [nO.c], [])
      },
      gO = new Set([...tO.water.roots, ...tO.cryo.roots]),
      wO = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      bO = LO.h.map((OO => wO[OO])),
      DO = bO.map((OO => {
        let [yO, EO, kO] = OO;
        return nO.p.findIndex((OO => {
          let [LO, zO, nO] = OO;
          return LO === yO && zO === EO && nO === kO
        }))
      }));

    function UO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const EO = kO.h[OO],
        LO = null === EO || void 0 === EO ? void 0 : EO.meta.rootName,
        VO = tO[yO];
      if (!LO || !VO.roots.has(LO)) return null;
      if ((0, zO.m)(LO)) return (0, nO.G)(EO.name) === yO ? BO : null;
      if (LO === nO.j) return HO;
      if (LO === hO) return EO.name.endsWith("|Water") ? QO : null;
      const [gO, wO] = dO.e[(EO.meta.rot || 1) - 1];
      return (0, nO.I)(VO.makers.has(LO) ? "maker" : "user", [-gO, 0, -wO])
    }

    function RO(OO, yO, EO, LO) {
      let zO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: dO
      } = tO[zO];
      return bO.some(((HO, QO) => {
        var hO, VO;
        let [tO, gO, wO] = HO;
        const bO = OO(yO + tO, EO + gO, LO + wO),
          RO = UO(bO, zO);
        return null !== RO && dO.has(null !== (hO = null === (VO = kO.h[bO]) || void 0 === VO ? void 0 : VO.meta.rootName) && void 0 !== hO ? hO : "") && !(0, nO.J)(BO, RO, DO[QO])
      }))
    }

    function KO(OO) {
      const yO = kO.h[OO];
      return yO ? (0, nO.G)(yO.name) : null
    }
    let cO = null;

    function FO(OO) {
      if (!cO) {
        cO = new Map;
        for (const OO of ["water", "cryo"])
          for (let yO = 0; yO < 64; yO++)
            for (const EO of [!1, !0]) cO.set((0, zO.o)(OO, yO, EO), {
              kV: OO,
              mask: yO,
              full: EO
            })
      }
      return cO.get(OO)
    }
    const fO = new Map(Array.from({
      length: zO.j + 1
    }, ((OO, yO) => [(0, zO.r)(yO), yO])));

    function GO(OO, yO, EO, LO, zO, nO) {
      return bO.some(((dO, BO) => {
        var HO, QO, hO;
        let [VO, tO, gO] = dO;
        if (0 === (nO >> BO & 1)) return !1;
        const wO = null !== (HO = null === (QO = kO.h[OO(yO + VO, EO + tO, LO + gO)]) || void 0 === QO ? void 0 : QO.name) && void 0 !== HO ? HO : "",
          bO = FO(wO);
        return bO ? bO.kV === zO && bO.full : (null !== (hO = function(OO) {
          var yO;
          return null !== (yO = fO.get(OO)) && void 0 !== yO ? yO : null
        }(wO)) && void 0 !== hO ? hO : 0) > 0
      }))
    }
    class ZO {
      constructor() {
        this.reshapeOffsets = bO
      }
      handles(OO) {
        return null !== KO(OO)
      }
      affects(OO) {
        var yO, EO;
        return gO.has(null !== (yO = null === (EO = kO.h[OO]) || void 0 === EO ? void 0 : EO.meta.rootName) && void 0 !== yO ? yO : "")
      }
      placedBy(OO) {
        var yO;
        return (null === (yO = kO.h[OO]) || void 0 === yO ? void 0 : yO.meta.rootName) === zO.e ? zO.i : null
      }
      shape(OO, yO, EO, LO, dO, HO) {
        var QO, hO, VO;
        const tO = null !== (QO = null === (hO = kO.h[dO]) || void 0 === hO ? void 0 : hO.name) && void 0 !== QO ? QO : "",
          gO = HO || tO !== zO.i ? null !== (VO = (0, nO.G)(tO)) && void 0 !== VO ? VO : "water" : function(OO, yO, EO, kO) {
            return bO.some(((LO, zO) => {
              let [dO, HO, QO] = LO;
              const hO = UO(OO(yO + dO, EO + HO, kO + QO), "cryo");
              return null !== hO && "port" !== hO.kind && (0, nO.J)(BO, hO, DO[zO])
            })) ? "cryo" : "water"
          }(OO, yO, EO, LO),
          wO = function(OO, yO, EO, kO) {
            let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              zO = 0;
            return bO.forEach(((dO, HO) => {
              let [QO, hO, VO] = dO;
              const tO = UO(OO(yO + QO, EO + hO, kO + VO), LO);
              tO && (0, nO.J)(BO, tO, DO[HO]) && (zO |= 1 << HO)
            })), zO
          }(OO, yO, EO, LO, gO),
          RO = HO ? function(OO) {
            var yO;
            return !0 === (null === (yO = FO(OO)) || void 0 === yO ? void 0 : yO.full)
          }(tO) : GO(OO, yO, EO, LO, gO, wO);
        return (0, kO.j)((0, zO.o)(gO, wO, RO))
      }
    }
  },
  44121: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO,
      h: () => zO
    });
    const kO = ["Chest", "Loot Chest", "Moonstone Chest"],
      LO = [{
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

    function zO(OO) {
      return LO.find((yO => yO.exactMatch ? OO === yO.name : OO.includes(yO.name)))
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);