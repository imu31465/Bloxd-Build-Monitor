export const id = 277;
export const ids = [277, 278];
export const modules = {
  38151: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      reportJsMainStall: () => dD,
      resetJsMainStallReport: () => uD
    });
    var kD = FD(38157),
      sD = FD(2522),
      UD = FD(38162);
    let xD = !1;

    function dD(DD, JD, FD, dD) {
      xD || (xD = !0, (0, sD.reportClientError)("wasm_load", (0, UD.b)(DD, JD, FD, dD, (0, UD.d)()), "JS-mainStall", !0, kD.CAPPED_COUNTS_VISIT_CAP))
    }

    function uD() {
      xD = !1
    }
  },
  38162: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD,
      d: () => UD
    });
    var kD = FD(905),
      sD = FD(38170);

    function UD() {
      var DD;
      return null !== (DD = (0, kD.v)()) && void 0 !== DD ? DD : "unknown"
    }

    function xD(DD, JD, FD, kD, UD) {
      const xD = null === JD ? "untimed" : `${Math.round(JD)} ms`;
      return `frames stalled, ${FD}, gpu ${(0,sD.d)(UD)}, blocking ${xD}, drawn ${Math.round(DD)} ms apart, timers ${kD.timers}, timer gap ${Math.round(kD.longestGapMs)} ms`
    }
  },
  38157: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      CAPPED_COUNTS_VISIT_CAP: () => UD,
      reportCappedWasmFailure: () => uD,
      reportUncappedWasmFailure: () => dD,
      reportWasmCrash: () => sD,
      reportWasmFailure: () => xD
    });
    var kD = FD(2522);

    function sD(DD) {
      (0, kD.reportClientError)("wasm_load", DD.message, DD.code)
    }
    const UD = kD.MAX_ERRORS_PER_VISIT - 4;

    function xD(DD, JD, FD, sD) {
      (0, kD.reportClientError)(DD, JD, FD, !1, kD.MAX_ERRORS_PER_VISIT, {
        context: sD
      })
    }

    function dD(DD, JD, FD, sD) {
      (0, kD.reportClientError)(DD, JD, FD, !1, 1 / 0, {
        context: sD
      })
    }

    function uD(DD, JD, FD, sD) {
      (0, kD.reportClientError)(DD, JD, FD, !1, UD, {
        context: sD
      })
    }
  },
  38170: (DD, JD, FD) => {
    function kD(DD) {
      return String(DD).replace(/\d/g, (DD => String.fromCharCode(97 + Number(DD))))
    }
    FD.d(JD, {
      d: () => kD
    })
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);