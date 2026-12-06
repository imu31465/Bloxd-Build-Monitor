export const id = 235;
export const ids = [235, 236];
export const modules = {
  36304: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      reportJsMainStall: () => Os,
      resetJsMainStallReport: () => zs
    });
    var ks = ts(36312),
      os = ts(2126),
      Es = ts(36315);
    let Ps = !1;

    function Os(ss, Cs, ts, Os) {
      Ps || (Ps = !0, (0, os.reportClientError)("wasm_load", (0, Es.b)(ss, Cs, ts, Os, (0, Es.d)()), "JS-mainStall", !0, ks.CAPPED_COUNTS_VISIT_CAP))
    }

    function zs() {
      Ps = !1
    }
  },
  36315: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os,
      d: () => Ps
    });
    var ks = ts(870),
      os = ts(758),
      Es = ts(36321);

    function Ps() {
      var ss, Cs, ts;
      return null !== (ss = (0, ks.h)(null !== (Cs = null === (ts = (0, os.n)()) || void 0 === ts ? void 0 : ts.renderer) && void 0 !== Cs ? Cs : null, (0, os.k)())) && void 0 !== ss ? ss : "unknown"
    }

    function Os(ss, Cs, ts, ks, os) {
      const Ps = null === Cs ? "untimed" : `${Math.round(Cs)} ms`;
      return `frames stalled, ${ts}, gpu ${(0,Es.c)(os)}, blocking ${Ps}, drawn ${Math.round(ss)} ms apart, timers ${ks.timers}, timer gap ${Math.round(ks.longestGapMs)} ms`
    }
  },
  36312: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      CAPPED_COUNTS_VISIT_CAP: () => Es,
      reportCappedWasmFailure: () => zs,
      reportUncappedWasmFailure: () => Os,
      reportWasmCrash: () => os,
      reportWasmFailure: () => Ps
    });
    var ks = ts(2126);

    function os(ss) {
      (0, ks.reportClientError)("wasm_load", ss.message, ss.code)
    }
    const Es = ks.MAX_ERRORS_PER_VISIT - 4;

    function Ps(ss, Cs, ts, os) {
      (0, ks.reportClientError)(ss, Cs, ts, !1, ks.MAX_ERRORS_PER_VISIT, {
        context: os
      })
    }

    function Os(ss, Cs, ts, os) {
      (0, ks.reportClientError)(ss, Cs, ts, !1, 1 / 0, {
        context: os
      })
    }

    function zs(ss, Cs, ts, os) {
      (0, ks.reportClientError)(ss, Cs, ts, !1, Es, {
        context: os
      })
    }
  },
  36321: (ss, Cs, ts) => {
    function ks(ss) {
      return String(ss).replace(/\d/g, (ss => String.fromCharCode(97 + Number(ss))))
    }
    ts.d(Cs, {
      c: () => ks
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);