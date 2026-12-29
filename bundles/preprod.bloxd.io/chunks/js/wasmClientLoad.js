export const id = 84;
export const ids = [84];
export const modules = {
  14271: (kk, ek, Ck) => {
    async function Xk(kk) {
      const ek = await fetch(kk, {
        priority: "low"
      });
      if (!ek.ok) throw new Error(`Fetching ${kk} failed: HTTP ${ek.status}`);
      const Ck = ek.body.getReader();
      for (; !(await Ck.read()).done;);
    }
    Ck.d(ek, {
      d: () => Xk
    })
  },
  44735: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      prefetchWasmClient: () => ak,
      probeWebgl2AheadOfJoin: () => Jk.db,
      startJoinLoad: () => pk,
      startLoadAheadOfJoin: () => fk
    });
    var Xk = Ck(3568),
      Sk = Ck(44785),
      Tk = Ck(1488),
      wk = Ck(44758),
      ik = Ck(44739),
      Gk = Ck(1644),
      Vk = Ck(42435),
      Yk = (Ck(42562), Ck(44754)),
      dk = Ck(42943),
      uk = Ck(14271),
      Kk = Ck(3296),
      Qk = Ck(3205),
      Jk = Ck(42433),
      Pk = Ck(44776),
      xk = Ck(42405);
    const ck = "[bloxd-wasm-client]";
    let Ak = null,
      yk = null,
      Uk = null,
      Rk = null,
      lk = null;

    function pk() {
      return Rk ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const kk = await (0, Jk.bb)();
        if (null === kk) return;
        if ((0, Vk.H)(kk)) return (0, Jk.hb)("none"), void nk("none");
        (0, Jk.hb)(kk.backend);
        const ek = await kk.load();
        nk(ek.name);
        const Ck = "unloaded" === (0, Xk.u)();
        if (Ck && (0, Jk.q)(), !await (0, Pk.c)(ek)) return void console.warn(`${ck} the join's early wasm load failed: the boot loads the client itself`);
        if (!Ck) return;
        const Tk = (0, Sk.j)(ek.name);
        void 0 !== Tk ? (0, Gk.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(Tk.ms)
        }, {
          path: Tk.path,
          build: ek.name
        }) : console.warn(`${ck} the join's wasm load left no record of how it compiled ${ek.name}`)
      })().catch((kk => {
        console.warn(`${ck} the join's early wasm load did not start: the boot loads the client itself`, kk)
      })), Rk
    }

    function nk(kk) {
      null !== lk && (0, Gk.logClientMeasurement)("wasm_compile_ahead", {
        hit: lk.name === kk ? 1 : 0
      }, {
        guessed: lk.name,
        loaded: kk,
        basis: lk.first ? "first" : "recorded"
      })
    }

    function fk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === Uk) {
        var ek;
        const Ck = performance.now();
        (0, dk.c)({
          step: "start"
        });
        const Xk = null !== (ek = kk.joinStarted) && void 0 !== ek ? ek : () => !1;
        let wk, ik;
        if ((0, Tk.c)()) {
          let ek = () => {};
          const Ck = new Promise((kk => {
            ek = kk
          }));
          wk = Zk(Xk, "high", ek), ik = Promise.race([Ck, wk]).then((() => ak(kk)))
        } else wk = Zk(Xk, "low"), ik = ak(kk);
        Uk = Promise.all([ik, wk]).then((kk => {
          let [ek, Xk] = kk;
          (0, dk.c)({
            step: "finish",
            compile: Xk,
            files: ek,
            ahead: (0, Sk.i)(),
            tookMs: performance.now() - Ck
          })
        }))
      }
      return Uk
    }

    function Zk(kk, ek, Ck) {
      return yk ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, Kk.f)()) return "ios_low_memory";
        const Tk = !(0, Jk.h)(),
          wk = await (0, Jk.k)();
        return null === wk ? "no_build" : kk() ? "join_first" : "unloaded" !== (0, Xk.u)() ? "load_started" : (lk = {
          name: wk.name,
          first: Tk
        }, await (0, Sk.f)([wk, ik.e], ek, Ck), wk.name)
      })().catch((kk => (console.warn(`${ck} the compile ahead of the join did not start: the join loads the client itself`, kk), "failed"))), yk
    }

    function ak() {
      let {
        joinStarted: kk = () => !1,
        language: ek = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Ak ??= async function(kk, ek) {
        const Ck = await async function(kk) {
          if (kk()) return "join_first";
          let ek;
          try {
            var Ck;
            const kk = await fetch((0, Qk.g)("static/js/gzjsf9.wasmJoinFiles.json"), {
              ...Qk.c,
              priority: "low"
            });
            if (kk.ok && /\bno-store\b/.test(null !== (Ck = kk.headers.get("Cache-Control")) && void 0 !== Ck ? Ck : "")) return "no_store";
            ek = await (0, Qk.k)(kk)
          } catch (Sk) {
            return console.warn(`${ck} the join's chunk list did not load: the join downloads its chunks itself`, Sk), kk() ? "join_first" : "list_failed"
          }
          if (kk()) return "join_first";
          const Xk = document.createElement("link").relList.supports("prefetch");
          for (const Tk of ek) {
            const kk = (0, Qk.g)(Tk);
            Xk ? qk(kk) : (0, uk.d)(kk).catch((ek => {
              console.warn(`${ck} prefetching ${kk} failed`, ek)
            }))
          }
          return "done"
        }(kk);
        if ("done" !== Ck && "list_failed" !== Ck) return Ck;
        const Xk = [(0, uk.d)((0, xk.e)())];
        (0, xk.d)(ek) && Xk.push((0, uk.d)((0, xk.i)()));
        "undefined" !== typeof WebAssembly && ((0, Yk.f)(), Xk.push((0, wk.j)(ik.d)));
        return await Promise.all(Xk), Ck
      }(kk, ek).catch((kk => (console.warn(`${ck} the prefetch failed: the join downloads the client itself`, kk), "failed"))), Ak
    }

    function qk(kk) {
      const ek = document.createElement("link");
      ek.rel = "prefetch", ek.href = kk, kk.endsWith(".js") && (ek.crossOrigin = "anonymous"), document.head.appendChild(ek)
    }
  },
  42943: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk
    });
    var Xk = Ck(1644);

    function Sk(kk) {
      const ek = Math.round(performance.now());
      if ("finish" === kk.step) {
        const {
          tookMs: Ck,
          ...Sk
        } = kk;
        (0, Xk.logClientMeasurement)("wasm_load_ahead", {
          ms: ek,
          took: Math.round(Ck)
        }, Sk)
      } else(0, Xk.logClientMeasurement)("wasm_load_ahead", {
        ms: ek
      }, kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);