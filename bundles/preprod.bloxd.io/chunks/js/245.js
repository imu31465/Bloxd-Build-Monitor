export const id = 245;
export const ids = [245];
export const modules = {
  37208: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      CAPPED_COUNTS_VISIT_CAP: () => At,
      reportCappedWasmFailure: () => Gt,
      reportUncappedWasmFailure: () => Ut,
      reportWasmCrash: () => Rt,
      reportWasmFailure: () => bt
    });
    var Lt = ht(2215);

    function Rt(tt) {
      (0, Lt.reportClientError)("wasm_load", tt.message, tt.code)
    }
    const At = Lt.MAX_ERRORS_PER_VISIT - 4;

    function bt(tt, pt, ht, Rt) {
      (0, Lt.reportClientError)(tt, pt, ht, !1, Lt.MAX_ERRORS_PER_VISIT, {
        context: Rt
      })
    }

    function Ut(tt, pt, ht, Rt) {
      (0, Lt.reportClientError)(tt, pt, ht, !1, 1 / 0, {
        context: Rt
      })
    }

    function Gt(tt, pt, ht, Rt) {
      (0, Lt.reportClientError)(tt, pt, ht, !1, At, {
        context: Rt
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);