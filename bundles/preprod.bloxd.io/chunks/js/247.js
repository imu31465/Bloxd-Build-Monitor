export const id = 247;
export const ids = [247];
export const modules = {
  37161: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      CAPPED_COUNTS_VISIT_CAP: () => Vr,
      reportCappedWasmFailure: () => Rr,
      reportUncappedWasmFailure: () => dr,
      reportWasmCrash: () => xr,
      reportWasmFailure: () => Zr
    });
    var mr = or(2136);

    function xr(rr) {
      (0, mr.reportClientError)("wasm_load", rr.message, rr.code)
    }
    const Vr = mr.MAX_ERRORS_PER_VISIT - 4;

    function Zr(rr, Wr, or, xr) {
      (0, mr.reportClientError)(rr, Wr, or, !1, mr.MAX_ERRORS_PER_VISIT, {
        context: xr
      })
    }

    function dr(rr, Wr, or, xr) {
      (0, mr.reportClientError)(rr, Wr, or, !1, 1 / 0, {
        context: xr
      })
    }

    function Rr(rr, Wr, or, xr) {
      (0, mr.reportClientError)(rr, Wr, or, !1, Vr, {
        context: xr
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);