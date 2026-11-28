export const id = 218;
export const ids = [218];
export const modules = {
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
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);