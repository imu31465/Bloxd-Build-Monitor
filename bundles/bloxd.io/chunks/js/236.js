export const id = 236;
export const ids = [236];
export const modules = {
  36312: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      CAPPED_COUNTS_VISIT_CAP: () => Es,
      reportCappedWasmFailure: () => zs,
      reportUncappedWasmFailure: () => Os,
      reportWasmCrash: () => os,
      reportWasmFailure: () => Ps
    });
    var ks = ts(2126);

    function os(ss) {
      (0, ks.reportClientError)("wasm_load", ss.message, ss.code)
    }
    const Es = ks.MAX_ERRORS_PER_VISIT - 4;

    function Ps(ss, Cs, ts, os) {
      (0, ks.reportClientError)(ss, Cs, ts, !1, ks.MAX_ERRORS_PER_VISIT, {
        context: os
      })
    }

    function Os(ss, Cs, ts, os) {
      (0, ks.reportClientError)(ss, Cs, ts, !1, 1 / 0, {
        context: os
      })
    }

    function zs(ss, Cs, ts, os) {
      (0, ks.reportClientError)(ss, Cs, ts, !1, Es, {
        context: os
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);