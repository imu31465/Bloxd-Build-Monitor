export const id = 92;
export const ids = [92];
export const modules = {
  41813: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO,
      f: () => IO,
      i: () => kO,
      l: () => aO
    });
    let TO = 0;
    const SO = new Set;

    function HO() {
      for (const OO of [...SO]) OO()
    }

    function IO(OO) {
      let DO = !0;
      TO++, 1 === TO && HO();
      const MO = () => {
        DO && (DO = !1, null === OO || void 0 === OO || OO.removeEventListener("abort", MO), TO--, 0 === TO && HO())
      };
      return null !== OO && void 0 !== OO && OO.aborted ? MO() : null === OO || void 0 === OO || OO.addEventListener("abort", MO, {
        once: !0
      }), MO
    }

    function uO(OO, DO) {
      const MO = IO(DO);
      return OO.then(MO, MO), OO
    }

    function kO() {
      return TO > 0
    }

    function aO(OO) {
      return SO.add(OO), () => {
        SO.delete(OO)
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);