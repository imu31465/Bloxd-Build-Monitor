export const id = 259;
export const ids = [259];
export const modules = {
  37134: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      CAPPED_COUNTS_VISIT_CAP: () => rT,
      reportCappedWasmFailure: () => GT,
      reportUncappedWasmFailure: () => YT,
      reportWasmCrash: () => yT,
      reportWasmFailure: () => xT
    });
    var dT = NT(2279);

    function yT(TT) {
      (0, dT.reportClientError)("wasm_load", TT.message, TT.code)
    }
    const rT = dT.MAX_ERRORS_PER_VISIT - 4;

    function xT(TT, wT, NT, yT) {
      (0, dT.reportClientError)(TT, wT, NT, !1, dT.MAX_ERRORS_PER_VISIT, {
        context: yT
      })
    }

    function YT(TT, wT, NT, yT) {
      (0, dT.reportClientError)(TT, wT, NT, !1, 1 / 0, {
        context: yT
      })
    }

    function GT(TT, wT, NT, yT) {
      (0, dT.reportClientError)(TT, wT, NT, !1, rT, {
        context: yT
      })
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);