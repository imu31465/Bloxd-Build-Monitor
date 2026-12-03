export const id = 235;
export const ids = [235, 236];
export const modules = {
  36535: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      reportJsMainStall: () => nU,
      resetJsMainStallReport: () => NU
    });
    var tU = FU(36544),
      aU = FU(2204),
      gU = FU(36549);
    let pU = !1;

    function nU(UU, uU, FU, nU) {
      pU || (pU = !0, (0, aU.reportClientError)("wasm_load", (0, gU.b)(UU, uU, FU, nU, (0, gU.f)()), "JS-mainStall", !0, tU.CAPPED_COUNTS_VISIT_CAP))
    }

    function NU() {
      pU = !1
    }
  },
  36549: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      f: () => pU
    });
    var tU = FU(292),
      aU = FU(139),
      gU = FU(36554);

    function pU() {
      var UU, uU, FU;
      return null !== (UU = (0, tU.k)(null !== (uU = null === (FU = (0, aU.l)()) || void 0 === FU ? void 0 : FU.renderer) && void 0 !== uU ? uU : null, (0, aU.h)())) && void 0 !== UU ? UU : "unknown"
    }

    function nU(UU, uU, FU, tU, aU) {
      const pU = null === uU ? "untimed" : `${Math.round(uU)} ms`;
      return `frames stalled, ${FU}, gpu ${(0,gU.b)(aU)}, blocking ${pU}, drawn ${Math.round(UU)} ms apart, timers ${tU.timers}, timer gap ${Math.round(tU.longestGapMs)} ms`
    }
  },
  36544: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      CAPPED_COUNTS_VISIT_CAP: () => gU,
      reportCappedWasmFailure: () => NU,
      reportUncappedWasmFailure: () => nU,
      reportWasmCrash: () => aU,
      reportWasmFailure: () => pU
    });
    var tU = FU(2204);

    function aU(UU) {
      (0, tU.reportClientError)("wasm_load", UU.message, UU.code)
    }
    const gU = tU.MAX_ERRORS_PER_VISIT - 4;

    function pU(UU, uU, FU, aU) {
      (0, tU.reportClientError)(UU, uU, FU, !1, tU.MAX_ERRORS_PER_VISIT, {
        context: aU
      })
    }

    function nU(UU, uU, FU, aU) {
      (0, tU.reportClientError)(UU, uU, FU, !1, 1 / 0, {
        context: aU
      })
    }

    function NU(UU, uU, FU, aU) {
      (0, tU.reportClientError)(UU, uU, FU, !1, gU, {
        context: aU
      })
    }
  },
  36554: (UU, uU, FU) => {
    function tU(UU) {
      return String(UU).replace(/\d/g, (UU => String.fromCharCode(97 + Number(UU))))
    }
    FU.d(uU, {
      b: () => tU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);