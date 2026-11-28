export const id = 20;
export const ids = [20];
export const modules = {
  38140: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt,
      e: () => qt,
      h: () => Kt
    });
    var dt = bt(44);

    function qt(tt) {
      return Dt(tt, Qt)
    }

    function Kt(tt) {
      return Dt(tt, Ct)
    }

    function Wt(tt) {
      return `${Math.floor(tt/60)}:${String(tt%60).padStart(2,"0")}`
    }

    function Dt(tt, jt) {
      const [, bt] = (0, dt.useState)(null);
      return (0, dt.useEffect)((() => {
        if (0 === tt) return;
        const dt = window.setInterval((() => {
          const dt = jt(tt);
          bt((jt => (null === jt || void 0 === jt ? void 0 : jt.endsAt) === tt && jt.value === dt ? jt : {
            endsAt: tt,
            value: dt
          }))
        }), 250);
        return () => {
          window.clearInterval(dt)
        }
      }), [tt, jt]), jt(tt)
    }

    function Qt(tt) {
      return (tt - performance.now()) / 1e3
    }

    function Ct(tt) {
      return Math.max(0, Math.ceil(Qt(tt)))
    }
  },
  38180: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt
    });
    const dt = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function qt(tt, jt, bt) {
      const qt = Math.abs(tt - jt),
        Kt = Date.now() - bt;
      for (const Wt of dt)
        if (tt < Wt.maxDist) return qt >= Wt.hardUpdateDist || Kt > Wt.timeBetweenSoftChecks && qt >= Wt.softUpdateDist;
      return !1
    }
  },
  39955: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Wt,
      d: () => Dt
    });
    var dt = bt(348),
      qt = bt(35472),
      Kt = bt(4507);

    function Wt(tt) {
      const jt = (0, Kt.b)(tt);
      return (0, dt.$b)(tt, void 0 === jt ? void 0 : (0, qt.displayNameOf)(jt))
    }

    function Dt(tt, jt) {
      return tt(Wt(jt))
    }
  },
  39957: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      h: () => Dt,
      j: () => Wt
    });
    var dt = bt(3512);
    const qt = "(max-height: 420px), (max-width: 650px)";

    function Kt() {
      return (0, dt.c)(qt)
    }

    function Wt(tt) {
      return (0, dt.i)(qt, tt)
    }

    function Dt() {
      return (0, dt.f)(qt)
    }
  },
  39960: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt,
      f: () => Kt
    });
    const dt = new WeakMap;

    function qt(tt) {
      let jt = dt.get(tt);
      return jt || (jt = {
        hidden: tt.hidden,
        x: NaN,
        y: NaN
      }, dt.set(tt, jt)), jt
    }

    function Kt(tt, jt) {
      const bt = qt(tt);
      bt.hidden !== jt && (bt.hidden = jt, tt.hidden = jt)
    }

    function Wt(tt, jt, bt) {
      const dt = qt(tt);
      dt.x === jt && dt.y === bt || (dt.x = jt, dt.y = bt, tt.style.translate = `${jt}vw ${bt}vh`)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);