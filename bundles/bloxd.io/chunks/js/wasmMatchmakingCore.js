export const id = 92;
export const ids = [92];
export const modules = {
  42208: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      f: () => pU,
      g: () => TU,
      k: () => wU
    });
    let nU = 0;
    const FU = new Set;

    function OU() {
      for (const UU of [...FU]) UU()
    }

    function pU(UU) {
      let jU = !0;
      nU++, 1 === nU && OU();
      const eU = () => {
        jU && (jU = !1, null === UU || void 0 === UU || UU.removeEventListener("abort", eU), nU--, 0 === nU && OU())
      };
      return null !== UU && void 0 !== UU && UU.aborted ? eU() : null === UU || void 0 === UU || UU.addEventListener("abort", eU, {
        once: !0
      }), eU
    }

    function KU(UU, jU) {
      const eU = pU(jU);
      return UU.then(eU, eU), UU
    }

    function TU() {
      return nU > 0
    }

    function wU(UU) {
      return FU.add(UU), () => {
        FU.delete(UU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);