export const id = 92;
export const ids = [92];
export const modules = {
  42210: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI,
      f: () => EI,
      h: () => wI,
      k: () => MI
    });
    let pI = 0;
    const rI = new Set;

    function mI() {
      for (const II of [...rI]) II()
    }

    function EI(II) {
      let JI = !0;
      pI++, 1 === pI && mI();
      const iI = () => {
        JI && (JI = !1, null === II || void 0 === II || II.removeEventListener("abort", iI), pI--, 0 === pI && mI())
      };
      return null !== II && void 0 !== II && II.aborted ? iI() : null === II || void 0 === II || II.addEventListener("abort", iI, {
        once: !0
      }), iI
    }

    function gI(II, JI) {
      const iI = EI(JI);
      return II.then(iI, iI), II
    }

    function wI() {
      return pI > 0
    }

    function MI(II) {
      return rI.add(II), () => {
        rI.delete(II)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);