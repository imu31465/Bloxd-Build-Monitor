export const id = 287;
export const ids = [287];
export const modules = {
  40277: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      d: () => fs,
      e: () => Bs
    });
    const fs = 1 / 2.2,
      Bs = 2.2;
    Math.sqrt(5);
    let Gs = .001
  },
  40301: (ss, ds, xs) => {
    function fs(ss) {
      return parseInt(ss.toString().replace(/\W/g, ""))
    }

    function Bs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(ss - ds) <= xs
    }

    function Gs(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return ss < ds - fs || ss > xs + fs
    }

    function Ys(ss, ds) {
      return ss === ds ? ss : Math.random() * (ds - ss) + ss
    }

    function Xs(ss, ds, xs) {
      return ss + (ds - ss) * xs
    }

    function rs(ss, ds, xs) {
      let fs = Fs(ds - ss, 360);
      return fs > 180 && (fs -= 360), ss + fs * Ks(xs)
    }

    function Es(ss, ds, xs) {
      let fs;
      return fs = ss != ds ? Ks((xs - ss) / (ds - ss)) : 0, fs
    }

    function qs(ss, ds, xs, fs, Bs) {
      const Gs = Bs * Bs,
        Ys = Bs * Gs;
      return ss * (2 * Ys - 3 * Gs + 1) + xs * (-2 * Ys + 3 * Gs) + ds * (Ys - 2 * Gs + Bs) + fs * (Ys - Gs)
    }

    function Ns(ss, ds, xs, fs, Bs) {
      const Gs = Bs * Bs;
      return 6 * (Gs - Bs) * ss + (3 * Gs - 4 * Bs + 1) * ds + 6 * (-Gs + Bs) * xs + (3 * Gs - 2 * Bs) * fs
    }

    function Ks(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(xs, Math.max(ds, ss))
    }

    function ws(ss) {
      return ss -= 2 * Math.PI * Math.floor((ss + Math.PI) / (2 * Math.PI))
    }

    function Ls(ss) {
      const ds = ss.toString(16);
      return ss <= 15 ? ("0" + ds).toUpperCase() : ds.toUpperCase()
    }

    function Vs(ss) {
      if (Math.log2) return Math.floor(Math.log2(ss));
      if (ss < 0) return NaN;
      if (0 === ss) return -1 / 0;
      let ds = 0;
      if (ss < 1) {
        for (; ss < 1;) ds++, ss *= 2;
        ds = -ds
      } else if (ss > 1)
        for (; ss > 1;) ds++, ss = Math.floor(ss / 2);
      return ds
    }

    function Fs(ss, ds) {
      return ss - Math.floor(ss / ds) * ds
    }

    function is(ss, ds, xs) {
      return (ss - ds) / (xs - ds)
    }

    function Os(ss, ds, xs) {
      return ss * (xs - ds) + ds
    }

    function ps(ss, ds) {
      let xs = Fs(ds - ss, 360);
      return xs > 180 && (xs -= 360), xs
    }

    function us(ss, ds) {
      const xs = Fs(ss, 2 * ds);
      return ds - Math.abs(xs - ds)
    }

    function gs(ss, ds, xs) {
      let fs = Ks(xs);
      return fs = -2 * fs * fs * fs + 3 * fs * fs, ds * fs + ss * (1 - fs)
    }

    function es(ss, ds, xs) {
      let fs;
      return fs = Math.abs(ds - ss) <= xs ? ds : ss + Math.sign(ds - ss) * xs, fs
    }

    function Rs(ss, ds, xs) {
      const fs = ps(ss, ds);
      let Bs;
      return Bs = -xs < fs && fs < xs ? ds : es(ss, ds = ss + fs, xs), Bs
    }

    function Ss(ss, ds, xs) {
      return (ss - ds) / (xs - ds)
    }

    function bs(ss, ds, xs) {
      return (xs - ds) * ss + ds
    }

    function Ws(ss, ds) {
      const xs = ss % ds;
      return 0 === xs ? ds : Ws(ds, xs)
    }
    xs.r(ds), xs.d(ds, {
      Clamp: () => Ks,
      DeltaAngle: () => ps,
      Denormalize: () => Os,
      ExtractAsInt: () => fs,
      Hermite: () => qs,
      Hermite1stDerivative: () => Ns,
      HighestCommonFactor: () => Ws,
      ILog2: () => Vs,
      InverseLerp: () => Es,
      Lerp: () => Xs,
      LerpAngle: () => rs,
      MoveTowards: () => es,
      MoveTowardsAngle: () => Rs,
      Normalize: () => is,
      NormalizeRadians: () => ws,
      OutsideRange: () => Gs,
      PercentToRange: () => bs,
      PingPong: () => us,
      RandomRange: () => Ys,
      RangeToPercent: () => Ss,
      Repeat: () => Fs,
      SmoothStep: () => gs,
      ToHex: () => Ls,
      WithinEpsilon: () => Bs
    })
  },
  40271: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      Matrix: () => fs.d,
      Quaternion: () => fs.f,
      RegisterMathVector: () => fs.j,
      TmpVectors: () => fs.k,
      Vector2: () => fs.m,
      kK: () => fs.o,
      Vector4: () => fs.p
    });
    var fs = xs(40273);
    (0, fs.j)()
  },
  40280: (ss, ds, xs) => {
    function fs(ss, ds) {
      const xs = [];
      for (let fs = 0; fs < ss; ++fs) xs.push(ds());
      return xs
    }

    function Bs(ss, ds) {
      return fs(ss, ds)
    }
    xs.d(ds, {
      c: () => fs,
      f: () => Bs,
      i: () => Ys
    });
    const Gs = ["push", "splice", "pop", "shift", "unshift"];

    function Ys(ss, ds) {
      const xs = Gs.map((xs => function(ss, ds, xs) {
        const fs = ss[ds];
        if ("function" !== typeof fs) return null;
        const Bs = function() {
          const fs = ss.length,
            Gs = Bs.previous.apply(ss, arguments);
          return xs(ds, fs), Gs
        };
        return fs.next = Bs, Bs.previous = fs, ss[ds] = Bs, () => {
          const xs = Bs.previous;
          if (!xs) return;
          const fs = Bs.next;
          fs ? (xs.next = fs, fs.previous = xs) : (xs.next = void 0, ss[ds] = xs), Bs.next = void 0, Bs.previous = void 0
        }
      }(ss, xs, ds)));
      return () => {
        for (const ss of xs) ss?.()
      }
    }
  },
  40317: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      e: () => Bs
    });
    const fs = {};

    function Bs(ss, ds) {
      fs[ss] = ds
    }

    function Gs(ss) {
      return fs[ss]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);