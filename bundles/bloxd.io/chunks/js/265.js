export const id = 265;
export const ids = [265];
export const modules = {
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
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);