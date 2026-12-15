export const id = 264;
export const ids = [264, 265];
export const modules = {
  37616: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      reportJsMainStall: () => dO,
      resetJsMainStallReport: () => BO
    });
    var kO = EO(37625),
      LO = EO(2195),
      zO = EO(37630);
    let nO = !1;

    function dO(OO, yO, EO, dO) {
      nO || (nO = !0, (0, LO.reportClientError)("wasm_load", (0, zO.c)(OO, yO, EO, dO, (0, zO.f)()), "JS-mainStall", !0, kO.CAPPED_COUNTS_VISIT_CAP))
    }

    function BO() {
      nO = !1
    }
  },
  37630: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO,
      f: () => zO
    });
    var kO = EO(849),
      LO = EO(37635);

    function zO() {
      var OO;
      return null !== (OO = (0, kO.t)()) && void 0 !== OO ? OO : "unknown"
    }

    function nO(OO, yO, EO, kO, zO) {
      const nO = null === yO ? "untimed" : `${Math.round(yO)} ms`;
      return `frames stalled, ${EO}, gpu ${(0,LO.d)(zO)}, blocking ${nO}, drawn ${Math.round(OO)} ms apart, timers ${kO.timers}, timer gap ${Math.round(kO.longestGapMs)} ms`
    }
  },
  37625: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      CAPPED_COUNTS_VISIT_CAP: () => zO,
      reportCappedWasmFailure: () => BO,
      reportUncappedWasmFailure: () => dO,
      reportWasmCrash: () => LO,
      reportWasmFailure: () => nO
    });
    var kO = EO(2195);

    function LO(OO) {
      (0, kO.reportClientError)("wasm_load", OO.message, OO.code)
    }
    const zO = kO.MAX_ERRORS_PER_VISIT - 4;

    function nO(OO, yO, EO, LO) {
      (0, kO.reportClientError)(OO, yO, EO, !1, kO.MAX_ERRORS_PER_VISIT, {
        context: LO
      })
    }

    function dO(OO, yO, EO, LO) {
      (0, kO.reportClientError)(OO, yO, EO, !1, 1 / 0, {
        context: LO
      })
    }

    function BO(OO, yO, EO, LO) {
      (0, kO.reportClientError)(OO, yO, EO, !1, zO, {
        context: LO
      })
    }
  },
  37635: (OO, yO, EO) => {
    function kO(OO) {
      return String(OO).replace(/\d/g, (OO => String.fromCharCode(97 + Number(OO))))
    }
    EO.d(yO, {
      d: () => kO
    })
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);