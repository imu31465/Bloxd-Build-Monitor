export const id = 235;
export const ids = [235, 236];
export const modules = {
  36228: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      reportJsMainStall: () => iF,
      resetJsMainStallReport: () => bF
    });
    var KF = IF(36235),
      sF = IF(2065),
      AF = IF(36243);
    let uF = !1;

    function iF(FF, cF, IF, iF) {
      uF || (uF = !0, (0, sF.reportClientError)("wasm_load", (0, AF.e)(FF, cF, IF, iF, (0, AF.g)()), "JS-mainStall", !0, KF.CAPPED_COUNTS_VISIT_CAP))
    }

    function bF() {
      uF = !1
    }
  },
  36243: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      g: () => uF
    });
    var KF = IF(922),
      sF = IF(804),
      AF = IF(36251);

    function uF() {
      var FF, cF, IF;
      return null !== (FF = (0, KF.l)(null !== (cF = null === (IF = (0, sF.l)()) || void 0 === IF ? void 0 : IF.renderer) && void 0 !== cF ? cF : null, (0, sF.j)())) && void 0 !== FF ? FF : "unknown"
    }

    function iF(FF, cF, IF, KF, sF) {
      const uF = null === cF ? "untimed" : `${Math.round(cF)} ms`;
      return `frames stalled, ${IF}, gpu ${(0,AF.d)(sF)}, blocking ${uF}, drawn ${Math.round(FF)} ms apart, timers ${KF.timers}, timer gap ${Math.round(KF.longestGapMs)} ms`
    }
  },
  36235: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      CAPPED_COUNTS_VISIT_CAP: () => AF,
      reportCappedWasmFailure: () => bF,
      reportUncappedWasmFailure: () => iF,
      reportWasmCrash: () => sF,
      reportWasmFailure: () => uF
    });
    var KF = IF(2065);

    function sF(FF) {
      (0, KF.reportClientError)("wasm_load", FF.message, FF.code)
    }
    const AF = KF.MAX_ERRORS_PER_VISIT - 4;

    function uF(FF, cF, IF, sF) {
      (0, KF.reportClientError)(FF, cF, IF, !1, KF.MAX_ERRORS_PER_VISIT, {
        context: sF
      })
    }

    function iF(FF, cF, IF, sF) {
      (0, KF.reportClientError)(FF, cF, IF, !1, 1 / 0, {
        context: sF
      })
    }

    function bF(FF, cF, IF, sF) {
      (0, KF.reportClientError)(FF, cF, IF, !1, AF, {
        context: sF
      })
    }
  },
  36251: (FF, cF, IF) => {
    function KF(FF) {
      return String(FF).replace(/\d/g, (FF => String.fromCharCode(97 + Number(FF))))
    }
    IF.d(cF, {
      d: () => KF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);