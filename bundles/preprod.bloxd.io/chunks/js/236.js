export const id = 236;
export const ids = [236];
export const modules = {
  36458: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      CAPPED_COUNTS_VISIT_CAP: () => Gs,
      reportCappedWasmFailure: () => rs,
      reportUncappedWasmFailure: () => Xs,
      reportWasmCrash: () => Bs,
      reportWasmFailure: () => Ys
    });
    var fs = xs(2156);

    function Bs(ss) {
      (0, fs.reportClientError)("wasm_load", ss.message, ss.code)
    }
    const Gs = fs.MAX_ERRORS_PER_VISIT - 4;

    function Ys(ss, ds, xs, Bs) {
      (0, fs.reportClientError)(ss, ds, xs, !1, fs.MAX_ERRORS_PER_VISIT, {
        context: Bs
      })
    }

    function Xs(ss, ds, xs, Bs) {
      (0, fs.reportClientError)(ss, ds, xs, !1, 1 / 0, {
        context: Bs
      })
    }

    function rs(ss, ds, xs, Bs) {
      (0, fs.reportClientError)(ss, ds, xs, !1, Gs, {
        context: Bs
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);