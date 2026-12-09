export const id = 300;
export const ids = [300];
export const modules = {
  41232: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      e: () => Lt,
      i: () => Rt
    });
    const Lt = 1 / 2.2,
      Rt = 2.2;
    Math.sqrt(5);
    let At = .001
  },
  41267: (tt, pt, ht) => {
    function Lt(tt) {
      return parseInt(tt.toString().replace(/\W/g, ""))
    }

    function Rt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(tt - pt) <= ht
    }

    function At(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return tt < pt - Lt || tt > ht + Lt
    }

    function bt(tt, pt) {
      return tt === pt ? tt : Math.random() * (pt - tt) + tt
    }

    function Ut(tt, pt, ht) {
      return tt + (pt - tt) * ht
    }

    function Gt(tt, pt, ht) {
      let Lt = Kt(pt - tt, 360);
      return Lt > 180 && (Lt -= 360), tt + Lt * Tt(ht)
    }

    function et(tt, pt, ht) {
      let Lt;
      return Lt = tt != pt ? Tt((ht - tt) / (pt - tt)) : 0, Lt
    }

    function kt(tt, pt, ht, Lt, Rt) {
      const At = Rt * Rt,
        bt = Rt * At;
      return tt * (2 * bt - 3 * At + 1) + ht * (-2 * bt + 3 * At) + pt * (bt - 2 * At + Rt) + Lt * (bt - At)
    }

    function mt(tt, pt, ht, Lt, Rt) {
      const At = Rt * Rt;
      return 6 * (At - Rt) * tt + (3 * At - 4 * Rt + 1) * pt + 6 * (-At + Rt) * ht + (3 * At - 2 * Rt) * Lt
    }

    function Tt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(ht, Math.max(pt, tt))
    }

    function Ot(tt) {
      return tt -= 2 * Math.PI * Math.floor((tt + Math.PI) / (2 * Math.PI))
    }

    function rt(tt) {
      const pt = tt.toString(16);
      return tt <= 15 ? ("0" + pt).toUpperCase() : pt.toUpperCase()
    }

    function ft(tt) {
      if (Math.log2) return Math.floor(Math.log2(tt));
      if (tt < 0) return NaN;
      if (0 === tt) return -1 / 0;
      let pt = 0;
      if (tt < 1) {
        for (; tt < 1;) pt++, tt *= 2;
        pt = -pt
      } else if (tt > 1)
        for (; tt > 1;) pt++, tt = Math.floor(tt / 2);
      return pt
    }

    function Kt(tt, pt) {
      return tt - Math.floor(tt / pt) * pt
    }

    function it(tt, pt, ht) {
      return (tt - pt) / (ht - pt)
    }

    function qt(tt, pt, ht) {
      return tt * (ht - pt) + pt
    }

    function ot(tt, pt) {
      let ht = Kt(pt - tt, 360);
      return ht > 180 && (ht -= 360), ht
    }

    function It(tt, pt) {
      const ht = Kt(tt, 2 * pt);
      return pt - Math.abs(ht - pt)
    }

    function Qt(tt, pt, ht) {
      let Lt = Tt(ht);
      return Lt = -2 * Lt * Lt * Lt + 3 * Lt * Lt, pt * Lt + tt * (1 - Lt)
    }

    function Yt(tt, pt, ht) {
      let Lt;
      return Lt = Math.abs(pt - tt) <= ht ? pt : tt + Math.sign(pt - tt) * ht, Lt
    }

    function Bt(tt, pt, ht) {
      const Lt = ot(tt, pt);
      let Rt;
      return Rt = -ht < Lt && Lt < ht ? pt : Yt(tt, pt = tt + Lt, ht), Rt
    }

    function Dt(tt, pt, ht) {
      return (tt - pt) / (ht - pt)
    }

    function Mt(tt, pt, ht) {
      return (ht - pt) * tt + pt
    }

    function Ct(tt, pt) {
      const ht = tt % pt;
      return 0 === ht ? pt : Ct(pt, ht)
    }
    ht.r(pt), ht.d(pt, {
      Clamp: () => Tt,
      DeltaAngle: () => ot,
      Denormalize: () => qt,
      ExtractAsInt: () => Lt,
      Hermite: () => kt,
      Hermite1stDerivative: () => mt,
      HighestCommonFactor: () => Ct,
      ILog2: () => ft,
      InverseLerp: () => et,
      Lerp: () => Ut,
      LerpAngle: () => Gt,
      MoveTowards: () => Yt,
      MoveTowardsAngle: () => Bt,
      Normalize: () => it,
      NormalizeRadians: () => Ot,
      OutsideRange: () => At,
      PercentToRange: () => Mt,
      PingPong: () => It,
      RandomRange: () => bt,
      RangeToPercent: () => Dt,
      Repeat: () => Kt,
      SmoothStep: () => Qt,
      ToHex: () => rt,
      WithinEpsilon: () => Rt
    })
  },
  41223: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      Matrix: () => Lt.c,
      Quaternion: () => Lt.g,
      RegisterMathVector: () => Lt.k,
      TmpVectors: () => Lt.n,
      Vector2: () => Lt.p,
      ar: () => Lt.s,
      Vector4: () => Lt.w
    });
    var Lt = ht(41225);
    (0, Lt.k)()
  },
  41239: (tt, pt, ht) => {
    function Lt(tt, pt) {
      const ht = [];
      for (let Lt = 0; Lt < tt; ++Lt) ht.push(pt());
      return ht
    }

    function Rt(tt, pt) {
      return Lt(tt, pt)
    }
    ht.d(pt, {
      c: () => Lt,
      f: () => Rt,
      g: () => bt
    });
    const At = ["push", "splice", "pop", "shift", "unshift"];

    function bt(tt, pt) {
      const ht = At.map((ht => function(tt, pt, ht) {
        const Lt = tt[pt];
        if ("function" !== typeof Lt) return null;
        const Rt = function() {
          const Lt = tt.length,
            At = Rt.previous.apply(tt, arguments);
          return ht(pt, Lt), At
        };
        return Lt.next = Rt, Rt.previous = Lt, tt[pt] = Rt, () => {
          const ht = Rt.previous;
          if (!ht) return;
          const Lt = Rt.next;
          Lt ? (ht.next = Lt, Lt.previous = ht) : (ht.next = void 0, tt[pt] = ht), Rt.next = void 0, Rt.previous = void 0
        }
      }(tt, ht, pt)));
      return () => {
        for (const tt of ht) tt?.()
      }
    }
  },
  41278: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      e: () => Rt
    });
    const Lt = {};

    function Rt(tt, pt) {
      Lt[tt] = pt
    }

    function At(tt) {
      return Lt[tt]
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);