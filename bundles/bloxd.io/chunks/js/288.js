export const id = 288;
export const ids = [288];
export const modules = {
  38589: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      CAPPED_COUNTS_VISIT_CAP: () => ye,
      reportCappedWasmFailure: () => le,
      reportUncappedWasmFailure: () => te,
      reportWasmCrash: () => qe,
      reportWasmFailure: () => Ye
    });
    var Me = Ne(2429);

    function qe(ee) {
      (0, Me.reportClientError)("wasm_load", ee.message, ee.code)
    }
    const ye = Me.MAX_ERRORS_PER_VISIT - 4;

    function Ye(ee, Pe, Ne, qe) {
      (0, Me.reportClientError)(ee, Pe, Ne, !1, Me.MAX_ERRORS_PER_VISIT, {
        context: qe
      })
    }

    function te(ee, Pe, Ne, qe) {
      (0, Me.reportClientError)(ee, Pe, Ne, !1, 1 / 0, {
        context: qe
      })
    }

    function le(ee, Pe, Ne, qe) {
      (0, Me.reportClientError)(ee, Pe, Ne, !1, ye, {
        context: qe
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);