export const id = 87;
export const ids = [87];
export const modules = {
  41461: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY,
      g: () => qY,
      i: () => VY,
      m: () => yY
    });
    let lY = 0;
    const HY = new Set;

    function vY() {
      for (const YY of [...HY]) YY()
    }

    function qY(YY) {
      let QY = !0;
      lY++, 1 === lY && vY();
      const bY = () => {
        QY && (QY = !1, null === YY || void 0 === YY || YY.removeEventListener("abort", bY), lY--, 0 === lY && vY())
      };
      return null !== YY && void 0 !== YY && YY.aborted ? bY() : null === YY || void 0 === YY || YY.addEventListener("abort", bY, {
        once: !0
      }), bY
    }

    function BY(YY, QY) {
      const bY = qY(QY);
      return YY.then(bY, bY), YY
    }

    function VY() {
      return lY > 0
    }

    function yY(YY) {
      return HY.add(YY), () => {
        HY.delete(YY)
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);