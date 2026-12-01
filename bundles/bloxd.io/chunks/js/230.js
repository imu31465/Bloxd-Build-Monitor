export const id = 230;
export const ids = [230];
export const modules = {
  35768: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      CAPPED_COUNTS_VISIT_CAP: () => Kr,
      reportCappedWasmFailure: () => kr,
      reportUncappedWasmFailure: () => br,
      reportWasmCrash: () => sr,
      reportWasmFailure: () => Cr
    });
    var pr = tr(2039);

    function sr(rr) {
      (0, pr.reportClientError)("wasm_load", rr.message, rr.code)
    }
    const Kr = pr.MAX_ERRORS_PER_VISIT - 4;

    function Cr(rr, Lr, tr, sr) {
      (0, pr.reportClientError)(rr, Lr, tr, !1, pr.MAX_ERRORS_PER_VISIT, {
        context: sr
      })
    }

    function br(rr, Lr, tr, sr) {
      (0, pr.reportClientError)(rr, Lr, tr, !1, 1 / 0, {
        context: sr
      })
    }

    function kr(rr, Lr, tr, sr) {
      (0, pr.reportClientError)(rr, Lr, tr, !1, Kr, {
        context: sr
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);