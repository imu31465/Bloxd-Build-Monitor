export const id = 343;
export const ids = [343];
export const modules = {
  44639: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => ZY,
      e: () => lY,
      h: () => yY,
      k: () => HY,
      o: () => qY,
      q: () => BY,
      u: () => VY
    });
    const lY = 1.001,
      HY = .501,
      vY = .025,
      qY = .75,
      BY = .375,
      VY = 1 - (1 - qY) / (1 - BY);
    const yY = .08,
      pY = 4;

    function ZY() {
      const YY = HY,
        QY = vY,
        bY = YY - QY / 2,
        lY = (2 * YY - 2 * QY) / (2 * pY - 1),
        qY = [];
      for (const HY of [-bY, bY])
        for (const vY of [-bY, bY])
          for (let bY = 0; bY < pY; bY++) {
            const BY = -YY + QY + lY * (2 * bY + .5);
            qY.push([lY, QY, QY, BY, HY, vY]), qY.push([QY, lY, QY, HY, BY, vY]), qY.push([QY, QY, lY, HY, vY, BY])
          }
      for (const HY of [-bY, bY])
        for (const YY of [-bY, bY])
          for (const lY of [-bY, bY]) qY.push([QY, QY, QY, HY, YY, lY]);
      return qY
    }
  },
  44681: (YY, QY, bY) => {
    bY.d(QY, {
      D: () => mY,
      E: () => AY,
      F: () => GY,
      H: () => fY,
      K: () => FY,
      N: () => KY,
      P: () => HY,
      b: () => pY,
      f: () => VY,
      j: () => DY,
      m: () => yY,
      p: () => BY,
      q: () => qY,
      u: () => vY,
      y: () => CY,
      z: () => LY
    });
    var lY = bY(12640);

    function HY(YY) {
      return Math.floor(YY).toLocaleString("en-US")
    }
    const vY = 2e3,
      qY = .005,
      BY = .001,
      VY = 2,
      yY = "Fluid Tank",
      pY = "Coolant Mixer",
      ZY = 144;

    function fY(YY) {
      const QY = YY.split("|")[0];
      return (0, lY.l)(QY) ? QY === lY.e ? "cryo" : "water" : null
    }
    const CY = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      oY = 63;

    function FY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const bY = QY ? function(YY, QY, bY) {
        const lY = CY.findIndex((lY => {
          let [HY, vY, qY] = lY;
          return HY === YY && vY === QY && qY === bY
        }));
        return lY < 0 ? 0 : 1 << lY
      }(QY[0], QY[1], QY[2]) : 0;
      return "maker" === YY ? {
        kind: YY,
        faces: bY
      } : "user" === YY ? {
        kind: YY,
        faces: oY & ~bY
      } : {
        kind: YY,
        faces: oY
      }
    }

    function xY(YY) {
      return "pipe" === YY || "tank" === YY || "maker" === YY
    }

    function KY(YY, QY, bY) {
      return 0 !== (YY.faces & 1 << bY) && 0 !== (QY.faces & 1 << (1 ^ bY)) && (xY(YY.kind) || xY(QY.kind))
    }
    const eY = (YY, QY, bY, lY) => ({
        input: YY,
        inputAmount: lY,
        output: QY,
        outputAmount: bY
      }),
      DY = {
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
          recipes: [eY("Uranium Grit", "Uranium Pellet", 1, 12), eY("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [eY("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: ZY,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function GY(YY, QY) {
      return 1e3 * (null !== QY && void 0 !== QY ? QY : 0) / YY.opMs
    }

    function AY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const bY = GY(DY["Coolant Mixer"], ZY) * QY;
      return YY <= 0 ? 0 : Math.ceil(YY / bY - 1e-9)
    }
    const LY = "baf2Water",
      mY = "baf2WaterRequest"
  },
  44673: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => tY,
      h: () => EY
    });
    var lY = bY(12541),
      HY = bY(12582);
    const vY = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var qY = bY(12602),
      BY = bY(44512),
      VY = bY(12597);
    const yY = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function pY(YY) {
      let [QY, bY] = YY;
      return [-bY, QY]
    }

    function ZY(YY, QY) {
      return YY[0] === QY[0] && YY[1] === QY[1]
    }

    function fY(YY, QY) {
      return YY[0] * QY[0] + YY[1] * QY[1] === 0
    }
    const CY = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var oY = bY(12634);

    function FY(YY, QY, bY, lY, HY) {
      return QY < oY.p || QY >= oY.p + oY.s || Math.floor(YY / oY.x) === Math.floor(lY / oY.x) && Math.floor(bY / oY.x) === Math.floor(HY / oY.x)
    }
    const xY = "Splitter",
      KY = "Sorting Gate",
      eY = new Set(oY.F),
      DY = new Set([...oY.F, "Belt Loader", "Fast Loader", KY]),
      GY = new Set(oY.w),
      AY = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function LY(YY) {
      var QY, bY;
      return null !== (QY = null === (bY = lY.f[YY]) || void 0 === bY ? void 0 : bY.meta.rootName) && void 0 !== QY ? QY : ""
    }

    function mY(YY) {
      return LY(YY) === oY.g && (0, oY.P)(lY.f[YY].name)
    }
    var PY = bY(12590),
      rY = bY(12614);
    const jY = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function cY(YY) {
      var QY, bY;
      const HY = null === (QY = lY.f[YY]) || void 0 === QY ? void 0 : QY.meta;
      return (null === HY || void 0 === HY ? void 0 : HY.rootName) !== rY.m ? null : {
        rot: null !== (bY = HY.rot) && void 0 !== bY ? bY : 1,
        half: (0, rY.d)(HY.rootName, HY.metaStr)
      }
    }

    function hY(YY, QY, bY, lY) {
      return cY(YY(QY, bY, lY))
    }

    function wY(YY, QY) {
      return null !== QY ? (0, rY.c)(rY.m, YY, QY) : 1 === YY ? rY.m : `${rY.m}|meta|rot${YY}`
    }

    function dY(YY, QY, bY, lY, HY) {
      let {
        rot: vY,
        half: qY
      } = HY;
      const [BY, VY] = (0, rY.j)(vY, qY), yY = hY(YY, QY + BY, bY, lY + VY);
      return null !== yY && yY.rot === vY && yY.half === rY.q[qY]
    }
    var gY = bY(12671);
    var zY = bY(44676),
      iY = bY(12619);

    function uY(YY) {
      const QY = lY.f[YY];
      if (void 0 === QY || 0 === YY) return null;
      const {
        rootName: bY,
        rot: HY,
        open: vY,
        metaStr: qY
      } = QY.meta;
      return "door" !== lY.f[bY].model || bY.startsWith("_") || null === HY || null === vY ? null : {
        root: bY,
        rot: HY,
        open: vY,
        hingeRight: (0, iY.j)(qY)
      }
    }

    function OY(YY) {
      let {
        root: QY,
        rot: bY,
        open: HY,
        hingeRight: vY
      } = YY;
      return vY ? (0, lY.h)((0, iY.k)(QY, bY, HY)) : 1 !== bY || HY ? (0, lY.h)(`${QY}|meta|rot${bY}|${HY?"open":"closed"}`) : (0, lY.h)(QY)
    }
    const WY = [new class {
      constructor() {
        this.reshapeOffsets = CY
      }
      handles(YY) {
        var QY;
        return "Stairs" === (null === (QY = lY.f[YY]) || void 0 === QY ? void 0 : QY.model)
      }
      affects(YY) {
        return this.handles(YY)
      }
      shape(YY, QY, bY, HY, vY) {
        const qY = this.stairsOf(vY),
          BY = this.cornerAt(YY, QY, bY, HY, qY),
          yY = qY.half === VY.e.top ? "top" : "bot";
        return (0, lY.h)(`${lY.f[vY].meta.rootName}|meta|rot${qY.rot}|${yY}${null===BY?"":`|${BY}`}`)
      }
      stairsOf(YY) {
        const {
          rot: QY,
          halfblockPlacement: bY
        } = lY.f[YY].meta;
        return {
          rot: QY,
          half: bY
        }
      }
      stairsAt(YY, QY, bY, lY) {
        const HY = YY(QY, bY, lY);
        return this.handles(HY) ? this.stairsOf(HY) : null
      }
      cornerAt(YY, QY, bY, lY, HY) {
        let {
          rot: vY,
          half: qY
        } = HY;
        const BY = yY[vY],
          VY = HY => {
            let [BY, VY] = HY;
            const yY = this.stairsAt(YY, QY + BY, bY, lY + VY);
            return null !== yY && yY.rot === vY && yY.half === qY
          },
          CY = this.stairsAt(YY, QY + BY[0], bY, lY + BY[1]);
        if (null !== CY && CY.half === qY) {
          const YY = yY[CY.rot];
          if (fY(BY, YY) && !VY([-YY[0], -YY[1]])) return ZY(YY, pY(BY)) ? "outerLeft" : "outerRight"
        }
        const oY = this.stairsAt(YY, QY - BY[0], bY, lY - BY[1]);
        if (null !== oY && oY.half === qY) {
          const YY = yY[oY.rot];
          if (fY(BY, YY) && !VY(YY)) return ZY(YY, pY(BY)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = vY, this.rootIds = new Set(HY.i.map((YY => (0, lY.h)(YY))))
      }
      handles(YY) {
        var QY;
        const bY = null === (QY = lY.f[YY]) || void 0 === QY ? void 0 : QY.meta;
        return void 0 !== bY && this.rootIds.has(bY.rootId)
      }
      affects(YY) {
        return this.handles(YY)
      }
      placedBy(YY) {
        return lY.f[YY].meta.rootName === HY.o ? null : HY.o
      }
      shape(YY, QY, bY, vY, qY) {
        const {
          rootId: BY,
          rootName: VY,
          rot: yY
        } = lY.f[qY].meta;
        let pY = 0;
        return HY.w[yY].forEach(((HY, qY) => {
          var VY;
          let [ZY, fY, CY] = HY;
          const oY = null === (VY = lY.f[YY(QY + ZY, bY + fY, vY + CY)]) || void 0 === VY ? void 0 : VY.meta;
          (null === oY || void 0 === oY ? void 0 : oY.rootId) === BY && oY.rot === yY && (pY |= 1 << qY)
        })), (0, lY.h)((0, HY.e)(VY, yY, pY))
      }
    }, ...qY.e.map((YY => new BY.d(YY))), new class {
      constructor() {
        this.reshapeOffsets = AY
      }
      handles(YY) {
        const QY = LY(YY);
        return eY.has(QY) || QY === oY.g
      }
      affects(YY) {
        const QY = LY(YY);
        return DY.has(QY) || GY.has(QY) || QY === xY || QY === oY.g || void 0 !== oY.d[QY]
      }
      shape(YY, QY, bY, HY, vY, qY) {
        const {
          rootName: BY,
          rot: VY
        } = lY.f[vY].meta;
        return BY === oY.g ? qY ? vY : function(YY, QY, bY, HY, vY) {
          const [qY, BY] = oY.f[vY - 1];
          for (let VY = 1; VY <= oY.E; VY++) {
            const [yY, pY] = [QY - qY * VY, HY - BY * VY], ZY = YY(yY, bY, pY);
            if (LY(ZY) === oY.g && lY.f[ZY].meta.rot === vY && FY(QY, bY, HY, yY, pY)) return (0, lY.h)((0, oY.T)(vY, !mY(ZY)))
          }
          return (0, lY.h)((0, oY.T)(vY, !1))
        }(YY, QY, bY, HY, VY) : (0, lY.h)((0, oY.J)(BY, VY, function(YY, QY, bY, HY, vY) {
          const [qY, BY] = oY.f[vY - 1], VY = (vY, qY) => function(YY, QY, bY) {
            var HY;
            const vY = null === (HY = lY.f[YY]) || void 0 === HY ? void 0 : HY.meta;
            if (!vY) return !1;
            const qY = vY.rootName,
              BY = DY.has(qY) || mY(YY);
            if (!BY && !GY.has(qY) && qY !== xY) return !1;
            const [VY, yY] = oY.f[vY.rot - 1];
            if (BY && VY === -QY && yY === -bY) return !0;
            if (GY.has(qY)) return VY === QY && yY === bY;
            const pY = lY.f[YY].name;
            return (qY === xY ? (0, oY.S)(pY, VY, yY) : qY === KY ? [(0, oY.M)(pY, VY, yY)] : []).some((YY => {
              let [lY, HY] = YY;
              return lY === -QY && HY === -bY
            }))
          }(YY(QY + vY, bY, HY + qY), vY, qY), yY = YY(QY - qY, bY, HY - BY), pY = LY(yY) === xY && lY.f[yY].meta.rot === vY, ZY = 1 === oY.d[LY(YY(QY, bY - 1, HY))] || -1 === oY.d[LY(YY(QY, bY + 1, HY))];
          if (ZY || pY || VY(-qY, -BY)) return null;
          const fY = VY(-BY, qY),
            CY = VY(BY, -qY);
          if (fY === CY) return null;
          return fY ? "turnLeft" : "turnRight"
        }(YY, QY, bY, HY, VY)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = jY, this.rootId = (0, lY.h)(rY.m)
      }
      handles(YY) {
        var QY;
        return (null === (QY = lY.f[YY]) || void 0 === QY ? void 0 : QY.meta.rootId) === this.rootId
      }
      affects(YY) {
        return this.handles(YY)
      }
      shape(YY, QY, bY, HY, vY, qY, BY) {
        const VY = cY(vY);
        return qY ? (0, lY.h)(wY(VY.rot, this.reshapedHalf(YY, QY, bY, HY, VY))) : (0, lY.h)(wY(VY.rot, BY ? null : this.placedHalf(YY, QY, bY, HY, VY.rot)))
      }
      placedHalf(YY, QY, bY, lY, HY) {
        const [vY, qY] = PY.c[HY];
        for (const [BY, VY] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const yY = QY + VY * vY,
            pY = lY + VY * qY,
            ZY = hY(YY, yY, bY, pY);
          if (null !== ZY && ZY.rot === HY && (null === ZY.half || !dY(YY, yY, bY, pY, ZY))) return BY
        }
        return null
      }
      reshapedHalf(YY, QY, bY, lY, HY) {
        if (null !== HY.half && dY(YY, QY, bY, lY, HY)) return HY.half;
        for (const vY of ["right", "left"]) {
          const [qY, BY] = (0, rY.j)(HY.rot, vY), VY = hY(YY, QY + qY, bY, lY + BY);
          if (null !== VY && VY.rot === HY.rot && VY.half === rY.q[vY]) return vY
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(YY) {
        var QY;
        const bY = null === (QY = lY.f[YY]) || void 0 === QY ? void 0 : QY.meta;
        return void 0 !== bY && (0, gY.h)(bY.rootName, lY.f)
      }
      affects() {
        return !1
      }
      shape(YY, QY, bY, HY, vY, qY, BY) {
        if (qY) return vY;
        const {
          rootId: VY,
          rootName: yY
        } = lY.f[vY].meta;
        return BY ? (0, lY.h)((0, gY.i)(yY)) : VY
      }
    }, new zY.e, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(YY) {
        return null !== uY(YY)
      }
      affects() {
        return !1
      }
      shape(YY, QY, bY, lY, HY, vY, qY) {
        const BY = uY(HY);
        if (vY || null === BY) return HY;
        const [VY, yY] = PY.c[BY.rot], pY = uY(YY(QY + VY, bY, lY + yY)), ZY = !qY && null !== pY && pY.root === BY.root && pY.rot === BY.rot && !pY.hingeRight;
        return OY({
          ...BY,
          hingeRight: ZY
        })
      }
    }];

    function tY(YY, QY, bY, lY, HY) {
      let vY = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        qY = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const BY of WY)
        if (BY.handles(HY)) return BY.shape(YY, QY, bY, lY, HY, vY, qY);
      return HY
    }

    function EY(YY) {
      for (const lY of WY) {
        var QY, bY;
        if (lY.handles(YY)) return null !== (QY = null === (bY = lY.placedBy) || void 0 === bY ? void 0 : bY.call(lY, YY)) && void 0 !== QY ? QY : null
      }
      return null
    }
  },
  44676: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => rY,
      h: () => GY,
      l: () => DY
    });
    var lY = bY(12541),
      HY = bY(12570),
      vY = bY(12640),
      qY = bY(44681),
      BY = bY(12634);
    const VY = (0, qY.K)("pipe"),
      yY = (0, qY.K)("tank"),
      pY = (0, qY.K)("port"),
      ZY = "Reactor Port";

    function fY(YY, QY, bY) {
      const lY = new Set([vY.h, vY.e, ZY, ...QY, ...bY, ...YY ? [qY.m] : []]);
      return {
        makers: new Set(QY),
        roots: lY
      }
    }
    const CY = {
        water: fY(!0, ["Condenser"], ["Centrifuge", "Synthesizer", qY.b]),
        cryo: fY(!1, [qY.b], [])
      },
      oY = new Set([...CY.water.roots, ...CY.cryo.roots]),
      FY = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      xY = HY.e.map((YY => FY[YY])),
      KY = xY.map((YY => {
        let [QY, bY, lY] = YY;
        return qY.y.findIndex((YY => {
          let [HY, vY, qY] = YY;
          return HY === QY && vY === bY && qY === lY
        }))
      }));

    function eY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const bY = lY.f[YY],
        HY = null === bY || void 0 === bY ? void 0 : bY.meta.rootName,
        fY = CY[QY];
      if (!HY || !fY.roots.has(HY)) return null;
      if ((0, vY.l)(HY)) return (0, qY.H)(bY.name) === QY ? VY : null;
      if (HY === qY.m) return yY;
      if (HY === ZY) return bY.name.endsWith("|Water") ? pY : null;
      const [oY, FY] = BY.f[(bY.meta.rot || 1) - 1];
      return (0, qY.K)(fY.makers.has(HY) ? "maker" : "user", [-oY, 0, -FY])
    }

    function DY(YY, QY, bY, HY) {
      let vY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: BY
      } = CY[vY];
      return xY.some(((yY, pY) => {
        var ZY, fY;
        let [CY, oY, FY] = yY;
        const xY = YY(QY + CY, bY + oY, HY + FY),
          DY = eY(xY, vY);
        return null !== DY && BY.has(null !== (ZY = null === (fY = lY.f[xY]) || void 0 === fY ? void 0 : fY.meta.rootName) && void 0 !== ZY ? ZY : "") && !(0, qY.N)(VY, DY, KY[pY])
      }))
    }

    function GY(YY) {
      const QY = lY.f[YY];
      return QY ? (0, qY.H)(QY.name) : null
    }
    let AY = null;

    function LY(YY) {
      if (!AY) {
        AY = new Map;
        for (const YY of ["water", "cryo"])
          for (let QY = 0; QY < 64; QY++)
            for (const bY of [!1, !0]) AY.set((0, vY.o)(YY, QY, bY), {
              aZ: YY,
              mask: QY,
              full: bY
            })
      }
      return AY.get(YY)
    }
    const mY = new Map(Array.from({
      length: vY.k + 1
    }, ((YY, QY) => [(0, vY.r)(QY), QY])));

    function PY(YY, QY, bY, HY, vY, qY) {
      return xY.some(((BY, VY) => {
        var yY, pY, ZY;
        let [fY, CY, oY] = BY;
        if (0 === (qY >> VY & 1)) return !1;
        const FY = null !== (yY = null === (pY = lY.f[YY(QY + fY, bY + CY, HY + oY)]) || void 0 === pY ? void 0 : pY.name) && void 0 !== yY ? yY : "",
          xY = LY(FY);
        return xY ? xY.aZ === vY && xY.full : (null !== (ZY = function(YY) {
          var QY;
          return null !== (QY = mY.get(YY)) && void 0 !== QY ? QY : null
        }(FY)) && void 0 !== ZY ? ZY : 0) > 0
      }))
    }
    class rY {
      constructor() {
        this.reshapeOffsets = xY
      }
      handles(YY) {
        return null !== GY(YY)
      }
      affects(YY) {
        var QY, bY;
        return oY.has(null !== (QY = null === (bY = lY.f[YY]) || void 0 === bY ? void 0 : bY.meta.rootName) && void 0 !== QY ? QY : "")
      }
      placedBy(YY) {
        var QY;
        return (null === (QY = lY.f[YY]) || void 0 === QY ? void 0 : QY.meta.rootName) === vY.e ? vY.h : null
      }
      shape(YY, QY, bY, HY, BY, yY) {
        var pY, ZY, fY;
        const CY = null !== (pY = null === (ZY = lY.f[BY]) || void 0 === ZY ? void 0 : ZY.name) && void 0 !== pY ? pY : "",
          oY = yY || CY !== vY.h ? null !== (fY = (0, qY.H)(CY)) && void 0 !== fY ? fY : "water" : function(YY, QY, bY, lY) {
            return xY.some(((HY, vY) => {
              let [BY, yY, pY] = HY;
              const ZY = eY(YY(QY + BY, bY + yY, lY + pY), "cryo");
              return null !== ZY && "port" !== ZY.kind && (0, qY.N)(VY, ZY, KY[vY])
            })) ? "cryo" : "water"
          }(YY, QY, bY, HY),
          FY = function(YY, QY, bY, lY) {
            let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              vY = 0;
            return xY.forEach(((BY, yY) => {
              let [pY, ZY, fY] = BY;
              const CY = eY(YY(QY + pY, bY + ZY, lY + fY), HY);
              CY && (0, qY.N)(VY, CY, KY[yY]) && (vY |= 1 << yY)
            })), vY
          }(YY, QY, bY, HY, oY),
          DY = yY ? function(YY) {
            var QY;
            return !0 === (null === (QY = LY(YY)) || void 0 === QY ? void 0 : QY.full)
          }(CY) : PY(YY, QY, bY, HY, oY, FY);
        return (0, lY.h)((0, vY.o)(oY, FY, DY))
      }
    }
  },
  44454: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => lY,
      h: () => vY
    });
    const lY = ["Chest", "Loot Chest", "Moonstone Chest"],
      HY = [{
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

    function vY(YY) {
      return HY.find((QY => QY.exactMatch ? YY === QY.name : YY.includes(QY.name)))
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);