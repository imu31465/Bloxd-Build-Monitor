export const id = 236;
export const ids = [236];
export const modules = {
  36544: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      CAPPED_COUNTS_VISIT_CAP: () => gU,
      reportCappedWasmFailure: () => NU,
      reportUncappedWasmFailure: () => nU,
      reportWasmCrash: () => aU,
      reportWasmFailure: () => pU
    });
    var tU = FU(2204);

    function aU(UU) {
      (0, tU.reportClientError)("wasm_load", UU.message, UU.code)
    }
    const gU = tU.MAX_ERRORS_PER_VISIT - 4;

    function pU(UU, uU, FU, aU) {
      (0, tU.reportClientError)(UU, uU, FU, !1, tU.MAX_ERRORS_PER_VISIT, {
        context: aU
      })
    }

    function nU(UU, uU, FU, aU) {
      (0, tU.reportClientError)(UU, uU, FU, !1, 1 / 0, {
        context: aU
      })
    }

    function NU(UU, uU, FU, aU) {
      (0, tU.reportClientError)(UU, uU, FU, !1, gU, {
        context: aU
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);