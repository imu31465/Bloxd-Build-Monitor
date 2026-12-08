export const id = 294;
export const ids = [294];
export const modules = {
  40976: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP,
      h: () => AP,
      j: () => fP
    });
    const AP = 1 / 2.2,
      fP = 2.2;
    Math.sqrt(5);
    let sP = .001
  },
  41003: (PP, JP, RP) => {
    function AP(PP) {
      return parseInt(PP.toString().replace(/\W/g, ""))
    }

    function fP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(PP - JP) <= RP
    }

    function sP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return PP < JP - AP || PP > RP + AP
    }

    function SP(PP, JP) {
      return PP === JP ? PP : Math.random() * (JP - PP) + PP
    }

    function GP(PP, JP, RP) {
      return PP + (JP - PP) * RP
    }

    function lP(PP, JP, RP) {
      let AP = pP(JP - PP, 360);
      return AP > 180 && (AP -= 360), PP + AP * jP(RP)
    }

    function wP(PP, JP, RP) {
      let AP;
      return AP = PP != JP ? jP((RP - PP) / (JP - PP)) : 0, AP
    }

    function IP(PP, JP, RP, AP, fP) {
      const sP = fP * fP,
        SP = fP * sP;
      return PP * (2 * SP - 3 * sP + 1) + RP * (-2 * SP + 3 * sP) + JP * (SP - 2 * sP + fP) + AP * (SP - sP)
    }

    function gP(PP, JP, RP, AP, fP) {
      const sP = fP * fP;
      return 6 * (sP - fP) * PP + (3 * sP - 4 * fP + 1) * JP + 6 * (-sP + fP) * RP + (3 * sP - 2 * fP) * AP
    }

    function jP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(RP, Math.max(JP, PP))
    }

    function vP(PP) {
      return PP -= 2 * Math.PI * Math.floor((PP + Math.PI) / (2 * Math.PI))
    }

    function yP(PP) {
      const JP = PP.toString(16);
      return PP <= 15 ? ("0" + JP).toUpperCase() : JP.toUpperCase()
    }

    function zP(PP) {
      if (Math.log2) return Math.floor(Math.log2(PP));
      if (PP < 0) return NaN;
      if (0 === PP) return -1 / 0;
      let JP = 0;
      if (PP < 1) {
        for (; PP < 1;) JP++, PP *= 2;
        JP = -JP
      } else if (PP > 1)
        for (; PP > 1;) JP++, PP = Math.floor(PP / 2);
      return JP
    }

    function pP(PP, JP) {
      return PP - Math.floor(PP / JP) * JP
    }

    function xP(PP, JP, RP) {
      return (PP - JP) / (RP - JP)
    }

    function LP(PP, JP, RP) {
      return PP * (RP - JP) + JP
    }

    function HP(PP, JP) {
      let RP = pP(JP - PP, 360);
      return RP > 180 && (RP -= 360), RP
    }

    function ZP(PP, JP) {
      const RP = pP(PP, 2 * JP);
      return JP - Math.abs(RP - JP)
    }

    function nP(PP, JP, RP) {
      let AP = jP(RP);
      return AP = -2 * AP * AP * AP + 3 * AP * AP, JP * AP + PP * (1 - AP)
    }

    function DP(PP, JP, RP) {
      let AP;
      return AP = Math.abs(JP - PP) <= RP ? JP : PP + Math.sign(JP - PP) * RP, AP
    }

    function TP(PP, JP, RP) {
      const AP = HP(PP, JP);
      let fP;
      return fP = -RP < AP && AP < RP ? JP : DP(PP, JP = PP + AP, RP), fP
    }

    function hP(PP, JP, RP) {
      return (PP - JP) / (RP - JP)
    }

    function aP(PP, JP, RP) {
      return (RP - JP) * PP + JP
    }

    function YP(PP, JP) {
      const RP = PP % JP;
      return 0 === RP ? JP : YP(JP, RP)
    }
    RP.r(JP), RP.d(JP, {
      Clamp: () => jP,
      DeltaAngle: () => HP,
      Denormalize: () => LP,
      ExtractAsInt: () => AP,
      Hermite: () => IP,
      Hermite1stDerivative: () => gP,
      HighestCommonFactor: () => YP,
      ILog2: () => zP,
      InverseLerp: () => wP,
      Lerp: () => GP,
      LerpAngle: () => lP,
      MoveTowards: () => DP,
      MoveTowardsAngle: () => TP,
      Normalize: () => xP,
      NormalizeRadians: () => vP,
      OutsideRange: () => sP,
      PercentToRange: () => aP,
      PingPong: () => ZP,
      RandomRange: () => SP,
      RangeToPercent: () => hP,
      Repeat: () => pP,
      SmoothStep: () => nP,
      ToHex: () => yP,
      WithinEpsilon: () => fP
    })
  },
  40965: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      Matrix: () => AP.d,
      Quaternion: () => AP.g,
      RegisterMathVector: () => AP.j,
      TmpVectors: () => AP.m,
      Vector2: () => AP.o,
      Cy: () => AP.s,
      Vector4: () => AP.v
    });
    var AP = RP(40968);
    (0, AP.j)()
  },
  40981: (PP, JP, RP) => {
    function AP(PP, JP) {
      const RP = [];
      for (let AP = 0; AP < PP; ++AP) RP.push(JP());
      return RP
    }

    function fP(PP, JP) {
      return AP(PP, JP)
    }
    RP.d(JP, {
      b: () => AP,
      e: () => fP,
      g: () => SP
    });
    const sP = ["push", "splice", "pop", "shift", "unshift"];

    function SP(PP, JP) {
      const RP = sP.map((RP => function(PP, JP, RP) {
        const AP = PP[JP];
        if ("function" !== typeof AP) return null;
        const fP = function() {
          const AP = PP.length,
            sP = fP.previous.apply(PP, arguments);
          return RP(JP, AP), sP
        };
        return AP.next = fP, fP.previous = AP, PP[JP] = fP, () => {
          const RP = fP.previous;
          if (!RP) return;
          const AP = fP.next;
          AP ? (RP.next = AP, AP.previous = RP) : (RP.next = void 0, PP[JP] = RP), fP.next = void 0, fP.previous = void 0
        }
      }(PP, RP, JP)));
      return () => {
        for (const PP of RP) PP?.()
      }
    }
  },
  41014: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      f: () => fP
    });
    const AP = {};

    function fP(PP, JP) {
      AP[PP] = JP
    }

    function sP(PP) {
      return AP[PP]
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);