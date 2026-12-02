export const id = 230;
export const ids = [230];
export const modules = {
  36243: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      CAPPED_COUNTS_VISIT_CAP: () => fV,
      reportCappedWasmFailure: () => gV,
      reportUncappedWasmFailure: () => SV,
      reportWasmCrash: () => pV,
      reportWasmFailure: () => IV
    });
    var tV = PV(2114);

    function pV(VV) {
      (0, tV.reportClientError)("wasm_load", VV.message, VV.code)
    }
    const fV = tV.MAX_ERRORS_PER_VISIT - 4;

    function IV(VV, XV, PV, pV) {
      (0, tV.reportClientError)(VV, XV, PV, !1, tV.MAX_ERRORS_PER_VISIT, {
        context: pV
      })
    }

    function SV(VV, XV, PV, pV) {
      (0, tV.reportClientError)(VV, XV, PV, !1, 1 / 0, {
        context: pV
      })
    }

    function gV(VV, XV, PV, pV) {
      (0, tV.reportClientError)(VV, XV, PV, !1, fV, {
        context: pV
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);