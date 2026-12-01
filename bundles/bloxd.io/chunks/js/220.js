export const id = 220;
export const ids = [220, 221];
export const modules = {
  35778: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      reportJsMainStall: () => Jx,
      resetJsMainStallReport: () => tx
    });
    var rx = Ox(35785),
      Kx = Ox(2119),
      hx = Ox(35794);
    let cx = !1;

    function Jx(xx, Hx, Ox, Jx) {
      cx || (cx = !0, (0, Kx.reportClientError)("wasm_load", (0, hx.c)(xx, Hx, Ox, Jx, (0, hx.f)()), "JS-mainStall", !0, rx.CAPPED_COUNTS_VISIT_CAP))
    }

    function tx() {
      cx = !1
    }
  },
  35794: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Jx,
      f: () => cx
    });
    var rx = Ox(295),
      Kx = Ox(136),
      hx = Ox(35802);

    function cx() {
      var xx, Hx, Ox;
      return null !== (xx = (0, rx.k)(null !== (Hx = null === (Ox = (0, Kx.m)()) || void 0 === Ox ? void 0 : Ox.renderer) && void 0 !== Hx ? Hx : null, (0, Kx.l)())) && void 0 !== xx ? xx : "unknown"
    }

    function Jx(xx, Hx, Ox, rx, Kx) {
      const cx = null === Hx ? "untimed" : `${Math.round(Hx)} ms`;
      return `frames stalled, ${Ox}, gpu ${(0,hx.d)(Kx)}, blocking ${cx}, drawn ${Math.round(xx)} ms apart, timers ${rx.timers}, timer gap ${Math.round(rx.longestGapMs)} ms`
    }
  },
  35785: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      CAPPED_COUNTS_VISIT_CAP: () => hx,
      reportCappedWasmFailure: () => tx,
      reportUncappedWasmFailure: () => Jx,
      reportWasmCrash: () => Kx,
      reportWasmFailure: () => cx
    });
    var rx = Ox(2119);

    function Kx(xx) {
      (0, rx.reportClientError)("wasm_load", xx.message, xx.code)
    }
    const hx = rx.MAX_ERRORS_PER_VISIT - 4;

    function cx(xx, Hx, Ox, Kx) {
      (0, rx.reportClientError)(xx, Hx, Ox, !1, rx.MAX_ERRORS_PER_VISIT, {
        context: Kx
      })
    }

    function Jx(xx, Hx, Ox, Kx) {
      (0, rx.reportClientError)(xx, Hx, Ox, !1, 1 / 0, {
        context: Kx
      })
    }

    function tx(xx, Hx, Ox, Kx) {
      (0, rx.reportClientError)(xx, Hx, Ox, !1, hx, {
        context: Kx
      })
    }
  },
  35802: (xx, Hx, Ox) => {
    function rx(xx) {
      return String(xx).replace(/\d/g, (xx => String.fromCharCode(97 + Number(xx))))
    }
    Ox.d(Hx, {
      d: () => rx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);