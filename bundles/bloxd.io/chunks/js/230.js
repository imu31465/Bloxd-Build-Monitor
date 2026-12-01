export const id = 230;
export const ids = [230];
export const modules = {
  35920: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      CAPPED_COUNTS_VISIT_CAP: () => Ee,
      reportCappedWasmFailure: () => Fe,
      reportUncappedWasmFailure: () => Qe,
      reportWasmCrash: () => fe,
      reportWasmFailure: () => Ne
    });
    var Be = Pe(2070);

    function fe(ee) {
      (0, Be.reportClientError)("wasm_load", ee.message, ee.code)
    }
    const Ee = Be.MAX_ERRORS_PER_VISIT - 4;

    function Ne(ee, Me, Pe, fe) {
      (0, Be.reportClientError)(ee, Me, Pe, !1, Be.MAX_ERRORS_PER_VISIT, {
        context: fe
      })
    }

    function Qe(ee, Me, Pe, fe) {
      (0, Be.reportClientError)(ee, Me, Pe, !1, 1 / 0, {
        context: fe
      })
    }

    function Fe(ee, Me, Pe, fe) {
      (0, Be.reportClientError)(ee, Me, Pe, !1, Ee, {
        context: fe
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);