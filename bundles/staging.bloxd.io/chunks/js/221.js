export const id = 221;
export const ids = [221];
export const modules = {
  35538: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      CAPPED_COUNTS_VISIT_CAP: () => Ds,
      reportCappedWasmFailure: () => Fs,
      reportUncappedWasmFailure: () => ls,
      reportWasmCrash: () => ws,
      reportWasmFailure: () => Ks
    });
    var Ts = fs(1949);

    function ws(ss) {
      (0, Ts.reportClientError)("wasm_load", ss.message, ss.code)
    }
    const Ds = Ts.MAX_ERRORS_PER_VISIT - 4;

    function Ks(ss, Qs, fs, ws) {
      (0, Ts.reportClientError)(ss, Qs, fs, !1, Ts.MAX_ERRORS_PER_VISIT, {
        context: ws
      })
    }

    function ls(ss, Qs, fs, ws) {
      (0, Ts.reportClientError)(ss, Qs, fs, !1, 1 / 0, {
        context: ws
      })
    }

    function Fs(ss, Qs, fs, ws) {
      (0, Ts.reportClientError)(ss, Qs, fs, !1, Ds, {
        context: ws
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);