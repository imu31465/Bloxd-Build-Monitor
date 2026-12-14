export const id = 264;
export const ids = [264, 265];
export const modules = {
  37739: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      reportJsMainStall: () => Dp,
      resetJsMainStallReport: () => ap
    });
    var Zp = gp(37741),
      Tp = gp(2397),
      zp = gp(37750);
    let Op = !1;

    function Dp(pp, op, gp, Dp) {
      Op || (Op = !0, (0, Tp.reportClientError)("wasm_load", (0, zp.b)(pp, op, gp, Dp, (0, zp.e)()), "JS-mainStall", !0, Zp.CAPPED_COUNTS_VISIT_CAP))
    }

    function ap() {
      Op = !1
    }
  },
  37750: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      e: () => zp
    });
    var Zp = gp(976),
      Tp = gp(37755);

    function zp() {
      var pp;
      return null !== (pp = (0, Zp.y)()) && void 0 !== pp ? pp : "unknown"
    }

    function Op(pp, op, gp, Zp, zp) {
      const Op = null === op ? "untimed" : `${Math.round(op)} ms`;
      return `frames stalled, ${gp}, gpu ${(0,Tp.e)(zp)}, blocking ${Op}, drawn ${Math.round(pp)} ms apart, timers ${Zp.timers}, timer gap ${Math.round(Zp.longestGapMs)} ms`
    }
  },
  37741: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      CAPPED_COUNTS_VISIT_CAP: () => zp,
      reportCappedWasmFailure: () => ap,
      reportUncappedWasmFailure: () => Dp,
      reportWasmCrash: () => Tp,
      reportWasmFailure: () => Op
    });
    var Zp = gp(2397);

    function Tp(pp) {
      (0, Zp.reportClientError)("wasm_load", pp.message, pp.code)
    }
    const zp = Zp.MAX_ERRORS_PER_VISIT - 4;

    function Op(pp, op, gp, Tp) {
      (0, Zp.reportClientError)(pp, op, gp, !1, Zp.MAX_ERRORS_PER_VISIT, {
        context: Tp
      })
    }

    function Dp(pp, op, gp, Tp) {
      (0, Zp.reportClientError)(pp, op, gp, !1, 1 / 0, {
        context: Tp
      })
    }

    function ap(pp, op, gp, Tp) {
      (0, Zp.reportClientError)(pp, op, gp, !1, zp, {
        context: Tp
      })
    }
  },
  37755: (pp, op, gp) => {
    function Zp(pp) {
      return String(pp).replace(/\d/g, (pp => String.fromCharCode(97 + Number(pp))))
    }
    gp.d(op, {
      e: () => Zp
    })
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);