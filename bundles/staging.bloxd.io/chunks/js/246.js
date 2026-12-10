export const id = 246;
export const ids = [246, 247];
export const modules = {
  37158: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      reportJsMainStall: () => Ef,
      resetJsMainStallReport: () => af
    });
    var bf = If(37167),
      ef = If(2200),
      Lf = If(37173);
    let nf = !1;

    function Ef(ff, tf, If, Ef) {
      nf || (nf = !0, (0, ef.reportClientError)("wasm_load", (0, Lf.c)(ff, tf, If, Ef, (0, Lf.d)()), "JS-mainStall", !0, bf.CAPPED_COUNTS_VISIT_CAP))
    }

    function af() {
      nf = !1
    }
  },
  37173: (ff, tf, If) => {
    If.d(tf, {
      c: () => Ef,
      d: () => nf
    });
    var bf = If(929),
      ef = If(791),
      Lf = If(37179);

    function nf() {
      var ff, tf, If;
      return null !== (ff = (0, bf.h)(null !== (tf = null === (If = (0, ef.o)()) || void 0 === If ? void 0 : If.renderer) && void 0 !== tf ? tf : null, (0, ef.k)())) && void 0 !== ff ? ff : "unknown"
    }

    function Ef(ff, tf, If, bf, ef) {
      const nf = null === tf ? "untimed" : `${Math.round(tf)} ms`;
      return `frames stalled, ${If}, gpu ${(0,Lf.d)(ef)}, blocking ${nf}, drawn ${Math.round(ff)} ms apart, timers ${bf.timers}, timer gap ${Math.round(bf.longestGapMs)} ms`
    }
  },
  37167: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      CAPPED_COUNTS_VISIT_CAP: () => Lf,
      reportCappedWasmFailure: () => af,
      reportUncappedWasmFailure: () => Ef,
      reportWasmCrash: () => ef,
      reportWasmFailure: () => nf
    });
    var bf = If(2200);

    function ef(ff) {
      (0, bf.reportClientError)("wasm_load", ff.message, ff.code)
    }
    const Lf = bf.MAX_ERRORS_PER_VISIT - 4;

    function nf(ff, tf, If, ef) {
      (0, bf.reportClientError)(ff, tf, If, !1, bf.MAX_ERRORS_PER_VISIT, {
        context: ef
      })
    }

    function Ef(ff, tf, If, ef) {
      (0, bf.reportClientError)(ff, tf, If, !1, 1 / 0, {
        context: ef
      })
    }

    function af(ff, tf, If, ef) {
      (0, bf.reportClientError)(ff, tf, If, !1, Lf, {
        context: ef
      })
    }
  },
  37179: (ff, tf, If) => {
    function bf(ff) {
      return String(ff).replace(/\d/g, (ff => String.fromCharCode(97 + Number(ff))))
    }
    If.d(tf, {
      d: () => bf
    })
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);