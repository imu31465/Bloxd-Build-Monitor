export const id = 287;
export const ids = [287];
export const modules = {
  40409: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      h: () => tU,
      k: () => aU
    });
    const tU = 1 / 2.2,
      aU = 2.2;
    Math.sqrt(5);
    let gU = .001
  },
  40429: (UU, uU, FU) => {
    function tU(UU) {
      return parseInt(UU.toString().replace(/\W/g, ""))
    }

    function aU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(UU - uU) <= FU
    }

    function gU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return UU < uU - tU || UU > FU + tU
    }

    function pU(UU, uU) {
      return UU === uU ? UU : Math.random() * (uU - UU) + UU
    }

    function nU(UU, uU, FU) {
      return UU + (uU - UU) * FU
    }

    function NU(UU, uU, FU) {
      let tU = eU(uU - UU, 360);
      return tU > 180 && (tU -= 360), UU + tU * WU(FU)
    }

    function dU(UU, uU, FU) {
      let tU;
      return tU = UU != uU ? WU((FU - UU) / (uU - UU)) : 0, tU
    }

    function AU(UU, uU, FU, tU, aU) {
      const gU = aU * aU,
        pU = aU * gU;
      return UU * (2 * pU - 3 * gU + 1) + FU * (-2 * pU + 3 * gU) + uU * (pU - 2 * gU + aU) + tU * (pU - gU)
    }

    function oU(UU, uU, FU, tU, aU) {
      const gU = aU * aU;
      return 6 * (gU - aU) * UU + (3 * gU - 4 * aU + 1) * uU + 6 * (-gU + aU) * FU + (3 * gU - 2 * aU) * tU
    }

    function WU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(FU, Math.max(uU, UU))
    }

    function KU(UU) {
      return UU -= 2 * Math.PI * Math.floor((UU + Math.PI) / (2 * Math.PI))
    }

    function xU(UU) {
      const uU = UU.toString(16);
      return UU <= 15 ? ("0" + uU).toUpperCase() : uU.toUpperCase()
    }

    function LU(UU) {
      if (Math.log2) return Math.floor(Math.log2(UU));
      if (UU < 0) return NaN;
      if (0 === UU) return -1 / 0;
      let uU = 0;
      if (UU < 1) {
        for (; UU < 1;) uU++, UU *= 2;
        uU = -uU
      } else if (UU > 1)
        for (; UU > 1;) uU++, UU = Math.floor(UU / 2);
      return uU
    }

    function eU(UU, uU) {
      return UU - Math.floor(UU / uU) * uU
    }

    function bU(UU, uU, FU) {
      return (UU - uU) / (FU - uU)
    }

    function qU(UU, uU, FU) {
      return UU * (FU - uU) + uU
    }

    function CU(UU, uU) {
      let FU = eU(uU - UU, 360);
      return FU > 180 && (FU -= 360), FU
    }

    function vU(UU, uU) {
      const FU = eU(UU, 2 * uU);
      return uU - Math.abs(FU - uU)
    }

    function iU(UU, uU, FU) {
      let tU = WU(FU);
      return tU = -2 * tU * tU * tU + 3 * tU * tU, uU * tU + UU * (1 - tU)
    }

    function sU(UU, uU, FU) {
      let tU;
      return tU = Math.abs(uU - UU) <= FU ? uU : UU + Math.sign(uU - UU) * FU, tU
    }

    function GU(UU, uU, FU) {
      const tU = CU(UU, uU);
      let aU;
      return aU = -FU < tU && tU < FU ? uU : sU(UU, uU = UU + tU, FU), aU
    }

    function PU(UU, uU, FU) {
      return (UU - uU) / (FU - uU)
    }

    function hU(UU, uU, FU) {
      return (FU - uU) * UU + uU
    }

    function EU(UU, uU) {
      const FU = UU % uU;
      return 0 === FU ? uU : EU(uU, FU)
    }
    FU.r(uU), FU.d(uU, {
      Clamp: () => WU,
      DeltaAngle: () => CU,
      Denormalize: () => qU,
      ExtractAsInt: () => tU,
      Hermite: () => AU,
      Hermite1stDerivative: () => oU,
      HighestCommonFactor: () => EU,
      ILog2: () => LU,
      InverseLerp: () => dU,
      Lerp: () => nU,
      LerpAngle: () => NU,
      MoveTowards: () => sU,
      MoveTowardsAngle: () => GU,
      Normalize: () => bU,
      NormalizeRadians: () => KU,
      OutsideRange: () => gU,
      PercentToRange: () => hU,
      PingPong: () => vU,
      RandomRange: () => pU,
      RangeToPercent: () => PU,
      Repeat: () => eU,
      SmoothStep: () => iU,
      ToHex: () => xU,
      WithinEpsilon: () => aU
    })
  },
  40392: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      Matrix: () => tU.e,
      Quaternion: () => tU.h,
      RegisterMathVector: () => tU.j,
      TmpVectors: () => tU.m,
      Vector2: () => tU.n,
      tL: () => tU.p,
      Vector4: () => tU.s
    });
    var tU = FU(40401);
    (0, tU.j)()
  },
  40417: (UU, uU, FU) => {
    function tU(UU, uU) {
      const FU = [];
      for (let tU = 0; tU < UU; ++tU) FU.push(uU());
      return FU
    }

    function aU(UU, uU) {
      return tU(UU, uU)
    }
    FU.d(uU, {
      d: () => tU,
      f: () => aU,
      g: () => pU
    });
    const gU = ["push", "splice", "pop", "shift", "unshift"];

    function pU(UU, uU) {
      const FU = gU.map((FU => function(UU, uU, FU) {
        const tU = UU[uU];
        if ("function" !== typeof tU) return null;
        const aU = function() {
          const tU = UU.length,
            gU = aU.previous.apply(UU, arguments);
          return FU(uU, tU), gU
        };
        return tU.next = aU, aU.previous = tU, UU[uU] = aU, () => {
          const FU = aU.previous;
          if (!FU) return;
          const tU = aU.next;
          tU ? (FU.next = tU, tU.previous = FU) : (FU.next = void 0, UU[uU] = FU), aU.next = void 0, aU.previous = void 0
        }
      }(UU, FU, uU)));
      return () => {
        for (const UU of FU) UU?.()
      }
    }
  },
  40440: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      f: () => aU
    });
    const tU = {};

    function aU(UU, uU) {
      tU[UU] = uU
    }

    function gU(UU) {
      return tU[UU]
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);