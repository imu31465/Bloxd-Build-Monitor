export const id = 217;
export const ids = [217, 218];
export const modules = {
  35295: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      reportJsMainStall: () => PJ,
      resetJsMainStallReport: () => xJ
    });
    var eJ = cJ(35302),
      sJ = cJ(1911),
      nJ = cJ(35306);
    let WJ = !1;

    function PJ(JJ, ZJ, cJ, PJ) {
      WJ || (WJ = !0, (0, sJ.reportClientError)("wasm_load", (0, nJ.c)(JJ, ZJ, cJ, PJ, (0, nJ.e)()), "JS-mainStall", !0, eJ.CAPPED_COUNTS_VISIT_CAP))
    }

    function xJ() {
      WJ = !1
    }
  },
  35306: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      e: () => WJ
    });
    var eJ = cJ(280),
      sJ = cJ(110),
      nJ = cJ(35310);

    function WJ() {
      var JJ, ZJ, cJ;
      return null !== (JJ = (0, eJ.l)(null !== (ZJ = null === (cJ = (0, sJ.o)()) || void 0 === cJ ? void 0 : cJ.renderer) && void 0 !== ZJ ? ZJ : null, (0, sJ.k)())) && void 0 !== JJ ? JJ : "unknown"
    }

    function PJ(JJ, ZJ, cJ, eJ, sJ) {
      const WJ = null === ZJ ? "untimed" : `${Math.round(ZJ)} ms`;
      return `frames stalled, ${cJ}, gpu ${(0,nJ.d)(sJ)}, blocking ${WJ}, drawn ${Math.round(JJ)} ms apart, timers ${eJ.timers}, timer gap ${Math.round(eJ.longestGapMs)} ms`
    }
  },
  35302: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      CAPPED_COUNTS_VISIT_CAP: () => nJ,
      reportCappedWasmFailure: () => xJ,
      reportUncappedWasmFailure: () => PJ,
      reportWasmCrash: () => sJ,
      reportWasmFailure: () => WJ
    });
    var eJ = cJ(1911);

    function sJ(JJ) {
      (0, eJ.reportClientError)("wasm_load", JJ.message, JJ.code)
    }
    const nJ = eJ.MAX_ERRORS_PER_VISIT - 4;

    function WJ(JJ, ZJ, cJ, sJ) {
      (0, eJ.reportClientError)(JJ, ZJ, cJ, !1, eJ.MAX_ERRORS_PER_VISIT, {
        context: sJ
      })
    }

    function PJ(JJ, ZJ, cJ, sJ) {
      (0, eJ.reportClientError)(JJ, ZJ, cJ, !1, 1 / 0, {
        context: sJ
      })
    }

    function xJ(JJ, ZJ, cJ, sJ) {
      (0, eJ.reportClientError)(JJ, ZJ, cJ, !1, nJ, {
        context: sJ
      })
    }
  },
  35310: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return String(JJ).replace(/\d/g, (JJ => String.fromCharCode(97 + Number(JJ))))
    }
    cJ.d(ZJ, {
      d: () => eJ
    })
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);