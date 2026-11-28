export const id = 247;
export const ids = [247];
export const modules = {
  40563: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt,
      h: () => Wt
    });
    var dt = bt(19);
    let qt = !1;

    function Kt() {
      return qt
    }

    function Wt(tt) {
      qt !== tt && (qt = tt, dt.k.kC("replayViewer|videoExportChanged"))
    }
  },
  37959: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => pt,
      e: () => Jt,
      h: () => It,
      j: () => Vt
    });
    var dt = bt(348),
      qt = bt(680),
      Kt = bt(686),
      Wt = bt(27);
    const Dt = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Qt = "playSessionGameNameWithVariation",
      Ct = "wasMatchmakePlayer";

    function Jt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wt.j;
      (0, Kt.g)(tt, Dt)
    }

    function Vt() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wt.j).setItem(Ct, !0)
    }

    function pt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wt.j;
      return (0, Kt.d)(tt, Dt)
    }

    function It(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wt.j;
      const bt = (0, Kt.d)(jt, Dt),
        Jt = function(tt) {
          const jt = tt.getItem(Qt);
          return "string" !== typeof jt ? null : jt
        }(jt),
        Vt = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wt.j).getItem(Ct)
        }(jt);
      let pt;
      return pt = null !== bt && null !== Jt && (0, Kt.f)(jt, Dt) && function(tt, jt, bt) {
          const qt = (0, dt._b)(tt),
            Kt = (0, dt._b)(jt),
            Wt = (0, dt.Tb)(tt),
            Dt = (0, dt.Tb)(jt);
          return !(qt !== Kt || !bt) || qt === Kt && Wt === Dt
        }(Jt, tt, Vt) ? bt : (0, qt.i)(), (0, Kt.j)(jt, Dt, pt), jt.setItem(Qt, tt),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wt.j).removeItem(Ct)
        }(jt), pt
    }
  },
  42759: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Jt,
      e: () => Wt,
      h: () => Qt,
      l: () => Kt,
      m: () => Dt,
      p: () => Ct
    });
    let dt = null,
      qt = null;

    function Kt(tt, jt) {
      return dt = tt, qt = null, Dt(jt), () => {
        dt === tt && (dt = null, qt = null)
      }
    }

    function Wt() {
      return null === qt ? null : {
        ...qt
      }
    }

    function Dt(tt) {
      var jt;
      null !== (jt = dt) && void 0 !== jt && jt(tt) && (qt = {
        ...tt
      })
    }

    function Qt() {
      return "undefined" === typeof location ? null : function(tt) {
        const jt = new URLSearchParams(tt).get("renderDistanceMax");
        if (null === jt || !/^\d{1,2}$/.test(jt)) return null;
        const bt = Number(jt);
        return bt >= 1 && bt <= 64 ? bt : null
      }(location.search)
    }

    function Ct(tt, jt) {
      return null === jt ? tt : {
        horizontal: Math.min(tt.horizontal, jt),
        vertical: tt.vertical
      }
    }

    function Jt(tt, jt) {
      return null === jt ? tt : Ct(null !== tt && void 0 !== tt ? tt : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, jt)
    }
  },
  42777: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => qt,
      e: () => Kt
    });
    let dt = null;

    function qt(tt, jt) {
      dt = {
        conn: tt,
        reason: jt
      }
    }

    function Kt(tt) {
      var jt;
      const bt = (null === (jt = dt) || void 0 === jt ? void 0 : jt.conn) === tt ? dt.reason : null;
      return dt = null, bt
    }
  },
  37701: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Jt,
      d: () => Qt,
      e: () => Dt,
      h: () => Ct
    });
    var dt = bt(2067);
    let qt = null,
      Kt = 0;
    const Wt = new Set;

    function Dt() {
      return qt
    }

    function Qt() {
      return Kt
    }

    function Ct(tt) {
      qt = tt, Kt++, (0, dt.b)();
      for (const jt of Wt) jt()
    }

    function Jt(tt) {
      Wt.add(tt)
    }
  },
  42819: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      c: () => qt
    });
    let dt = {
      fire: () => {},
      close: () => {}
    };

    function qt(tt) {
      dt = tt
    }

    function Kt() {
      return dt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);