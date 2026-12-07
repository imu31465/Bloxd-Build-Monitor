export const id = 238;
export const ids = [238];
export const modules = {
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
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);