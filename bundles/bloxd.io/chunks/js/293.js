export const id = 293;
export const ids = [293];
export const modules = {
  40630: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      f: () => Yb,
      i: () => Vb
    });
    const Yb = 1 / 2.2,
      Vb = 2.2;
    Math.sqrt(5);
    let Hb = .001
  },
  40659: (bb, Lb, Qb) => {
    function Yb(bb) {
      return parseInt(bb.toString().replace(/\W/g, ""))
    }

    function Vb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(bb - Lb) <= Qb
    }

    function Hb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return bb < Lb - Yb || bb > Qb + Yb
    }

    function Sb(bb, Lb) {
      return bb === Lb ? bb : Math.random() * (Lb - bb) + bb
    }

    function rb(bb, Lb, Qb) {
      return bb + (Lb - bb) * Qb
    }

    function fb(bb, Lb, Qb) {
      let Yb = kb(Lb - bb, 360);
      return Yb > 180 && (Yb -= 360), bb + Yb * wb(Qb)
    }

    function mb(bb, Lb, Qb) {
      let Yb;
      return Yb = bb != Lb ? wb((Qb - bb) / (Lb - bb)) : 0, Yb
    }

    function Ab(bb, Lb, Qb, Yb, Vb) {
      const Hb = Vb * Vb,
        Sb = Vb * Hb;
      return bb * (2 * Sb - 3 * Hb + 1) + Qb * (-2 * Sb + 3 * Hb) + Lb * (Sb - 2 * Hb + Vb) + Yb * (Sb - Hb)
    }

    function Fb(bb, Lb, Qb, Yb, Vb) {
      const Hb = Vb * Vb;
      return 6 * (Hb - Vb) * bb + (3 * Hb - 4 * Vb + 1) * Lb + 6 * (-Hb + Vb) * Qb + (3 * Hb - 2 * Vb) * Yb
    }

    function wb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(Qb, Math.max(Lb, bb))
    }

    function Xb(bb) {
      return bb -= 2 * Math.PI * Math.floor((bb + Math.PI) / (2 * Math.PI))
    }

    function Gb(bb) {
      const Lb = bb.toString(16);
      return bb <= 15 ? ("0" + Lb).toUpperCase() : Lb.toUpperCase()
    }

    function Tb(bb) {
      if (Math.log2) return Math.floor(Math.log2(bb));
      if (bb < 0) return NaN;
      if (0 === bb) return -1 / 0;
      let Lb = 0;
      if (bb < 1) {
        for (; bb < 1;) Lb++, bb *= 2;
        Lb = -Lb
      } else if (bb > 1)
        for (; bb > 1;) Lb++, bb = Math.floor(bb / 2);
      return Lb
    }

    function kb(bb, Lb) {
      return bb - Math.floor(bb / Lb) * Lb
    }

    function ib(bb, Lb, Qb) {
      return (bb - Lb) / (Qb - Lb)
    }

    function ab(bb, Lb, Qb) {
      return bb * (Qb - Lb) + Lb
    }

    function lb(bb, Lb) {
      let Qb = kb(Lb - bb, 360);
      return Qb > 180 && (Qb -= 360), Qb
    }

    function Nb(bb, Lb) {
      const Qb = kb(bb, 2 * Lb);
      return Lb - Math.abs(Qb - Lb)
    }

    function sb(bb, Lb, Qb) {
      let Yb = wb(Qb);
      return Yb = -2 * Yb * Yb * Yb + 3 * Yb * Yb, Lb * Yb + bb * (1 - Yb)
    }

    function xb(bb, Lb, Qb) {
      let Yb;
      return Yb = Math.abs(Lb - bb) <= Qb ? Lb : bb + Math.sign(Lb - bb) * Qb, Yb
    }

    function zb(bb, Lb, Qb) {
      const Yb = lb(bb, Lb);
      let Vb;
      return Vb = -Qb < Yb && Yb < Qb ? Lb : xb(bb, Lb = bb + Yb, Qb), Vb
    }

    function Pb(bb, Lb, Qb) {
      return (bb - Lb) / (Qb - Lb)
    }

    function gb(bb, Lb, Qb) {
      return (Qb - Lb) * bb + Lb
    }

    function Jb(bb, Lb) {
      const Qb = bb % Lb;
      return 0 === Qb ? Lb : Jb(Lb, Qb)
    }
    Qb.r(Lb), Qb.d(Lb, {
      Clamp: () => wb,
      DeltaAngle: () => lb,
      Denormalize: () => ab,
      ExtractAsInt: () => Yb,
      Hermite: () => Ab,
      Hermite1stDerivative: () => Fb,
      HighestCommonFactor: () => Jb,
      ILog2: () => Tb,
      InverseLerp: () => mb,
      Lerp: () => rb,
      LerpAngle: () => fb,
      MoveTowards: () => xb,
      MoveTowardsAngle: () => zb,
      Normalize: () => ib,
      NormalizeRadians: () => Xb,
      OutsideRange: () => Hb,
      PercentToRange: () => gb,
      PingPong: () => Nb,
      RandomRange: () => Sb,
      RangeToPercent: () => Pb,
      Repeat: () => kb,
      SmoothStep: () => sb,
      ToHex: () => Gb,
      WithinEpsilon: () => Vb
    })
  },
  40620: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      Matrix: () => Yb.c,
      Quaternion: () => Yb.d,
      RegisterMathVector: () => Yb.g,
      TmpVectors: () => Yb.h,
      Vector2: () => Yb.i,
      jG: () => Yb.l,
      Vector4: () => Yb.m
    });
    var Yb = Qb(40628);
    (0, Yb.g)()
  },
  40638: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      const Qb = [];
      for (let Yb = 0; Yb < bb; ++Yb) Qb.push(Lb());
      return Qb
    }

    function Vb(bb, Lb) {
      return Yb(bb, Lb)
    }
    Qb.d(Lb, {
      b: () => Yb,
      c: () => Vb,
      e: () => Sb
    });
    const Hb = ["push", "splice", "pop", "shift", "unshift"];

    function Sb(bb, Lb) {
      const Qb = Hb.map((Qb => function(bb, Lb, Qb) {
        const Yb = bb[Lb];
        if ("function" !== typeof Yb) return null;
        const Vb = function() {
          const Yb = bb.length,
            Hb = Vb.previous.apply(bb, arguments);
          return Qb(Lb, Yb), Hb
        };
        return Yb.next = Vb, Vb.previous = Yb, bb[Lb] = Vb, () => {
          const Qb = Vb.previous;
          if (!Qb) return;
          const Yb = Vb.next;
          Yb ? (Qb.next = Yb, Yb.previous = Qb) : (Qb.next = void 0, bb[Lb] = Qb), Vb.next = void 0, Vb.previous = void 0
        }
      }(bb, Qb, Lb)));
      return () => {
        for (const bb of Qb) bb?.()
      }
    }
  },
  40674: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      e: () => Vb
    });
    const Yb = {};

    function Vb(bb, Lb) {
      Yb[bb] = Lb
    }

    function Hb(bb) {
      return Yb[bb]
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);