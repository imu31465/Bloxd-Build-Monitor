export const id = 92;
export const ids = [92];
export const modules = {
  41987: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Tk,
      f: () => wk,
      g: () => ck,
      h: () => yk
    });
    let rk = 0;
    const Yk = new Set;

    function Qk() {
      for (const kk of [...Yk]) kk()
    }

    function wk(kk) {
      let Rk = !0;
      rk++, 1 === rk && Qk();
      const jk = () => {
        Rk && (Rk = !1, null === kk || void 0 === kk || kk.removeEventListener("abort", jk), rk--, 0 === rk && Qk())
      };
      return null !== kk && void 0 !== kk && kk.aborted ? jk() : null === kk || void 0 === kk || kk.addEventListener("abort", jk, {
        once: !0
      }), jk
    }

    function Tk(kk, Rk) {
      const jk = wk(Rk);
      return kk.then(jk, jk), kk
    }

    function ck() {
      return rk > 0
    }

    function yk(kk) {
      return Yk.add(kk), () => {
        Yk.delete(kk)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);