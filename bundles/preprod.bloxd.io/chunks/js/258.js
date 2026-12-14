export const id = 258;
export const ids = [258, 259];
export const modules = {
  37125: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      reportJsMainStall: () => YT,
      resetJsMainStallReport: () => GT
    });
    var dT = NT(37134),
      yT = NT(2279),
      rT = NT(37137);
    let xT = !1;

    function YT(TT, wT, NT, YT) {
      xT || (xT = !0, (0, yT.reportClientError)("wasm_load", (0, rT.d)(TT, wT, NT, YT, (0, rT.g)()), "JS-mainStall", !0, dT.CAPPED_COUNTS_VISIT_CAP))
    }

    function GT() {
      xT = !1
    }
  },
  37137: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      g: () => rT
    });
    var dT = NT(918),
      yT = NT(37141);

    function rT() {
      var TT;
      return null !== (TT = (0, dT.u)()) && void 0 !== TT ? TT : "unknown"
    }

    function xT(TT, wT, NT, dT, rT) {
      const xT = null === wT ? "untimed" : `${Math.round(wT)} ms`;
      return `frames stalled, ${NT}, gpu ${(0,yT.c)(rT)}, blocking ${xT}, drawn ${Math.round(TT)} ms apart, timers ${dT.timers}, timer gap ${Math.round(dT.longestGapMs)} ms`
    }
  },
  37134: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      CAPPED_COUNTS_VISIT_CAP: () => rT,
      reportCappedWasmFailure: () => GT,
      reportUncappedWasmFailure: () => YT,
      reportWasmCrash: () => yT,
      reportWasmFailure: () => xT
    });
    var dT = NT(2279);

    function yT(TT) {
      (0, dT.reportClientError)("wasm_load", TT.message, TT.code)
    }
    const rT = dT.MAX_ERRORS_PER_VISIT - 4;

    function xT(TT, wT, NT, yT) {
      (0, dT.reportClientError)(TT, wT, NT, !1, dT.MAX_ERRORS_PER_VISIT, {
        context: yT
      })
    }

    function YT(TT, wT, NT, yT) {
      (0, dT.reportClientError)(TT, wT, NT, !1, 1 / 0, {
        context: yT
      })
    }

    function GT(TT, wT, NT, yT) {
      (0, dT.reportClientError)(TT, wT, NT, !1, rT, {
        context: yT
      })
    }
  },
  37141: (TT, wT, NT) => {
    function dT(TT) {
      return String(TT).replace(/\d/g, (TT => String.fromCharCode(97 + Number(TT))))
    }
    NT.d(wT, {
      c: () => dT
    })
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);