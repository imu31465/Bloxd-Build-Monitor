export const id = 288;
export const ids = [288];
export const modules = {
  38815: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      CAPPED_COUNTS_VISIT_CAP: () => Qk,
      reportCappedWasmFailure: () => ck,
      reportUncappedWasmFailure: () => Tk,
      reportWasmCrash: () => Yk,
      reportWasmFailure: () => wk
    });
    var rk = jk(2421);

    function Yk(kk) {
      (0, rk.reportClientError)("wasm_load", kk.message, kk.code)
    }
    const Qk = rk.MAX_ERRORS_PER_VISIT - 4;

    function wk(kk, Rk, jk, Yk) {
      (0, rk.reportClientError)(kk, Rk, jk, !1, rk.MAX_ERRORS_PER_VISIT, {
        context: Yk
      })
    }

    function Tk(kk, Rk, jk, Yk) {
      (0, rk.reportClientError)(kk, Rk, jk, !1, 1 / 0, {
        context: Yk
      })
    }

    function ck(kk, Rk, jk, Yk) {
      (0, rk.reportClientError)(kk, Rk, jk, !1, Qk, {
        context: Yk
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);