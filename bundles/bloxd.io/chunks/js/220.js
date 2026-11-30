export const id = 220;
export const ids = [220, 221];
export const modules = {
  35530: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      reportJsMainStall: () => ls,
      resetJsMainStallReport: () => Fs
    });
    var Ts = fs(35538),
      ws = fs(1949),
      Ds = fs(35540);
    let Ks = !1;

    function ls(ss, Qs, fs, ls) {
      Ks || (Ks = !0, (0, ws.reportClientError)("wasm_load", (0, Ds.d)(ss, Qs, fs, ls, (0, Ds.g)()), "JS-mainStall", !0, Ts.CAPPED_COUNTS_VISIT_CAP))
    }

    function Fs() {
      Ks = !1
    }
  },
  35540: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls,
      g: () => Ks
    });
    var Ts = fs(257),
      ws = fs(125),
      Ds = fs(35546);

    function Ks() {
      var ss, Qs, fs;
      return null !== (ss = (0, Ts.k)(null !== (Qs = null === (fs = (0, ws.l)()) || void 0 === fs ? void 0 : fs.renderer) && void 0 !== Qs ? Qs : null, (0, ws.k)())) && void 0 !== ss ? ss : "unknown"
    }

    function ls(ss, Qs, fs, Ts, ws) {
      const Ks = null === Qs ? "untimed" : `${Math.round(Qs)} ms`;
      return `frames stalled, ${fs}, gpu ${(0,Ds.c)(ws)}, blocking ${Ks}, drawn ${Math.round(ss)} ms apart, timers ${Ts.timers}, timer gap ${Math.round(Ts.longestGapMs)} ms`
    }
  },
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
  },
  35546: (ss, Qs, fs) => {
    function Ts(ss) {
      return String(ss).replace(/\d/g, (ss => String.fromCharCode(97 + Number(ss))))
    }
    fs.d(Qs, {
      c: () => Ts
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);