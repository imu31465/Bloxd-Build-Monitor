export const id = 239;
export const ids = [239];
export const modules = {
  36878: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      CAPPED_COUNTS_VISIT_CAP: () => sP,
      reportCappedWasmFailure: () => lP,
      reportUncappedWasmFailure: () => GP,
      reportWasmCrash: () => fP,
      reportWasmFailure: () => SP
    });
    var AP = RP(2216);

    function fP(PP) {
      (0, AP.reportClientError)("wasm_load", PP.message, PP.code)
    }
    const sP = AP.MAX_ERRORS_PER_VISIT - 4;

    function SP(PP, JP, RP, fP) {
      (0, AP.reportClientError)(PP, JP, RP, !1, AP.MAX_ERRORS_PER_VISIT, {
        context: fP
      })
    }

    function GP(PP, JP, RP, fP) {
      (0, AP.reportClientError)(PP, JP, RP, !1, 1 / 0, {
        context: fP
      })
    }

    function lP(PP, JP, RP, fP) {
      (0, AP.reportClientError)(PP, JP, RP, !1, sP, {
        context: fP
      })
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);