export const id = 235;
export const ids = [235, 236];
export const modules = {
  36454: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      reportJsMainStall: () => Xs,
      resetJsMainStallReport: () => rs
    });
    var fs = xs(36458),
      Bs = xs(2156),
      Gs = xs(36463);
    let Ys = !1;

    function Xs(ss, ds, xs, Xs) {
      Ys || (Ys = !0, (0, Bs.reportClientError)("wasm_load", (0, Gs.d)(ss, ds, xs, Xs, (0, Gs.e)()), "JS-mainStall", !0, fs.CAPPED_COUNTS_VISIT_CAP))
    }

    function rs() {
      Ys = !1
    }
  },
  36463: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs,
      e: () => Ys
    });
    var fs = xs(898),
      Bs = xs(801),
      Gs = xs(36472);

    function Ys() {
      var ss, ds, xs;
      return null !== (ss = (0, fs.j)(null !== (ds = null === (xs = (0, Bs.o)()) || void 0 === xs ? void 0 : xs.renderer) && void 0 !== ds ? ds : null, (0, Bs.m)())) && void 0 !== ss ? ss : "unknown"
    }

    function Xs(ss, ds, xs, fs, Bs) {
      const Ys = null === ds ? "untimed" : `${Math.round(ds)} ms`;
      return `frames stalled, ${xs}, gpu ${(0,Gs.e)(Bs)}, blocking ${Ys}, drawn ${Math.round(ss)} ms apart, timers ${fs.timers}, timer gap ${Math.round(fs.longestGapMs)} ms`
    }
  },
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
  },
  36472: (ss, ds, xs) => {
    function fs(ss) {
      return String(ss).replace(/\d/g, (ss => String.fromCharCode(97 + Number(ss))))
    }
    xs.d(ds, {
      e: () => fs
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);