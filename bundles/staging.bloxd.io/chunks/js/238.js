export const id = 238;
export const ids = [238, 239];
export const modules = {
  36875: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      reportJsMainStall: () => GP,
      resetJsMainStallReport: () => lP
    });
    var AP = RP(36878),
      fP = RP(2216),
      sP = RP(36886);
    let SP = !1;

    function GP(PP, JP, RP, GP) {
      SP || (SP = !0, (0, fP.reportClientError)("wasm_load", (0, sP.e)(PP, JP, RP, GP, (0, sP.g)()), "JS-mainStall", !0, AP.CAPPED_COUNTS_VISIT_CAP))
    }

    function lP() {
      SP = !1
    }
  },
  36886: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      g: () => SP
    });
    var AP = RP(940),
      fP = RP(825),
      sP = RP(36888);

    function SP() {
      var PP, JP, RP;
      return null !== (PP = (0, AP.i)(null !== (JP = null === (RP = (0, fP.o)()) || void 0 === RP ? void 0 : RP.renderer) && void 0 !== JP ? JP : null, (0, fP.k)())) && void 0 !== PP ? PP : "unknown"
    }

    function GP(PP, JP, RP, AP, fP) {
      const SP = null === JP ? "untimed" : `${Math.round(JP)} ms`;
      return `frames stalled, ${RP}, gpu ${(0,sP.e)(fP)}, blocking ${SP}, drawn ${Math.round(PP)} ms apart, timers ${AP.timers}, timer gap ${Math.round(AP.longestGapMs)} ms`
    }
  },
  36878: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      CAPPED_COUNTS_VISIT_CAP: () => sP,
      reportCappedWasmFailure: () => lP,
      reportUncappedWasmFailure: () => GP,
      reportWasmCrash: () => fP,
      reportWasmFailure: () => SP
    });
    var AP = RP(2216);

    function fP(PP) {
      (0, AP.reportClientError)("wasm_load", PP.message, PP.code)
    }
    const sP = AP.MAX_ERRORS_PER_VISIT - 4;

    function SP(PP, JP, RP, fP) {
      (0, AP.reportClientError)(PP, JP, RP, !1, AP.MAX_ERRORS_PER_VISIT, {
        context: fP
      })
    }

    function GP(PP, JP, RP, fP) {
      (0, AP.reportClientError)(PP, JP, RP, !1, 1 / 0, {
        context: fP
      })
    }

    function lP(PP, JP, RP, fP) {
      (0, AP.reportClientError)(PP, JP, RP, !1, sP, {
        context: fP
      })
    }
  },
  36888: (PP, JP, RP) => {
    function AP(PP) {
      return String(PP).replace(/\d/g, (PP => String.fromCharCode(97 + Number(PP))))
    }
    RP.d(JP, {
      e: () => AP
    })
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);