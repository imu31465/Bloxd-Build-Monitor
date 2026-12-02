export const id = 274;
export const ids = [274];
export const modules = {
  39975: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV,
      h: () => tV,
      l: () => pV
    });
    const tV = 1 / 2.2,
      pV = 2.2;
    Math.sqrt(5);
    let fV = .001
  },
  40003: (VV, XV, PV) => {
    function tV(VV) {
      return parseInt(VV.toString().replace(/\W/g, ""))
    }

    function pV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(VV - XV) <= PV
    }

    function fV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return VV < XV - tV || VV > PV + tV
    }

    function IV(VV, XV) {
      return VV === XV ? VV : Math.random() * (XV - VV) + VV
    }

    function SV(VV, XV, PV) {
      return VV + (XV - VV) * PV
    }

    function gV(VV, XV, PV) {
      let tV = wV(XV - VV, 360);
      return tV > 180 && (tV -= 360), VV + tV * bV(PV)
    }

    function jV(VV, XV, PV) {
      let tV;
      return tV = VV != XV ? bV((PV - VV) / (XV - VV)) : 0, tV
    }

    function ZV(VV, XV, PV, tV, pV) {
      const fV = pV * pV,
        IV = pV * fV;
      return VV * (2 * IV - 3 * fV + 1) + PV * (-2 * IV + 3 * fV) + XV * (IV - 2 * fV + pV) + tV * (IV - fV)
    }

    function cV(VV, XV, PV, tV, pV) {
      const fV = pV * pV;
      return 6 * (fV - pV) * VV + (3 * fV - 4 * pV + 1) * XV + 6 * (-fV + pV) * PV + (3 * fV - 2 * pV) * tV
    }

    function bV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(PV, Math.max(XV, VV))
    }

    function kV(VV) {
      return VV -= 2 * Math.PI * Math.floor((VV + Math.PI) / (2 * Math.PI))
    }

    function LV(VV) {
      const XV = VV.toString(16);
      return VV <= 15 ? ("0" + XV).toUpperCase() : XV.toUpperCase()
    }

    function TV(VV) {
      if (Math.log2) return Math.floor(Math.log2(VV));
      if (VV < 0) return NaN;
      if (0 === VV) return -1 / 0;
      let XV = 0;
      if (VV < 1) {
        for (; VV < 1;) XV++, VV *= 2;
        XV = -XV
      } else if (VV > 1)
        for (; VV > 1;) XV++, VV = Math.floor(VV / 2);
      return XV
    }

    function wV(VV, XV) {
      return VV - Math.floor(VV / XV) * XV
    }

    function nV(VV, XV, PV) {
      return (VV - XV) / (PV - XV)
    }

    function eV(VV, XV, PV) {
      return VV * (PV - XV) + XV
    }

    function sV(VV, XV) {
      let PV = wV(XV - VV, 360);
      return PV > 180 && (PV -= 360), PV
    }

    function YV(VV, XV) {
      const PV = wV(VV, 2 * XV);
      return XV - Math.abs(PV - XV)
    }

    function UV(VV, XV, PV) {
      let tV = bV(PV);
      return tV = -2 * tV * tV * tV + 3 * tV * tV, XV * tV + VV * (1 - tV)
    }

    function CV(VV, XV, PV) {
      let tV;
      return tV = Math.abs(XV - VV) <= PV ? XV : VV + Math.sign(XV - VV) * PV, tV
    }

    function lV(VV, XV, PV) {
      const tV = sV(VV, XV);
      let pV;
      return pV = -PV < tV && tV < PV ? XV : CV(VV, XV = VV + tV, PV), pV
    }

    function EV(VV, XV, PV) {
      return (VV - XV) / (PV - XV)
    }

    function OV(VV, XV, PV) {
      return (PV - XV) * VV + XV
    }

    function FV(VV, XV) {
      const PV = VV % XV;
      return 0 === PV ? XV : FV(XV, PV)
    }
    PV.r(XV), PV.d(XV, {
      Clamp: () => bV,
      DeltaAngle: () => sV,
      Denormalize: () => eV,
      ExtractAsInt: () => tV,
      Hermite: () => ZV,
      Hermite1stDerivative: () => cV,
      HighestCommonFactor: () => FV,
      ILog2: () => TV,
      InverseLerp: () => jV,
      Lerp: () => SV,
      LerpAngle: () => gV,
      MoveTowards: () => CV,
      MoveTowardsAngle: () => lV,
      Normalize: () => nV,
      NormalizeRadians: () => kV,
      OutsideRange: () => fV,
      PercentToRange: () => OV,
      PingPong: () => YV,
      RandomRange: () => IV,
      RangeToPercent: () => EV,
      Repeat: () => wV,
      SmoothStep: () => UV,
      ToHex: () => LV,
      WithinEpsilon: () => pV
    })
  },
  39964: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      Matrix: () => tV.b,
      Quaternion: () => tV.f,
      RegisterMathVector: () => tV.i,
      TmpVectors: () => tV.l,
      Vector2: () => tV.n,
      hL: () => tV.o,
      Vector4: () => tV.r
    });
    var tV = PV(39969);
    (0, tV.i)()
  },
  39982: (VV, XV, PV) => {
    function tV(VV, XV) {
      const PV = [];
      for (let tV = 0; tV < VV; ++tV) PV.push(XV());
      return PV
    }

    function pV(VV, XV) {
      return tV(VV, XV)
    }
    PV.d(XV, {
      b: () => tV,
      d: () => pV,
      h: () => IV
    });
    const fV = ["push", "splice", "pop", "shift", "unshift"];

    function IV(VV, XV) {
      const PV = fV.map((PV => function(VV, XV, PV) {
        const tV = VV[XV];
        if ("function" !== typeof tV) return null;
        const pV = function() {
          const tV = VV.length,
            fV = pV.previous.apply(VV, arguments);
          return PV(XV, tV), fV
        };
        return tV.next = pV, pV.previous = tV, VV[XV] = pV, () => {
          const PV = pV.previous;
          if (!PV) return;
          const tV = pV.next;
          tV ? (PV.next = tV, tV.previous = PV) : (PV.next = void 0, VV[XV] = PV), pV.next = void 0, pV.previous = void 0
        }
      }(VV, PV, XV)));
      return () => {
        for (const VV of PV) VV?.()
      }
    }
  },
  40011: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      g: () => pV
    });
    const tV = {};

    function pV(VV, XV) {
      tV[VV] = XV
    }

    function fV(VV) {
      return tV[VV]
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);