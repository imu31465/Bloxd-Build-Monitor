export const id = 246;
export const ids = [246, 247];
export const modules = {
  37156: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      reportJsMainStall: () => dr,
      resetJsMainStallReport: () => Rr
    });
    var mr = or(37161),
      xr = or(2136),
      Vr = or(37165);
    let Zr = !1;

    function dr(rr, Wr, or, dr) {
      Zr || (Zr = !0, (0, xr.reportClientError)("wasm_load", (0, Vr.e)(rr, Wr, or, dr, (0, Vr.g)()), "JS-mainStall", !0, mr.CAPPED_COUNTS_VISIT_CAP))
    }

    function Rr() {
      Zr = !1
    }
  },
  37165: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr,
      g: () => Zr
    });
    var mr = or(899),
      xr = or(765),
      Vr = or(37174);

    function Zr() {
      var rr, Wr, or;
      return null !== (rr = (0, mr.l)(null !== (Wr = null === (or = (0, xr.n)()) || void 0 === or ? void 0 : or.renderer) && void 0 !== Wr ? Wr : null, (0, xr.j)())) && void 0 !== rr ? rr : "unknown"
    }

    function dr(rr, Wr, or, mr, xr) {
      const Zr = null === Wr ? "untimed" : `${Math.round(Wr)} ms`;
      return `frames stalled, ${or}, gpu ${(0,Vr.b)(xr)}, blocking ${Zr}, drawn ${Math.round(rr)} ms apart, timers ${mr.timers}, timer gap ${Math.round(mr.longestGapMs)} ms`
    }
  },
  37161: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      CAPPED_COUNTS_VISIT_CAP: () => Vr,
      reportCappedWasmFailure: () => Rr,
      reportUncappedWasmFailure: () => dr,
      reportWasmCrash: () => xr,
      reportWasmFailure: () => Zr
    });
    var mr = or(2136);

    function xr(rr) {
      (0, mr.reportClientError)("wasm_load", rr.message, rr.code)
    }
    const Vr = mr.MAX_ERRORS_PER_VISIT - 4;

    function Zr(rr, Wr, or, xr) {
      (0, mr.reportClientError)(rr, Wr, or, !1, mr.MAX_ERRORS_PER_VISIT, {
        context: xr
      })
    }

    function dr(rr, Wr, or, xr) {
      (0, mr.reportClientError)(rr, Wr, or, !1, 1 / 0, {
        context: xr
      })
    }

    function Rr(rr, Wr, or, xr) {
      (0, mr.reportClientError)(rr, Wr, or, !1, Vr, {
        context: xr
      })
    }
  },
  37174: (rr, Wr, or) => {
    function mr(rr) {
      return String(rr).replace(/\d/g, (rr => String.fromCharCode(97 + Number(rr))))
    }
    or.d(Wr, {
      b: () => mr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);