export const id = 235;
export const ids = [235, 236];
export const modules = {
  36392: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      reportJsMainStall: () => gI,
      resetJsMainStallReport: () => MI
    });
    var WI = sI(36396),
      QI = sI(2254),
      TI = sI(36399);
    let eI = !1;

    function gI(II, RI, sI, gI) {
      eI || (eI = !0, (0, QI.reportClientError)("wasm_load", (0, TI.b)(II, RI, sI, gI, (0, TI.f)()), "JS-mainStall", !0, WI.CAPPED_COUNTS_VISIT_CAP))
    }

    function MI() {
      eI = !1
    }
  },
  36399: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI,
      f: () => eI
    });
    var WI = sI(316),
      QI = sI(155),
      TI = sI(36405);

    function eI() {
      var II, RI, sI;
      return null !== (II = (0, WI.h)(null !== (RI = null === (sI = (0, QI.m)()) || void 0 === sI ? void 0 : sI.renderer) && void 0 !== RI ? RI : null, (0, QI.j)())) && void 0 !== II ? II : "unknown"
    }

    function gI(II, RI, sI, WI, QI) {
      const eI = null === RI ? "untimed" : `${Math.round(RI)} ms`;
      return `frames stalled, ${sI}, gpu ${(0,TI.e)(QI)}, blocking ${eI}, drawn ${Math.round(II)} ms apart, timers ${WI.timers}, timer gap ${Math.round(WI.longestGapMs)} ms`
    }
  },
  36396: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      CAPPED_COUNTS_VISIT_CAP: () => TI,
      reportCappedWasmFailure: () => MI,
      reportUncappedWasmFailure: () => gI,
      reportWasmCrash: () => QI,
      reportWasmFailure: () => eI
    });
    var WI = sI(2254);

    function QI(II) {
      (0, WI.reportClientError)("wasm_load", II.message, II.code)
    }
    const TI = WI.MAX_ERRORS_PER_VISIT - 4;

    function eI(II, RI, sI, QI) {
      (0, WI.reportClientError)(II, RI, sI, !1, WI.MAX_ERRORS_PER_VISIT, {
        context: QI
      })
    }

    function gI(II, RI, sI, QI) {
      (0, WI.reportClientError)(II, RI, sI, !1, 1 / 0, {
        context: QI
      })
    }

    function MI(II, RI, sI, QI) {
      (0, WI.reportClientError)(II, RI, sI, !1, TI, {
        context: QI
      })
    }
  },
  36405: (II, RI, sI) => {
    function WI(II) {
      return String(II).replace(/\d/g, (II => String.fromCharCode(97 + Number(II))))
    }
    sI.d(RI, {
      e: () => WI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);