export const id = 260;
export const ids = [260];
export const modules = {
  38584: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ,
      d: () => eJ,
      f: () => sJ
    });
    const eJ = 1 / 2.2,
      sJ = 2.2;
    Math.sqrt(5);
    let nJ = .001
  },
  38615: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return parseInt(JJ.toString().replace(/\W/g, ""))
    }

    function sJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(JJ - ZJ) <= cJ
    }

    function nJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return JJ < ZJ - eJ || JJ > cJ + eJ
    }

    function WJ(JJ, ZJ) {
      return JJ === ZJ ? JJ : Math.random() * (ZJ - JJ) + JJ
    }

    function PJ(JJ, ZJ, cJ) {
      return JJ + (ZJ - JJ) * cJ
    }

    function xJ(JJ, ZJ, cJ) {
      let eJ = gJ(ZJ - JJ, 360);
      return eJ > 180 && (eJ -= 360), JJ + eJ * SJ(cJ)
    }

    function FJ(JJ, ZJ, cJ) {
      let eJ;
      return eJ = JJ != ZJ ? SJ((cJ - JJ) / (ZJ - JJ)) : 0, eJ
    }

    function iJ(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = sJ * sJ,
        WJ = sJ * nJ;
      return JJ * (2 * WJ - 3 * nJ + 1) + cJ * (-2 * WJ + 3 * nJ) + ZJ * (WJ - 2 * nJ + sJ) + eJ * (WJ - nJ)
    }

    function hJ(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = sJ * sJ;
      return 6 * (nJ - sJ) * JJ + (3 * nJ - 4 * sJ + 1) * ZJ + 6 * (-nJ + sJ) * cJ + (3 * nJ - 2 * sJ) * eJ
    }

    function SJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(cJ, Math.max(ZJ, JJ))
    }

    function RJ(JJ) {
      return JJ -= 2 * Math.PI * Math.floor((JJ + Math.PI) / (2 * Math.PI))
    }

    function CJ(JJ) {
      const ZJ = JJ.toString(16);
      return JJ <= 15 ? ("0" + ZJ).toUpperCase() : ZJ.toUpperCase()
    }

    function tJ(JJ) {
      if (Math.log2) return Math.floor(Math.log2(JJ));
      if (JJ < 0) return NaN;
      if (0 === JJ) return -1 / 0;
      let ZJ = 0;
      if (JJ < 1) {
        for (; JJ < 1;) ZJ++, JJ *= 2;
        ZJ = -ZJ
      } else if (JJ > 1)
        for (; JJ > 1;) ZJ++, JJ = Math.floor(JJ / 2);
      return ZJ
    }

    function gJ(JJ, ZJ) {
      return JJ - Math.floor(JJ / ZJ) * ZJ
    }

    function pJ(JJ, ZJ, cJ) {
      return (JJ - ZJ) / (cJ - ZJ)
    }

    function qJ(JJ, ZJ, cJ) {
      return JJ * (cJ - ZJ) + ZJ
    }

    function jJ(JJ, ZJ) {
      let cJ = gJ(ZJ - JJ, 360);
      return cJ > 180 && (cJ -= 360), cJ
    }

    function IJ(JJ, ZJ) {
      const cJ = gJ(JJ, 2 * ZJ);
      return ZJ - Math.abs(cJ - ZJ)
    }

    function wJ(JJ, ZJ, cJ) {
      let eJ = SJ(cJ);
      return eJ = -2 * eJ * eJ * eJ + 3 * eJ * eJ, ZJ * eJ + JJ * (1 - eJ)
    }

    function LJ(JJ, ZJ, cJ) {
      let eJ;
      return eJ = Math.abs(ZJ - JJ) <= cJ ? ZJ : JJ + Math.sign(ZJ - JJ) * cJ, eJ
    }

    function AJ(JJ, ZJ, cJ) {
      const eJ = jJ(JJ, ZJ);
      let sJ;
      return sJ = -cJ < eJ && eJ < cJ ? ZJ : LJ(JJ, ZJ = JJ + eJ, cJ), sJ
    }

    function bJ(JJ, ZJ, cJ) {
      return (JJ - ZJ) / (cJ - ZJ)
    }

    function EJ(JJ, ZJ, cJ) {
      return (cJ - ZJ) * JJ + ZJ
    }

    function HJ(JJ, ZJ) {
      const cJ = JJ % ZJ;
      return 0 === cJ ? ZJ : HJ(ZJ, cJ)
    }
    cJ.r(ZJ), cJ.d(ZJ, {
      Clamp: () => SJ,
      DeltaAngle: () => jJ,
      Denormalize: () => qJ,
      ExtractAsInt: () => eJ,
      Hermite: () => iJ,
      Hermite1stDerivative: () => hJ,
      HighestCommonFactor: () => HJ,
      ILog2: () => tJ,
      InverseLerp: () => FJ,
      Lerp: () => PJ,
      LerpAngle: () => xJ,
      MoveTowards: () => LJ,
      MoveTowardsAngle: () => AJ,
      Normalize: () => pJ,
      NormalizeRadians: () => RJ,
      OutsideRange: () => nJ,
      PercentToRange: () => EJ,
      PingPong: () => IJ,
      RandomRange: () => WJ,
      RangeToPercent: () => bJ,
      Repeat: () => gJ,
      SmoothStep: () => wJ,
      ToHex: () => CJ,
      WithinEpsilon: () => sJ
    })
  },
  38576: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      Matrix: () => eJ.e,
      Quaternion: () => eJ.f,
      RegisterMathVector: () => eJ.j,
      TmpVectors: () => eJ.k,
      Vector2: () => eJ.n,
      Jt: () => eJ.o,
      Vector4: () => eJ.r
    });
    var eJ = cJ(38579);
    (0, eJ.j)()
  },
  38590: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      const cJ = [];
      for (let eJ = 0; eJ < JJ; ++eJ) cJ.push(ZJ());
      return cJ
    }

    function sJ(JJ, ZJ) {
      return eJ(JJ, ZJ)
    }
    cJ.d(ZJ, {
      d: () => eJ,
      g: () => sJ,
      i: () => WJ
    });
    const nJ = ["push", "splice", "pop", "shift", "unshift"];

    function WJ(JJ, ZJ) {
      const cJ = nJ.map((cJ => function(JJ, ZJ, cJ) {
        const eJ = JJ[ZJ];
        if ("function" !== typeof eJ) return null;
        const sJ = function() {
          const eJ = JJ.length,
            nJ = sJ.previous.apply(JJ, arguments);
          return cJ(ZJ, eJ), nJ
        };
        return eJ.next = sJ, sJ.previous = eJ, JJ[ZJ] = sJ, () => {
          const cJ = sJ.previous;
          if (!cJ) return;
          const eJ = sJ.next;
          eJ ? (cJ.next = eJ, eJ.previous = cJ) : (cJ.next = void 0, JJ[ZJ] = cJ), sJ.next = void 0, sJ.previous = void 0
        }
      }(JJ, cJ, ZJ)));
      return () => {
        for (const JJ of cJ) JJ?.()
      }
    }
  },
  38627: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ,
      f: () => sJ
    });
    const eJ = {};

    function sJ(JJ, ZJ) {
      eJ[JJ] = ZJ
    }

    function nJ(JJ) {
      return eJ[JJ]
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);