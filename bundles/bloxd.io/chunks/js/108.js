export const id = 108;
export const ids = [108];
export const modules = {
  7379: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      reportCarriedGlLossWait: () => HY
    });
    var lY = bY(6559);

    function HY(YY) {
      try {
        (0, lY.b)(YY.message, YY.code, void 0, {}, {})
      } catch (QY) {
        console.warn("Couldn't report the last page's WebGL context wait", QY)
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);