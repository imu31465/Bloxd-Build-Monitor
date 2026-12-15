export const id = 357;
export const ids = [357];
export const modules = {
  45589: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => jD,
      f: () => kD,
      g: () => pD,
      j: () => sD,
      n: () => xD,
      r: () => dD,
      s: () => uD
    });
    const kD = 1.001,
      sD = .501,
      UD = .025,
      xD = .75,
      dD = .375,
      uD = 1 - (1 - xD) / (1 - dD);
    const pD = .08,
      zD = 4;

    function jD() {
      const DD = sD,
        JD = UD,
        FD = DD - JD / 2,
        kD = (2 * DD - 2 * JD) / (2 * zD - 1),
        xD = [];
      for (const sD of [-FD, FD])
        for (const UD of [-FD, FD])
          for (let FD = 0; FD < zD; FD++) {
            const dD = -DD + JD + kD * (2 * FD + .5);
            xD.push([kD, JD, JD, dD, sD, UD]), xD.push([JD, kD, JD, sD, dD, UD]), xD.push([JD, JD, kD, sD, UD, dD])
          }
      for (const sD of [-FD, FD])
        for (const DD of [-FD, FD])
          for (const kD of [-FD, FD]) xD.push([JD, JD, JD, sD, DD, kD]);
      return xD
    }
  },
  45631: (DD, JD, FD) => {
    FD.d(JD, {
      B: () => qD,
      F: () => fD,
      H: () => SD,
      I: () => tD,
      L: () => hD,
      O: () => GD,
      R: () => sD,
      b: () => zD,
      f: () => uD,
      j: () => LD,
      m: () => pD,
      q: () => dD,
      r: () => xD,
      u: () => UD,
      w: () => eD,
      z: () => nD
    });
    var kD = FD(12762);

    function sD(DD) {
      return Math.floor(DD).toLocaleString("en-US")
    }
    const UD = 2e3,
      xD = .005,
      dD = .001,
      uD = 2,
      pD = "Fluid Tank",
      zD = "Coolant Mixer",
      jD = 144;

    function tD(DD) {
      const JD = DD.split("|")[0];
      return (0, kD.i)(JD) ? JD === kD.b ? "cryo" : "water" : null
    }
    const eD = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      yD = 63;

    function hD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const FD = JD ? function(DD, JD, FD) {
        const kD = eD.findIndex((kD => {
          let [sD, UD, xD] = kD;
          return sD === DD && UD === JD && xD === FD
        }));
        return kD < 0 ? 0 : 1 << kD
      }(JD[0], JD[1], JD[2]) : 0;
      return "maker" === DD ? {
        kind: DD,
        faces: FD
      } : "user" === DD ? {
        kind: DD,
        faces: yD & ~FD
      } : {
        kind: DD,
        faces: yD
      }
    }

    function rD(DD) {
      return "pipe" === DD || "tank" === DD || "maker" === DD
    }

    function GD(DD, JD, FD) {
      return 0 !== (DD.faces & 1 << FD) && 0 !== (JD.faces & 1 << (1 ^ FD)) && (rD(DD.kind) || rD(JD.kind))
    }
    const BD = (DD, JD, FD, kD) => ({
        input: DD,
        inputAmount: kD,
        output: JD,
        outputAmount: FD
      }),
      LD = {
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
          recipes: [BD("Uranium Grit", "Uranium Pellet", 1, 12), BD("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [BD("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: jD,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function SD(DD, JD) {
      return 1e3 * (null !== JD && void 0 !== JD ? JD : 0) / DD.opMs
    }

    function fD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const FD = SD(LD["Coolant Mixer"], jD) * JD;
      return DD <= 0 ? 0 : Math.ceil(DD / FD - 1e-9)
    }
    const nD = "baf2Water",
      qD = "baf2WaterRequest"
  },
  45618: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => ND,
      c: () => aD
    });
    var kD = FD(12684),
      sD = FD(12723);
    const UD = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var xD = FD(12730),
      dD = FD(45434),
      uD = FD(12728);
    const pD = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function zD(DD) {
      let [JD, FD] = DD;
      return [-FD, JD]
    }

    function jD(DD, JD) {
      return DD[0] === JD[0] && DD[1] === JD[1]
    }

    function tD(DD, JD) {
      return DD[0] * JD[0] + DD[1] * JD[1] === 0
    }
    const eD = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var yD = FD(12753);

    function hD(DD, JD, FD, kD, sD) {
      return JD < yD.m || JD >= yD.m + yD.n || Math.floor(DD / yD.s) === Math.floor(kD / yD.s) && Math.floor(FD / yD.s) === Math.floor(sD / yD.s)
    }
    const rD = "Splitter",
      GD = "Sorting Gate",
      BD = new Set(yD.I),
      LD = new Set([...yD.I, "Belt Loader", "Fast Loader", GD]),
      SD = new Set(yD.o),
      fD = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function nD(DD) {
      var JD, FD;
      return null !== (JD = null === (FD = kD.h[DD]) || void 0 === FD ? void 0 : FD.meta.rootName) && void 0 !== JD ? JD : ""
    }

    function qD(DD) {
      return nD(DD) === yD.f && (0, yD.P)(kD.h[DD].name)
    }
    var ID = FD(12726),
      cD = FD(12736);
    const CD = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function ZD(DD) {
      var JD, FD;
      const sD = null === (JD = kD.h[DD]) || void 0 === JD ? void 0 : JD.meta;
      return (null === sD || void 0 === sD ? void 0 : sD.rootName) !== cD.m ? null : {
        rot: null !== (FD = sD.rot) && void 0 !== FD ? FD : 1,
        half: (0, cD.d)(sD.rootName, sD.metaStr)
      }
    }

    function VD(DD, JD, FD, kD) {
      return ZD(DD(JD, FD, kD))
    }

    function bD(DD, JD) {
      return null !== JD ? (0, cD.c)(cD.m, DD, JD) : 1 === DD ? cD.m : `${cD.m}|meta|rot${DD}`
    }

    function TD(DD, JD, FD, kD, sD) {
      let {
        rot: UD,
        half: xD
      } = sD;
      const [dD, uD] = (0, cD.j)(UD, xD), pD = VD(DD, JD + dD, FD, kD + uD);
      return null !== pD && pD.rot === UD && pD.half === cD.n[xD]
    }
    var iD = FD(12793);
    var mD = FD(45623),
      KD = FD(12740);

    function ED(DD) {
      const JD = kD.h[DD];
      if (void 0 === JD || 0 === DD) return null;
      const {
        rootName: FD,
        rot: sD,
        open: UD,
        metaStr: xD
      } = JD.meta;
      return "door" !== kD.h[FD].model || FD.startsWith("_") || null === sD || null === UD ? null : {
        root: FD,
        rot: sD,
        open: UD,
        hingeRight: (0, KD.e)(xD)
      }
    }

    function YD(DD) {
      let {
        root: JD,
        rot: FD,
        open: sD,
        hingeRight: UD
      } = DD;
      return UD ? (0, kD.i)((0, KD.f)(JD, FD, sD)) : 1 !== FD || sD ? (0, kD.i)(`${JD}|meta|rot${FD}|${sD?"open":"closed"}`) : (0, kD.i)(JD)
    }
    const MD = [new class {
      constructor() {
        this.reshapeOffsets = eD
      }
      handles(DD) {
        var JD;
        return "Stairs" === (null === (JD = kD.h[DD]) || void 0 === JD ? void 0 : JD.model)
      }
      affects(DD) {
        return this.handles(DD)
      }
      shape(DD, JD, FD, sD, UD) {
        const xD = this.stairsOf(UD),
          dD = this.cornerAt(DD, JD, FD, sD, xD),
          pD = xD.half === uD.c.top ? "top" : "bot";
        return (0, kD.i)(`${kD.h[UD].meta.rootName}|meta|rot${xD.rot}|${pD}${null===dD?"":`|${dD}`}`)
      }
      stairsOf(DD) {
        const {
          rot: JD,
          halfblockPlacement: FD
        } = kD.h[DD].meta;
        return {
          rot: JD,
          half: FD
        }
      }
      stairsAt(DD, JD, FD, kD) {
        const sD = DD(JD, FD, kD);
        return this.handles(sD) ? this.stairsOf(sD) : null
      }
      cornerAt(DD, JD, FD, kD, sD) {
        let {
          rot: UD,
          half: xD
        } = sD;
        const dD = pD[UD],
          uD = sD => {
            let [dD, uD] = sD;
            const pD = this.stairsAt(DD, JD + dD, FD, kD + uD);
            return null !== pD && pD.rot === UD && pD.half === xD
          },
          eD = this.stairsAt(DD, JD + dD[0], FD, kD + dD[1]);
        if (null !== eD && eD.half === xD) {
          const DD = pD[eD.rot];
          if (tD(dD, DD) && !uD([-DD[0], -DD[1]])) return jD(DD, zD(dD)) ? "outerLeft" : "outerRight"
        }
        const yD = this.stairsAt(DD, JD - dD[0], FD, kD - dD[1]);
        if (null !== yD && yD.half === xD) {
          const DD = pD[yD.rot];
          if (tD(dD, DD) && !uD(DD)) return jD(DD, zD(dD)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = UD, this.rootIds = new Set(sD.i.map((DD => (0, kD.i)(DD))))
      }
      handles(DD) {
        var JD;
        const FD = null === (JD = kD.h[DD]) || void 0 === JD ? void 0 : JD.meta;
        return void 0 !== FD && this.rootIds.has(FD.rootId)
      }
      affects(DD) {
        return this.handles(DD)
      }
      placedBy(DD) {
        return kD.h[DD].meta.rootName === sD.o ? null : sD.o
      }
      shape(DD, JD, FD, UD, xD) {
        const {
          rootId: dD,
          rootName: uD,
          rot: pD
        } = kD.h[xD].meta;
        let zD = 0;
        return sD.u[pD].forEach(((sD, xD) => {
          var uD;
          let [jD, tD, eD] = sD;
          const yD = null === (uD = kD.h[DD(JD + jD, FD + tD, UD + eD)]) || void 0 === uD ? void 0 : uD.meta;
          (null === yD || void 0 === yD ? void 0 : yD.rootId) === dD && yD.rot === pD && (zD |= 1 << xD)
        })), (0, kD.i)((0, sD.e)(uD, pD, zD))
      }
    }, ...xD.c.map((DD => new dD.b(DD))), new class {
      constructor() {
        this.reshapeOffsets = fD
      }
      handles(DD) {
        const JD = nD(DD);
        return BD.has(JD) || JD === yD.f
      }
      affects(DD) {
        const JD = nD(DD);
        return LD.has(JD) || SD.has(JD) || JD === rD || JD === yD.f || void 0 !== yD.d[JD]
      }
      shape(DD, JD, FD, sD, UD, xD) {
        const {
          rootName: dD,
          rot: uD
        } = kD.h[UD].meta;
        return dD === yD.f ? xD ? UD : function(DD, JD, FD, sD, UD) {
          const [xD, dD] = yD.e[UD - 1];
          for (let uD = 1; uD <= yD.E; uD++) {
            const [pD, zD] = [JD - xD * uD, sD - dD * uD], jD = DD(pD, FD, zD);
            if (nD(jD) === yD.f && kD.h[jD].meta.rot === UD && hD(JD, FD, sD, pD, zD)) return (0, kD.i)((0, yD.V)(UD, !qD(jD)))
          }
          return (0, kD.i)((0, yD.V)(UD, !1))
        }(DD, JD, FD, sD, uD) : (0, kD.i)((0, yD.J)(dD, uD, function(DD, JD, FD, sD, UD) {
          const [xD, dD] = yD.e[UD - 1], uD = (UD, xD) => function(DD, JD, FD) {
            var sD;
            const UD = null === (sD = kD.h[DD]) || void 0 === sD ? void 0 : sD.meta;
            if (!UD) return !1;
            const xD = UD.rootName,
              dD = LD.has(xD) || qD(DD);
            if (!dD && !SD.has(xD) && xD !== rD) return !1;
            const [uD, pD] = yD.e[UD.rot - 1];
            if (dD && uD === -JD && pD === -FD) return !0;
            if (SD.has(xD)) return uD === JD && pD === FD;
            const zD = kD.h[DD].name;
            return (xD === rD ? (0, yD.T)(zD, uD, pD) : xD === GD ? [(0, yD.K)(zD, uD, pD)] : []).some((DD => {
              let [kD, sD] = DD;
              return kD === -JD && sD === -FD
            }))
          }(DD(JD + UD, FD, sD + xD), UD, xD), pD = DD(JD - xD, FD, sD - dD), zD = nD(pD) === rD && kD.h[pD].meta.rot === UD, jD = 1 === yD.d[nD(DD(JD, FD - 1, sD))] || -1 === yD.d[nD(DD(JD, FD + 1, sD))];
          if (jD || zD || uD(-xD, -dD)) return null;
          const tD = uD(-dD, xD),
            eD = uD(dD, -xD);
          if (tD === eD) return null;
          return tD ? "turnLeft" : "turnRight"
        }(DD, JD, FD, sD, uD)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = CD, this.rootId = (0, kD.i)(cD.m)
      }
      handles(DD) {
        var JD;
        return (null === (JD = kD.h[DD]) || void 0 === JD ? void 0 : JD.meta.rootId) === this.rootId
      }
      affects(DD) {
        return this.handles(DD)
      }
      shape(DD, JD, FD, sD, UD, xD, dD) {
        const uD = ZD(UD);
        return xD ? (0, kD.i)(bD(uD.rot, this.reshapedHalf(DD, JD, FD, sD, uD))) : (0, kD.i)(bD(uD.rot, dD ? null : this.placedHalf(DD, JD, FD, sD, uD.rot)))
      }
      placedHalf(DD, JD, FD, kD, sD) {
        const [UD, xD] = ID.c[sD];
        for (const [dD, uD] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const pD = JD + uD * UD,
            zD = kD + uD * xD,
            jD = VD(DD, pD, FD, zD);
          if (null !== jD && jD.rot === sD && (null === jD.half || !TD(DD, pD, FD, zD, jD))) return dD
        }
        return null
      }
      reshapedHalf(DD, JD, FD, kD, sD) {
        if (null !== sD.half && TD(DD, JD, FD, kD, sD)) return sD.half;
        for (const UD of ["right", "left"]) {
          const [xD, dD] = (0, cD.j)(sD.rot, UD), uD = VD(DD, JD + xD, FD, kD + dD);
          if (null !== uD && uD.rot === sD.rot && uD.half === cD.n[UD]) return UD
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(DD) {
        var JD;
        const FD = null === (JD = kD.h[DD]) || void 0 === JD ? void 0 : JD.meta;
        return void 0 !== FD && (0, iD.f)(FD.rootName, kD.h)
      }
      affects() {
        return !1
      }
      shape(DD, JD, FD, sD, UD, xD, dD) {
        if (xD) return UD;
        const {
          rootId: uD,
          rootName: pD
        } = kD.h[UD].meta;
        return dD ? (0, kD.i)((0, iD.i)(pD)) : uD
      }
    }, new mD.b, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(DD) {
        return null !== ED(DD)
      }
      affects() {
        return !1
      }
      shape(DD, JD, FD, kD, sD, UD, xD) {
        const dD = ED(sD);
        if (UD || null === dD) return sD;
        const [uD, pD] = ID.c[dD.rot], zD = ED(DD(JD + uD, FD, kD + pD)), jD = !xD && null !== zD && zD.root === dD.root && zD.rot === dD.rot && !zD.hingeRight;
        return YD({
          ...dD,
          hingeRight: jD
        })
      }
    }];

    function ND(DD, JD, FD, kD, sD) {
      let UD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        xD = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const dD of MD)
        if (dD.handles(sD)) return dD.shape(DD, JD, FD, kD, sD, UD, xD);
      return sD
    }

    function aD(DD) {
      for (const kD of MD) {
        var JD, FD;
        if (kD.handles(DD)) return null !== (JD = null === (FD = kD.placedBy) || void 0 === FD ? void 0 : FD.call(kD, DD)) && void 0 !== JD ? JD : null
      }
      return null
    }
  },
  45623: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => cD,
      c: () => SD,
      e: () => LD
    });
    var kD = FD(12684),
      sD = FD(12711),
      UD = FD(12762),
      xD = FD(45631),
      dD = FD(12753);
    const uD = (0, xD.L)("pipe"),
      pD = (0, xD.L)("tank"),
      zD = (0, xD.L)("port"),
      jD = "Reactor Port";

    function tD(DD, JD, FD) {
      const kD = new Set([UD.d, UD.b, jD, ...JD, ...FD, ...DD ? [xD.m] : []]);
      return {
        makers: new Set(JD),
        roots: kD
      }
    }
    const eD = {
        water: tD(!0, ["Condenser"], ["Centrifuge", "Synthesizer", xD.b]),
        cryo: tD(!1, [xD.b], [])
      },
      yD = new Set([...eD.water.roots, ...eD.cryo.roots]),
      hD = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      rD = sD.g.map((DD => hD[DD])),
      GD = rD.map((DD => {
        let [JD, FD, kD] = DD;
        return xD.w.findIndex((DD => {
          let [sD, UD, xD] = DD;
          return sD === JD && UD === FD && xD === kD
        }))
      }));

    function BD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const FD = kD.h[DD],
        sD = null === FD || void 0 === FD ? void 0 : FD.meta.rootName,
        tD = eD[JD];
      if (!sD || !tD.roots.has(sD)) return null;
      if ((0, UD.i)(sD)) return (0, xD.I)(FD.name) === JD ? uD : null;
      if (sD === xD.m) return pD;
      if (sD === jD) return FD.name.endsWith("|Water") ? zD : null;
      const [yD, hD] = dD.e[(FD.meta.rot || 1) - 1];
      return (0, xD.L)(tD.makers.has(sD) ? "maker" : "user", [-yD, 0, -hD])
    }

    function LD(DD, JD, FD, sD) {
      let UD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: dD
      } = eD[UD];
      return rD.some(((pD, zD) => {
        var jD, tD;
        let [eD, yD, hD] = pD;
        const rD = DD(JD + eD, FD + yD, sD + hD),
          LD = BD(rD, UD);
        return null !== LD && dD.has(null !== (jD = null === (tD = kD.h[rD]) || void 0 === tD ? void 0 : tD.meta.rootName) && void 0 !== jD ? jD : "") && !(0, xD.O)(uD, LD, GD[zD])
      }))
    }

    function SD(DD) {
      const JD = kD.h[DD];
      return JD ? (0, xD.I)(JD.name) : null
    }
    let fD = null;

    function nD(DD) {
      if (!fD) {
        fD = new Map;
        for (const DD of ["water", "cryo"])
          for (let JD = 0; JD < 64; JD++)
            for (const FD of [!1, !0]) fD.set((0, UD.l)(DD, JD, FD), {
              st: DD,
              mask: JD,
              full: FD
            })
      }
      return fD.get(DD)
    }
    const qD = new Map(Array.from({
      length: UD.h + 1
    }, ((DD, JD) => [(0, UD.n)(JD), JD])));

    function ID(DD, JD, FD, sD, UD, xD) {
      return rD.some(((dD, uD) => {
        var pD, zD, jD;
        let [tD, eD, yD] = dD;
        if (0 === (xD >> uD & 1)) return !1;
        const hD = null !== (pD = null === (zD = kD.h[DD(JD + tD, FD + eD, sD + yD)]) || void 0 === zD ? void 0 : zD.name) && void 0 !== pD ? pD : "",
          rD = nD(hD);
        return rD ? rD.st === UD && rD.full : (null !== (jD = function(DD) {
          var JD;
          return null !== (JD = qD.get(DD)) && void 0 !== JD ? JD : null
        }(hD)) && void 0 !== jD ? jD : 0) > 0
      }))
    }
    class cD {
      constructor() {
        this.reshapeOffsets = rD
      }
      handles(DD) {
        return null !== SD(DD)
      }
      affects(DD) {
        var JD, FD;
        return yD.has(null !== (JD = null === (FD = kD.h[DD]) || void 0 === FD ? void 0 : FD.meta.rootName) && void 0 !== JD ? JD : "")
      }
      placedBy(DD) {
        var JD;
        return (null === (JD = kD.h[DD]) || void 0 === JD ? void 0 : JD.meta.rootName) === UD.b ? UD.d : null
      }
      shape(DD, JD, FD, sD, dD, pD) {
        var zD, jD, tD;
        const eD = null !== (zD = null === (jD = kD.h[dD]) || void 0 === jD ? void 0 : jD.name) && void 0 !== zD ? zD : "",
          yD = pD || eD !== UD.d ? null !== (tD = (0, xD.I)(eD)) && void 0 !== tD ? tD : "water" : function(DD, JD, FD, kD) {
            return rD.some(((sD, UD) => {
              let [dD, pD, zD] = sD;
              const jD = BD(DD(JD + dD, FD + pD, kD + zD), "cryo");
              return null !== jD && "port" !== jD.kind && (0, xD.O)(uD, jD, GD[UD])
            })) ? "cryo" : "water"
          }(DD, JD, FD, sD),
          hD = function(DD, JD, FD, kD) {
            let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              UD = 0;
            return rD.forEach(((dD, pD) => {
              let [zD, jD, tD] = dD;
              const eD = BD(DD(JD + zD, FD + jD, kD + tD), sD);
              eD && (0, xD.O)(uD, eD, GD[pD]) && (UD |= 1 << pD)
            })), UD
          }(DD, JD, FD, sD, yD),
          LD = pD ? function(DD) {
            var JD;
            return !0 === (null === (JD = nD(DD)) || void 0 === JD ? void 0 : JD.full)
          }(eD) : ID(DD, JD, FD, sD, yD, hD);
        return (0, kD.i)((0, UD.l)(yD, hD, LD))
      }
    }
  },
  45371: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD,
      g: () => UD
    });
    const kD = ["Chest", "Loot Chest", "Moonstone Chest"],
      sD = [{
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

    function UD(DD) {
      return sD.find((JD => JD.exactMatch ? DD === JD.name : DD.includes(JD.name)))
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);