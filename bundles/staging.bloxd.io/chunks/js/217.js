export const id = 217;
export const ids = [217, 218];
export const modules = {
  35321: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      reportJsMainStall: () => oX,
      resetJsMainStallReport: () => iX
    });
    var fX = CX(35327),
      aX = CX(1961),
      nX = CX(35335);
    let AX = !1;

    function oX(XX, RX, CX, oX) {
      AX || (AX = !0, (0, aX.reportClientError)("wasm_load", (0, nX.b)(XX, RX, CX, oX, (0, nX.e)()), "JS-mainStall", !0, fX.CAPPED_COUNTS_VISIT_CAP))
    }

    function iX() {
      AX = !1
    }
  },
  35335: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX,
      e: () => AX
    });
    var fX = CX(289),
      aX = CX(139),
      nX = CX(35342);

    function AX() {
      var XX, RX, CX;
      return null !== (XX = (0, fX.e)(null !== (RX = null === (CX = (0, aX.r)()) || void 0 === CX ? void 0 : CX.renderer) && void 0 !== RX ? RX : null, (0, aX.n)())) && void 0 !== XX ? XX : "unknown"
    }

    function oX(XX, RX, CX, fX, aX) {
      const AX = null === RX ? "untimed" : `${Math.round(RX)} ms`;
      return `frames stalled, ${CX}, gpu ${(0,nX.e)(aX)}, blocking ${AX}, drawn ${Math.round(XX)} ms apart, timers ${fX.timers}, timer gap ${Math.round(fX.longestGapMs)} ms`
    }
  },
  35327: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      CAPPED_COUNTS_VISIT_CAP: () => nX,
      reportCappedWasmFailure: () => iX,
      reportUncappedWasmFailure: () => oX,
      reportWasmCrash: () => aX,
      reportWasmFailure: () => AX
    });
    var fX = CX(1961);

    function aX(XX) {
      (0, fX.reportClientError)("wasm_load", XX.message, XX.code)
    }
    const nX = fX.MAX_ERRORS_PER_VISIT - 4;

    function AX(XX, RX, CX, aX) {
      (0, fX.reportClientError)(XX, RX, CX, !1, fX.MAX_ERRORS_PER_VISIT, {
        context: aX
      })
    }

    function oX(XX, RX, CX, aX) {
      (0, fX.reportClientError)(XX, RX, CX, !1, 1 / 0, {
        context: aX
      })
    }

    function iX(XX, RX, CX, aX) {
      (0, fX.reportClientError)(XX, RX, CX, !1, nX, {
        context: aX
      })
    }
  },
  35342: (XX, RX, CX) => {
    function fX(XX) {
      return String(XX).replace(/\d/g, (XX => String.fromCharCode(97 + Number(XX))))
    }
    CX.d(RX, {
      e: () => fX
    })
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);