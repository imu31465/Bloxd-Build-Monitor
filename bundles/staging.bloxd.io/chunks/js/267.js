export const id = 267;
export const ids = [267];
export const modules = {
  39054: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds,
      g: () => Ts,
      h: () => ws
    });
    const Ts = 1 / 2.2,
      ws = 2.2;
    Math.sqrt(5);
    let Ds = .001
  },
  39085: (ss, Qs, fs) => {
    function Ts(ss) {
      return parseInt(ss.toString().replace(/\W/g, ""))
    }

    function ws(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(ss - Qs) <= fs
    }

    function Ds(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return ss < Qs - Ts || ss > fs + Ts
    }

    function Ks(ss, Qs) {
      return ss === Qs ? ss : Math.random() * (Qs - ss) + ss
    }

    function ls(ss, Qs, fs) {
      return ss + (Qs - ss) * fs
    }

    function Fs(ss, Qs, fs) {
      let Ts = Ms(Qs - ss, 360);
      return Ts > 180 && (Ts -= 360), ss + Ts * as(fs)
    }

    function vs(ss, Qs, fs) {
      let Ts;
      return Ts = ss != Qs ? as((fs - ss) / (Qs - ss)) : 0, Ts
    }

    function Us(ss, Qs, fs, Ts, ws) {
      const Ds = ws * ws,
        Ks = ws * Ds;
      return ss * (2 * Ks - 3 * Ds + 1) + fs * (-2 * Ks + 3 * Ds) + Qs * (Ks - 2 * Ds + ws) + Ts * (Ks - Ds)
    }

    function Hs(ss, Qs, fs, Ts, ws) {
      const Ds = ws * ws;
      return 6 * (Ds - ws) * ss + (3 * Ds - 4 * ws + 1) * Qs + 6 * (-Ds + ws) * fs + (3 * Ds - 2 * ws) * Ts
    }

    function as(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(fs, Math.max(Qs, ss))
    }

    function Bs(ss) {
      return ss -= 2 * Math.PI * Math.floor((ss + Math.PI) / (2 * Math.PI))
    }

    function Os(ss) {
      const Qs = ss.toString(16);
      return ss <= 15 ? ("0" + Qs).toUpperCase() : Qs.toUpperCase()
    }

    function As(ss) {
      if (Math.log2) return Math.floor(Math.log2(ss));
      if (ss < 0) return NaN;
      if (0 === ss) return -1 / 0;
      let Qs = 0;
      if (ss < 1) {
        for (; ss < 1;) Qs++, ss *= 2;
        Qs = -Qs
      } else if (ss > 1)
        for (; ss > 1;) Qs++, ss = Math.floor(ss / 2);
      return Qs
    }

    function Ms(ss, Qs) {
      return ss - Math.floor(ss / Qs) * Qs
    }

    function ys(ss, Qs, fs) {
      return (ss - Qs) / (fs - Qs)
    }

    function es(ss, Qs, fs) {
      return ss * (fs - Qs) + Qs
    }

    function ns(ss, Qs) {
      let fs = Ms(Qs - ss, 360);
      return fs > 180 && (fs -= 360), fs
    }

    function Ns(ss, Qs) {
      const fs = Ms(ss, 2 * Qs);
      return Qs - Math.abs(fs - Qs)
    }

    function cs(ss, Qs, fs) {
      let Ts = as(fs);
      return Ts = -2 * Ts * Ts * Ts + 3 * Ts * Ts, Qs * Ts + ss * (1 - Ts)
    }

    function Gs(ss, Qs, fs) {
      let Ts;
      return Ts = Math.abs(Qs - ss) <= fs ? Qs : ss + Math.sign(Qs - ss) * fs, Ts
    }

    function Cs(ss, Qs, fs) {
      const Ts = ns(ss, Qs);
      let ws;
      return ws = -fs < Ts && Ts < fs ? Qs : Gs(ss, Qs = ss + Ts, fs), ws
    }

    function ks(ss, Qs, fs) {
      return (ss - Qs) / (fs - Qs)
    }

    function hs(ss, Qs, fs) {
      return (fs - Qs) * ss + Qs
    }

    function Zs(ss, Qs) {
      const fs = ss % Qs;
      return 0 === fs ? Qs : Zs(Qs, fs)
    }
    fs.r(Qs), fs.d(Qs, {
      Clamp: () => as,
      DeltaAngle: () => ns,
      Denormalize: () => es,
      ExtractAsInt: () => Ts,
      Hermite: () => Us,
      Hermite1stDerivative: () => Hs,
      HighestCommonFactor: () => Zs,
      ILog2: () => As,
      InverseLerp: () => vs,
      Lerp: () => ls,
      LerpAngle: () => Fs,
      MoveTowards: () => Gs,
      MoveTowardsAngle: () => Cs,
      Normalize: () => ys,
      NormalizeRadians: () => Bs,
      OutsideRange: () => Ds,
      PercentToRange: () => hs,
      PingPong: () => Ns,
      RandomRange: () => Ks,
      RangeToPercent: () => ks,
      Repeat: () => Ms,
      SmoothStep: () => cs,
      ToHex: () => Os,
      WithinEpsilon: () => ws
    })
  },
  39044: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      Matrix: () => Ts.c,
      Quaternion: () => Ts.d,
      RegisterMathVector: () => Ts.g,
      TmpVectors: () => Ts.i,
      Vector2: () => Ts.k,
      rO: () => Ts.m,
      Vector4: () => Ts.n
    });
    var Ts = fs(39049);
    (0, Ts.g)()
  },
  39060: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      const fs = [];
      for (let Ts = 0; Ts < ss; ++Ts) fs.push(Qs());
      return fs
    }

    function ws(ss, Qs) {
      return Ts(ss, Qs)
    }
    fs.d(Qs, {
      c: () => Ts,
      f: () => ws,
      j: () => Ks
    });
    const Ds = ["push", "splice", "pop", "shift", "unshift"];

    function Ks(ss, Qs) {
      const fs = Ds.map((fs => function(ss, Qs, fs) {
        const Ts = ss[Qs];
        if ("function" !== typeof Ts) return null;
        const ws = function() {
          const Ts = ss.length,
            Ds = ws.previous.apply(ss, arguments);
          return fs(Qs, Ts), Ds
        };
        return Ts.next = ws, ws.previous = Ts, ss[Qs] = ws, () => {
          const fs = ws.previous;
          if (!fs) return;
          const Ts = ws.next;
          Ts ? (fs.next = Ts, Ts.previous = fs) : (fs.next = void 0, ss[Qs] = fs), ws.next = void 0, ws.previous = void 0
        }
      }(ss, fs, Qs)));
      return () => {
        for (const ss of fs) ss?.()
      }
    }
  },
  39095: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      h: () => ws
    });
    const Ts = {};

    function ws(ss, Qs) {
      Ts[ss] = Qs
    }

    function Ds(ss) {
      return Ts[ss]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);