export const id = 304;
export const ids = [304];
export const modules = {
  42247: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      CAPPED_COUNTS_VISIT_CAP: () => Tk,
      reportCappedWasmFailure: () => Gk,
      reportUncappedWasmFailure: () => ik,
      reportWasmCrash: () => Sk,
      reportWasmFailure: () => wk
    });
    var Xk = Ck(2534);

    function Sk(kk) {
      (0, Xk.reportClientError)("wasm_load", kk.message, kk.code)
    }
    const Tk = Xk.MAX_ERRORS_PER_VISIT - 4;

    function wk(kk, ek, Ck, Sk) {
      (0, Xk.reportClientError)(kk, ek, Ck, !1, Xk.MAX_ERRORS_PER_VISIT, {
        context: Sk
      })
    }

    function ik(kk, ek, Ck, Sk) {
      (0, Xk.reportClientError)(kk, ek, Ck, !1, 1 / 0, {
        context: Sk
      })
    }

    function Gk(kk, ek, Ck, Sk) {
      (0, Xk.reportClientError)(kk, ek, Ck, !1, Tk, {
        context: Sk
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);