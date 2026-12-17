export const id = 288;
export const ids = [288];
export const modules = {
  38625: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      CAPPED_COUNTS_VISIT_CAP: () => HO,
      reportCappedWasmFailure: () => kO,
      reportUncappedWasmFailure: () => uO,
      reportWasmCrash: () => SO,
      reportWasmFailure: () => IO
    });
    var TO = MO(2386);

    function SO(OO) {
      (0, TO.reportClientError)("wasm_load", OO.message, OO.code)
    }
    const HO = TO.MAX_ERRORS_PER_VISIT - 4;

    function IO(OO, DO, MO, SO) {
      (0, TO.reportClientError)(OO, DO, MO, !1, TO.MAX_ERRORS_PER_VISIT, {
        context: SO
      })
    }

    function uO(OO, DO, MO, SO) {
      (0, TO.reportClientError)(OO, DO, MO, !1, 1 / 0, {
        context: SO
      })
    }

    function kO(OO, DO, MO, SO) {
      (0, TO.reportClientError)(OO, DO, MO, !1, HO, {
        context: SO
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);