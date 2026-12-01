export const id = 229;
export const ids = [229, 230];
export const modules = {
  35762: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      reportJsMainStall: () => br,
      resetJsMainStallReport: () => kr
    });
    var pr = tr(35768),
      sr = tr(2039),
      Kr = tr(35771);
    let Cr = !1;

    function br(rr, Lr, tr, br) {
      Cr || (Cr = !0, (0, sr.reportClientError)("wasm_load", (0, Kr.d)(rr, Lr, tr, br, (0, Kr.h)()), "JS-mainStall", !0, pr.CAPPED_COUNTS_VISIT_CAP))
    }

    function kr() {
      Cr = !1
    }
  },
  35771: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br,
      h: () => Cr
    });
    var pr = tr(278),
      sr = tr(142),
      Kr = tr(35773);

    function Cr() {
      var rr, Lr, tr;
      return null !== (rr = (0, pr.h)(null !== (Lr = null === (tr = (0, sr.p)()) || void 0 === tr ? void 0 : tr.renderer) && void 0 !== Lr ? Lr : null, (0, sr.n)())) && void 0 !== rr ? rr : "unknown"
    }

    function br(rr, Lr, tr, pr, sr) {
      const Cr = null === Lr ? "untimed" : `${Math.round(Lr)} ms`;
      return `frames stalled, ${tr}, gpu ${(0,Kr.d)(sr)}, blocking ${Cr}, drawn ${Math.round(rr)} ms apart, timers ${pr.timers}, timer gap ${Math.round(pr.longestGapMs)} ms`
    }
  },
  35768: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      CAPPED_COUNTS_VISIT_CAP: () => Kr,
      reportCappedWasmFailure: () => kr,
      reportUncappedWasmFailure: () => br,
      reportWasmCrash: () => sr,
      reportWasmFailure: () => Cr
    });
    var pr = tr(2039);

    function sr(rr) {
      (0, pr.reportClientError)("wasm_load", rr.message, rr.code)
    }
    const Kr = pr.MAX_ERRORS_PER_VISIT - 4;

    function Cr(rr, Lr, tr, sr) {
      (0, pr.reportClientError)(rr, Lr, tr, !1, pr.MAX_ERRORS_PER_VISIT, {
        context: sr
      })
    }

    function br(rr, Lr, tr, sr) {
      (0, pr.reportClientError)(rr, Lr, tr, !1, 1 / 0, {
        context: sr
      })
    }

    function kr(rr, Lr, tr, sr) {
      (0, pr.reportClientError)(rr, Lr, tr, !1, Kr, {
        context: sr
      })
    }
  },
  35773: (rr, Lr, tr) => {
    function pr(rr) {
      return String(rr).replace(/\d/g, (rr => String.fromCharCode(97 + Number(rr))))
    }
    tr.d(Lr, {
      d: () => pr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);