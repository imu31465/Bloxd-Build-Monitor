export const id = 90;
export const ids = [90];
export const modules = {
  39980: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => dk,
      h: () => uk,
      j: () => Yk,
      k: () => Qk
    });
    var Xk = Ck(62),
      Sk = Ck(6262),
      Tk = Ck(21),
      wk = Ck(2756),
      ik = Ck(1797),
      Gk = Ck(1843),
      Vk = Ck(1994);

    function Yk() {
      const [kk, ek] = (0, Xk.useState)(ik.w);
      return (0, Xk.useEffect)((() => {
        const kk = () => {
          ek((0, ik.w)())
        };
        return kk(), (0, Gk.e)(kk)
      }), []), kk
    }

    function dk() {
      return null === (0, ik.w)() && Tk.b.get("clientEscMenuOptions").showChat
    }

    function uk() {
      return (0, Tk.r)(["clientEscMenuOptions"]), Yk(), dk()
    }

    function Kk(kk) {
      wk.gameBridge.send("setServerCookie", {
        key: Sk.c,
        value: String(kk)
      })
    }

    function Qk() {
      const kk = !uk();
      (0, Xk.useEffect)((() => {
        Kk(kk)
      }), [kk]), (0, Vk.h)("gameConnectionResumed", (() => {
        Kk(kk)
      }))
    }
  },
  42922: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ik,
      h: () => wk,
      i: () => Gk,
      k: () => Vk
    });
    let Xk = 0;
    const Sk = new Set;

    function Tk() {
      for (const kk of [...Sk]) kk()
    }

    function wk(kk) {
      let ek = !0;
      Xk++, 1 === Xk && Tk();
      const Ck = () => {
        ek && (ek = !1, null === kk || void 0 === kk || kk.removeEventListener("abort", Ck), Xk--, 0 === Xk && Tk())
      };
      return null !== kk && void 0 !== kk && kk.aborted ? Ck() : null === kk || void 0 === kk || kk.addEventListener("abort", Ck, {
        once: !0
      }), Ck
    }

    function ik(kk, ek) {
      const Ck = wk(ek);
      return kk.then(Ck, Ck), kk
    }

    function Gk() {
      return Xk > 0
    }

    function Vk(kk) {
      return Sk.add(kk), () => {
        Sk.delete(kk)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);