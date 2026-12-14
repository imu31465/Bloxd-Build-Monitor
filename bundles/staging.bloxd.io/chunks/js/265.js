export const id = 265;
export const ids = [265];
export const modules = {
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
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);