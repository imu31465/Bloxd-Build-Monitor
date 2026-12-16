export const id = 284;
export const ids = [284];
export const modules = {
  38524: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      CAPPED_COUNTS_VISIT_CAP: () => mI,
      reportCappedWasmFailure: () => wI,
      reportUncappedWasmFailure: () => gI,
      reportWasmCrash: () => rI,
      reportWasmFailure: () => EI
    });
    var pI = iI(2462);

    function rI(II) {
      (0, pI.reportClientError)("wasm_load", II.message, II.code)
    }
    const mI = pI.MAX_ERRORS_PER_VISIT - 4;

    function EI(II, JI, iI, rI) {
      (0, pI.reportClientError)(II, JI, iI, !1, pI.MAX_ERRORS_PER_VISIT, {
        context: rI
      })
    }

    function gI(II, JI, iI, rI) {
      (0, pI.reportClientError)(II, JI, iI, !1, 1 / 0, {
        context: rI
      })
    }

    function wI(II, JI, iI, rI) {
      (0, pI.reportClientError)(II, JI, iI, !1, mI, {
        context: rI
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);