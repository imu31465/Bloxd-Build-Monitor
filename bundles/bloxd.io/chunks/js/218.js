export const id = 218;
export const ids = [218];
export const modules = {
  35302: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      CAPPED_COUNTS_VISIT_CAP: () => nJ,
      reportCappedWasmFailure: () => xJ,
      reportUncappedWasmFailure: () => PJ,
      reportWasmCrash: () => sJ,
      reportWasmFailure: () => WJ
    });
    var eJ = cJ(1911);

    function sJ(JJ) {
      (0, eJ.reportClientError)("wasm_load", JJ.message, JJ.code)
    }
    const nJ = eJ.MAX_ERRORS_PER_VISIT - 4;

    function WJ(JJ, ZJ, cJ, sJ) {
      (0, eJ.reportClientError)(JJ, ZJ, cJ, !1, eJ.MAX_ERRORS_PER_VISIT, {
        context: sJ
      })
    }

    function PJ(JJ, ZJ, cJ, sJ) {
      (0, eJ.reportClientError)(JJ, ZJ, cJ, !1, 1 / 0, {
        context: sJ
      })
    }

    function xJ(JJ, ZJ, cJ, sJ) {
      (0, eJ.reportClientError)(JJ, ZJ, cJ, !1, nJ, {
        context: sJ
      })
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);