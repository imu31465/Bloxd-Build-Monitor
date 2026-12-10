export const id = 245;
export const ids = [245];
export const modules = {
  37098: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      CAPPED_COUNTS_VISIT_CAP: () => cs,
      reportCappedWasmFailure: () => bs,
      reportUncappedWasmFailure: () => Ks,
      reportWasmCrash: () => ns,
      reportWasmFailure: () => Es
    });
    var us = Gs(2132);

    function ns(ss) {
      (0, us.reportClientError)("wasm_load", ss.message, ss.code)
    }
    const cs = us.MAX_ERRORS_PER_VISIT - 4;

    function Es(ss, ws, Gs, ns) {
      (0, us.reportClientError)(ss, ws, Gs, !1, us.MAX_ERRORS_PER_VISIT, {
        context: ns
      })
    }

    function Ks(ss, ws, Gs, ns) {
      (0, us.reportClientError)(ss, ws, Gs, !1, 1 / 0, {
        context: ns
      })
    }

    function bs(ss, ws, Gs, ns) {
      (0, us.reportClientError)(ss, ws, Gs, !1, cs, {
        context: ns
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);