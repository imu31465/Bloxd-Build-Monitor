export const id = 286;
export const ids = [286];
export const modules = {
  40179: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      g: () => ks,
      h: () => os
    });
    const ks = 1 / 2.2,
      os = 2.2;
    Math.sqrt(5);
    let Es = .001
  },
  40206: (ss, Cs, ts) => {
    function ks(ss) {
      return parseInt(ss.toString().replace(/\W/g, ""))
    }

    function os(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(ss - Cs) <= ts
    }

    function Es(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return ss < Cs - ks || ss > ts + ks
    }

    function Ps(ss, Cs) {
      return ss === Cs ? ss : Math.random() * (Cs - ss) + ss
    }

    function Os(ss, Cs, ts) {
      return ss + (Cs - ss) * ts
    }

    function zs(ss, Cs, ts) {
      let ks = Ts(Cs - ss, 360);
      return ks > 180 && (ks -= 360), ss + ks * Ds(ts)
    }

    function hs(ss, Cs, ts) {
      let ks;
      return ks = ss != Cs ? Ds((ts - ss) / (Cs - ss)) : 0, ks
    }

    function ps(ss, Cs, ts, ks, os) {
      const Es = os * os,
        Ps = os * Es;
      return ss * (2 * Ps - 3 * Es + 1) + ts * (-2 * Ps + 3 * Es) + Cs * (Ps - 2 * Es + os) + ks * (Ps - Es)
    }

    function xs(ss, Cs, ts, ks, os) {
      const Es = os * os;
      return 6 * (Es - os) * ss + (3 * Es - 4 * os + 1) * Cs + 6 * (-Es + os) * ts + (3 * Es - 2 * os) * ks
    }

    function Ds(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(ts, Math.max(Cs, ss))
    }

    function qs(ss) {
      return ss -= 2 * Math.PI * Math.floor((ss + Math.PI) / (2 * Math.PI))
    }

    function fs(ss) {
      const Cs = ss.toString(16);
      return ss <= 15 ? ("0" + Cs).toUpperCase() : Cs.toUpperCase()
    }

    function Hs(ss) {
      if (Math.log2) return Math.floor(Math.log2(ss));
      if (ss < 0) return NaN;
      if (0 === ss) return -1 / 0;
      let Cs = 0;
      if (ss < 1) {
        for (; ss < 1;) Cs++, ss *= 2;
        Cs = -Cs
      } else if (ss > 1)
        for (; ss > 1;) Cs++, ss = Math.floor(ss / 2);
      return Cs
    }

    function Ts(ss, Cs) {
      return ss - Math.floor(ss / Cs) * Cs
    }

    function Ms(ss, Cs, ts) {
      return (ss - Cs) / (ts - Cs)
    }

    function ws(ss, Cs, ts) {
      return ss * (ts - Cs) + Cs
    }

    function Xs(ss, Cs) {
      let ts = Ts(Cs - ss, 360);
      return ts > 180 && (ts -= 360), ts
    }

    function As(ss, Cs) {
      const ts = Ts(ss, 2 * Cs);
      return Cs - Math.abs(ts - Cs)
    }

    function Ss(ss, Cs, ts) {
      let ks = Ds(ts);
      return ks = -2 * ks * ks * ks + 3 * ks * ks, Cs * ks + ss * (1 - ks)
    }

    function us(ss, Cs, ts) {
      let ks;
      return ks = Math.abs(Cs - ss) <= ts ? Cs : ss + Math.sign(Cs - ss) * ts, ks
    }

    function ns(ss, Cs, ts) {
      const ks = Xs(ss, Cs);
      let os;
      return os = -ts < ks && ks < ts ? Cs : us(ss, Cs = ss + ks, ts), os
    }

    function vs(ss, Cs, ts) {
      return (ss - Cs) / (ts - Cs)
    }

    function ls(ss, Cs, ts) {
      return (ts - Cs) * ss + Cs
    }

    function Vs(ss, Cs) {
      const ts = ss % Cs;
      return 0 === ts ? Cs : Vs(Cs, ts)
    }
    ts.r(Cs), ts.d(Cs, {
      Clamp: () => Ds,
      DeltaAngle: () => Xs,
      Denormalize: () => ws,
      ExtractAsInt: () => ks,
      Hermite: () => ps,
      Hermite1stDerivative: () => xs,
      HighestCommonFactor: () => Vs,
      ILog2: () => Hs,
      InverseLerp: () => hs,
      Lerp: () => Os,
      LerpAngle: () => zs,
      MoveTowards: () => us,
      MoveTowardsAngle: () => ns,
      Normalize: () => Ms,
      NormalizeRadians: () => qs,
      OutsideRange: () => Es,
      PercentToRange: () => ls,
      PingPong: () => As,
      RandomRange: () => Ps,
      RangeToPercent: () => vs,
      Repeat: () => Ts,
      SmoothStep: () => Ss,
      ToHex: () => fs,
      WithinEpsilon: () => os
    })
  },
  40163: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      Matrix: () => ks.b,
      Quaternion: () => ks.d,
      RegisterMathVector: () => ks.g,
      TmpVectors: () => ks.j,
      Vector2: () => ks.n,
      pH: () => ks.r,
      Vector4: () => ks.u
    });
    var ks = ts(40170);
    (0, ks.g)()
  },
  40182: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      const ts = [];
      for (let ks = 0; ks < ss; ++ks) ts.push(Cs());
      return ts
    }

    function os(ss, Cs) {
      return ks(ss, Cs)
    }
    ts.d(Cs, {
      b: () => ks,
      c: () => os,
      d: () => Ps
    });
    const Es = ["push", "splice", "pop", "shift", "unshift"];

    function Ps(ss, Cs) {
      const ts = Es.map((ts => function(ss, Cs, ts) {
        const ks = ss[Cs];
        if ("function" !== typeof ks) return null;
        const os = function() {
          const ks = ss.length,
            Es = os.previous.apply(ss, arguments);
          return ts(Cs, ks), Es
        };
        return ks.next = os, os.previous = ks, ss[Cs] = os, () => {
          const ts = os.previous;
          if (!ts) return;
          const ks = os.next;
          ks ? (ts.next = ks, ks.previous = ts) : (ts.next = void 0, ss[Cs] = ts), os.next = void 0, os.previous = void 0
        }
      }(ss, ts, Cs)));
      return () => {
        for (const ss of ts) ss?.()
      }
    }
  },
  40220: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es,
      g: () => os
    });
    const ks = {};

    function os(ss, Cs) {
      ks[ss] = Cs
    }

    function Es(ss) {
      return ks[ss]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);