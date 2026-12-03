export const id = 236;
export const ids = [236];
export const modules = {
  36396: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      CAPPED_COUNTS_VISIT_CAP: () => TI,
      reportCappedWasmFailure: () => MI,
      reportUncappedWasmFailure: () => gI,
      reportWasmCrash: () => QI,
      reportWasmFailure: () => eI
    });
    var WI = sI(2254);

    function QI(II) {
      (0, WI.reportClientError)("wasm_load", II.message, II.code)
    }
    const TI = WI.MAX_ERRORS_PER_VISIT - 4;

    function eI(II, RI, sI, QI) {
      (0, WI.reportClientError)(II, RI, sI, !1, WI.MAX_ERRORS_PER_VISIT, {
        context: QI
      })
    }

    function gI(II, RI, sI, QI) {
      (0, WI.reportClientError)(II, RI, sI, !1, 1 / 0, {
        context: QI
      })
    }

    function MI(II, RI, sI, QI) {
      (0, WI.reportClientError)(II, RI, sI, !1, TI, {
        context: QI
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);