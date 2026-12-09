export const id = 239;
export const ids = [239];
export const modules = {
  36900: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      CAPPED_COUNTS_VISIT_CAP: () => ae,
      reportCappedWasmFailure: () => Ye,
      reportUncappedWasmFailure: () => ne,
      reportWasmCrash: () => Me,
      reportWasmFailure: () => Re
    });
    var le = je(2174);

    function Me(ee) {
      (0, le.reportClientError)("wasm_load", ee.message, ee.code)
    }
    const ae = le.MAX_ERRORS_PER_VISIT - 4;

    function Re(ee, Qe, je, Me) {
      (0, le.reportClientError)(ee, Qe, je, !1, le.MAX_ERRORS_PER_VISIT, {
        context: Me
      })
    }

    function ne(ee, Qe, je, Me) {
      (0, le.reportClientError)(ee, Qe, je, !1, 1 / 0, {
        context: Me
      })
    }

    function Ye(ee, Qe, je, Me) {
      (0, le.reportClientError)(ee, Qe, je, !1, ae, {
        context: Me
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);