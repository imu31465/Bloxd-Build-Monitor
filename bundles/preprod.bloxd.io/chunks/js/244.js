export const id = 244;
export const ids = [244, 245];
export const modules = {
  37199: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      reportJsMainStall: () => Ut,
      resetJsMainStallReport: () => Gt
    });
    var Lt = ht(37208),
      Rt = ht(2215),
      At = ht(37216);
    let bt = !1;

    function Ut(tt, pt, ht, Ut) {
      bt || (bt = !0, (0, Rt.reportClientError)("wasm_load", (0, At.c)(tt, pt, ht, Ut, (0, At.d)()), "JS-mainStall", !0, Lt.CAPPED_COUNTS_VISIT_CAP))
    }

    function Gt() {
      bt = !1
    }
  },
  37216: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ut,
      d: () => bt
    });
    var Lt = ht(900),
      Rt = ht(776),
      At = ht(37222);

    function bt() {
      var tt, pt, ht;
      return null !== (tt = (0, Lt.k)(null !== (pt = null === (ht = (0, Rt.n)()) || void 0 === ht ? void 0 : ht.renderer) && void 0 !== pt ? pt : null, (0, Rt.k)())) && void 0 !== tt ? tt : "unknown"
    }

    function Ut(tt, pt, ht, Lt, Rt) {
      const bt = null === pt ? "untimed" : `${Math.round(pt)} ms`;
      return `frames stalled, ${ht}, gpu ${(0,At.d)(Rt)}, blocking ${bt}, drawn ${Math.round(tt)} ms apart, timers ${Lt.timers}, timer gap ${Math.round(Lt.longestGapMs)} ms`
    }
  },
  37208: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      CAPPED_COUNTS_VISIT_CAP: () => At,
      reportCappedWasmFailure: () => Gt,
      reportUncappedWasmFailure: () => Ut,
      reportWasmCrash: () => Rt,
      reportWasmFailure: () => bt
    });
    var Lt = ht(2215);

    function Rt(tt) {
      (0, Lt.reportClientError)("wasm_load", tt.message, tt.code)
    }
    const At = Lt.MAX_ERRORS_PER_VISIT - 4;

    function bt(tt, pt, ht, Rt) {
      (0, Lt.reportClientError)(tt, pt, ht, !1, Lt.MAX_ERRORS_PER_VISIT, {
        context: Rt
      })
    }

    function Ut(tt, pt, ht, Rt) {
      (0, Lt.reportClientError)(tt, pt, ht, !1, 1 / 0, {
        context: Rt
      })
    }

    function Gt(tt, pt, ht, Rt) {
      (0, Lt.reportClientError)(tt, pt, ht, !1, At, {
        context: Rt
      })
    }
  },
  37222: (tt, pt, ht) => {
    function Lt(tt) {
      return String(tt).replace(/\d/g, (tt => String.fromCharCode(97 + Number(tt))))
    }
    ht.d(pt, {
      d: () => Lt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);