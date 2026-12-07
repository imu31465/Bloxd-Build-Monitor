export const id = 237;
export const ids = [237, 238];
export const modules = {
  36580: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      reportJsMainStall: () => rb,
      resetJsMainStallReport: () => fb
    });
    var Yb = Qb(36587),
      Vb = Qb(2219),
      Hb = Qb(36592);
    let Sb = !1;

    function rb(bb, Lb, Qb, rb) {
      Sb || (Sb = !0, (0, Vb.reportClientError)("wasm_load", (0, Hb.b)(bb, Lb, Qb, rb, (0, Hb.e)()), "JS-mainStall", !0, Yb.CAPPED_COUNTS_VISIT_CAP))
    }

    function fb() {
      Sb = !1
    }
  },
  36592: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb,
      e: () => Sb
    });
    var Yb = Qb(954),
      Vb = Qb(802),
      Hb = Qb(36601);

    function Sb() {
      var bb, Lb, Qb;
      return null !== (bb = (0, Yb.m)(null !== (Lb = null === (Qb = (0, Vb.n)()) || void 0 === Qb ? void 0 : Qb.renderer) && void 0 !== Lb ? Lb : null, (0, Vb.j)())) && void 0 !== bb ? bb : "unknown"
    }

    function rb(bb, Lb, Qb, Yb, Vb) {
      const Sb = null === Lb ? "untimed" : `${Math.round(Lb)} ms`;
      return `frames stalled, ${Qb}, gpu ${(0,Hb.b)(Vb)}, blocking ${Sb}, drawn ${Math.round(bb)} ms apart, timers ${Yb.timers}, timer gap ${Math.round(Yb.longestGapMs)} ms`
    }
  },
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
  },
  36601: (bb, Lb, Qb) => {
    function Yb(bb) {
      return String(bb).replace(/\d/g, (bb => String.fromCharCode(97 + Number(bb))))
    }
    Qb.d(Lb, {
      b: () => Yb
    })
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);