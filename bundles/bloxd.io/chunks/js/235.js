export const id = 235;
export const ids = [235, 236];
export const modules = {
  36235: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      reportJsMainStall: () => gs,
      resetJsMainStallReport: () => vs
    });
    var Ps = qs(36240),
      as = qs(2168),
      Ys = qs(36248);
    let bs = !1;

    function gs(ss, Ms, qs, gs) {
      bs || (bs = !0, (0, as.reportClientError)("wasm_load", (0, Ys.c)(ss, Ms, qs, gs, (0, Ys.f)()), "JS-mainStall", !0, Ps.CAPPED_COUNTS_VISIT_CAP))
    }

    function vs() {
      bs = !1
    }
  },
  36248: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      f: () => bs
    });
    var Ps = qs(951),
      as = qs(821),
      Ys = qs(36251);

    function bs() {
      var ss, Ms, qs;
      return null !== (ss = (0, Ps.j)(null !== (Ms = null === (qs = (0, as.l)()) || void 0 === qs ? void 0 : qs.renderer) && void 0 !== Ms ? Ms : null, (0, as.j)())) && void 0 !== ss ? ss : "unknown"
    }

    function gs(ss, Ms, qs, Ps, as) {
      const bs = null === Ms ? "untimed" : `${Math.round(Ms)} ms`;
      return `frames stalled, ${qs}, gpu ${(0,Ys.b)(as)}, blocking ${bs}, drawn ${Math.round(ss)} ms apart, timers ${Ps.timers}, timer gap ${Math.round(Ps.longestGapMs)} ms`
    }
  },
  36240: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      CAPPED_COUNTS_VISIT_CAP: () => Ys,
      reportCappedWasmFailure: () => vs,
      reportUncappedWasmFailure: () => gs,
      reportWasmCrash: () => as,
      reportWasmFailure: () => bs
    });
    var Ps = qs(2168);

    function as(ss) {
      (0, Ps.reportClientError)("wasm_load", ss.message, ss.code)
    }
    const Ys = Ps.MAX_ERRORS_PER_VISIT - 4;

    function bs(ss, Ms, qs, as) {
      (0, Ps.reportClientError)(ss, Ms, qs, !1, Ps.MAX_ERRORS_PER_VISIT, {
        context: as
      })
    }

    function gs(ss, Ms, qs, as) {
      (0, Ps.reportClientError)(ss, Ms, qs, !1, 1 / 0, {
        context: as
      })
    }

    function vs(ss, Ms, qs, as) {
      (0, Ps.reportClientError)(ss, Ms, qs, !1, Ys, {
        context: as
      })
    }
  },
  36251: (ss, Ms, qs) => {
    function Ps(ss) {
      return String(ss).replace(/\d/g, (ss => String.fromCharCode(97 + Number(ss))))
    }
    qs.d(Ms, {
      b: () => Ps
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);