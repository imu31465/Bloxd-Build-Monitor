export const id = 220;
export const ids = [220, 221];
export const modules = {
  35638: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      reportJsMainStall: () => KC,
      resetJsMainStallReport: () => LC
    });
    var oC = lC(35644),
      aC = lC(2033),
      PC = lC(35648);
    let AC = !1;

    function KC(CC, DC, lC, KC) {
      AC || (AC = !0, (0, aC.reportClientError)("wasm_load", (0, PC.e)(CC, DC, lC, KC, (0, PC.g)()), "JS-mainStall", !0, oC.CAPPED_COUNTS_VISIT_CAP))
    }

    function LC() {
      AC = !1
    }
  },
  35648: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => KC,
      g: () => AC
    });
    var oC = lC(299),
      aC = lC(152),
      PC = lC(35654);

    function AC() {
      var CC, DC, lC;
      return null !== (CC = (0, oC.l)(null !== (DC = null === (lC = (0, aC.p)()) || void 0 === lC ? void 0 : lC.renderer) && void 0 !== DC ? DC : null, (0, aC.m)())) && void 0 !== CC ? CC : "unknown"
    }

    function KC(CC, DC, lC, oC, aC) {
      const AC = null === DC ? "untimed" : `${Math.round(DC)} ms`;
      return `frames stalled, ${lC}, gpu ${(0,PC.d)(aC)}, blocking ${AC}, drawn ${Math.round(CC)} ms apart, timers ${oC.timers}, timer gap ${Math.round(oC.longestGapMs)} ms`
    }
  },
  35644: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      CAPPED_COUNTS_VISIT_CAP: () => PC,
      reportCappedWasmFailure: () => LC,
      reportUncappedWasmFailure: () => KC,
      reportWasmCrash: () => aC,
      reportWasmFailure: () => AC
    });
    var oC = lC(2033);

    function aC(CC) {
      (0, oC.reportClientError)("wasm_load", CC.message, CC.code)
    }
    const PC = oC.MAX_ERRORS_PER_VISIT - 4;

    function AC(CC, DC, lC, aC) {
      (0, oC.reportClientError)(CC, DC, lC, !1, oC.MAX_ERRORS_PER_VISIT, {
        context: aC
      })
    }

    function KC(CC, DC, lC, aC) {
      (0, oC.reportClientError)(CC, DC, lC, !1, 1 / 0, {
        context: aC
      })
    }

    function LC(CC, DC, lC, aC) {
      (0, oC.reportClientError)(CC, DC, lC, !1, PC, {
        context: aC
      })
    }
  },
  35654: (CC, DC, lC) => {
    function oC(CC) {
      return String(CC).replace(/\d/g, (CC => String.fromCharCode(97 + Number(CC))))
    }
    lC.d(DC, {
      d: () => oC
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);