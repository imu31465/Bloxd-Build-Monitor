export const id = 253;
export const ids = [253, 254];
export const modules = {
  37246: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      reportJsMainStall: () => ox,
      resetJsMainStallReport: () => fx
    });
    var Kx = Hx(37249),
      rx = Hx(2225),
      vx = Hx(37257);
    let Bx = !1;

    function ox(xx, Ex, Hx, ox) {
      Bx || (Bx = !0, (0, rx.reportClientError)("wasm_load", (0, vx.d)(xx, Ex, Hx, ox, (0, vx.e)()), "JS-mainStall", !0, Kx.CAPPED_COUNTS_VISIT_CAP))
    }

    function fx() {
      Bx = !1
    }
  },
  37257: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox,
      e: () => Bx
    });
    var Kx = Hx(911),
      rx = Hx(792),
      vx = Hx(37263);

    function Bx() {
      var xx, Ex, Hx;
      return null !== (xx = (0, Kx.m)(null !== (Ex = null === (Hx = (0, rx.k)()) || void 0 === Hx ? void 0 : Hx.renderer) && void 0 !== Ex ? Ex : null, (0, rx.i)())) && void 0 !== xx ? xx : "unknown"
    }

    function ox(xx, Ex, Hx, Kx, rx) {
      const Bx = null === Ex ? "untimed" : `${Math.round(Ex)} ms`;
      return `frames stalled, ${Hx}, gpu ${(0,vx.d)(rx)}, blocking ${Bx}, drawn ${Math.round(xx)} ms apart, timers ${Kx.timers}, timer gap ${Math.round(Kx.longestGapMs)} ms`
    }
  },
  37249: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      CAPPED_COUNTS_VISIT_CAP: () => vx,
      reportCappedWasmFailure: () => fx,
      reportUncappedWasmFailure: () => ox,
      reportWasmCrash: () => rx,
      reportWasmFailure: () => Bx
    });
    var Kx = Hx(2225);

    function rx(xx) {
      (0, Kx.reportClientError)("wasm_load", xx.message, xx.code)
    }
    const vx = Kx.MAX_ERRORS_PER_VISIT - 4;

    function Bx(xx, Ex, Hx, rx) {
      (0, Kx.reportClientError)(xx, Ex, Hx, !1, Kx.MAX_ERRORS_PER_VISIT, {
        context: rx
      })
    }

    function ox(xx, Ex, Hx, rx) {
      (0, Kx.reportClientError)(xx, Ex, Hx, !1, 1 / 0, {
        context: rx
      })
    }

    function fx(xx, Ex, Hx, rx) {
      (0, Kx.reportClientError)(xx, Ex, Hx, !1, vx, {
        context: rx
      })
    }
  },
  37263: (xx, Ex, Hx) => {
    function Kx(xx) {
      return String(xx).replace(/\d/g, (xx => String.fromCharCode(97 + Number(xx))))
    }
    Hx.d(Ex, {
      d: () => Kx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);