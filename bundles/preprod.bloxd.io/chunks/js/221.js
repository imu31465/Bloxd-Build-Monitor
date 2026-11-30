export const id = 221;
export const ids = [221];
export const modules = {
  35644: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      CAPPED_COUNTS_VISIT_CAP: () => PC,
      reportCappedWasmFailure: () => LC,
      reportUncappedWasmFailure: () => KC,
      reportWasmCrash: () => aC,
      reportWasmFailure: () => AC
    });
    var oC = lC(2033);

    function aC(CC) {
      (0, oC.reportClientError)("wasm_load", CC.message, CC.code)
    }
    const PC = oC.MAX_ERRORS_PER_VISIT - 4;

    function AC(CC, DC, lC, aC) {
      (0, oC.reportClientError)(CC, DC, lC, !1, oC.MAX_ERRORS_PER_VISIT, {
        context: aC
      })
    }

    function KC(CC, DC, lC, aC) {
      (0, oC.reportClientError)(CC, DC, lC, !1, 1 / 0, {
        context: aC
      })
    }

    function LC(CC, DC, lC, aC) {
      (0, oC.reportClientError)(CC, DC, lC, !1, PC, {
        context: aC
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);