export const id = 362;
export const ids = [362];
export const modules = {
  45565: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => LO,
      i: () => TO,
      l: () => aO,
      m: () => SO,
      n: () => IO,
      q: () => uO,
      t: () => kO
    });
    const TO = 1.001,
      SO = .501,
      HO = .025,
      IO = .75,
      uO = .375,
      kO = 1 - (1 - IO) / (1 - uO);
    const aO = .08,
      QO = 4;

    function LO() {
      const OO = SO,
        DO = HO,
        MO = OO - DO / 2,
        TO = (2 * OO - 2 * DO) / (2 * QO - 1),
        IO = [];
      for (const SO of [-MO, MO])
        for (const HO of [-MO, MO])
          for (let MO = 0; MO < QO; MO++) {
            const uO = -OO + DO + TO * (2 * MO + .5);
            IO.push([TO, DO, DO, uO, SO, HO]), IO.push([DO, TO, DO, SO, uO, HO]), IO.push([DO, DO, TO, SO, HO, uO])
          }
      for (const SO of [-MO, MO])
        for (const OO of [-MO, MO])
          for (const TO of [-MO, MO]) IO.push([DO, DO, DO, SO, OO, TO]);
      return IO
    }
  },
  45603: (OO, DO, MO) => {
    MO.d(DO, {
      D: () => UO,
      E: () => ZO,
      F: () => CO,
      J: () => gO,
      K: () => PO,
      O: () => XO,
      Q: () => SO,
      c: () => QO,
      e: () => kO,
      h: () => wO,
      l: () => aO,
      o: () => uO,
      q: () => IO,
      s: () => HO,
      v: () => zO,
      z: () => KO
    });
    var TO = MO(9671);

    function SO(OO) {
      return Math.floor(OO).toLocaleString("en-US")
    }
    const HO = 2e3,
      IO = .005,
      uO = .001,
      kO = 2,
      aO = "Fluid Tank",
      QO = "Coolant Mixer",
      LO = 144;

    function gO(OO) {
      const DO = OO.split("|")[0];
      return (0, TO.l)(DO) ? DO === TO.d ? "cryo" : "water" : null
    }
    const zO = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      EO = 63;

    function PO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const MO = DO ? function(OO, DO, MO) {
        const TO = zO.findIndex((TO => {
          let [SO, HO, IO] = TO;
          return SO === OO && HO === DO && IO === MO
        }));
        return TO < 0 ? 0 : 1 << TO
      }(DO[0], DO[1], DO[2]) : 0;
      return "maker" === OO ? {
        kind: OO,
        faces: MO
      } : "user" === OO ? {
        kind: OO,
        faces: EO & ~MO
      } : {
        kind: OO,
        faces: EO
      }
    }

    function xO(OO) {
      return "pipe" === OO || "tank" === OO || "maker" === OO
    }

    function XO(OO, DO, MO) {
      return 0 !== (OO.faces & 1 << MO) && 0 !== (DO.faces & 1 << (1 ^ MO)) && (xO(OO.kind) || xO(DO.kind))
    }
    const pO = (OO, DO, MO, TO) => ({
        input: OO,
        inputAmount: TO,
        output: DO,
        outputAmount: MO
      }),
      wO = {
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
          recipes: [pO("Uranium Grit", "Uranium Pellet", 1, 12), pO("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [pO("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: LO,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function CO(OO, DO) {
      return 1e3 * (null !== DO && void 0 !== DO ? DO : 0) / OO.opMs
    }

    function ZO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const MO = CO(wO["Coolant Mixer"], LO) * DO;
      return OO <= 0 ? 0 : Math.ceil(OO / MO - 1e-9)
    }
    const KO = "baf2Water",
      UO = "baf2WaterRequest"
  },
  45589: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => qO,
      h: () => hO
    });
    var TO = MO(9579),
      SO = MO(9611);
    const HO = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var IO = MO(9626),
      uO = MO(45436),
      kO = MO(9620);
    const aO = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function QO(OO) {
      let [DO, MO] = OO;
      return [-MO, DO]
    }

    function LO(OO, DO) {
      return OO[0] === DO[0] && OO[1] === DO[1]
    }

    function gO(OO, DO) {
      return OO[0] * DO[0] + OO[1] * DO[1] === 0
    }
    const zO = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var EO = MO(9661);

    function PO(OO, DO, MO, TO, SO) {
      return DO < EO.l || DO >= EO.l + EO.m || Math.floor(OO / EO.s) === Math.floor(TO / EO.s) && Math.floor(MO / EO.s) === Math.floor(SO / EO.s)
    }
    const xO = "Splitter",
      XO = "Sorting Gate",
      pO = new Set(EO.F),
      wO = new Set([...EO.F, "Belt Loader", "Fast Loader", XO]),
      CO = new Set(EO.p),
      ZO = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function KO(OO) {
      var DO, MO;
      return null !== (DO = null === (MO = TO.j[OO]) || void 0 === MO ? void 0 : MO.meta.rootName) && void 0 !== DO ? DO : ""
    }

    function UO(OO) {
      return KO(OO) === EO.f && (0, EO.P)(TO.j[OO].name)
    }
    var sO = MO(9617),
      AO = MO(9639);
    const RO = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function jO(OO) {
      var DO, MO;
      const SO = null === (DO = TO.j[OO]) || void 0 === DO ? void 0 : DO.meta;
      return (null === SO || void 0 === SO ? void 0 : SO.rootName) !== AO.n ? null : {
        rot: null !== (MO = SO.rot) && void 0 !== MO ? MO : 1,
        half: (0, AO.f)(SO.rootName, SO.metaStr)
      }
    }

    function eO(OO, DO, MO, TO) {
      return jO(OO(DO, MO, TO))
    }

    function yO(OO, DO) {
      return null !== DO ? (0, AO.e)(AO.n, OO, DO) : 1 === OO ? AO.n : `${AO.n}|meta|rot${OO}`
    }

    function iO(OO, DO, MO, TO, SO) {
      let {
        rot: HO,
        half: IO
      } = SO;
      const [uO, kO] = (0, AO.j)(HO, IO), aO = eO(OO, DO + uO, MO, TO + kO);
      return null !== aO && aO.rot === HO && aO.half === AO.q[IO]
    }
    var YO = MO(9698);
    var WO = MO(45597),
      fO = MO(6126);

    function NO(OO) {
      const DO = TO.j[OO];
      if (void 0 === DO || 0 === OO) return null;
      const {
        rootName: MO,
        rot: SO,
        open: HO,
        metaStr: IO
      } = DO.meta;
      return "door" !== TO.j[MO].model || MO.startsWith("_") || null === SO || null === HO ? null : {
        root: MO,
        rot: SO,
        open: HO,
        hingeRight: (0, fO.j)(IO)
      }
    }

    function lO(OO) {
      let {
        root: DO,
        rot: MO,
        open: SO,
        hingeRight: HO
      } = OO;
      return HO ? (0, TO.k)((0, fO.q)(DO, MO, SO)) : 1 !== MO || SO ? (0, TO.k)(`${DO}|meta|rot${MO}|${SO?"open":"closed"}`) : (0, TO.k)(DO)
    }
    const dO = [new class {
      constructor() {
        this.reshapeOffsets = zO
      }
      handles(OO) {
        var DO;
        return "Stairs" === (null === (DO = TO.j[OO]) || void 0 === DO ? void 0 : DO.model)
      }
      affects(OO) {
        return this.handles(OO)
      }
      shape(OO, DO, MO, SO, HO) {
        const IO = this.stairsOf(HO),
          uO = this.cornerAt(OO, DO, MO, SO, IO),
          aO = IO.half === kO.e.top ? "top" : "bot";
        return (0, TO.k)(`${TO.j[HO].meta.rootName}|meta|rot${IO.rot}|${aO}${null===uO?"":`|${uO}`}`)
      }
      stairsOf(OO) {
        const {
          rot: DO,
          halfblockPlacement: MO
        } = TO.j[OO].meta;
        return {
          rot: DO,
          half: MO
        }
      }
      stairsAt(OO, DO, MO, TO) {
        const SO = OO(DO, MO, TO);
        return this.handles(SO) ? this.stairsOf(SO) : null
      }
      cornerAt(OO, DO, MO, TO, SO) {
        let {
          rot: HO,
          half: IO
        } = SO;
        const uO = aO[HO],
          kO = SO => {
            let [uO, kO] = SO;
            const aO = this.stairsAt(OO, DO + uO, MO, TO + kO);
            return null !== aO && aO.rot === HO && aO.half === IO
          },
          zO = this.stairsAt(OO, DO + uO[0], MO, TO + uO[1]);
        if (null !== zO && zO.half === IO) {
          const OO = aO[zO.rot];
          if (gO(uO, OO) && !kO([-OO[0], -OO[1]])) return LO(OO, QO(uO)) ? "outerLeft" : "outerRight"
        }
        const EO = this.stairsAt(OO, DO - uO[0], MO, TO - uO[1]);
        if (null !== EO && EO.half === IO) {
          const OO = aO[EO.rot];
          if (gO(uO, OO) && !kO(OO)) return LO(OO, QO(uO)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = HO, this.rootIds = new Set(SO.h.map((OO => (0, TO.k)(OO))))
      }
      handles(OO) {
        var DO;
        const MO = null === (DO = TO.j[OO]) || void 0 === DO ? void 0 : DO.meta;
        return void 0 !== MO && this.rootIds.has(MO.rootId)
      }
      affects(OO) {
        return this.handles(OO)
      }
      placedBy(OO) {
        return TO.j[OO].meta.rootName === SO.q ? null : SO.q
      }
      shape(OO, DO, MO, HO, IO) {
        const {
          rootId: uO,
          rootName: kO,
          rot: aO
        } = TO.j[IO].meta;
        let QO = 0;
        return SO.y[aO].forEach(((SO, IO) => {
          var kO;
          let [LO, gO, zO] = SO;
          const EO = null === (kO = TO.j[OO(DO + LO, MO + gO, HO + zO)]) || void 0 === kO ? void 0 : kO.meta;
          (null === EO || void 0 === EO ? void 0 : EO.rootId) === uO && EO.rot === aO && (QO |= 1 << IO)
        })), (0, TO.k)((0, SO.f)(kO, aO, QO))
      }
    }, ...IO.b.map((OO => new uO.d(OO))), new class {
      constructor() {
        this.reshapeOffsets = ZO
      }
      handles(OO) {
        const DO = KO(OO);
        return pO.has(DO) || DO === EO.f
      }
      affects(OO) {
        const DO = KO(OO);
        return wO.has(DO) || CO.has(DO) || DO === xO || DO === EO.f || void 0 !== EO.b[DO]
      }
      shape(OO, DO, MO, SO, HO, IO) {
        const {
          rootName: uO,
          rot: kO
        } = TO.j[HO].meta;
        return uO === EO.f ? IO ? HO : function(OO, DO, MO, SO, HO) {
          const [IO, uO] = EO.c[HO - 1];
          for (let kO = 1; kO <= EO.D; kO++) {
            const [aO, QO] = [DO - IO * kO, SO - uO * kO], LO = OO(aO, MO, QO);
            if (KO(LO) === EO.f && TO.j[LO].meta.rot === HO && PO(DO, MO, SO, aO, QO)) return (0, TO.k)((0, EO.V)(HO, !UO(LO)))
          }
          return (0, TO.k)((0, EO.V)(HO, !1))
        }(OO, DO, MO, SO, kO) : (0, TO.k)((0, EO.G)(uO, kO, function(OO, DO, MO, SO, HO) {
          const [IO, uO] = EO.c[HO - 1], kO = (HO, IO) => function(OO, DO, MO) {
            var SO;
            const HO = null === (SO = TO.j[OO]) || void 0 === SO ? void 0 : SO.meta;
            if (!HO) return !1;
            const IO = HO.rootName,
              uO = wO.has(IO) || UO(OO);
            if (!uO && !CO.has(IO) && IO !== xO) return !1;
            const [kO, aO] = EO.c[HO.rot - 1];
            if (uO && kO === -DO && aO === -MO) return !0;
            if (CO.has(IO)) return kO === DO && aO === MO;
            const QO = TO.j[OO].name;
            return (IO === xO ? (0, EO.R)(QO, kO, aO) : IO === XO ? [(0, EO.J)(QO, kO, aO)] : []).some((OO => {
              let [TO, SO] = OO;
              return TO === -DO && SO === -MO
            }))
          }(OO(DO + HO, MO, SO + IO), HO, IO), aO = OO(DO - IO, MO, SO - uO), QO = KO(aO) === xO && TO.j[aO].meta.rot === HO, LO = 1 === EO.b[KO(OO(DO, MO - 1, SO))] || -1 === EO.b[KO(OO(DO, MO + 1, SO))];
          if (LO || QO || kO(-IO, -uO)) return null;
          const gO = kO(-uO, IO),
            zO = kO(uO, -IO);
          if (gO === zO) return null;
          return gO ? "turnLeft" : "turnRight"
        }(OO, DO, MO, SO, kO)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = RO, this.rootId = (0, TO.k)(AO.n)
      }
      handles(OO) {
        var DO;
        return (null === (DO = TO.j[OO]) || void 0 === DO ? void 0 : DO.meta.rootId) === this.rootId
      }
      affects(OO) {
        return this.handles(OO)
      }
      shape(OO, DO, MO, SO, HO, IO, uO) {
        const kO = jO(HO);
        return IO ? (0, TO.k)(yO(kO.rot, this.reshapedHalf(OO, DO, MO, SO, kO))) : (0, TO.k)(yO(kO.rot, uO ? null : this.placedHalf(OO, DO, MO, SO, kO.rot)))
      }
      placedHalf(OO, DO, MO, TO, SO) {
        const [HO, IO] = sO.e[SO];
        for (const [uO, kO] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const aO = DO + kO * HO,
            QO = TO + kO * IO,
            LO = eO(OO, aO, MO, QO);
          if (null !== LO && LO.rot === SO && (null === LO.half || !iO(OO, aO, MO, QO, LO))) return uO
        }
        return null
      }
      reshapedHalf(OO, DO, MO, TO, SO) {
        if (null !== SO.half && iO(OO, DO, MO, TO, SO)) return SO.half;
        for (const HO of ["right", "left"]) {
          const [IO, uO] = (0, AO.j)(SO.rot, HO), kO = eO(OO, DO + IO, MO, TO + uO);
          if (null !== kO && kO.rot === SO.rot && kO.half === AO.q[HO]) return HO
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(OO) {
        var DO;
        const MO = null === (DO = TO.j[OO]) || void 0 === DO ? void 0 : DO.meta;
        return void 0 !== MO && (0, YO.c)(MO.rootName, TO.j)
      }
      affects() {
        return !1
      }
      shape(OO, DO, MO, SO, HO, IO, uO) {
        if (IO) return HO;
        const {
          rootId: kO,
          rootName: aO
        } = TO.j[HO].meta;
        return uO ? (0, TO.k)((0, YO.f)(aO)) : kO
      }
    }, new WO.e, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(OO) {
        return null !== NO(OO)
      }
      affects() {
        return !1
      }
      shape(OO, DO, MO, TO, SO, HO, IO) {
        const uO = NO(SO);
        if (HO || null === uO) return SO;
        const [kO, aO] = sO.e[uO.rot], QO = NO(OO(DO + kO, MO, TO + aO)), LO = !IO && null !== QO && QO.root === uO.root && QO.rot === uO.rot && !QO.hingeRight;
        return lO({
          ...uO,
          hingeRight: LO
        })
      }
    }];

    function qO(OO, DO, MO, TO, SO) {
      let HO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        IO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const uO of dO)
        if (uO.handles(SO)) return uO.shape(OO, DO, MO, TO, SO, HO, IO);
      return SO
    }

    function hO(OO) {
      for (const TO of dO) {
        var DO, MO;
        if (TO.handles(OO)) return null !== (DO = null === (MO = TO.placedBy) || void 0 === MO ? void 0 : MO.call(TO, OO)) && void 0 !== DO ? DO : null
      }
      return null
    }
  },
  45597: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => AO,
      h: () => CO,
      l: () => wO
    });
    var TO = MO(9579),
      SO = MO(9601),
      HO = MO(9671),
      IO = MO(45603),
      uO = MO(9661);
    const kO = (0, IO.K)("pipe"),
      aO = (0, IO.K)("tank"),
      QO = (0, IO.K)("port"),
      LO = "Reactor Port";

    function gO(OO, DO, MO) {
      const TO = new Set([HO.g, HO.d, LO, ...DO, ...MO, ...OO ? [IO.l] : []]);
      return {
        makers: new Set(DO),
        roots: TO
      }
    }
    const zO = {
        water: gO(!0, ["Condenser"], ["Centrifuge", "Synthesizer", IO.c]),
        cryo: gO(!1, [IO.c], [])
      },
      EO = new Set([...zO.water.roots, ...zO.cryo.roots]),
      PO = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      xO = SO.e.map((OO => PO[OO])),
      XO = xO.map((OO => {
        let [DO, MO, TO] = OO;
        return IO.v.findIndex((OO => {
          let [SO, HO, IO] = OO;
          return SO === DO && HO === MO && IO === TO
        }))
      }));

    function pO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const MO = TO.j[OO],
        SO = null === MO || void 0 === MO ? void 0 : MO.meta.rootName,
        gO = zO[DO];
      if (!SO || !gO.roots.has(SO)) return null;
      if ((0, HO.l)(SO)) return (0, IO.J)(MO.name) === DO ? kO : null;
      if (SO === IO.l) return aO;
      if (SO === LO) return MO.name.endsWith("|Water") ? QO : null;
      const [EO, PO] = uO.c[(MO.meta.rot || 1) - 1];
      return (0, IO.K)(gO.makers.has(SO) ? "maker" : "user", [-EO, 0, -PO])
    }

    function wO(OO, DO, MO, SO) {
      let HO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: uO
      } = zO[HO];
      return xO.some(((aO, QO) => {
        var LO, gO;
        let [zO, EO, PO] = aO;
        const xO = OO(DO + zO, MO + EO, SO + PO),
          wO = pO(xO, HO);
        return null !== wO && uO.has(null !== (LO = null === (gO = TO.j[xO]) || void 0 === gO ? void 0 : gO.meta.rootName) && void 0 !== LO ? LO : "") && !(0, IO.O)(kO, wO, XO[QO])
      }))
    }

    function CO(OO) {
      const DO = TO.j[OO];
      return DO ? (0, IO.J)(DO.name) : null
    }
    let ZO = null;

    function KO(OO) {
      if (!ZO) {
        ZO = new Map;
        for (const OO of ["water", "cryo"])
          for (let DO = 0; DO < 64; DO++)
            for (const MO of [!1, !0]) ZO.set((0, HO.m)(OO, DO, MO), {
              bL: OO,
              mask: DO,
              full: MO
            })
      }
      return ZO.get(OO)
    }
    const UO = new Map(Array.from({
      length: HO.h + 1
    }, ((OO, DO) => [(0, HO.o)(DO), DO])));

    function sO(OO, DO, MO, SO, HO, IO) {
      return xO.some(((uO, kO) => {
        var aO, QO, LO;
        let [gO, zO, EO] = uO;
        if (0 === (IO >> kO & 1)) return !1;
        const PO = null !== (aO = null === (QO = TO.j[OO(DO + gO, MO + zO, SO + EO)]) || void 0 === QO ? void 0 : QO.name) && void 0 !== aO ? aO : "",
          xO = KO(PO);
        return xO ? xO.bL === HO && xO.full : (null !== (LO = function(OO) {
          var DO;
          return null !== (DO = UO.get(OO)) && void 0 !== DO ? DO : null
        }(PO)) && void 0 !== LO ? LO : 0) > 0
      }))
    }
    class AO {
      constructor() {
        this.reshapeOffsets = xO
      }
      handles(OO) {
        return null !== CO(OO)
      }
      affects(OO) {
        var DO, MO;
        return EO.has(null !== (DO = null === (MO = TO.j[OO]) || void 0 === MO ? void 0 : MO.meta.rootName) && void 0 !== DO ? DO : "")
      }
      placedBy(OO) {
        var DO;
        return (null === (DO = TO.j[OO]) || void 0 === DO ? void 0 : DO.meta.rootName) === HO.d ? HO.g : null
      }
      shape(OO, DO, MO, SO, uO, aO) {
        var QO, LO, gO;
        const zO = null !== (QO = null === (LO = TO.j[uO]) || void 0 === LO ? void 0 : LO.name) && void 0 !== QO ? QO : "",
          EO = aO || zO !== HO.g ? null !== (gO = (0, IO.J)(zO)) && void 0 !== gO ? gO : "water" : function(OO, DO, MO, TO) {
            return xO.some(((SO, HO) => {
              let [uO, aO, QO] = SO;
              const LO = pO(OO(DO + uO, MO + aO, TO + QO), "cryo");
              return null !== LO && "port" !== LO.kind && (0, IO.O)(kO, LO, XO[HO])
            })) ? "cryo" : "water"
          }(OO, DO, MO, SO),
          PO = function(OO, DO, MO, TO) {
            let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              HO = 0;
            return xO.forEach(((uO, aO) => {
              let [QO, LO, gO] = uO;
              const zO = pO(OO(DO + QO, MO + LO, TO + gO), SO);
              zO && (0, IO.O)(kO, zO, XO[aO]) && (HO |= 1 << aO)
            })), HO
          }(OO, DO, MO, SO, EO),
          wO = aO ? function(OO) {
            var DO;
            return !0 === (null === (DO = KO(OO)) || void 0 === DO ? void 0 : DO.full)
          }(zO) : sO(OO, DO, MO, SO, EO, PO);
        return (0, TO.k)((0, HO.m)(EO, PO, wO))
      }
    }
  },
  45376: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO,
      e: () => HO
    });
    const TO = ["Chest", "Loot Chest", "Moonstone Chest"],
      SO = [{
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

    function HO(OO) {
      return SO.find((DO => DO.exactMatch ? OO === DO.name : OO.includes(DO.name)))
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);