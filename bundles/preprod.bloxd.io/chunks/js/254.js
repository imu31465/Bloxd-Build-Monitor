export const id = 254;
export const ids = [254];
export const modules = {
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
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);