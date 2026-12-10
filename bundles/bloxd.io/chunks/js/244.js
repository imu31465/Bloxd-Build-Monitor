export const id = 244;
export const ids = [244, 245];
export const modules = {
  37229: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      reportJsMainStall: () => KN,
      resetJsMainStallReport: () => HN
    });
    var tN = eN(37233),
      ON = eN(2196),
      VN = eN(37238);
    let uN = !1;

    function KN(NN, nN, eN, KN) {
      uN || (uN = !0, (0, ON.reportClientError)("wasm_load", (0, VN.d)(NN, nN, eN, KN, (0, VN.f)()), "JS-mainStall", !0, tN.CAPPED_COUNTS_VISIT_CAP))
    }

    function HN() {
      uN = !1
    }
  },
  37238: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => KN,
      f: () => uN
    });
    var tN = eN(921),
      ON = eN(812),
      VN = eN(37240);

    function uN() {
      var NN, nN, eN;
      return null !== (NN = (0, tN.o)(null !== (nN = null === (eN = (0, ON.m)()) || void 0 === eN ? void 0 : eN.renderer) && void 0 !== nN ? nN : null, (0, ON.k)())) && void 0 !== NN ? NN : "unknown"
    }

    function KN(NN, nN, eN, tN, ON) {
      const uN = null === nN ? "untimed" : `${Math.round(nN)} ms`;
      return `frames stalled, ${eN}, gpu ${(0,VN.b)(ON)}, blocking ${uN}, drawn ${Math.round(NN)} ms apart, timers ${tN.timers}, timer gap ${Math.round(tN.longestGapMs)} ms`
    }
  },
  37233: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      CAPPED_COUNTS_VISIT_CAP: () => VN,
      reportCappedWasmFailure: () => HN,
      reportUncappedWasmFailure: () => KN,
      reportWasmCrash: () => ON,
      reportWasmFailure: () => uN
    });
    var tN = eN(2196);

    function ON(NN) {
      (0, tN.reportClientError)("wasm_load", NN.message, NN.code)
    }
    const VN = tN.MAX_ERRORS_PER_VISIT - 4;

    function uN(NN, nN, eN, ON) {
      (0, tN.reportClientError)(NN, nN, eN, !1, tN.MAX_ERRORS_PER_VISIT, {
        context: ON
      })
    }

    function KN(NN, nN, eN, ON) {
      (0, tN.reportClientError)(NN, nN, eN, !1, 1 / 0, {
        context: ON
      })
    }

    function HN(NN, nN, eN, ON) {
      (0, tN.reportClientError)(NN, nN, eN, !1, VN, {
        context: ON
      })
    }
  },
  37240: (NN, nN, eN) => {
    function tN(NN) {
      return String(NN).replace(/\d/g, (NN => String.fromCharCode(97 + Number(NN))))
    }
    eN.d(nN, {
      b: () => tN
    })
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);