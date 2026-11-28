export const id = 217;
export const ids = [217, 218];
export const modules = {
  35275: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      reportJsMainStall: () => Dt,
      resetJsMainStallReport: () => Qt
    });
    var dt = bt(35284),
      qt = bt(1908),
      Kt = bt(35290);
    let Wt = !1;

    function Dt(tt, jt, bt, Dt) {
      Wt || (Wt = !0, (0, qt.reportClientError)("wasm_load", (0, Kt.c)(tt, jt, bt, Dt, (0, Kt.e)()), "JS-mainStall", !0, dt.CAPPED_COUNTS_VISIT_CAP))
    }

    function Qt() {
      Wt = !1
    }
  },
  35290: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt,
      e: () => Wt
    });
    var dt = bt(261),
      qt = bt(108),
      Kt = bt(35297);

    function Wt() {
      var tt, jt, bt;
      return null !== (tt = (0, dt.j)(null !== (jt = null === (bt = (0, qt.l)()) || void 0 === bt ? void 0 : bt.renderer) && void 0 !== jt ? jt : null, (0, qt.j)())) && void 0 !== tt ? tt : "unknown"
    }

    function Dt(tt, jt, bt, dt, qt) {
      const Wt = null === jt ? "untimed" : `${Math.round(jt)} ms`;
      return `frames stalled, ${bt}, gpu ${(0,Kt.b)(qt)}, blocking ${Wt}, drawn ${Math.round(tt)} ms apart, timers ${dt.timers}, timer gap ${Math.round(dt.longestGapMs)} ms`
    }
  },
  35284: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      CAPPED_COUNTS_VISIT_CAP: () => Kt,
      reportCappedWasmFailure: () => Qt,
      reportUncappedWasmFailure: () => Dt,
      reportWasmCrash: () => qt,
      reportWasmFailure: () => Wt
    });
    var dt = bt(1908);

    function qt(tt) {
      (0, dt.reportClientError)("wasm_load", tt.message, tt.code)
    }
    const Kt = dt.MAX_ERRORS_PER_VISIT - 4;

    function Wt(tt, jt, bt, qt) {
      (0, dt.reportClientError)(tt, jt, bt, !1, dt.MAX_ERRORS_PER_VISIT, {
        context: qt
      })
    }

    function Dt(tt, jt, bt, qt) {
      (0, dt.reportClientError)(tt, jt, bt, !1, 1 / 0, {
        context: qt
      })
    }

    function Qt(tt, jt, bt, qt) {
      (0, dt.reportClientError)(tt, jt, bt, !1, Kt, {
        context: qt
      })
    }
  },
  35297: (tt, jt, bt) => {
    function dt(tt) {
      return String(tt).replace(/\d/g, (tt => String.fromCharCode(97 + Number(tt))))
    }
    bt.d(jt, {
      b: () => dt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);