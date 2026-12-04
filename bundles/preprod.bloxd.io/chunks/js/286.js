export const id = 286;
export const ids = [286];
export const modules = {
  40076: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF,
      f: () => KF,
      j: () => sF
    });
    const KF = 1 / 2.2,
      sF = 2.2;
    Math.sqrt(5);
    let AF = .001
  },
  40104: (FF, cF, IF) => {
    function KF(FF) {
      return parseInt(FF.toString().replace(/\W/g, ""))
    }

    function sF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(FF - cF) <= IF
    }

    function AF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return FF < cF - KF || FF > IF + KF
    }

    function uF(FF, cF) {
      return FF === cF ? FF : Math.random() * (cF - FF) + FF
    }

    function iF(FF, cF, IF) {
      return FF + (cF - FF) * IF
    }

    function bF(FF, cF, IF) {
      let KF = BF(cF - FF, 360);
      return KF > 180 && (KF -= 360), FF + KF * kF(IF)
    }

    function oF(FF, cF, IF) {
      let KF;
      return KF = FF != cF ? kF((IF - FF) / (cF - FF)) : 0, KF
    }

    function rF(FF, cF, IF, KF, sF) {
      const AF = sF * sF,
        uF = sF * AF;
      return FF * (2 * uF - 3 * AF + 1) + IF * (-2 * uF + 3 * AF) + cF * (uF - 2 * AF + sF) + KF * (uF - AF)
    }

    function GF(FF, cF, IF, KF, sF) {
      const AF = sF * sF;
      return 6 * (AF - sF) * FF + (3 * AF - 4 * sF + 1) * cF + 6 * (-AF + sF) * IF + (3 * AF - 2 * sF) * KF
    }

    function kF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(IF, Math.max(cF, FF))
    }

    function QF(FF) {
      return FF -= 2 * Math.PI * Math.floor((FF + Math.PI) / (2 * Math.PI))
    }

    function YF(FF) {
      const cF = FF.toString(16);
      return FF <= 15 ? ("0" + cF).toUpperCase() : cF.toUpperCase()
    }

    function zF(FF) {
      if (Math.log2) return Math.floor(Math.log2(FF));
      if (FF < 0) return NaN;
      if (0 === FF) return -1 / 0;
      let cF = 0;
      if (FF < 1) {
        for (; FF < 1;) cF++, FF *= 2;
        cF = -cF
      } else if (FF > 1)
        for (; FF > 1;) cF++, FF = Math.floor(FF / 2);
      return cF
    }

    function BF(FF, cF) {
      return FF - Math.floor(FF / cF) * cF
    }

    function JF(FF, cF, IF) {
      return (FF - cF) / (IF - cF)
    }

    function SF(FF, cF, IF) {
      return FF * (IF - cF) + cF
    }

    function VF(FF, cF) {
      let IF = BF(cF - FF, 360);
      return IF > 180 && (IF -= 360), IF
    }

    function tF(FF, cF) {
      const IF = BF(FF, 2 * cF);
      return cF - Math.abs(IF - cF)
    }

    function RF(FF, cF, IF) {
      let KF = kF(IF);
      return KF = -2 * KF * KF * KF + 3 * KF * KF, cF * KF + FF * (1 - KF)
    }

    function pF(FF, cF, IF) {
      let KF;
      return KF = Math.abs(cF - FF) <= IF ? cF : FF + Math.sign(cF - FF) * IF, KF
    }

    function fF(FF, cF, IF) {
      const KF = VF(FF, cF);
      let sF;
      return sF = -IF < KF && KF < IF ? cF : pF(FF, cF = FF + KF, IF), sF
    }

    function MF(FF, cF, IF) {
      return (FF - cF) / (IF - cF)
    }

    function eF(FF, cF, IF) {
      return (IF - cF) * FF + cF
    }

    function DF(FF, cF) {
      const IF = FF % cF;
      return 0 === IF ? cF : DF(cF, IF)
    }
    IF.r(cF), IF.d(cF, {
      Clamp: () => kF,
      DeltaAngle: () => VF,
      Denormalize: () => SF,
      ExtractAsInt: () => KF,
      Hermite: () => rF,
      Hermite1stDerivative: () => GF,
      HighestCommonFactor: () => DF,
      ILog2: () => zF,
      InverseLerp: () => oF,
      Lerp: () => iF,
      LerpAngle: () => bF,
      MoveTowards: () => pF,
      MoveTowardsAngle: () => fF,
      Normalize: () => JF,
      NormalizeRadians: () => QF,
      OutsideRange: () => AF,
      PercentToRange: () => eF,
      PingPong: () => tF,
      RandomRange: () => uF,
      RangeToPercent: () => MF,
      Repeat: () => BF,
      SmoothStep: () => RF,
      ToHex: () => YF,
      WithinEpsilon: () => sF
    })
  },
  40068: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      Matrix: () => KF.e,
      Quaternion: () => KF.h,
      RegisterMathVector: () => KF.i,
      TmpVectors: () => KF.l,
      Vector2: () => KF.n,
      vY: () => KF.o,
      Vector4: () => KF.r
    });
    var KF = IF(40071);
    (0, KF.i)()
  },
  40083: (FF, cF, IF) => {
    function KF(FF, cF) {
      const IF = [];
      for (let KF = 0; KF < FF; ++KF) IF.push(cF());
      return IF
    }

    function sF(FF, cF) {
      return KF(FF, cF)
    }
    IF.d(cF, {
      b: () => KF,
      c: () => sF,
      d: () => uF
    });
    const AF = ["push", "splice", "pop", "shift", "unshift"];

    function uF(FF, cF) {
      const IF = AF.map((IF => function(FF, cF, IF) {
        const KF = FF[cF];
        if ("function" !== typeof KF) return null;
        const sF = function() {
          const KF = FF.length,
            AF = sF.previous.apply(FF, arguments);
          return IF(cF, KF), AF
        };
        return KF.next = sF, sF.previous = KF, FF[cF] = sF, () => {
          const IF = sF.previous;
          if (!IF) return;
          const KF = sF.next;
          KF ? (IF.next = KF, KF.previous = IF) : (IF.next = void 0, FF[cF] = IF), sF.next = void 0, sF.previous = void 0
        }
      }(FF, IF, cF)));
      return () => {
        for (const FF of IF) FF?.()
      }
    }
  },
  40111: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      i: () => sF
    });
    const KF = {};

    function sF(FF, cF) {
      KF[FF] = cF
    }

    function AF(FF) {
      return KF[FF]
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);