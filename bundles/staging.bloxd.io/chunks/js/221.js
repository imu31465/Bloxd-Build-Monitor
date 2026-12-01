export const id = 221;
export const ids = [221];
export const modules = {
  35785: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      CAPPED_COUNTS_VISIT_CAP: () => hx,
      reportCappedWasmFailure: () => tx,
      reportUncappedWasmFailure: () => Jx,
      reportWasmCrash: () => Kx,
      reportWasmFailure: () => cx
    });
    var rx = Ox(2119);

    function Kx(xx) {
      (0, rx.reportClientError)("wasm_load", xx.message, xx.code)
    }
    const hx = rx.MAX_ERRORS_PER_VISIT - 4;

    function cx(xx, Hx, Ox, Kx) {
      (0, rx.reportClientError)(xx, Hx, Ox, !1, rx.MAX_ERRORS_PER_VISIT, {
        context: Kx
      })
    }

    function Jx(xx, Hx, Ox, Kx) {
      (0, rx.reportClientError)(xx, Hx, Ox, !1, 1 / 0, {
        context: Kx
      })
    }

    function tx(xx, Hx, Ox, Kx) {
      (0, rx.reportClientError)(xx, Hx, Ox, !1, hx, {
        context: Kx
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);