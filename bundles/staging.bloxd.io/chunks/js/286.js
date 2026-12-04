export const id = 286;
export const ids = [286];
export const modules = {
  40076: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      g: () => Ps,
      i: () => as
    });
    const Ps = 1 / 2.2,
      as = 2.2;
    Math.sqrt(5);
    let Ys = .001
  },
  40101: (ss, Ms, qs) => {
    function Ps(ss) {
      return parseInt(ss.toString().replace(/\W/g, ""))
    }

    function as(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(ss - Ms) <= qs
    }

    function Ys(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return ss < Ms - Ps || ss > qs + Ps
    }

    function bs(ss, Ms) {
      return ss === Ms ? ss : Math.random() * (Ms - ss) + ss
    }

    function gs(ss, Ms, qs) {
      return ss + (Ms - ss) * qs
    }

    function vs(ss, Ms, qs) {
      let Ps = is(Ms - ss, 360);
      return Ps > 180 && (Ps -= 360), ss + Ps * ds(qs)
    }

    function Fs(ss, Ms, qs) {
      let Ps;
      return Ps = ss != Ms ? ds((qs - ss) / (Ms - ss)) : 0, Ps
    }

    function zs(ss, Ms, qs, Ps, as) {
      const Ys = as * as,
        bs = as * Ys;
      return ss * (2 * bs - 3 * Ys + 1) + qs * (-2 * bs + 3 * Ys) + Ms * (bs - 2 * Ys + as) + Ps * (bs - Ys)
    }

    function Xs(ss, Ms, qs, Ps, as) {
      const Ys = as * as;
      return 6 * (Ys - as) * ss + (3 * Ys - 4 * as + 1) * Ms + 6 * (-Ys + as) * qs + (3 * Ys - 2 * as) * Ps
    }

    function ds(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(qs, Math.max(Ms, ss))
    }

    function os(ss) {
      return ss -= 2 * Math.PI * Math.floor((ss + Math.PI) / (2 * Math.PI))
    }

    function Bs(ss) {
      const Ms = ss.toString(16);
      return ss <= 15 ? ("0" + Ms).toUpperCase() : Ms.toUpperCase()
    }

    function Os(ss) {
      if (Math.log2) return Math.floor(Math.log2(ss));
      if (ss < 0) return NaN;
      if (0 === ss) return -1 / 0;
      let Ms = 0;
      if (ss < 1) {
        for (; ss < 1;) Ms++, ss *= 2;
        Ms = -Ms
      } else if (ss > 1)
        for (; ss > 1;) Ms++, ss = Math.floor(ss / 2);
      return Ms
    }

    function is(ss, Ms) {
      return ss - Math.floor(ss / Ms) * Ms
    }

    function Ds(ss, Ms, qs) {
      return (ss - Ms) / (qs - Ms)
    }

    function ts(ss, Ms, qs) {
      return ss * (qs - Ms) + Ms
    }

    function Gs(ss, Ms) {
      let qs = is(Ms - ss, 360);
      return qs > 180 && (qs -= 360), qs
    }

    function Zs(ss, Ms) {
      const qs = is(ss, 2 * Ms);
      return Ms - Math.abs(qs - Ms)
    }

    function Us(ss, Ms, qs) {
      let Ps = ds(qs);
      return Ps = -2 * Ps * Ps * Ps + 3 * Ps * Ps, Ms * Ps + ss * (1 - Ps)
    }

    function Qs(ss, Ms, qs) {
      let Ps;
      return Ps = Math.abs(Ms - ss) <= qs ? Ms : ss + Math.sign(Ms - ss) * qs, Ps
    }

    function Ws(ss, Ms, qs) {
      const Ps = Gs(ss, Ms);
      let as;
      return as = -qs < Ps && Ps < qs ? Ms : Qs(ss, Ms = ss + Ps, qs), as
    }

    function Es(ss, Ms, qs) {
      return (ss - Ms) / (qs - Ms)
    }

    function cs(ss, Ms, qs) {
      return (qs - Ms) * ss + Ms
    }

    function Ss(ss, Ms) {
      const qs = ss % Ms;
      return 0 === qs ? Ms : Ss(Ms, qs)
    }
    qs.r(Ms), qs.d(Ms, {
      Clamp: () => ds,
      DeltaAngle: () => Gs,
      Denormalize: () => ts,
      ExtractAsInt: () => Ps,
      Hermite: () => zs,
      Hermite1stDerivative: () => Xs,
      HighestCommonFactor: () => Ss,
      ILog2: () => Os,
      InverseLerp: () => Fs,
      Lerp: () => gs,
      LerpAngle: () => vs,
      MoveTowards: () => Qs,
      MoveTowardsAngle: () => Ws,
      Normalize: () => Ds,
      NormalizeRadians: () => os,
      OutsideRange: () => Ys,
      PercentToRange: () => cs,
      PingPong: () => Zs,
      RandomRange: () => bs,
      RangeToPercent: () => Es,
      Repeat: () => is,
      SmoothStep: () => Us,
      ToHex: () => Bs,
      WithinEpsilon: () => as
    })
  },
  40063: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      Matrix: () => Ps.c,
      Quaternion: () => Ps.f,
      RegisterMathVector: () => Ps.g,
      TmpVectors: () => Ps.i,
      Vector2: () => Ps.k,
      uB: () => Ps.l,
      Vector4: () => Ps.o
    });
    var Ps = qs(40067);
    (0, Ps.g)()
  },
  40078: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      const qs = [];
      for (let Ps = 0; Ps < ss; ++Ps) qs.push(Ms());
      return qs
    }

    function as(ss, Ms) {
      return Ps(ss, Ms)
    }
    qs.d(Ms, {
      c: () => Ps,
      f: () => as,
      g: () => bs
    });
    const Ys = ["push", "splice", "pop", "shift", "unshift"];

    function bs(ss, Ms) {
      const qs = Ys.map((qs => function(ss, Ms, qs) {
        const Ps = ss[Ms];
        if ("function" !== typeof Ps) return null;
        const as = function() {
          const Ps = ss.length,
            Ys = as.previous.apply(ss, arguments);
          return qs(Ms, Ps), Ys
        };
        return Ps.next = as, as.previous = Ps, ss[Ms] = as, () => {
          const qs = as.previous;
          if (!qs) return;
          const Ps = as.next;
          Ps ? (qs.next = Ps, Ps.previous = qs) : (qs.next = void 0, ss[Ms] = qs), as.next = void 0, as.previous = void 0
        }
      }(ss, qs, Ms)));
      return () => {
        for (const ss of qs) ss?.()
      }
    }
  },
  40115: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      e: () => as
    });
    const Ps = {};

    function as(ss, Ms) {
      Ps[ss] = Ms
    }

    function Ys(ss) {
      return Ps[ss]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);