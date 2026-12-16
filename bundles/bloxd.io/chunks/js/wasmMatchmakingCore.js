export const id = 92;
export const ids = [92];
export const modules = {
  41758: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      g: () => jw,
      k: () => ow,
      o: () => Lw
    });
    let Fw = 0;
    const Dw = new Set;

    function uw() {
      for (const ww of [...Dw]) ww()
    }

    function jw(ww) {
      let Pw = !0;
      Fw++, 1 === Fw && uw();
      const Uw = () => {
        Pw && (Pw = !1, null === ww || void 0 === ww || ww.removeEventListener("abort", Uw), Fw--, 0 === Fw && uw())
      };
      return null !== ww && void 0 !== ww && ww.aborted ? Uw() : null === ww || void 0 === ww || ww.addEventListener("abort", Uw, {
        once: !0
      }), Uw
    }

    function pw(ww, Pw) {
      const Uw = jw(Pw);
      return ww.then(Uw, Uw), ww
    }

    function ow() {
      return Fw > 0
    }

    function Lw(ww) {
      return Dw.add(ww), () => {
        Dw.delete(ww)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);