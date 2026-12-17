export const id = 288;
export const ids = [288];
export const modules = {
  39064: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      CAPPED_COUNTS_VISIT_CAP: () => OU,
      reportCappedWasmFailure: () => TU,
      reportUncappedWasmFailure: () => KU,
      reportWasmCrash: () => FU,
      reportWasmFailure: () => pU
    });
    var nU = eU(2471);

    function FU(UU) {
      (0, nU.reportClientError)("wasm_load", UU.message, UU.code)
    }
    const OU = nU.MAX_ERRORS_PER_VISIT - 4;

    function pU(UU, jU, eU, FU) {
      (0, nU.reportClientError)(UU, jU, eU, !1, nU.MAX_ERRORS_PER_VISIT, {
        context: FU
      })
    }

    function KU(UU, jU, eU, FU) {
      (0, nU.reportClientError)(UU, jU, eU, !1, 1 / 0, {
        context: FU
      })
    }

    function TU(UU, jU, eU, FU) {
      (0, nU.reportClientError)(UU, jU, eU, !1, OU, {
        context: FU
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);