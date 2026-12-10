export const id = 244;
export const ids = [244, 245];
export const modules = {
  37093: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      reportJsMainStall: () => Ks,
      resetJsMainStallReport: () => bs
    });
    var us = Gs(37098),
      ns = Gs(2132),
      cs = Gs(37105);
    let Es = !1;

    function Ks(ss, ws, Gs, Ks) {
      Es || (Es = !0, (0, ns.reportClientError)("wasm_load", (0, cs.d)(ss, ws, Gs, Ks, (0, cs.h)()), "JS-mainStall", !0, us.CAPPED_COUNTS_VISIT_CAP))
    }

    function bs() {
      Es = !1
    }
  },
  37105: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks,
      h: () => Es
    });
    var us = Gs(884),
      ns = Gs(761),
      cs = Gs(37110);

    function Es() {
      var ss, ws, Gs;
      return null !== (ss = (0, us.m)(null !== (ws = null === (Gs = (0, ns.k)()) || void 0 === Gs ? void 0 : Gs.renderer) && void 0 !== ws ? ws : null, (0, ns.j)())) && void 0 !== ss ? ss : "unknown"
    }

    function Ks(ss, ws, Gs, us, ns) {
      const Es = null === ws ? "untimed" : `${Math.round(ws)} ms`;
      return `frames stalled, ${Gs}, gpu ${(0,cs.c)(ns)}, blocking ${Es}, drawn ${Math.round(ss)} ms apart, timers ${us.timers}, timer gap ${Math.round(us.longestGapMs)} ms`
    }
  },
  37098: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      CAPPED_COUNTS_VISIT_CAP: () => cs,
      reportCappedWasmFailure: () => bs,
      reportUncappedWasmFailure: () => Ks,
      reportWasmCrash: () => ns,
      reportWasmFailure: () => Es
    });
    var us = Gs(2132);

    function ns(ss) {
      (0, us.reportClientError)("wasm_load", ss.message, ss.code)
    }
    const cs = us.MAX_ERRORS_PER_VISIT - 4;

    function Es(ss, ws, Gs, ns) {
      (0, us.reportClientError)(ss, ws, Gs, !1, us.MAX_ERRORS_PER_VISIT, {
        context: ns
      })
    }

    function Ks(ss, ws, Gs, ns) {
      (0, us.reportClientError)(ss, ws, Gs, !1, 1 / 0, {
        context: ns
      })
    }

    function bs(ss, ws, Gs, ns) {
      (0, us.reportClientError)(ss, ws, Gs, !1, cs, {
        context: ns
      })
    }
  },
  37110: (ss, ws, Gs) => {
    function us(ss) {
      return String(ss).replace(/\d/g, (ss => String.fromCharCode(97 + Number(ss))))
    }
    Gs.d(ws, {
      c: () => us
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);