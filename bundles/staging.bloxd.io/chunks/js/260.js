export const id = 260;
export const ids = [260];
export const modules = {
  38553: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      e: () => dt,
      i: () => qt
    });
    const dt = 1 / 2.2,
      qt = 2.2;
    Math.sqrt(5);
    let Kt = .001
  },
  38584: (tt, jt, bt) => {
    function dt(tt) {
      return parseInt(tt.toString().replace(/\W/g, ""))
    }

    function qt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(tt - jt) <= bt
    }

    function Kt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return tt < jt - dt || tt > bt + dt
    }

    function Wt(tt, jt) {
      return tt === jt ? tt : Math.random() * (jt - tt) + tt
    }

    function Dt(tt, jt, bt) {
      return tt + (jt - tt) * bt
    }

    function Qt(tt, jt, bt) {
      let dt = ot(jt - tt, 360);
      return dt > 180 && (dt -= 360), tt + dt * pt(bt)
    }

    function Ct(tt, jt, bt) {
      let dt;
      return dt = tt != jt ? pt((bt - tt) / (jt - tt)) : 0, dt
    }

    function Jt(tt, jt, bt, dt, qt) {
      const Kt = qt * qt,
        Wt = qt * Kt;
      return tt * (2 * Wt - 3 * Kt + 1) + bt * (-2 * Wt + 3 * Kt) + jt * (Wt - 2 * Kt + qt) + dt * (Wt - Kt)
    }

    function Vt(tt, jt, bt, dt, qt) {
      const Kt = qt * qt;
      return 6 * (Kt - qt) * tt + (3 * Kt - 4 * qt + 1) * jt + 6 * (-Kt + qt) * bt + (3 * Kt - 2 * qt) * dt
    }

    function pt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(bt, Math.max(jt, tt))
    }

    function It(tt) {
      return tt -= 2 * Math.PI * Math.floor((tt + Math.PI) / (2 * Math.PI))
    }

    function Tt(tt) {
      const jt = tt.toString(16);
      return tt <= 15 ? ("0" + jt).toUpperCase() : jt.toUpperCase()
    }

    function nt(tt) {
      if (Math.log2) return Math.floor(Math.log2(tt));
      if (tt < 0) return NaN;
      if (0 === tt) return -1 / 0;
      let jt = 0;
      if (tt < 1) {
        for (; tt < 1;) jt++, tt *= 2;
        jt = -jt
      } else if (tt > 1)
        for (; tt > 1;) jt++, tt = Math.floor(tt / 2);
      return jt
    }

    function ot(tt, jt) {
      return tt - Math.floor(tt / jt) * jt
    }

    function rt(tt, jt, bt) {
      return (tt - jt) / (bt - jt)
    }

    function it(tt, jt, bt) {
      return tt * (bt - jt) + jt
    }

    function Rt(tt, jt) {
      let bt = ot(jt - tt, 360);
      return bt > 180 && (bt -= 360), bt
    }

    function zt(tt, jt) {
      const bt = ot(tt, 2 * jt);
      return jt - Math.abs(bt - jt)
    }

    function lt(tt, jt, bt) {
      let dt = pt(bt);
      return dt = -2 * dt * dt * dt + 3 * dt * dt, jt * dt + tt * (1 - dt)
    }

    function Bt(tt, jt, bt) {
      let dt;
      return dt = Math.abs(jt - tt) <= bt ? jt : tt + Math.sign(jt - tt) * bt, dt
    }

    function Yt(tt, jt, bt) {
      const dt = Rt(tt, jt);
      let qt;
      return qt = -bt < dt && dt < bt ? jt : Bt(tt, jt = tt + dt, bt), qt
    }

    function Nt(tt, jt, bt) {
      return (tt - jt) / (bt - jt)
    }

    function vt(tt, jt, bt) {
      return (bt - jt) * tt + jt
    }

    function Ot(tt, jt) {
      const bt = tt % jt;
      return 0 === bt ? jt : Ot(jt, bt)
    }
    bt.r(jt), bt.d(jt, {
      Clamp: () => pt,
      DeltaAngle: () => Rt,
      Denormalize: () => it,
      ExtractAsInt: () => dt,
      Hermite: () => Jt,
      Hermite1stDerivative: () => Vt,
      HighestCommonFactor: () => Ot,
      ILog2: () => nt,
      InverseLerp: () => Ct,
      Lerp: () => Dt,
      LerpAngle: () => Qt,
      MoveTowards: () => Bt,
      MoveTowardsAngle: () => Yt,
      Normalize: () => rt,
      NormalizeRadians: () => It,
      OutsideRange: () => Kt,
      PercentToRange: () => vt,
      PingPong: () => zt,
      RandomRange: () => Wt,
      RangeToPercent: () => Nt,
      Repeat: () => ot,
      SmoothStep: () => lt,
      ToHex: () => Tt,
      WithinEpsilon: () => qt
    })
  },
  38543: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      Matrix: () => dt.c,
      Quaternion: () => dt.e,
      RegisterMathVector: () => dt.g,
      TmpVectors: () => dt.j,
      Vector2: () => dt.n,
      sI: () => dt.o,
      Vector4: () => dt.s
    });
    var dt = bt(38548);
    (0, dt.g)()
  },
  38561: (tt, jt, bt) => {
    function dt(tt, jt) {
      const bt = [];
      for (let dt = 0; dt < tt; ++dt) bt.push(jt());
      return bt
    }

    function qt(tt, jt) {
      return dt(tt, jt)
    }
    bt.d(jt, {
      e: () => dt,
      g: () => qt,
      k: () => Wt
    });
    const Kt = ["push", "splice", "pop", "shift", "unshift"];

    function Wt(tt, jt) {
      const bt = Kt.map((bt => function(tt, jt, bt) {
        const dt = tt[jt];
        if ("function" !== typeof dt) return null;
        const qt = function() {
          const dt = tt.length,
            Kt = qt.previous.apply(tt, arguments);
          return bt(jt, dt), Kt
        };
        return dt.next = qt, qt.previous = dt, tt[jt] = qt, () => {
          const bt = qt.previous;
          if (!bt) return;
          const dt = qt.next;
          dt ? (bt.next = dt, dt.previous = bt) : (bt.next = void 0, tt[jt] = bt), qt.next = void 0, qt.previous = void 0
        }
      }(tt, bt, jt)));
      return () => {
        for (const tt of bt) tt?.()
      }
    }
  },
  38591: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt,
      g: () => qt
    });
    const dt = {};

    function qt(tt, jt) {
      dt[tt] = jt
    }

    function Kt(tt) {
      return dt[tt]
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);