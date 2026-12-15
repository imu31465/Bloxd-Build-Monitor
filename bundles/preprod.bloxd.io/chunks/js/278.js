export const id = 278;
export const ids = [278];
export const modules = {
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
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);