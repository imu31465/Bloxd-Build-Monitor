export const id = 283;
export const ids = [283, 284];
export const modules = {
  38517: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      reportJsMainStall: () => gI,
      resetJsMainStallReport: () => wI
    });
    var pI = iI(38524),
      rI = iI(2462),
      mI = iI(38528);
    let EI = !1;

    function gI(II, JI, iI, gI) {
      EI || (EI = !0, (0, rI.reportClientError)("wasm_load", (0, mI.c)(II, JI, iI, gI, (0, mI.e)()), "JS-mainStall", !0, pI.CAPPED_COUNTS_VISIT_CAP))
    }

    function wI() {
      EI = !1
    }
  },
  38528: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      e: () => mI
    });
    var pI = iI(991),
      rI = iI(38534);

    function mI() {
      var II;
      return null !== (II = (0, pI.r)()) && void 0 !== II ? II : "unknown"
    }

    function EI(II, JI, iI, pI, mI) {
      const EI = null === JI ? "untimed" : `${Math.round(JI)} ms`;
      return `frames stalled, ${iI}, gpu ${(0,rI.c)(mI)}, blocking ${EI}, drawn ${Math.round(II)} ms apart, timers ${pI.timers}, timer gap ${Math.round(pI.longestGapMs)} ms`
    }
  },
  38524: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      CAPPED_COUNTS_VISIT_CAP: () => mI,
      reportCappedWasmFailure: () => wI,
      reportUncappedWasmFailure: () => gI,
      reportWasmCrash: () => rI,
      reportWasmFailure: () => EI
    });
    var pI = iI(2462);

    function rI(II) {
      (0, pI.reportClientError)("wasm_load", II.message, II.code)
    }
    const mI = pI.MAX_ERRORS_PER_VISIT - 4;

    function EI(II, JI, iI, rI) {
      (0, pI.reportClientError)(II, JI, iI, !1, pI.MAX_ERRORS_PER_VISIT, {
        context: rI
      })
    }

    function gI(II, JI, iI, rI) {
      (0, pI.reportClientError)(II, JI, iI, !1, 1 / 0, {
        context: rI
      })
    }

    function wI(II, JI, iI, rI) {
      (0, pI.reportClientError)(II, JI, iI, !1, mI, {
        context: rI
      })
    }
  },
  38534: (II, JI, iI) => {
    function pI(II) {
      return String(II).replace(/\d/g, (II => String.fromCharCode(97 + Number(II))))
    }
    iI.d(JI, {
      c: () => pI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);