export const id = 287;
export const ids = [287, 288];
export const modules = {
  38810: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      reportJsMainStall: () => Tk,
      resetJsMainStallReport: () => ck
    });
    var rk = jk(38815),
      Yk = jk(2421),
      Qk = jk(38822);
    let wk = !1;

    function Tk(kk, Rk, jk, Tk) {
      wk || (wk = !0, (0, Yk.reportClientError)("wasm_load", (0, Qk.d)(kk, Rk, jk, Tk, (0, Qk.e)()), "JS-mainStall", !0, rk.CAPPED_COUNTS_VISIT_CAP))
    }

    function ck() {
      wk = !1
    }
  },
  38822: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk,
      e: () => Qk
    });
    var rk = jk(975),
      Yk = jk(38831);

    function Qk() {
      var kk;
      return null !== (kk = (0, rk.w)()) && void 0 !== kk ? kk : "unknown"
    }

    function wk(kk, Rk, jk, rk, Qk) {
      const wk = null === Rk ? "untimed" : `${Math.round(Rk)} ms`;
      return `frames stalled, ${jk}, gpu ${(0,Yk.c)(Qk)}, blocking ${wk}, drawn ${Math.round(kk)} ms apart, timers ${rk.timers}, timer gap ${Math.round(rk.longestGapMs)} ms`
    }
  },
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
  },
  38831: (kk, Rk, jk) => {
    function rk(kk) {
      return String(kk).replace(/\d/g, (kk => String.fromCharCode(97 + Number(kk))))
    }
    jk.d(Rk, {
      c: () => rk
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);