export const id = 229;
export const ids = [229, 230];
export const modules = {
  35842: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      reportJsMainStall: () => tF,
      resetJsMainStallReport: () => KF
    });
    var HF = pF(35847),
      oF = pF(2038),
      vF = pF(35854);
    let WF = !1;

    function tF(FF, jF, pF, tF) {
      WF || (WF = !0, (0, oF.reportClientError)("wasm_load", (0, vF.c)(FF, jF, pF, tF, (0, vF.d)()), "JS-mainStall", !0, HF.CAPPED_COUNTS_VISIT_CAP))
    }

    function KF() {
      WF = !1
    }
  },
  35854: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      d: () => WF
    });
    var HF = pF(264),
      oF = pF(117),
      vF = pF(35862);

    function WF() {
      var FF, jF, pF;
      return null !== (FF = (0, HF.l)(null !== (jF = null === (pF = (0, oF.n)()) || void 0 === pF ? void 0 : pF.renderer) && void 0 !== jF ? jF : null, (0, oF.l)())) && void 0 !== FF ? FF : "unknown"
    }

    function tF(FF, jF, pF, HF, oF) {
      const WF = null === jF ? "untimed" : `${Math.round(jF)} ms`;
      return `frames stalled, ${pF}, gpu ${(0,vF.d)(oF)}, blocking ${WF}, drawn ${Math.round(FF)} ms apart, timers ${HF.timers}, timer gap ${Math.round(HF.longestGapMs)} ms`
    }
  },
  35847: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      CAPPED_COUNTS_VISIT_CAP: () => vF,
      reportCappedWasmFailure: () => KF,
      reportUncappedWasmFailure: () => tF,
      reportWasmCrash: () => oF,
      reportWasmFailure: () => WF
    });
    var HF = pF(2038);

    function oF(FF) {
      (0, HF.reportClientError)("wasm_load", FF.message, FF.code)
    }
    const vF = HF.MAX_ERRORS_PER_VISIT - 4;

    function WF(FF, jF, pF, oF) {
      (0, HF.reportClientError)(FF, jF, pF, !1, HF.MAX_ERRORS_PER_VISIT, {
        context: oF
      })
    }

    function tF(FF, jF, pF, oF) {
      (0, HF.reportClientError)(FF, jF, pF, !1, 1 / 0, {
        context: oF
      })
    }

    function KF(FF, jF, pF, oF) {
      (0, HF.reportClientError)(FF, jF, pF, !1, vF, {
        context: oF
      })
    }
  },
  35862: (FF, jF, pF) => {
    function HF(FF) {
      return String(FF).replace(/\d/g, (FF => String.fromCharCode(97 + Number(FF))))
    }
    pF.d(jF, {
      d: () => HF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);