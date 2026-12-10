export const id = 247;
export const ids = [247];
export const modules = {
  37167: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      CAPPED_COUNTS_VISIT_CAP: () => Lf,
      reportCappedWasmFailure: () => af,
      reportUncappedWasmFailure: () => Ef,
      reportWasmCrash: () => ef,
      reportWasmFailure: () => nf
    });
    var bf = If(2200);

    function ef(ff) {
      (0, bf.reportClientError)("wasm_load", ff.message, ff.code)
    }
    const Lf = bf.MAX_ERRORS_PER_VISIT - 4;

    function nf(ff, tf, If, ef) {
      (0, bf.reportClientError)(ff, tf, If, !1, bf.MAX_ERRORS_PER_VISIT, {
        context: ef
      })
    }

    function Ef(ff, tf, If, ef) {
      (0, bf.reportClientError)(ff, tf, If, !1, 1 / 0, {
        context: ef
      })
    }

    function af(ff, tf, If, ef) {
      (0, bf.reportClientError)(ff, tf, If, !1, Lf, {
        context: ef
      })
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);