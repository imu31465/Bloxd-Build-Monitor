export const id = 273;
export const ids = [273];
export const modules = {
  39416: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF,
      e: () => HF,
      g: () => oF
    });
    const HF = 1 / 2.2,
      oF = 2.2;
    Math.sqrt(5);
    let vF = .001
  },
  39433: (FF, jF, pF) => {
    function HF(FF) {
      return parseInt(FF.toString().replace(/\W/g, ""))
    }

    function oF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(FF - jF) <= pF
    }

    function vF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return FF < jF - HF || FF > pF + HF
    }

    function WF(FF, jF) {
      return FF === jF ? FF : Math.random() * (jF - FF) + FF
    }

    function tF(FF, jF, pF) {
      return FF + (jF - FF) * pF
    }

    function KF(FF, jF, pF) {
      let HF = ZF(jF - FF, 360);
      return HF > 180 && (HF -= 360), FF + HF * gF(pF)
    }

    function zF(FF, jF, pF) {
      let HF;
      return HF = FF != jF ? gF((pF - FF) / (jF - FF)) : 0, HF
    }

    function CF(FF, jF, pF, HF, oF) {
      const vF = oF * oF,
        WF = oF * vF;
      return FF * (2 * WF - 3 * vF + 1) + pF * (-2 * WF + 3 * vF) + jF * (WF - 2 * vF + oF) + HF * (WF - vF)
    }

    function qF(FF, jF, pF, HF, oF) {
      const vF = oF * oF;
      return 6 * (vF - oF) * FF + (3 * vF - 4 * oF + 1) * jF + 6 * (-vF + oF) * pF + (3 * vF - 2 * oF) * HF
    }

    function gF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(pF, Math.max(jF, FF))
    }

    function iF(FF) {
      return FF -= 2 * Math.PI * Math.floor((FF + Math.PI) / (2 * Math.PI))
    }

    function lF(FF) {
      const jF = FF.toString(16);
      return FF <= 15 ? ("0" + jF).toUpperCase() : jF.toUpperCase()
    }

    function sF(FF) {
      if (Math.log2) return Math.floor(Math.log2(FF));
      if (FF < 0) return NaN;
      if (0 === FF) return -1 / 0;
      let jF = 0;
      if (FF < 1) {
        for (; FF < 1;) jF++, FF *= 2;
        jF = -jF
      } else if (FF > 1)
        for (; FF > 1;) jF++, FF = Math.floor(FF / 2);
      return jF
    }

    function ZF(FF, jF) {
      return FF - Math.floor(FF / jF) * jF
    }

    function yF(FF, jF, pF) {
      return (FF - jF) / (pF - jF)
    }

    function JF(FF, jF, pF) {
      return FF * (pF - jF) + jF
    }

    function RF(FF, jF) {
      let pF = ZF(jF - FF, 360);
      return pF > 180 && (pF -= 360), pF
    }

    function DF(FF, jF) {
      const pF = ZF(FF, 2 * jF);
      return jF - Math.abs(pF - jF)
    }

    function hF(FF, jF, pF) {
      let HF = gF(pF);
      return HF = -2 * HF * HF * HF + 3 * HF * HF, jF * HF + FF * (1 - HF)
    }

    function bF(FF, jF, pF) {
      let HF;
      return HF = Math.abs(jF - FF) <= pF ? jF : FF + Math.sign(jF - FF) * pF, HF
    }

    function OF(FF, jF, pF) {
      const HF = RF(FF, jF);
      let oF;
      return oF = -pF < HF && HF < pF ? jF : bF(FF, jF = FF + HF, pF), oF
    }

    function YF(FF, jF, pF) {
      return (FF - jF) / (pF - jF)
    }

    function XF(FF, jF, pF) {
      return (pF - jF) * FF + jF
    }

    function QF(FF, jF) {
      const pF = FF % jF;
      return 0 === pF ? jF : QF(jF, pF)
    }
    pF.r(jF), pF.d(jF, {
      Clamp: () => gF,
      DeltaAngle: () => RF,
      Denormalize: () => JF,
      ExtractAsInt: () => HF,
      Hermite: () => CF,
      Hermite1stDerivative: () => qF,
      HighestCommonFactor: () => QF,
      ILog2: () => sF,
      InverseLerp: () => zF,
      Lerp: () => tF,
      LerpAngle: () => KF,
      MoveTowards: () => bF,
      MoveTowardsAngle: () => OF,
      Normalize: () => yF,
      NormalizeRadians: () => iF,
      OutsideRange: () => vF,
      PercentToRange: () => XF,
      PingPong: () => DF,
      RandomRange: () => WF,
      RangeToPercent: () => YF,
      Repeat: () => ZF,
      SmoothStep: () => hF,
      ToHex: () => lF,
      WithinEpsilon: () => oF
    })
  },
  39408: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      Matrix: () => HF.e,
      Quaternion: () => HF.f,
      RegisterMathVector: () => HF.i,
      TmpVectors: () => HF.m,
      Vector2: () => HF.o,
      wl: () => HF.q,
      Vector4: () => HF.r
    });
    var HF = pF(39410);
    (0, HF.i)()
  },
  39420: (FF, jF, pF) => {
    function HF(FF, jF) {
      const pF = [];
      for (let HF = 0; HF < FF; ++HF) pF.push(jF());
      return pF
    }

    function oF(FF, jF) {
      return HF(FF, jF)
    }
    pF.d(jF, {
      d: () => HF,
      f: () => oF,
      j: () => WF
    });
    const vF = ["push", "splice", "pop", "shift", "unshift"];

    function WF(FF, jF) {
      const pF = vF.map((pF => function(FF, jF, pF) {
        const HF = FF[jF];
        if ("function" !== typeof HF) return null;
        const oF = function() {
          const HF = FF.length,
            vF = oF.previous.apply(FF, arguments);
          return pF(jF, HF), vF
        };
        return HF.next = oF, oF.previous = HF, FF[jF] = oF, () => {
          const pF = oF.previous;
          if (!pF) return;
          const HF = oF.next;
          HF ? (pF.next = HF, HF.previous = pF) : (pF.next = void 0, FF[jF] = pF), oF.next = void 0, oF.previous = void 0
        }
      }(FF, pF, jF)));
      return () => {
        for (const FF of pF) FF?.()
      }
    }
  },
  39443: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      d: () => oF
    });
    const HF = {};

    function oF(FF, jF) {
      HF[FF] = jF
    }

    function vF(FF) {
      return HF[FF]
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);