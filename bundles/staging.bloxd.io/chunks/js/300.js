export const id = 300;
export const ids = [300];
export const modules = {
  41263: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN,
      h: () => tN,
      k: () => ON
    });
    const tN = 1 / 2.2,
      ON = 2.2;
    Math.sqrt(5);
    let VN = .001
  },
  41289: (NN, nN, eN) => {
    function tN(NN) {
      return parseInt(NN.toString().replace(/\W/g, ""))
    }

    function ON(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(NN - nN) <= eN
    }

    function VN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return NN < nN - tN || NN > eN + tN
    }

    function uN(NN, nN) {
      return NN === nN ? NN : Math.random() * (nN - NN) + NN
    }

    function KN(NN, nN, eN) {
      return NN + (nN - NN) * eN
    }

    function HN(NN, nN, eN) {
      let tN = TN(nN - NN, 360);
      return tN > 180 && (tN -= 360), NN + tN * dN(eN)
    }

    function FN(NN, nN, eN) {
      let tN;
      return tN = NN != nN ? dN((eN - NN) / (nN - NN)) : 0, tN
    }

    function fN(NN, nN, eN, tN, ON) {
      const VN = ON * ON,
        uN = ON * VN;
      return NN * (2 * uN - 3 * VN + 1) + eN * (-2 * uN + 3 * VN) + nN * (uN - 2 * VN + ON) + tN * (uN - VN)
    }

    function rN(NN, nN, eN, tN, ON) {
      const VN = ON * ON;
      return 6 * (VN - ON) * NN + (3 * VN - 4 * ON + 1) * nN + 6 * (-VN + ON) * eN + (3 * VN - 2 * ON) * tN
    }

    function dN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(eN, Math.max(nN, NN))
    }

    function LN(NN) {
      return NN -= 2 * Math.PI * Math.floor((NN + Math.PI) / (2 * Math.PI))
    }

    function BN(NN) {
      const nN = NN.toString(16);
      return NN <= 15 ? ("0" + nN).toUpperCase() : nN.toUpperCase()
    }

    function jN(NN) {
      if (Math.log2) return Math.floor(Math.log2(NN));
      if (NN < 0) return NaN;
      if (0 === NN) return -1 / 0;
      let nN = 0;
      if (NN < 1) {
        for (; NN < 1;) nN++, NN *= 2;
        nN = -nN
      } else if (NN > 1)
        for (; NN > 1;) nN++, NN = Math.floor(NN / 2);
      return nN
    }

    function TN(NN, nN) {
      return NN - Math.floor(NN / nN) * nN
    }

    function hN(NN, nN, eN) {
      return (NN - nN) / (eN - nN)
    }

    function RN(NN, nN, eN) {
      return NN * (eN - nN) + nN
    }

    function XN(NN, nN) {
      let eN = TN(nN - NN, 360);
      return eN > 180 && (eN -= 360), eN
    }

    function YN(NN, nN) {
      const eN = TN(NN, 2 * nN);
      return nN - Math.abs(eN - nN)
    }

    function gN(NN, nN, eN) {
      let tN = dN(eN);
      return tN = -2 * tN * tN * tN + 3 * tN * tN, nN * tN + NN * (1 - tN)
    }

    function JN(NN, nN, eN) {
      let tN;
      return tN = Math.abs(nN - NN) <= eN ? nN : NN + Math.sign(nN - NN) * eN, tN
    }

    function iN(NN, nN, eN) {
      const tN = XN(NN, nN);
      let ON;
      return ON = -eN < tN && tN < eN ? nN : JN(NN, nN = NN + tN, eN), ON
    }

    function wN(NN, nN, eN) {
      return (NN - nN) / (eN - nN)
    }

    function ZN(NN, nN, eN) {
      return (eN - nN) * NN + nN
    }

    function bN(NN, nN) {
      const eN = NN % nN;
      return 0 === eN ? nN : bN(nN, eN)
    }
    eN.r(nN), eN.d(nN, {
      Clamp: () => dN,
      DeltaAngle: () => XN,
      Denormalize: () => RN,
      ExtractAsInt: () => tN,
      Hermite: () => fN,
      Hermite1stDerivative: () => rN,
      HighestCommonFactor: () => bN,
      ILog2: () => jN,
      InverseLerp: () => FN,
      Lerp: () => KN,
      LerpAngle: () => HN,
      MoveTowards: () => JN,
      MoveTowardsAngle: () => iN,
      Normalize: () => hN,
      NormalizeRadians: () => LN,
      OutsideRange: () => VN,
      PercentToRange: () => ZN,
      PingPong: () => YN,
      RandomRange: () => uN,
      RangeToPercent: () => wN,
      Repeat: () => TN,
      SmoothStep: () => gN,
      ToHex: () => BN,
      WithinEpsilon: () => ON
    })
  },
  41252: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      Matrix: () => tN.d,
      Quaternion: () => tN.f,
      RegisterMathVector: () => tN.i,
      TmpVectors: () => tN.m,
      Vector2: () => tN.p,
      AB: () => tN.q,
      Vector4: () => tN.s
    });
    var tN = eN(41256);
    (0, tN.i)()
  },
  41267: (NN, nN, eN) => {
    function tN(NN, nN) {
      const eN = [];
      for (let tN = 0; tN < NN; ++tN) eN.push(nN());
      return eN
    }

    function ON(NN, nN) {
      return tN(NN, nN)
    }
    eN.d(nN, {
      e: () => tN,
      i: () => ON,
      l: () => uN
    });
    const VN = ["push", "splice", "pop", "shift", "unshift"];

    function uN(NN, nN) {
      const eN = VN.map((eN => function(NN, nN, eN) {
        const tN = NN[nN];
        if ("function" !== typeof tN) return null;
        const ON = function() {
          const tN = NN.length,
            VN = ON.previous.apply(NN, arguments);
          return eN(nN, tN), VN
        };
        return tN.next = ON, ON.previous = tN, NN[nN] = ON, () => {
          const eN = ON.previous;
          if (!eN) return;
          const tN = ON.next;
          tN ? (eN.next = tN, tN.previous = eN) : (eN.next = void 0, NN[nN] = eN), ON.next = void 0, ON.previous = void 0
        }
      }(NN, eN, nN)));
      return () => {
        for (const NN of eN) NN?.()
      }
    }
  },
  41304: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      e: () => ON
    });
    const tN = {};

    function ON(NN, nN) {
      tN[NN] = nN
    }

    function VN(NN) {
      return tN[NN]
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);