export const id = 287;
export const ids = [287];
export const modules = {
  40249: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI,
      e: () => WI,
      g: () => QI
    });
    const WI = 1 / 2.2,
      QI = 2.2;
    Math.sqrt(5);
    let TI = .001
  },
  40271: (II, RI, sI) => {
    function WI(II) {
      return parseInt(II.toString().replace(/\W/g, ""))
    }

    function QI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(II - RI) <= sI
    }

    function TI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return II < RI - WI || II > sI + WI
    }

    function eI(II, RI) {
      return II === RI ? II : Math.random() * (RI - II) + II
    }

    function gI(II, RI, sI) {
      return II + (RI - II) * sI
    }

    function MI(II, RI, sI) {
      let WI = XI(RI - II, 360);
      return WI > 180 && (WI -= 360), II + WI * cI(sI)
    }

    function OI(II, RI, sI) {
      let WI;
      return WI = II != RI ? cI((sI - II) / (RI - II)) : 0, WI
    }

    function lI(II, RI, sI, WI, QI) {
      const TI = QI * QI,
        eI = QI * TI;
      return II * (2 * eI - 3 * TI + 1) + sI * (-2 * eI + 3 * TI) + RI * (eI - 2 * TI + QI) + WI * (eI - TI)
    }

    function AI(II, RI, sI, WI, QI) {
      const TI = QI * QI;
      return 6 * (TI - QI) * II + (3 * TI - 4 * QI + 1) * RI + 6 * (-TI + QI) * sI + (3 * TI - 2 * QI) * WI
    }

    function cI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(sI, Math.max(RI, II))
    }

    function zI(II) {
      return II -= 2 * Math.PI * Math.floor((II + Math.PI) / (2 * Math.PI))
    }

    function JI(II) {
      const RI = II.toString(16);
      return II <= 15 ? ("0" + RI).toUpperCase() : RI.toUpperCase()
    }

    function qI(II) {
      if (Math.log2) return Math.floor(Math.log2(II));
      if (II < 0) return NaN;
      if (0 === II) return -1 / 0;
      let RI = 0;
      if (II < 1) {
        for (; II < 1;) RI++, II *= 2;
        RI = -RI
      } else if (II > 1)
        for (; II > 1;) RI++, II = Math.floor(II / 2);
      return RI
    }

    function XI(II, RI) {
      return II - Math.floor(II / RI) * RI
    }

    function wI(II, RI, sI) {
      return (II - RI) / (sI - RI)
    }

    function EI(II, RI, sI) {
      return II * (sI - RI) + RI
    }

    function kI(II, RI) {
      let sI = XI(RI - II, 360);
      return sI > 180 && (sI -= 360), sI
    }

    function bI(II, RI) {
      const sI = XI(II, 2 * RI);
      return RI - Math.abs(sI - RI)
    }

    function xI(II, RI, sI) {
      let WI = cI(sI);
      return WI = -2 * WI * WI * WI + 3 * WI * WI, RI * WI + II * (1 - WI)
    }

    function SI(II, RI, sI) {
      let WI;
      return WI = Math.abs(RI - II) <= sI ? RI : II + Math.sign(RI - II) * sI, WI
    }

    function HI(II, RI, sI) {
      const WI = kI(II, RI);
      let QI;
      return QI = -sI < WI && WI < sI ? RI : SI(II, RI = II + WI, sI), QI
    }

    function pI(II, RI, sI) {
      return (II - RI) / (sI - RI)
    }

    function vI(II, RI, sI) {
      return (sI - RI) * II + RI
    }

    function KI(II, RI) {
      const sI = II % RI;
      return 0 === sI ? RI : KI(RI, sI)
    }
    sI.r(RI), sI.d(RI, {
      Clamp: () => cI,
      DeltaAngle: () => kI,
      Denormalize: () => EI,
      ExtractAsInt: () => WI,
      Hermite: () => lI,
      Hermite1stDerivative: () => AI,
      HighestCommonFactor: () => KI,
      ILog2: () => qI,
      InverseLerp: () => OI,
      Lerp: () => gI,
      LerpAngle: () => MI,
      MoveTowards: () => SI,
      MoveTowardsAngle: () => HI,
      Normalize: () => wI,
      NormalizeRadians: () => zI,
      OutsideRange: () => TI,
      PercentToRange: () => vI,
      PingPong: () => bI,
      RandomRange: () => eI,
      RangeToPercent: () => pI,
      Repeat: () => XI,
      SmoothStep: () => xI,
      ToHex: () => JI,
      WithinEpsilon: () => QI
    })
  },
  40238: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      Matrix: () => WI.c,
      Quaternion: () => WI.d,
      RegisterMathVector: () => WI.g,
      TmpVectors: () => WI.i,
      Vector2: () => WI.j,
      VJ: () => WI.n,
      Vector4: () => WI.r
    });
    var WI = sI(40244);
    (0, WI.g)()
  },
  40251: (II, RI, sI) => {
    function WI(II, RI) {
      const sI = [];
      for (let WI = 0; WI < II; ++WI) sI.push(RI());
      return sI
    }

    function QI(II, RI) {
      return WI(II, RI)
    }
    sI.d(RI, {
      c: () => WI,
      g: () => QI,
      h: () => eI
    });
    const TI = ["push", "splice", "pop", "shift", "unshift"];

    function eI(II, RI) {
      const sI = TI.map((sI => function(II, RI, sI) {
        const WI = II[RI];
        if ("function" !== typeof WI) return null;
        const QI = function() {
          const WI = II.length,
            TI = QI.previous.apply(II, arguments);
          return sI(RI, WI), TI
        };
        return WI.next = QI, QI.previous = WI, II[RI] = QI, () => {
          const sI = QI.previous;
          if (!sI) return;
          const WI = QI.next;
          WI ? (sI.next = WI, WI.previous = sI) : (sI.next = void 0, II[RI] = sI), QI.next = void 0, QI.previous = void 0
        }
      }(II, sI, RI)));
      return () => {
        for (const II of sI) II?.()
      }
    }
  },
  40277: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI,
      e: () => QI
    });
    const WI = {};

    function QI(II, RI) {
      WI[II] = RI
    }

    function TI(II) {
      return WI[II]
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);