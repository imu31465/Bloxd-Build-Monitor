export const id = 283;
export const ids = [283, 284];
export const modules = {
  38178: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      reportJsMainStall: () => pw,
      resetJsMainStallReport: () => ow
    });
    var Fw = Uw(38184),
      Dw = Uw(2414),
      uw = Uw(38191);
    let jw = !1;

    function pw(ww, Pw, Uw, pw) {
      jw || (jw = !0, (0, Dw.reportClientError)("wasm_load", (0, uw.e)(ww, Pw, Uw, pw, (0, uw.i)()), "JS-mainStall", !0, Fw.CAPPED_COUNTS_VISIT_CAP))
    }

    function ow() {
      jw = !1
    }
  },
  38191: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      i: () => uw
    });
    var Fw = Uw(997),
      Dw = Uw(38195);

    function uw() {
      var ww;
      return null !== (ww = (0, Fw.v)()) && void 0 !== ww ? ww : "unknown"
    }

    function jw(ww, Pw, Uw, Fw, uw) {
      const jw = null === Pw ? "untimed" : `${Math.round(Pw)} ms`;
      return `frames stalled, ${Uw}, gpu ${(0,Dw.e)(uw)}, blocking ${jw}, drawn ${Math.round(ww)} ms apart, timers ${Fw.timers}, timer gap ${Math.round(Fw.longestGapMs)} ms`
    }
  },
  38184: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      CAPPED_COUNTS_VISIT_CAP: () => uw,
      reportCappedWasmFailure: () => ow,
      reportUncappedWasmFailure: () => pw,
      reportWasmCrash: () => Dw,
      reportWasmFailure: () => jw
    });
    var Fw = Uw(2414);

    function Dw(ww) {
      (0, Fw.reportClientError)("wasm_load", ww.message, ww.code)
    }
    const uw = Fw.MAX_ERRORS_PER_VISIT - 4;

    function jw(ww, Pw, Uw, Dw) {
      (0, Fw.reportClientError)(ww, Pw, Uw, !1, Fw.MAX_ERRORS_PER_VISIT, {
        context: Dw
      })
    }

    function pw(ww, Pw, Uw, Dw) {
      (0, Fw.reportClientError)(ww, Pw, Uw, !1, 1 / 0, {
        context: Dw
      })
    }

    function ow(ww, Pw, Uw, Dw) {
      (0, Fw.reportClientError)(ww, Pw, Uw, !1, uw, {
        context: Dw
      })
    }
  },
  38195: (ww, Pw, Uw) => {
    function Fw(ww) {
      return String(ww).replace(/\d/g, (ww => String.fromCharCode(97 + Number(ww))))
    }
    Uw.d(Pw, {
      e: () => Fw
    })
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);