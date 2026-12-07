export const id = 237;
export const ids = [237, 238];
export const modules = {
  36732: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      reportJsMainStall: () => Fx,
      resetJsMainStallReport: () => fx
    });
    var Zx = gx(36737),
      Px = gx(2215),
      Ux = gx(36745);
    let bx = !1;

    function Fx(xx, px, gx, Fx) {
      bx || (bx = !0, (0, Px.reportClientError)("wasm_load", (0, Ux.b)(xx, px, gx, Fx, (0, Ux.d)()), "JS-mainStall", !0, Zx.CAPPED_COUNTS_VISIT_CAP))
    }

    function fx() {
      bx = !1
    }
  },
  36745: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx,
      d: () => bx
    });
    var Zx = gx(959),
      Px = gx(819),
      Ux = gx(36750);

    function bx() {
      var xx, px, gx;
      return null !== (xx = (0, Zx.s)(null !== (px = null === (gx = (0, Px.q)()) || void 0 === gx ? void 0 : gx.renderer) && void 0 !== px ? px : null, (0, Px.m)())) && void 0 !== xx ? xx : "unknown"
    }

    function Fx(xx, px, gx, Zx, Px) {
      const bx = null === px ? "untimed" : `${Math.round(px)} ms`;
      return `frames stalled, ${gx}, gpu ${(0,Ux.b)(Px)}, blocking ${bx}, drawn ${Math.round(xx)} ms apart, timers ${Zx.timers}, timer gap ${Math.round(Zx.longestGapMs)} ms`
    }
  },
  36737: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      CAPPED_COUNTS_VISIT_CAP: () => Ux,
      reportCappedWasmFailure: () => fx,
      reportUncappedWasmFailure: () => Fx,
      reportWasmCrash: () => Px,
      reportWasmFailure: () => bx
    });
    var Zx = gx(2215);

    function Px(xx) {
      (0, Zx.reportClientError)("wasm_load", xx.message, xx.code)
    }
    const Ux = Zx.MAX_ERRORS_PER_VISIT - 4;

    function bx(xx, px, gx, Px) {
      (0, Zx.reportClientError)(xx, px, gx, !1, Zx.MAX_ERRORS_PER_VISIT, {
        context: Px
      })
    }

    function Fx(xx, px, gx, Px) {
      (0, Zx.reportClientError)(xx, px, gx, !1, 1 / 0, {
        context: Px
      })
    }

    function fx(xx, px, gx, Px) {
      (0, Zx.reportClientError)(xx, px, gx, !1, Ux, {
        context: Px
      })
    }
  },
  36750: (xx, px, gx) => {
    function Zx(xx) {
      return String(xx).replace(/\d/g, (xx => String.fromCharCode(97 + Number(xx))))
    }
    gx.d(px, {
      b: () => Zx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);