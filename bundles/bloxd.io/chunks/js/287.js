export const id = 287;
export const ids = [287, 288];
export const modules = {
  38622: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      reportJsMainStall: () => uO,
      resetJsMainStallReport: () => kO
    });
    var TO = MO(38625),
      SO = MO(2386),
      HO = MO(38634);
    let IO = !1;

    function uO(OO, DO, MO, uO) {
      IO || (IO = !0, (0, SO.reportClientError)("wasm_load", (0, HO.d)(OO, DO, MO, uO, (0, HO.e)()), "JS-mainStall", !0, TO.CAPPED_COUNTS_VISIT_CAP))
    }

    function kO() {
      IO = !1
    }
  },
  38634: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      e: () => HO
    });
    var TO = MO(901),
      SO = MO(38638);

    function HO() {
      var OO;
      return null !== (OO = (0, TO.u)()) && void 0 !== OO ? OO : "unknown"
    }

    function IO(OO, DO, MO, TO, HO) {
      const IO = null === DO ? "untimed" : `${Math.round(DO)} ms`;
      return `frames stalled, ${MO}, gpu ${(0,SO.b)(HO)}, blocking ${IO}, drawn ${Math.round(OO)} ms apart, timers ${TO.timers}, timer gap ${Math.round(TO.longestGapMs)} ms`
    }
  },
  38625: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      CAPPED_COUNTS_VISIT_CAP: () => HO,
      reportCappedWasmFailure: () => kO,
      reportUncappedWasmFailure: () => uO,
      reportWasmCrash: () => SO,
      reportWasmFailure: () => IO
    });
    var TO = MO(2386);

    function SO(OO) {
      (0, TO.reportClientError)("wasm_load", OO.message, OO.code)
    }
    const HO = TO.MAX_ERRORS_PER_VISIT - 4;

    function IO(OO, DO, MO, SO) {
      (0, TO.reportClientError)(OO, DO, MO, !1, TO.MAX_ERRORS_PER_VISIT, {
        context: SO
      })
    }

    function uO(OO, DO, MO, SO) {
      (0, TO.reportClientError)(OO, DO, MO, !1, 1 / 0, {
        context: SO
      })
    }

    function kO(OO, DO, MO, SO) {
      (0, TO.reportClientError)(OO, DO, MO, !1, HO, {
        context: SO
      })
    }
  },
  38638: (OO, DO, MO) => {
    function TO(OO) {
      return String(OO).replace(/\d/g, (OO => String.fromCharCode(97 + Number(OO))))
    }
    MO.d(DO, {
      b: () => TO
    })
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);