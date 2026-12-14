export const id = 264;
export const ids = [264, 265];
export const modules = {
  37936: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      reportJsMainStall: () => BY,
      resetJsMainStallReport: () => VY
    });
    var lY = bY(37938),
      HY = bY(2345),
      vY = bY(37947);
    let qY = !1;

    function BY(YY, QY, bY, BY) {
      qY || (qY = !0, (0, HY.reportClientError)("wasm_load", (0, vY.e)(YY, QY, bY, BY, (0, vY.h)()), "JS-mainStall", !0, lY.CAPPED_COUNTS_VISIT_CAP))
    }

    function VY() {
      qY = !1
    }
  },
  37947: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      h: () => vY
    });
    var lY = bY(962),
      HY = bY(37949);

    function vY() {
      var YY;
      return null !== (YY = (0, lY.z)()) && void 0 !== YY ? YY : "unknown"
    }

    function qY(YY, QY, bY, lY, vY) {
      const qY = null === QY ? "untimed" : `${Math.round(QY)} ms`;
      return `frames stalled, ${bY}, gpu ${(0,HY.b)(vY)}, blocking ${qY}, drawn ${Math.round(YY)} ms apart, timers ${lY.timers}, timer gap ${Math.round(lY.longestGapMs)} ms`
    }
  },
  37938: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      CAPPED_COUNTS_VISIT_CAP: () => vY,
      reportCappedWasmFailure: () => VY,
      reportUncappedWasmFailure: () => BY,
      reportWasmCrash: () => HY,
      reportWasmFailure: () => qY
    });
    var lY = bY(2345);

    function HY(YY) {
      (0, lY.reportClientError)("wasm_load", YY.message, YY.code)
    }
    const vY = lY.MAX_ERRORS_PER_VISIT - 4;

    function qY(YY, QY, bY, HY) {
      (0, lY.reportClientError)(YY, QY, bY, !1, lY.MAX_ERRORS_PER_VISIT, {
        context: HY
      })
    }

    function BY(YY, QY, bY, HY) {
      (0, lY.reportClientError)(YY, QY, bY, !1, 1 / 0, {
        context: HY
      })
    }

    function VY(YY, QY, bY, HY) {
      (0, lY.reportClientError)(YY, QY, bY, !1, vY, {
        context: HY
      })
    }
  },
  37949: (YY, QY, bY) => {
    function lY(YY) {
      return String(YY).replace(/\d/g, (YY => String.fromCharCode(97 + Number(YY))))
    }
    bY.d(QY, {
      b: () => lY
    })
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);