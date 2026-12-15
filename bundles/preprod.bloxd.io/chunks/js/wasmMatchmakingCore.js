export const id = 90;
export const ids = [90];
export const modules = {
  41857: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dD,
      g: () => xD,
      i: () => uD,
      j: () => pD
    });
    let kD = 0;
    const sD = new Set;

    function UD() {
      for (const DD of [...sD]) DD()
    }

    function xD(DD) {
      let JD = !0;
      kD++, 1 === kD && UD();
      const FD = () => {
        JD && (JD = !1, null === DD || void 0 === DD || DD.removeEventListener("abort", FD), kD--, 0 === kD && UD())
      };
      return null !== DD && void 0 !== DD && DD.aborted ? FD() : null === DD || void 0 === DD || DD.addEventListener("abort", FD, {
        once: !0
      }), FD
    }

    function dD(DD, JD) {
      const FD = xD(JD);
      return DD.then(FD, FD), DD
    }

    function uD() {
      return kD > 0
    }

    function pD(DD) {
      return sD.add(DD), () => {
        sD.delete(DD)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);