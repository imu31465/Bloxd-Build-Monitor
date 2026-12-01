export const id = 230;
export const ids = [230];
export const modules = {
  35847: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      CAPPED_COUNTS_VISIT_CAP: () => vF,
      reportCappedWasmFailure: () => KF,
      reportUncappedWasmFailure: () => tF,
      reportWasmCrash: () => oF,
      reportWasmFailure: () => WF
    });
    var HF = pF(2038);

    function oF(FF) {
      (0, HF.reportClientError)("wasm_load", FF.message, FF.code)
    }
    const vF = HF.MAX_ERRORS_PER_VISIT - 4;

    function WF(FF, jF, pF, oF) {
      (0, HF.reportClientError)(FF, jF, pF, !1, HF.MAX_ERRORS_PER_VISIT, {
        context: oF
      })
    }

    function tF(FF, jF, pF, oF) {
      (0, HF.reportClientError)(FF, jF, pF, !1, 1 / 0, {
        context: oF
      })
    }

    function KF(FF, jF, pF, oF) {
      (0, HF.reportClientError)(FF, jF, pF, !1, vF, {
        context: oF
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);