export const id = 260;
export const ids = [260];
export const modules = {
  38552: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX,
      d: () => fX,
      f: () => aX
    });
    const fX = 1 / 2.2,
      aX = 2.2;
    Math.sqrt(5);
    let nX = .001
  },
  38584: (XX, RX, CX) => {
    function fX(XX) {
      return parseInt(XX.toString().replace(/\W/g, ""))
    }

    function aX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(XX - RX) <= CX
    }

    function nX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return XX < RX - fX || XX > CX + fX
    }

    function AX(XX, RX) {
      return XX === RX ? XX : Math.random() * (RX - XX) + XX
    }

    function oX(XX, RX, CX) {
      return XX + (RX - XX) * CX
    }

    function iX(XX, RX, CX) {
      let fX = eX(RX - XX, 360);
      return fX > 180 && (fX -= 360), XX + fX * hX(CX)
    }

    function LX(XX, RX, CX) {
      let fX;
      return fX = XX != RX ? hX((CX - XX) / (RX - XX)) : 0, fX
    }

    function cX(XX, RX, CX, fX, aX) {
      const nX = aX * aX,
        AX = aX * nX;
      return XX * (2 * AX - 3 * nX + 1) + CX * (-2 * AX + 3 * nX) + RX * (AX - 2 * nX + aX) + fX * (AX - nX)
    }

    function dX(XX, RX, CX, fX, aX) {
      const nX = aX * aX;
      return 6 * (nX - aX) * XX + (3 * nX - 4 * aX + 1) * RX + 6 * (-nX + aX) * CX + (3 * nX - 2 * aX) * fX
    }

    function hX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(CX, Math.max(RX, XX))
    }

    function PX(XX) {
      return XX -= 2 * Math.PI * Math.floor((XX + Math.PI) / (2 * Math.PI))
    }

    function GX(XX) {
      const RX = XX.toString(16);
      return XX <= 15 ? ("0" + RX).toUpperCase() : RX.toUpperCase()
    }

    function NX(XX) {
      if (Math.log2) return Math.floor(Math.log2(XX));
      if (XX < 0) return NaN;
      if (0 === XX) return -1 / 0;
      let RX = 0;
      if (XX < 1) {
        for (; XX < 1;) RX++, XX *= 2;
        RX = -RX
      } else if (XX > 1)
        for (; XX > 1;) RX++, XX = Math.floor(XX / 2);
      return RX
    }

    function eX(XX, RX) {
      return XX - Math.floor(XX / RX) * RX
    }

    function bX(XX, RX, CX) {
      return (XX - RX) / (CX - RX)
    }

    function QX(XX, RX, CX) {
      return XX * (CX - RX) + RX
    }

    function TX(XX, RX) {
      let CX = eX(RX - XX, 360);
      return CX > 180 && (CX -= 360), CX
    }

    function uX(XX, RX) {
      const CX = eX(XX, 2 * RX);
      return RX - Math.abs(CX - RX)
    }

    function jX(XX, RX, CX) {
      let fX = hX(CX);
      return fX = -2 * fX * fX * fX + 3 * fX * fX, RX * fX + XX * (1 - fX)
    }

    function SX(XX, RX, CX) {
      let fX;
      return fX = Math.abs(RX - XX) <= CX ? RX : XX + Math.sign(RX - XX) * CX, fX
    }

    function zX(XX, RX, CX) {
      const fX = TX(XX, RX);
      let aX;
      return aX = -CX < fX && fX < CX ? RX : SX(XX, RX = XX + fX, CX), aX
    }

    function WX(XX, RX, CX) {
      return (XX - RX) / (CX - RX)
    }

    function ZX(XX, RX, CX) {
      return (CX - RX) * XX + RX
    }

    function JX(XX, RX) {
      const CX = XX % RX;
      return 0 === CX ? RX : JX(RX, CX)
    }
    CX.r(RX), CX.d(RX, {
      Clamp: () => hX,
      DeltaAngle: () => TX,
      Denormalize: () => QX,
      ExtractAsInt: () => fX,
      Hermite: () => cX,
      Hermite1stDerivative: () => dX,
      HighestCommonFactor: () => JX,
      ILog2: () => NX,
      InverseLerp: () => LX,
      Lerp: () => oX,
      LerpAngle: () => iX,
      MoveTowards: () => SX,
      MoveTowardsAngle: () => zX,
      Normalize: () => bX,
      NormalizeRadians: () => PX,
      OutsideRange: () => nX,
      PercentToRange: () => ZX,
      PingPong: () => uX,
      RandomRange: () => AX,
      RangeToPercent: () => WX,
      Repeat: () => eX,
      SmoothStep: () => jX,
      ToHex: () => GX,
      WithinEpsilon: () => aX
    })
  },
  38542: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      Matrix: () => fX.b,
      Quaternion: () => fX.f,
      RegisterMathVector: () => fX.j,
      TmpVectors: () => fX.m,
      Vector2: () => fX.n,
      tG: () => fX.r,
      Vector4: () => fX.t
    });
    var fX = CX(38547);
    (0, fX.j)()
  },
  38561: (XX, RX, CX) => {
    function fX(XX, RX) {
      const CX = [];
      for (let fX = 0; fX < XX; ++fX) CX.push(RX());
      return CX
    }

    function aX(XX, RX) {
      return fX(XX, RX)
    }
    CX.d(RX, {
      d: () => fX,
      g: () => aX,
      k: () => AX
    });
    const nX = ["push", "splice", "pop", "shift", "unshift"];

    function AX(XX, RX) {
      const CX = nX.map((CX => function(XX, RX, CX) {
        const fX = XX[RX];
        if ("function" !== typeof fX) return null;
        const aX = function() {
          const fX = XX.length,
            nX = aX.previous.apply(XX, arguments);
          return CX(RX, fX), nX
        };
        return fX.next = aX, aX.previous = fX, XX[RX] = aX, () => {
          const CX = aX.previous;
          if (!CX) return;
          const fX = aX.next;
          fX ? (CX.next = fX, fX.previous = CX) : (CX.next = void 0, XX[RX] = CX), aX.next = void 0, aX.previous = void 0
        }
      }(XX, CX, RX)));
      return () => {
        for (const XX of CX) XX?.()
      }
    }
  },
  38593: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      f: () => aX
    });
    const fX = {};

    function aX(XX, RX) {
      fX[XX] = RX
    }

    function nX(XX) {
      return fX[XX]
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);