export const id = 284;
export const ids = [284];
export const modules = {
  38184: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      CAPPED_COUNTS_VISIT_CAP: () => uw,
      reportCappedWasmFailure: () => ow,
      reportUncappedWasmFailure: () => pw,
      reportWasmCrash: () => Dw,
      reportWasmFailure: () => jw
    });
    var Fw = Uw(2414);

    function Dw(ww) {
      (0, Fw.reportClientError)("wasm_load", ww.message, ww.code)
    }
    const uw = Fw.MAX_ERRORS_PER_VISIT - 4;

    function jw(ww, Pw, Uw, Dw) {
      (0, Fw.reportClientError)(ww, Pw, Uw, !1, Fw.MAX_ERRORS_PER_VISIT, {
        context: Dw
      })
    }

    function pw(ww, Pw, Uw, Dw) {
      (0, Fw.reportClientError)(ww, Pw, Uw, !1, 1 / 0, {
        context: Dw
      })
    }

    function ow(ww, Pw, Uw, Dw) {
      (0, Fw.reportClientError)(ww, Pw, Uw, !1, uw, {
        context: Dw
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);