export const id = 363;
export const ids = [363];
export const modules = {
  46072: (II, JI, iI) => {
    iI.d(JI, {
      c: () => xI,
      g: () => pI,
      k: () => MI,
      m: () => rI,
      p: () => EI,
      s: () => gI,
      w: () => wI
    });
    const pI = 1.001,
      rI = .501,
      mI = .025,
      EI = .75,
      gI = .375,
      wI = 1 - (1 - EI) / (1 - gI);
    const MI = .08,
      uI = 4;

    function xI() {
      const II = rI,
        JI = mI,
        iI = II - JI / 2,
        pI = (2 * II - 2 * JI) / (2 * uI - 1),
        EI = [];
      for (const rI of [-iI, iI])
        for (const mI of [-iI, iI])
          for (let iI = 0; iI < uI; iI++) {
            const gI = -II + JI + pI * (2 * iI + .5);
            EI.push([pI, JI, JI, gI, rI, mI]), EI.push([JI, pI, JI, rI, gI, mI]), EI.push([JI, JI, pI, rI, mI, gI])
          }
      for (const rI of [-iI, iI])
        for (const II of [-iI, iI])
          for (const pI of [-iI, iI]) EI.push([JI, JI, JI, rI, II, pI]);
      return EI
    }
  },
  46114: (II, JI, iI) => {
    iI.d(JI, {
      D: () => KI,
      F: () => yI,
      G: () => ZI,
      I: () => hI,
      M: () => kI,
      Q: () => DI,
      T: () => XI,
      W: () => rI,
      d: () => uI,
      h: () => wI,
      l: () => qI,
      p: () => MI,
      r: () => gI,
      v: () => EI,
      y: () => mI,
      z: () => eI
    });
    var pI = iI(13077);

    function rI(II) {
      return Math.floor(II).toLocaleString("en-US")
    }
    const mI = 2e3,
      EI = .005,
      gI = .001,
      wI = 2,
      MI = "Fluid Tank",
      uI = "Coolant Mixer",
      xI = 144;

    function kI(II) {
      const JI = II.split("|")[0];
      return (0, pI.m)(JI) ? JI === pI.c ? "cryo" : "water" : null
    }
    const eI = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      PI = 63;

    function DI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const iI = JI ? function(II, JI, iI) {
        const pI = eI.findIndex((pI => {
          let [rI, mI, EI] = pI;
          return rI === II && mI === JI && EI === iI
        }));
        return pI < 0 ? 0 : 1 << pI
      }(JI[0], JI[1], JI[2]) : 0;
      return "maker" === II ? {
        kind: II,
        faces: iI
      } : "user" === II ? {
        kind: II,
        faces: PI & ~iI
      } : {
        kind: II,
        faces: PI
      }
    }

    function LI(II) {
      return "pipe" === II || "tank" === II || "maker" === II
    }

    function XI(II, JI, iI) {
      return 0 !== (II.faces & 1 << iI) && 0 !== (JI.faces & 1 << (1 ^ iI)) && (LI(II.kind) || LI(JI.kind))
    }
    const HI = (II, JI, iI, pI) => ({
        input: II,
        inputAmount: pI,
        output: JI,
        outputAmount: iI
      }),
      qI = {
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
          recipes: [HI("Uranium Grit", "Uranium Pellet", 1, 12), HI("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [HI("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: xI,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function hI(II, JI) {
      return 1e3 * (null !== JI && void 0 !== JI ? JI : 0) / II.opMs
    }

    function ZI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const iI = hI(qI["Coolant Mixer"], xI) * JI;
      return II <= 0 ? 0 : Math.ceil(II / iI - 1e-9)
    }
    const KI = "baf2Water",
      yI = "baf2WaterRequest"
  },
  46103: (II, JI, iI) => {
    iI.d(JI, {
      e: () => sI,
      h: () => tI
    });
    var pI = iI(12989),
      rI = iI(13020);
    const mI = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var EI = iI(13040),
      gI = iI(45947),
      wI = iI(13038);
    const MI = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function uI(II) {
      let [JI, iI] = II;
      return [-iI, JI]
    }

    function xI(II, JI) {
      return II[0] === JI[0] && II[1] === JI[1]
    }

    function kI(II, JI) {
      return II[0] * JI[0] + II[1] * JI[1] === 0
    }
    const eI = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var PI = iI(13065);

    function DI(II, JI, iI, pI, rI) {
      return JI < PI.m || JI >= PI.m + PI.p || Math.floor(II / PI.s) === Math.floor(pI / PI.s) && Math.floor(iI / PI.s) === Math.floor(rI / PI.s)
    }
    const LI = "Splitter",
      XI = "Sorting Gate",
      HI = new Set(PI.F),
      qI = new Set([...PI.F, "Belt Loader", "Fast Loader", XI]),
      hI = new Set(PI.q),
      ZI = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function KI(II) {
      var JI, iI;
      return null !== (JI = null === (iI = pI.e[II]) || void 0 === iI ? void 0 : iI.meta.rootName) && void 0 !== JI ? JI : ""
    }

    function yI(II) {
      return KI(II) === PI.f && (0, PI.P)(pI.e[II].name)
    }
    var cI = iI(13029),
      nI = iI(13045);
    const CI = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function FI(II) {
      var JI, iI;
      const rI = null === (JI = pI.e[II]) || void 0 === JI ? void 0 : JI.meta;
      return (null === rI || void 0 === rI ? void 0 : rI.rootName) !== nI.k ? null : {
        rot: null !== (iI = rI.rot) && void 0 !== iI ? iI : 1,
        half: (0, nI.c)(rI.rootName, rI.metaStr)
      }
    }

    function NI(II, JI, iI, pI) {
      return FI(II(JI, iI, pI))
    }

    function AI(II, JI) {
      return null !== JI ? (0, nI.b)(nI.k, II, JI) : 1 === II ? nI.k : `${nI.k}|meta|rot${II}`
    }

    function VI(II, JI, iI, pI, rI) {
      let {
        rot: mI,
        half: EI
      } = rI;
      const [gI, wI] = (0, nI.h)(mI, EI), MI = NI(II, JI + gI, iI, pI + wI);
      return null !== MI && MI.rot === mI && MI.half === nI.l[EI]
    }
    var bI = iI(13102);
    var WI = iI(46110),
      GI = iI(6254);

    function jI(II) {
      const JI = pI.e[II];
      if (void 0 === JI || 0 === II) return null;
      const {
        rootName: iI,
        rot: rI,
        open: mI,
        metaStr: EI
      } = JI.meta;
      return "door" !== pI.e[iI].model || iI.startsWith("_") || null === rI || null === mI ? null : {
        root: iI,
        rot: rI,
        open: mI,
        hingeRight: (0, GI.i)(EI)
      }
    }

    function oI(II) {
      let {
        root: JI,
        rot: iI,
        open: rI,
        hingeRight: mI
      } = II;
      return mI ? (0, pI.g)((0, GI.p)(JI, iI, rI)) : 1 !== iI || rI ? (0, pI.g)(`${JI}|meta|rot${iI}|${rI?"open":"closed"}`) : (0, pI.g)(JI)
    }
    const fI = [new class {
      constructor() {
        this.reshapeOffsets = eI
      }
      handles(II) {
        var JI;
        return "Stairs" === (null === (JI = pI.e[II]) || void 0 === JI ? void 0 : JI.model)
      }
      affects(II) {
        return this.handles(II)
      }
      shape(II, JI, iI, rI, mI) {
        const EI = this.stairsOf(mI),
          gI = this.cornerAt(II, JI, iI, rI, EI),
          MI = EI.half === wI.e.top ? "top" : "bot";
        return (0, pI.g)(`${pI.e[mI].meta.rootName}|meta|rot${EI.rot}|${MI}${null===gI?"":`|${gI}`}`)
      }
      stairsOf(II) {
        const {
          rot: JI,
          halfblockPlacement: iI
        } = pI.e[II].meta;
        return {
          rot: JI,
          half: iI
        }
      }
      stairsAt(II, JI, iI, pI) {
        const rI = II(JI, iI, pI);
        return this.handles(rI) ? this.stairsOf(rI) : null
      }
      cornerAt(II, JI, iI, pI, rI) {
        let {
          rot: mI,
          half: EI
        } = rI;
        const gI = MI[mI],
          wI = rI => {
            let [gI, wI] = rI;
            const MI = this.stairsAt(II, JI + gI, iI, pI + wI);
            return null !== MI && MI.rot === mI && MI.half === EI
          },
          eI = this.stairsAt(II, JI + gI[0], iI, pI + gI[1]);
        if (null !== eI && eI.half === EI) {
          const II = MI[eI.rot];
          if (kI(gI, II) && !wI([-II[0], -II[1]])) return xI(II, uI(gI)) ? "outerLeft" : "outerRight"
        }
        const PI = this.stairsAt(II, JI - gI[0], iI, pI - gI[1]);
        if (null !== PI && PI.half === EI) {
          const II = MI[PI.rot];
          if (kI(gI, II) && !wI(II)) return xI(II, uI(gI)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = mI, this.rootIds = new Set(rI.i.map((II => (0, pI.g)(II))))
      }
      handles(II) {
        var JI;
        const iI = null === (JI = pI.e[II]) || void 0 === JI ? void 0 : JI.meta;
        return void 0 !== iI && this.rootIds.has(iI.rootId)
      }
      affects(II) {
        return this.handles(II)
      }
      placedBy(II) {
        return pI.e[II].meta.rootName === rI.o ? null : rI.o
      }
      shape(II, JI, iI, mI, EI) {
        const {
          rootId: gI,
          rootName: wI,
          rot: MI
        } = pI.e[EI].meta;
        let uI = 0;
        return rI.w[MI].forEach(((rI, EI) => {
          var wI;
          let [xI, kI, eI] = rI;
          const PI = null === (wI = pI.e[II(JI + xI, iI + kI, mI + eI)]) || void 0 === wI ? void 0 : wI.meta;
          (null === PI || void 0 === PI ? void 0 : PI.rootId) === gI && PI.rot === MI && (uI |= 1 << EI)
        })), (0, pI.g)((0, rI.e)(wI, MI, uI))
      }
    }, ...EI.b.map((II => new gI.e(II))), new class {
      constructor() {
        this.reshapeOffsets = ZI
      }
      handles(II) {
        const JI = KI(II);
        return HI.has(JI) || JI === PI.f
      }
      affects(II) {
        const JI = KI(II);
        return qI.has(JI) || hI.has(JI) || JI === LI || JI === PI.f || void 0 !== PI.b[JI]
      }
      shape(II, JI, iI, rI, mI, EI) {
        const {
          rootName: gI,
          rot: wI
        } = pI.e[mI].meta;
        return gI === PI.f ? EI ? mI : function(II, JI, iI, rI, mI) {
          const [EI, gI] = PI.e[mI - 1];
          for (let wI = 1; wI <= PI.D; wI++) {
            const [MI, uI] = [JI - EI * wI, rI - gI * wI], xI = II(MI, iI, uI);
            if (KI(xI) === PI.f && pI.e[xI].meta.rot === mI && DI(JI, iI, rI, MI, uI)) return (0, pI.g)((0, PI._)(mI, !yI(xI)))
          }
          return (0, pI.g)((0, PI._)(mI, !1))
        }(II, JI, iI, rI, wI) : (0, pI.g)((0, PI.J)(gI, wI, function(II, JI, iI, rI, mI) {
          const [EI, gI] = PI.e[mI - 1], wI = (mI, EI) => function(II, JI, iI) {
            var rI;
            const mI = null === (rI = pI.e[II]) || void 0 === rI ? void 0 : rI.meta;
            if (!mI) return !1;
            const EI = mI.rootName,
              gI = qI.has(EI) || yI(II);
            if (!gI && !hI.has(EI) && EI !== LI) return !1;
            const [wI, MI] = PI.e[mI.rot - 1];
            if (gI && wI === -JI && MI === -iI) return !0;
            if (hI.has(EI)) return wI === JI && MI === iI;
            const uI = pI.e[II].name;
            return (EI === LI ? (0, PI.W)(uI, wI, MI) : EI === XI ? [(0, PI.K)(uI, wI, MI)] : []).some((II => {
              let [pI, rI] = II;
              return pI === -JI && rI === -iI
            }))
          }(II(JI + mI, iI, rI + EI), mI, EI), MI = II(JI - EI, iI, rI - gI), uI = KI(MI) === LI && pI.e[MI].meta.rot === mI, xI = 1 === PI.b[KI(II(JI, iI - 1, rI))] || -1 === PI.b[KI(II(JI, iI + 1, rI))];
          if (xI || uI || wI(-EI, -gI)) return null;
          const kI = wI(-gI, EI),
            eI = wI(gI, -EI);
          if (kI === eI) return null;
          return kI ? "turnLeft" : "turnRight"
        }(II, JI, iI, rI, wI)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = CI, this.rootId = (0, pI.g)(nI.k)
      }
      handles(II) {
        var JI;
        return (null === (JI = pI.e[II]) || void 0 === JI ? void 0 : JI.meta.rootId) === this.rootId
      }
      affects(II) {
        return this.handles(II)
      }
      shape(II, JI, iI, rI, mI, EI, gI) {
        const wI = FI(mI);
        return EI ? (0, pI.g)(AI(wI.rot, this.reshapedHalf(II, JI, iI, rI, wI))) : (0, pI.g)(AI(wI.rot, gI ? null : this.placedHalf(II, JI, iI, rI, wI.rot)))
      }
      placedHalf(II, JI, iI, pI, rI) {
        const [mI, EI] = cI.c[rI];
        for (const [gI, wI] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const MI = JI + wI * mI,
            uI = pI + wI * EI,
            xI = NI(II, MI, iI, uI);
          if (null !== xI && xI.rot === rI && (null === xI.half || !VI(II, MI, iI, uI, xI))) return gI
        }
        return null
      }
      reshapedHalf(II, JI, iI, pI, rI) {
        if (null !== rI.half && VI(II, JI, iI, pI, rI)) return rI.half;
        for (const mI of ["right", "left"]) {
          const [EI, gI] = (0, nI.h)(rI.rot, mI), wI = NI(II, JI + EI, iI, pI + gI);
          if (null !== wI && wI.rot === rI.rot && wI.half === nI.l[mI]) return mI
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(II) {
        var JI;
        const iI = null === (JI = pI.e[II]) || void 0 === JI ? void 0 : JI.meta;
        return void 0 !== iI && (0, bI.g)(iI.rootName, pI.e)
      }
      affects() {
        return !1
      }
      shape(II, JI, iI, rI, mI, EI, gI) {
        if (EI) return mI;
        const {
          rootId: wI,
          rootName: MI
        } = pI.e[mI].meta;
        return gI ? (0, pI.g)((0, bI.k)(MI)) : wI
      }
    }, new WI.c, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(II) {
        return null !== jI(II)
      }
      affects() {
        return !1
      }
      shape(II, JI, iI, pI, rI, mI, EI) {
        const gI = jI(rI);
        if (mI || null === gI) return rI;
        const [wI, MI] = cI.c[gI.rot], uI = jI(II(JI + wI, iI, pI + MI)), xI = !EI && null !== uI && uI.root === gI.root && uI.rot === gI.rot && !uI.hingeRight;
        return oI({
          ...gI,
          hingeRight: xI
        })
      }
    }];

    function sI(II, JI, iI, pI, rI) {
      let mI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        EI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const gI of fI)
        if (gI.handles(rI)) return gI.shape(II, JI, iI, pI, rI, mI, EI);
      return rI
    }

    function tI(II) {
      for (const pI of fI) {
        var JI, iI;
        if (pI.handles(II)) return null !== (JI = null === (iI = pI.placedBy) || void 0 === iI ? void 0 : iI.call(pI, II)) && void 0 !== JI ? JI : null
      }
      return null
    }
  },
  46110: (II, JI, iI) => {
    iI.d(JI, {
      c: () => nI,
      e: () => hI,
      i: () => qI
    });
    var pI = iI(12989),
      rI = iI(13011),
      mI = iI(13077),
      EI = iI(46114),
      gI = iI(13065);
    const wI = (0, EI.Q)("pipe"),
      MI = (0, EI.Q)("tank"),
      uI = (0, EI.Q)("port"),
      xI = "Reactor Port";

    function kI(II, JI, iI) {
      const pI = new Set([mI.f, mI.c, xI, ...JI, ...iI, ...II ? [EI.p] : []]);
      return {
        makers: new Set(JI),
        roots: pI
      }
    }
    const eI = {
        water: kI(!0, ["Condenser"], ["Centrifuge", "Synthesizer", EI.d]),
        cryo: kI(!1, [EI.d], [])
      },
      PI = new Set([...eI.water.roots, ...eI.cryo.roots]),
      DI = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      LI = rI.h.map((II => DI[II])),
      XI = LI.map((II => {
        let [JI, iI, pI] = II;
        return EI.z.findIndex((II => {
          let [rI, mI, EI] = II;
          return rI === JI && mI === iI && EI === pI
        }))
      }));

    function HI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const iI = pI.e[II],
        rI = null === iI || void 0 === iI ? void 0 : iI.meta.rootName,
        kI = eI[JI];
      if (!rI || !kI.roots.has(rI)) return null;
      if ((0, mI.m)(rI)) return (0, EI.M)(iI.name) === JI ? wI : null;
      if (rI === EI.p) return MI;
      if (rI === xI) return iI.name.endsWith("|Water") ? uI : null;
      const [PI, DI] = gI.e[(iI.meta.rot || 1) - 1];
      return (0, EI.Q)(kI.makers.has(rI) ? "maker" : "user", [-PI, 0, -DI])
    }

    function qI(II, JI, iI, rI) {
      let mI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: gI
      } = eI[mI];
      return LI.some(((MI, uI) => {
        var xI, kI;
        let [eI, PI, DI] = MI;
        const LI = II(JI + eI, iI + PI, rI + DI),
          qI = HI(LI, mI);
        return null !== qI && gI.has(null !== (xI = null === (kI = pI.e[LI]) || void 0 === kI ? void 0 : kI.meta.rootName) && void 0 !== xI ? xI : "") && !(0, EI.T)(wI, qI, XI[uI])
      }))
    }

    function hI(II) {
      const JI = pI.e[II];
      return JI ? (0, EI.M)(JI.name) : null
    }
    let ZI = null;

    function KI(II) {
      if (!ZI) {
        ZI = new Map;
        for (const II of ["water", "cryo"])
          for (let JI = 0; JI < 64; JI++)
            for (const iI of [!1, !0]) ZI.set((0, mI.n)(II, JI, iI), {
              Pk: II,
              mask: JI,
              full: iI
            })
      }
      return ZI.get(II)
    }
    const yI = new Map(Array.from({
      length: mI.i + 1
    }, ((II, JI) => [(0, mI.q)(JI), JI])));

    function cI(II, JI, iI, rI, mI, EI) {
      return LI.some(((gI, wI) => {
        var MI, uI, xI;
        let [kI, eI, PI] = gI;
        if (0 === (EI >> wI & 1)) return !1;
        const DI = null !== (MI = null === (uI = pI.e[II(JI + kI, iI + eI, rI + PI)]) || void 0 === uI ? void 0 : uI.name) && void 0 !== MI ? MI : "",
          LI = KI(DI);
        return LI ? LI.Pk === mI && LI.full : (null !== (xI = function(II) {
          var JI;
          return null !== (JI = yI.get(II)) && void 0 !== JI ? JI : null
        }(DI)) && void 0 !== xI ? xI : 0) > 0
      }))
    }
    class nI {
      constructor() {
        this.reshapeOffsets = LI
      }
      handles(II) {
        return null !== hI(II)
      }
      affects(II) {
        var JI, iI;
        return PI.has(null !== (JI = null === (iI = pI.e[II]) || void 0 === iI ? void 0 : iI.meta.rootName) && void 0 !== JI ? JI : "")
      }
      placedBy(II) {
        var JI;
        return (null === (JI = pI.e[II]) || void 0 === JI ? void 0 : JI.meta.rootName) === mI.c ? mI.f : null
      }
      shape(II, JI, iI, rI, gI, MI) {
        var uI, xI, kI;
        const eI = null !== (uI = null === (xI = pI.e[gI]) || void 0 === xI ? void 0 : xI.name) && void 0 !== uI ? uI : "",
          PI = MI || eI !== mI.f ? null !== (kI = (0, EI.M)(eI)) && void 0 !== kI ? kI : "water" : function(II, JI, iI, pI) {
            return LI.some(((rI, mI) => {
              let [gI, MI, uI] = rI;
              const xI = HI(II(JI + gI, iI + MI, pI + uI), "cryo");
              return null !== xI && "port" !== xI.kind && (0, EI.T)(wI, xI, XI[mI])
            })) ? "cryo" : "water"
          }(II, JI, iI, rI),
          DI = function(II, JI, iI, pI) {
            let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              mI = 0;
            return LI.forEach(((gI, MI) => {
              let [uI, xI, kI] = gI;
              const eI = HI(II(JI + uI, iI + xI, pI + kI), rI);
              eI && (0, EI.T)(wI, eI, XI[MI]) && (mI |= 1 << MI)
            })), mI
          }(II, JI, iI, rI, PI),
          qI = MI ? function(II) {
            var JI;
            return !0 === (null === (JI = KI(II)) || void 0 === JI ? void 0 : JI.full)
          }(eI) : cI(II, JI, iI, rI, PI, DI);
        return (0, pI.g)((0, mI.n)(PI, DI, qI))
      }
    }
  },
  45910: (II, JI, iI) => {
    iI.d(JI, {
      c: () => pI,
      g: () => mI
    });
    const pI = ["Chest", "Loot Chest", "Moonstone Chest"],
      rI = [{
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

    function mI(II) {
      return rI.find((JI => JI.exactMatch ? II === JI.name : II.includes(JI.name)))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);