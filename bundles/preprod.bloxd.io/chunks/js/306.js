export const id = 306;
export const ids = [306];
export const modules = {
  42255: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk,
      g: () => Sk,
      j: () => Tk
    });
    const Xk = 1024,
      Sk = 1024 * Xk;

    function Tk(kk) {
      return (kk / Sk).toFixed(1)
    }
  },
  42553: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk,
      g: () => Yk,
      i: () => wk,
      m: () => Sk,
      n: () => ik,
      r: () => Vk
    });
    class Xk extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Sk(kk) {
      return kk instanceof RangeError && /call stack/i.test(kk.message) || kk instanceof Error && "InternalError" === kk.name && /recursion/i.test(kk.message)
    }
    const Tk = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function wk(kk) {
      var ek;
      return kk instanceof WebAssembly.RuntimeError || kk instanceof Xk || Sk(kk) && Tk.test(null !== (ek = kk.stack) && void 0 !== ek ? ek : "")
    }

    function ik(kk, ek) {
      if (wk(kk)) throw kk;
      console.error(ek, kk)
    }

    function Gk(kk, ek, Ck, Sk, Tk) {
      if (ek % Sk !== 0 || ek + Ck > kk.byteLength) throw new Xk(`${Tk}: ${Ck} bytes at ${ek}, ${Sk}-aligned, outside ${kk.byteLength} bytes of memory`)
    }

    function Vk(kk, ek, Ck, Xk, Sk) {
      return 0 === Ck ? null : (Gk(ek, Ck, Xk * kk.BYTES_PER_ELEMENT, kk.BYTES_PER_ELEMENT, Sk), new kk(ek, Ck, Xk))
    }

    function Yk(kk, ek, Ck, Xk, Sk) {
      return 0 === ek ? null : (Gk(kk, ek, Ck, Xk, Sk), new DataView(kk, ek, Ck))
    }
  },
  42602: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk,
      e: () => xk,
      f: () => Jk,
      g: () => Pk,
      k: () => uk,
      n: () => Kk,
      o: () => Yk,
      q: () => dk,
      r: () => Qk
    });
    class Xk extends Error {
      constructor(kk) {
        super(`the join's code did not load: ${kk instanceof Error?kk.message:String(kk)}`, {
          cause: kk
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === kk || void 0 === kk ? void 0 : kk.request
      }
    }
    let Sk = null,
      Tk = null,
      wk = null;
    const ik = [];
    let Gk = null;

    function Vk(kk, ek) {
      try {
        kk(ek)
      } catch (Ck) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Ck)
      }
    }

    function Yk() {
      return Gk
    }

    function dk(kk) {
      null === Gk ? ik.push(kk) : Vk(kk, Gk)
    }

    function uk(kk) {
      return Sk ??= Promise.all([Ck.e(102), Ck.e(139), Ck.e(227), Ck.e(106), Ck.e(265), Ck.e(308), Ck.e(166), Ck.e(291), Ck.e(136), Ck.e(347), Ck.e(348), Ck.e(312), Ck.e(111), Ck.e(113), Ck.e(290), Ck.e(170), Ck.e(269), Ck.e(60), Ck.e(127), Ck.e(349), Ck.e(335), Ck.e(322), Ck.e(307), Ck.e(82)]).then((() => Ck(46023))).then((ek => {
        ek.loadAudio(kk), Gk = ek;
        for (const kk of ik.splice(0)) Vk(kk, ek);
        return ek
      })).catch((kk => {
        throw Sk = null, kk
      })), Sk
    }
    async function Kk(kk, ek) {
      try {
        const Ck = await uk(kk);
        await Ck.loadClientGame(ek)
      } catch (Ck) {
        throw new Xk(Ck)
      }
    }

    function Qk(kk, ek) {
      Tk = {
        running: kk,
        shell: ek
      }
    }

    function Jk() {
      return wk
    }
    async function Pk(kk) {
      const ek = Tk;
      if ((null === ek || void 0 === ek ? void 0 : ek.running) !== kk) throw new Error("the core's session has ended");
      const Ck = await uk(ek.shell.audio).catch((kk => {
        throw new Xk(kk)
      }));
      if (null !== wk) return wk;
      if (Tk !== ek || kk.isStopped) throw new Error("the core stopped while the game code loaded");
      if (wk = Ck.startGameHost(kk, ek.shell), null === wk) throw new Error("the core's shared tables didn't read, so the game can't start");
      return wk
    }

    function xk() {
      null !== wk && (null !== Gk ? Gk.endGameHost(wk) : wk.closeGame()), wk = null, Tk = null
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);