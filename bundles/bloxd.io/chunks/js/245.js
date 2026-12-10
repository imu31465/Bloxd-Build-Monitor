export const id = 245;
export const ids = [245];
export const modules = {
  37233: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      CAPPED_COUNTS_VISIT_CAP: () => VN,
      reportCappedWasmFailure: () => HN,
      reportUncappedWasmFailure: () => KN,
      reportWasmCrash: () => ON,
      reportWasmFailure: () => uN
    });
    var tN = eN(2196);

    function ON(NN) {
      (0, tN.reportClientError)("wasm_load", NN.message, NN.code)
    }
    const VN = tN.MAX_ERRORS_PER_VISIT - 4;

    function uN(NN, nN, eN, ON) {
      (0, tN.reportClientError)(NN, nN, eN, !1, tN.MAX_ERRORS_PER_VISIT, {
        context: ON
      })
    }

    function KN(NN, nN, eN, ON) {
      (0, tN.reportClientError)(NN, nN, eN, !1, 1 / 0, {
        context: ON
      })
    }

    function HN(NN, nN, eN, ON) {
      (0, tN.reportClientError)(NN, nN, eN, !1, VN, {
        context: ON
      })
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);