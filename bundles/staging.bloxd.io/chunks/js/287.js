export const id = 287;
export const ids = [287, 288];
export const modules = {
  39056: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      reportJsMainStall: () => KU,
      resetJsMainStallReport: () => TU
    });
    var nU = eU(39064),
      FU = eU(2471),
      OU = eU(39071);
    let pU = !1;

    function KU(UU, jU, eU, KU) {
      pU || (pU = !0, (0, FU.reportClientError)("wasm_load", (0, OU.b)(UU, jU, eU, KU, (0, OU.d)()), "JS-mainStall", !0, nU.CAPPED_COUNTS_VISIT_CAP))
    }

    function TU() {
      pU = !1
    }
  },
  39071: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      d: () => OU
    });
    var nU = eU(977),
      FU = eU(39077);

    function OU() {
      var UU;
      return null !== (UU = (0, nU.y)()) && void 0 !== UU ? UU : "unknown"
    }

    function pU(UU, jU, eU, nU, OU) {
      const pU = null === jU ? "untimed" : `${Math.round(jU)} ms`;
      return `frames stalled, ${eU}, gpu ${(0,FU.b)(OU)}, blocking ${pU}, drawn ${Math.round(UU)} ms apart, timers ${nU.timers}, timer gap ${Math.round(nU.longestGapMs)} ms`
    }
  },
  39064: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      CAPPED_COUNTS_VISIT_CAP: () => OU,
      reportCappedWasmFailure: () => TU,
      reportUncappedWasmFailure: () => KU,
      reportWasmCrash: () => FU,
      reportWasmFailure: () => pU
    });
    var nU = eU(2471);

    function FU(UU) {
      (0, nU.reportClientError)("wasm_load", UU.message, UU.code)
    }
    const OU = nU.MAX_ERRORS_PER_VISIT - 4;

    function pU(UU, jU, eU, FU) {
      (0, nU.reportClientError)(UU, jU, eU, !1, nU.MAX_ERRORS_PER_VISIT, {
        context: FU
      })
    }

    function KU(UU, jU, eU, FU) {
      (0, nU.reportClientError)(UU, jU, eU, !1, 1 / 0, {
        context: FU
      })
    }

    function TU(UU, jU, eU, FU) {
      (0, nU.reportClientError)(UU, jU, eU, !1, OU, {
        context: FU
      })
    }
  },
  39077: (UU, jU, eU) => {
    function nU(UU) {
      return String(UU).replace(/\d/g, (UU => String.fromCharCode(97 + Number(UU))))
    }
    eU.d(jU, {
      b: () => nU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);