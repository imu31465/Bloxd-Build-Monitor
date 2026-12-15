export const id = 265;
export const ids = [265];
export const modules = {
  37625: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      CAPPED_COUNTS_VISIT_CAP: () => zO,
      reportCappedWasmFailure: () => BO,
      reportUncappedWasmFailure: () => dO,
      reportWasmCrash: () => LO,
      reportWasmFailure: () => nO
    });
    var kO = EO(2195);

    function LO(OO) {
      (0, kO.reportClientError)("wasm_load", OO.message, OO.code)
    }
    const zO = kO.MAX_ERRORS_PER_VISIT - 4;

    function nO(OO, yO, EO, LO) {
      (0, kO.reportClientError)(OO, yO, EO, !1, kO.MAX_ERRORS_PER_VISIT, {
        context: LO
      })
    }

    function dO(OO, yO, EO, LO) {
      (0, kO.reportClientError)(OO, yO, EO, !1, 1 / 0, {
        context: LO
      })
    }

    function BO(OO, yO, EO, LO) {
      (0, kO.reportClientError)(OO, yO, EO, !1, zO, {
        context: LO
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);