export const id = 236;
export const ids = [236];
export const modules = {
  36240: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      CAPPED_COUNTS_VISIT_CAP: () => Ys,
      reportCappedWasmFailure: () => vs,
      reportUncappedWasmFailure: () => gs,
      reportWasmCrash: () => as,
      reportWasmFailure: () => bs
    });
    var Ps = qs(2168);

    function as(ss) {
      (0, Ps.reportClientError)("wasm_load", ss.message, ss.code)
    }
    const Ys = Ps.MAX_ERRORS_PER_VISIT - 4;

    function bs(ss, Ms, qs, as) {
      (0, Ps.reportClientError)(ss, Ms, qs, !1, Ps.MAX_ERRORS_PER_VISIT, {
        context: as
      })
    }

    function gs(ss, Ms, qs, as) {
      (0, Ps.reportClientError)(ss, Ms, qs, !1, 1 / 0, {
        context: as
      })
    }

    function vs(ss, Ms, qs, as) {
      (0, Ps.reportClientError)(ss, Ms, qs, !1, Ys, {
        context: as
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);