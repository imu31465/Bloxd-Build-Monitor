export const id = 229;
export const ids = [229, 230];
export const modules = {
  36234: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      reportJsMainStall: () => SV,
      resetJsMainStallReport: () => gV
    });
    var tV = PV(36243),
      pV = PV(2114),
      fV = PV(36250);
    let IV = !1;

    function SV(VV, XV, PV, SV) {
      IV || (IV = !0, (0, pV.reportClientError)("wasm_load", (0, fV.b)(VV, XV, PV, SV, (0, fV.f)()), "JS-mainStall", !0, tV.CAPPED_COUNTS_VISIT_CAP))
    }

    function gV() {
      IV = !1
    }
  },
  36250: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      f: () => IV
    });
    var tV = PV(298),
      pV = PV(143),
      fV = PV(36253);

    function IV() {
      var VV, XV, PV;
      return null !== (VV = (0, tV.j)(null !== (XV = null === (PV = (0, pV.l)()) || void 0 === PV ? void 0 : PV.renderer) && void 0 !== XV ? XV : null, (0, pV.i)())) && void 0 !== VV ? VV : "unknown"
    }

    function SV(VV, XV, PV, tV, pV) {
      const IV = null === XV ? "untimed" : `${Math.round(XV)} ms`;
      return `frames stalled, ${PV}, gpu ${(0,fV.b)(pV)}, blocking ${IV}, drawn ${Math.round(VV)} ms apart, timers ${tV.timers}, timer gap ${Math.round(tV.longestGapMs)} ms`
    }
  },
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
  },
  36253: (VV, XV, PV) => {
    function tV(VV) {
      return String(VV).replace(/\d/g, (VV => String.fromCharCode(97 + Number(VV))))
    }
    PV.d(XV, {
      b: () => tV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);