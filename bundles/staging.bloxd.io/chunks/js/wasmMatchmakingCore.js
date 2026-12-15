export const id = 87;
export const ids = [87];
export const modules = {
  41130: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO,
      g: () => nO,
      i: () => BO,
      l: () => HO
    });
    let kO = 0;
    const LO = new Set;

    function zO() {
      for (const OO of [...LO]) OO()
    }

    function nO(OO) {
      let yO = !0;
      kO++, 1 === kO && zO();
      const EO = () => {
        yO && (yO = !1, null === OO || void 0 === OO || OO.removeEventListener("abort", EO), kO--, 0 === kO && zO())
      };
      return null !== OO && void 0 !== OO && OO.aborted ? EO() : null === OO || void 0 === OO || OO.addEventListener("abort", EO, {
        once: !0
      }), EO
    }

    function dO(OO, yO) {
      const EO = nO(yO);
      return OO.then(EO, EO), OO
    }

    function BO() {
      return kO > 0
    }

    function HO(OO) {
      return LO.add(OO), () => {
        LO.delete(OO)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);