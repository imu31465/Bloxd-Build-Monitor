export const id = 87;
export const ids = [87];
export const modules = {
  40228: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => YT,
      f: () => xT,
      g: () => GT,
      i: () => oT
    });
    let dT = 0;
    const yT = new Set;

    function rT() {
      for (const TT of [...yT]) TT()
    }

    function xT(TT) {
      let wT = !0;
      dT++, 1 === dT && rT();
      const NT = () => {
        wT && (wT = !1, null === TT || void 0 === TT || TT.removeEventListener("abort", NT), dT--, 0 === dT && rT())
      };
      return null !== TT && void 0 !== TT && TT.aborted ? NT() : null === TT || void 0 === TT || TT.addEventListener("abort", NT, {
        once: !0
      }), NT
    }

    function YT(TT, wT) {
      const NT = xT(wT);
      return TT.then(NT, NT), TT
    }

    function GT() {
      return dT > 0
    }

    function oT(TT) {
      return yT.add(TT), () => {
        yT.delete(TT)
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);