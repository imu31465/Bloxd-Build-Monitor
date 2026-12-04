export const id = 236;
export const ids = [236];
export const modules = {
  36235: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      CAPPED_COUNTS_VISIT_CAP: () => AF,
      reportCappedWasmFailure: () => bF,
      reportUncappedWasmFailure: () => iF,
      reportWasmCrash: () => sF,
      reportWasmFailure: () => uF
    });
    var KF = IF(2065);

    function sF(FF) {
      (0, KF.reportClientError)("wasm_load", FF.message, FF.code)
    }
    const AF = KF.MAX_ERRORS_PER_VISIT - 4;

    function uF(FF, cF, IF, sF) {
      (0, KF.reportClientError)(FF, cF, IF, !1, KF.MAX_ERRORS_PER_VISIT, {
        context: sF
      })
    }

    function iF(FF, cF, IF, sF) {
      (0, KF.reportClientError)(FF, cF, IF, !1, 1 / 0, {
        context: sF
      })
    }

    function bF(FF, cF, IF, sF) {
      (0, KF.reportClientError)(FF, cF, IF, !1, AF, {
        context: sF
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);