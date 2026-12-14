export const id = 332;
export const ids = [332];
export const modules = {
  43190: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => hT,
      h: () => dT,
      k: () => oT,
      m: () => yT,
      n: () => xT,
      q: () => YT,
      s: () => GT
    });
    const dT = 1.001,
      yT = .501,
      rT = .025,
      xT = .75,
      YT = .375,
      GT = 1 - (1 - xT) / (1 - YT);
    const oT = .08,
      VT = 4;

    function hT() {
      const TT = yT,
        wT = rT,
        NT = TT - wT / 2,
        dT = (2 * TT - 2 * wT) / (2 * VT - 1),
        xT = [];
      for (const yT of [-NT, NT])
        for (const rT of [-NT, NT])
          for (let NT = 0; NT < VT; NT++) {
            const YT = -TT + wT + dT * (2 * NT + .5);
            xT.push([dT, wT, wT, YT, yT, rT]), xT.push([wT, dT, wT, yT, YT, rT]), xT.push([wT, wT, dT, yT, rT, YT])
          }
      for (const yT of [-NT, NT])
        for (const TT of [-NT, NT])
          for (const dT of [-NT, NT]) xT.push([wT, wT, wT, yT, TT, dT]);
      return xT
    }
  },
  43223: (TT, wT, NT) => {
    NT.d(wT, {
      B: () => fT,
      C: () => kT,
      G: () => uT,
      H: () => MT,
      K: () => mT,
      O: () => FT,
      S: () => ST,
      U: () => yT,
      e: () => VT,
      i: () => GT,
      k: () => DT,
      l: () => oT,
      p: () => YT,
      s: () => xT,
      v: () => rT,
      y: () => WT
    });
    var dT = NT(12150);

    function yT(TT) {
      return Math.floor(TT).toLocaleString("en-US")
    }
    const rT = 2e3,
      xT = .005,
      YT = .001,
      GT = 2,
      oT = "Fluid Tank",
      VT = "Coolant Mixer",
      hT = 144;

    function mT(TT) {
      const wT = TT.split("|")[0];
      return (0, dT.n)(wT) ? wT === dT.d ? "cryo" : "water" : null
    }
    const WT = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      BT = 63;

    function FT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const NT = wT ? function(TT, wT, NT) {
        const dT = WT.findIndex((dT => {
          let [yT, rT, xT] = dT;
          return yT === TT && rT === wT && xT === NT
        }));
        return dT < 0 ? 0 : 1 << dT
      }(wT[0], wT[1], wT[2]) : 0;
      return "maker" === TT ? {
        kind: TT,
        faces: NT
      } : "user" === TT ? {
        kind: TT,
        faces: BT & ~NT
      } : {
        kind: TT,
        faces: BT
      }
    }

    function RT(TT) {
      return "pipe" === TT || "tank" === TT || "maker" === TT
    }

    function ST(TT, wT, NT) {
      return 0 !== (TT.faces & 1 << NT) && 0 !== (wT.faces & 1 << (1 ^ NT)) && (RT(TT.kind) || RT(wT.kind))
    }
    const AT = (TT, wT, NT, dT) => ({
        input: TT,
        inputAmount: dT,
        output: wT,
        outputAmount: NT
      }),
      DT = {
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
          recipes: [AT("Uranium Grit", "Uranium Pellet", 1, 12), AT("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [AT("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: hT,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function MT(TT, wT) {
      return 1e3 * (null !== wT && void 0 !== wT ? wT : 0) / TT.opMs
    }

    function uT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const NT = MT(DT["Coolant Mixer"], hT) * wT;
      return TT <= 0 ? 0 : Math.ceil(TT / NT - 1e-9)
    }
    const fT = "baf2Water",
      kT = "baf2WaterRequest"
  },
  43208: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => qT,
      e: () => zT
    });
    var dT = NT(12068),
      yT = NT(12091);
    const rT = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var xT = NT(12108),
      YT = NT(43061),
      GT = NT(12105);
    const oT = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function VT(TT) {
      let [wT, NT] = TT;
      return [-NT, wT]
    }

    function hT(TT, wT) {
      return TT[0] === wT[0] && TT[1] === wT[1]
    }

    function mT(TT, wT) {
      return TT[0] * wT[0] + TT[1] * wT[1] === 0
    }
    const WT = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var BT = NT(12143);

    function FT(TT, wT, NT, dT, yT) {
      return wT < BT.p || wT >= BT.p + BT.q || Math.floor(TT / BT.y) === Math.floor(dT / BT.y) && Math.floor(NT / BT.y) === Math.floor(yT / BT.y)
    }
    const RT = "Splitter",
      ST = "Sorting Gate",
      AT = new Set(BT.N),
      DT = new Set([...BT.N, "Belt Loader", "Fast Loader", ST]),
      MT = new Set(BT.u),
      uT = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function fT(TT) {
      var wT, NT;
      return null !== (wT = null === (NT = dT.i[TT]) || void 0 === NT ? void 0 : NT.meta.rootName) && void 0 !== wT ? wT : ""
    }

    function kT(TT) {
      return fT(TT) === BT.i && (0, BT.Y)(dT.i[TT].name)
    }
    var XT = NT(12098),
      UT = NT(12121);
    const lT = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function bT(TT) {
      var wT, NT;
      const yT = null === (wT = dT.i[TT]) || void 0 === wT ? void 0 : wT.meta;
      return (null === yT || void 0 === yT ? void 0 : yT.rootName) !== UT.l ? null : {
        rot: null !== (NT = yT.rot) && void 0 !== NT ? NT : 1,
        half: (0, UT.f)(yT.rootName, yT.metaStr)
      }
    }

    function gT(TT, wT, NT, dT) {
      return bT(TT(wT, NT, dT))
    }

    function eT(TT, wT) {
      return null !== wT ? (0, UT.b)(UT.l, TT, wT) : 1 === TT ? UT.l : `${UT.l}|meta|rot${TT}`
    }

    function LT(TT, wT, NT, dT, yT) {
      let {
        rot: rT,
        half: xT
      } = yT;
      const [YT, GT] = (0, UT.k)(rT, xT), oT = gT(TT, wT + YT, NT, dT + GT);
      return null !== oT && oT.rot === rT && oT.half === UT.n[xT]
    }
    var ET = NT(12171);
    var iT = NT(43216),
      cT = NT(12124);

    function KT(TT) {
      const wT = dT.i[TT];
      if (void 0 === wT || 0 === TT) return null;
      const {
        rootName: NT,
        rot: yT,
        open: rT,
        metaStr: xT
      } = wT.meta;
      return "door" !== dT.i[NT].model || NT.startsWith("_") || null === yT || null === rT ? null : {
        root: NT,
        rot: yT,
        open: rT,
        hingeRight: (0, cT.h)(xT)
      }
    }

    function jT(TT) {
      let {
        root: wT,
        rot: NT,
        open: yT,
        hingeRight: rT
      } = TT;
      return rT ? (0, dT.j)((0, cT.i)(wT, NT, yT)) : 1 !== NT || yT ? (0, dT.j)(`${wT}|meta|rot${NT}|${yT?"open":"closed"}`) : (0, dT.j)(wT)
    }
    const PT = [new class {
      constructor() {
        this.reshapeOffsets = WT
      }
      handles(TT) {
        var wT;
        return "Stairs" === (null === (wT = dT.i[TT]) || void 0 === wT ? void 0 : wT.model)
      }
      affects(TT) {
        return this.handles(TT)
      }
      shape(TT, wT, NT, yT, rT) {
        const xT = this.stairsOf(rT),
          YT = this.cornerAt(TT, wT, NT, yT, xT),
          oT = xT.half === GT.c.top ? "top" : "bot";
        return (0, dT.j)(`${dT.i[rT].meta.rootName}|meta|rot${xT.rot}|${oT}${null===YT?"":`|${YT}`}`)
      }
      stairsOf(TT) {
        const {
          rot: wT,
          halfblockPlacement: NT
        } = dT.i[TT].meta;
        return {
          rot: wT,
          half: NT
        }
      }
      stairsAt(TT, wT, NT, dT) {
        const yT = TT(wT, NT, dT);
        return this.handles(yT) ? this.stairsOf(yT) : null
      }
      cornerAt(TT, wT, NT, dT, yT) {
        let {
          rot: rT,
          half: xT
        } = yT;
        const YT = oT[rT],
          GT = yT => {
            let [YT, GT] = yT;
            const oT = this.stairsAt(TT, wT + YT, NT, dT + GT);
            return null !== oT && oT.rot === rT && oT.half === xT
          },
          WT = this.stairsAt(TT, wT + YT[0], NT, dT + YT[1]);
        if (null !== WT && WT.half === xT) {
          const TT = oT[WT.rot];
          if (mT(YT, TT) && !GT([-TT[0], -TT[1]])) return hT(TT, VT(YT)) ? "outerLeft" : "outerRight"
        }
        const BT = this.stairsAt(TT, wT - YT[0], NT, dT - YT[1]);
        if (null !== BT && BT.half === xT) {
          const TT = oT[BT.rot];
          if (mT(YT, TT) && !GT(TT)) return hT(TT, VT(YT)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = rT, this.rootIds = new Set(yT.l.map((TT => (0, dT.j)(TT))))
      }
      handles(TT) {
        var wT;
        const NT = null === (wT = dT.i[TT]) || void 0 === wT ? void 0 : wT.meta;
        return void 0 !== NT && this.rootIds.has(NT.rootId)
      }
      affects(TT) {
        return this.handles(TT)
      }
      placedBy(TT) {
        return dT.i[TT].meta.rootName === yT.s ? null : yT.s
      }
      shape(TT, wT, NT, rT, xT) {
        const {
          rootId: YT,
          rootName: GT,
          rot: oT
        } = dT.i[xT].meta;
        let VT = 0;
        return yT.A[oT].forEach(((yT, xT) => {
          var GT;
          let [hT, mT, WT] = yT;
          const BT = null === (GT = dT.i[TT(wT + hT, NT + mT, rT + WT)]) || void 0 === GT ? void 0 : GT.meta;
          (null === BT || void 0 === BT ? void 0 : BT.rootId) === YT && BT.rot === oT && (VT |= 1 << xT)
        })), (0, dT.j)((0, yT.i)(GT, oT, VT))
      }
    }, ...xT.d.map((TT => new YT.b(TT))), new class {
      constructor() {
        this.reshapeOffsets = uT
      }
      handles(TT) {
        const wT = fT(TT);
        return AT.has(wT) || wT === BT.i
      }
      affects(TT) {
        const wT = fT(TT);
        return DT.has(wT) || MT.has(wT) || wT === RT || wT === BT.i || void 0 !== BT.c[wT]
      }
      shape(TT, wT, NT, yT, rT, xT) {
        const {
          rootName: YT,
          rot: GT
        } = dT.i[rT].meta;
        return YT === BT.i ? xT ? rT : function(TT, wT, NT, yT, rT) {
          const [xT, YT] = BT.e[rT - 1];
          for (let GT = 1; GT <= BT.L; GT++) {
            const [oT, VT] = [wT - xT * GT, yT - YT * GT], hT = TT(oT, NT, VT);
            if (fT(hT) === BT.i && dT.i[hT].meta.rot === rT && FT(wT, NT, yT, oT, VT)) return (0, dT.j)((0, BT.fb)(rT, !kT(hT)))
          }
          return (0, dT.j)((0, BT.fb)(rT, !1))
        }(TT, wT, NT, yT, GT) : (0, dT.j)((0, BT.Q)(YT, GT, function(TT, wT, NT, yT, rT) {
          const [xT, YT] = BT.e[rT - 1], GT = (rT, xT) => function(TT, wT, NT) {
            var yT;
            const rT = null === (yT = dT.i[TT]) || void 0 === yT ? void 0 : yT.meta;
            if (!rT) return !1;
            const xT = rT.rootName,
              YT = DT.has(xT) || kT(TT);
            if (!YT && !MT.has(xT) && xT !== RT) return !1;
            const [GT, oT] = BT.e[rT.rot - 1];
            if (YT && GT === -wT && oT === -NT) return !0;
            if (MT.has(xT)) return GT === wT && oT === NT;
            const VT = dT.i[TT].name;
            return (xT === RT ? (0, BT.bb)(VT, GT, oT) : xT === ST ? [(0, BT.T)(VT, GT, oT)] : []).some((TT => {
              let [dT, yT] = TT;
              return dT === -wT && yT === -NT
            }))
          }(TT(wT + rT, NT, yT + xT), rT, xT), oT = TT(wT - xT, NT, yT - YT), VT = fT(oT) === RT && dT.i[oT].meta.rot === rT, hT = 1 === BT.c[fT(TT(wT, NT - 1, yT))] || -1 === BT.c[fT(TT(wT, NT + 1, yT))];
          if (hT || VT || GT(-xT, -YT)) return null;
          const mT = GT(-YT, xT),
            WT = GT(YT, -xT);
          if (mT === WT) return null;
          return mT ? "turnLeft" : "turnRight"
        }(TT, wT, NT, yT, GT)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = lT, this.rootId = (0, dT.j)(UT.l)
      }
      handles(TT) {
        var wT;
        return (null === (wT = dT.i[TT]) || void 0 === wT ? void 0 : wT.meta.rootId) === this.rootId
      }
      affects(TT) {
        return this.handles(TT)
      }
      shape(TT, wT, NT, yT, rT, xT, YT) {
        const GT = bT(rT);
        return xT ? (0, dT.j)(eT(GT.rot, this.reshapedHalf(TT, wT, NT, yT, GT))) : (0, dT.j)(eT(GT.rot, YT ? null : this.placedHalf(TT, wT, NT, yT, GT.rot)))
      }
      placedHalf(TT, wT, NT, dT, yT) {
        const [rT, xT] = XT.c[yT];
        for (const [YT, GT] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const oT = wT + GT * rT,
            VT = dT + GT * xT,
            hT = gT(TT, oT, NT, VT);
          if (null !== hT && hT.rot === yT && (null === hT.half || !LT(TT, oT, NT, VT, hT))) return YT
        }
        return null
      }
      reshapedHalf(TT, wT, NT, dT, yT) {
        if (null !== yT.half && LT(TT, wT, NT, dT, yT)) return yT.half;
        for (const rT of ["right", "left"]) {
          const [xT, YT] = (0, UT.k)(yT.rot, rT), GT = gT(TT, wT + xT, NT, dT + YT);
          if (null !== GT && GT.rot === yT.rot && GT.half === UT.n[rT]) return rT
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(TT) {
        var wT;
        const NT = null === (wT = dT.i[TT]) || void 0 === wT ? void 0 : wT.meta;
        return void 0 !== NT && (0, ET.g)(NT.rootName, dT.i)
      }
      affects() {
        return !1
      }
      shape(TT, wT, NT, yT, rT, xT, YT) {
        if (xT) return rT;
        const {
          rootId: GT,
          rootName: oT
        } = dT.i[rT].meta;
        return YT ? (0, dT.j)((0, ET.j)(oT)) : GT
      }
    }, new iT.d, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(TT) {
        return null !== KT(TT)
      }
      affects() {
        return !1
      }
      shape(TT, wT, NT, dT, yT, rT, xT) {
        const YT = KT(yT);
        if (rT || null === YT) return yT;
        const [GT, oT] = XT.c[YT.rot], VT = KT(TT(wT + GT, NT, dT + oT)), hT = !xT && null !== VT && VT.root === YT.root && VT.rot === YT.rot && !VT.hingeRight;
        return jT({
          ...YT,
          hingeRight: hT
        })
      }
    }];

    function qT(TT, wT, NT, dT, yT) {
      let rT = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        xT = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const YT of PT)
        if (YT.handles(yT)) return YT.shape(TT, wT, NT, dT, yT, rT, xT);
      return yT
    }

    function zT(TT) {
      for (const dT of PT) {
        var wT, NT;
        if (dT.handles(TT)) return null !== (wT = null === (NT = dT.placedBy) || void 0 === NT ? void 0 : NT.call(dT, TT)) && void 0 !== wT ? wT : null
      }
      return null
    }
  },
  43216: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => UT,
      g: () => MT,
      h: () => DT
    });
    var dT = NT(12068),
      yT = NT(12081),
      rT = NT(12150),
      xT = NT(43223),
      YT = NT(12143);
    const GT = (0, xT.O)("pipe"),
      oT = (0, xT.O)("tank"),
      VT = (0, xT.O)("port"),
      hT = "Reactor Port";

    function mT(TT, wT, NT) {
      const dT = new Set([rT.g, rT.d, hT, ...wT, ...NT, ...TT ? [xT.l] : []]);
      return {
        makers: new Set(wT),
        roots: dT
      }
    }
    const WT = {
        water: mT(!0, ["Condenser"], ["Centrifuge", "Synthesizer", xT.e]),
        cryo: mT(!1, [xT.e], [])
      },
      BT = new Set([...WT.water.roots, ...WT.cryo.roots]),
      FT = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      RT = yT.e.map((TT => FT[TT])),
      ST = RT.map((TT => {
        let [wT, NT, dT] = TT;
        return xT.y.findIndex((TT => {
          let [yT, rT, xT] = TT;
          return yT === wT && rT === NT && xT === dT
        }))
      }));

    function AT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const NT = dT.i[TT],
        yT = null === NT || void 0 === NT ? void 0 : NT.meta.rootName,
        mT = WT[wT];
      if (!yT || !mT.roots.has(yT)) return null;
      if ((0, rT.n)(yT)) return (0, xT.K)(NT.name) === wT ? GT : null;
      if (yT === xT.l) return oT;
      if (yT === hT) return NT.name.endsWith("|Water") ? VT : null;
      const [BT, FT] = YT.e[(NT.meta.rot || 1) - 1];
      return (0, xT.O)(mT.makers.has(yT) ? "maker" : "user", [-BT, 0, -FT])
    }

    function DT(TT, wT, NT, yT) {
      let rT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: YT
      } = WT[rT];
      return RT.some(((oT, VT) => {
        var hT, mT;
        let [WT, BT, FT] = oT;
        const RT = TT(wT + WT, NT + BT, yT + FT),
          DT = AT(RT, rT);
        return null !== DT && YT.has(null !== (hT = null === (mT = dT.i[RT]) || void 0 === mT ? void 0 : mT.meta.rootName) && void 0 !== hT ? hT : "") && !(0, xT.S)(GT, DT, ST[VT])
      }))
    }

    function MT(TT) {
      const wT = dT.i[TT];
      return wT ? (0, xT.K)(wT.name) : null
    }
    let uT = null;

    function fT(TT) {
      if (!uT) {
        uT = new Map;
        for (const TT of ["water", "cryo"])
          for (let wT = 0; wT < 64; wT++)
            for (const NT of [!1, !0]) uT.set((0, rT.r)(TT, wT, NT), {
              Rm: TT,
              mask: wT,
              full: NT
            })
      }
      return uT.get(TT)
    }
    const kT = new Map(Array.from({
      length: rT.j + 1
    }, ((TT, wT) => [(0, rT.s)(wT), wT])));

    function XT(TT, wT, NT, yT, rT, xT) {
      return RT.some(((YT, GT) => {
        var oT, VT, hT;
        let [mT, WT, BT] = YT;
        if (0 === (xT >> GT & 1)) return !1;
        const FT = null !== (oT = null === (VT = dT.i[TT(wT + mT, NT + WT, yT + BT)]) || void 0 === VT ? void 0 : VT.name) && void 0 !== oT ? oT : "",
          RT = fT(FT);
        return RT ? RT.Rm === rT && RT.full : (null !== (hT = function(TT) {
          var wT;
          return null !== (wT = kT.get(TT)) && void 0 !== wT ? wT : null
        }(FT)) && void 0 !== hT ? hT : 0) > 0
      }))
    }
    class UT {
      constructor() {
        this.reshapeOffsets = RT
      }
      handles(TT) {
        return null !== MT(TT)
      }
      affects(TT) {
        var wT, NT;
        return BT.has(null !== (wT = null === (NT = dT.i[TT]) || void 0 === NT ? void 0 : NT.meta.rootName) && void 0 !== wT ? wT : "")
      }
      placedBy(TT) {
        var wT;
        return (null === (wT = dT.i[TT]) || void 0 === wT ? void 0 : wT.meta.rootName) === rT.d ? rT.g : null
      }
      shape(TT, wT, NT, yT, YT, oT) {
        var VT, hT, mT;
        const WT = null !== (VT = null === (hT = dT.i[YT]) || void 0 === hT ? void 0 : hT.name) && void 0 !== VT ? VT : "",
          BT = oT || WT !== rT.g ? null !== (mT = (0, xT.K)(WT)) && void 0 !== mT ? mT : "water" : function(TT, wT, NT, dT) {
            return RT.some(((yT, rT) => {
              let [YT, oT, VT] = yT;
              const hT = AT(TT(wT + YT, NT + oT, dT + VT), "cryo");
              return null !== hT && "port" !== hT.kind && (0, xT.S)(GT, hT, ST[rT])
            })) ? "cryo" : "water"
          }(TT, wT, NT, yT),
          FT = function(TT, wT, NT, dT) {
            let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              rT = 0;
            return RT.forEach(((YT, oT) => {
              let [VT, hT, mT] = YT;
              const WT = AT(TT(wT + VT, NT + hT, dT + mT), yT);
              WT && (0, xT.S)(GT, WT, ST[oT]) && (rT |= 1 << oT)
            })), rT
          }(TT, wT, NT, yT, BT),
          DT = oT ? function(TT) {
            var wT;
            return !0 === (null === (wT = fT(TT)) || void 0 === wT ? void 0 : wT.full)
          }(WT) : XT(TT, wT, NT, yT, BT, FT);
        return (0, dT.j)((0, rT.r)(BT, FT, DT))
      }
    }
  },
  43016: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT,
      e: () => rT
    });
    const dT = ["Chest", "Loot Chest", "Moonstone Chest"],
      yT = [{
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

    function rT(TT) {
      return yT.find((wT => wT.exactMatch ? TT === wT.name : TT.includes(wT.name)))
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);