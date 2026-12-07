export const id = 238;
export const ids = [238];
export const modules = {
  36587: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      CAPPED_COUNTS_VISIT_CAP: () => Hb,
      reportCappedWasmFailure: () => fb,
      reportUncappedWasmFailure: () => rb,
      reportWasmCrash: () => Vb,
      reportWasmFailure: () => Sb
    });
    var Yb = Qb(2219);

    function Vb(bb) {
      (0, Yb.reportClientError)("wasm_load", bb.message, bb.code)
    }
    const Hb = Yb.MAX_ERRORS_PER_VISIT - 4;

    function Sb(bb, Lb, Qb, Vb) {
      (0, Yb.reportClientError)(bb, Lb, Qb, !1, Yb.MAX_ERRORS_PER_VISIT, {
        context: Vb
      })
    }

    function rb(bb, Lb, Qb, Vb) {
      (0, Yb.reportClientError)(bb, Lb, Qb, !1, 1 / 0, {
        context: Vb
      })
    }

    function fb(bb, Lb, Qb, Vb) {
      (0, Yb.reportClientError)(bb, Lb, Qb, !1, Hb, {
        context: Vb
      })
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);