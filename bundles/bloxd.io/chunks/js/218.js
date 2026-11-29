export const id = 218;
export const ids = [218];
export const modules = {
  35327: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      CAPPED_COUNTS_VISIT_CAP: () => nX,
      reportCappedWasmFailure: () => iX,
      reportUncappedWasmFailure: () => oX,
      reportWasmCrash: () => aX,
      reportWasmFailure: () => AX
    });
    var fX = CX(1961);

    function aX(XX) {
      (0, fX.reportClientError)("wasm_load", XX.message, XX.code)
    }
    const nX = fX.MAX_ERRORS_PER_VISIT - 4;

    function AX(XX, RX, CX, aX) {
      (0, fX.reportClientError)(XX, RX, CX, !1, fX.MAX_ERRORS_PER_VISIT, {
        context: aX
      })
    }

    function oX(XX, RX, CX, aX) {
      (0, fX.reportClientError)(XX, RX, CX, !1, 1 / 0, {
        context: aX
      })
    }

    function iX(XX, RX, CX, aX) {
      (0, fX.reportClientError)(XX, RX, CX, !1, nX, {
        context: aX
      })
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);