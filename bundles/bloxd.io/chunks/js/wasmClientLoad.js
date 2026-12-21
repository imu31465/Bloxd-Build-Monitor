export const id = 86;
export const ids = [86];
export const modules = {
  38732: (kk, Rk, jk) => {
    async function rk(kk) {
      const Rk = await fetch(kk, {
        priority: "low"
      });
      if (!Rk.ok) throw new Error(`Fetching ${kk} failed: HTTP ${Rk.status}`);
      const jk = Rk.body.getReader();
      for (; !(await jk.read()).done;);
    }
    jk.d(Rk, {
      e: () => rk
    })
  },
  43947: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      prefetchWasmClient: () => pk,
      probeWebgl2AheadOfJoin: () => Gk.X,
      startJoinLoad: () => qk,
      startLoadAheadOfJoin: () => Kk
    });
    var rk = jk(3369),
      Yk = jk(44005),
      Qk = jk(43978),
      wk = jk(43951),
      Tk = jk(1671),
      ck = jk(41557),
      yk = (jk(41676), jk(43970)),
      Uk = jk(42009),
      Ak = jk(38732),
      Ck = jk(3134),
      Ek = jk(3043),
      Gk = jk(41548),
      Lk = jk(43998),
      Dk = jk(41530);
    const bk = "[bloxd-wasm-client]";
    let Bk = null,
      Ik = null,
      dk = null,
      lk = null,
      Sk = null;

    function qk() {
      return lk ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const kk = await (0, Gk.V)();
        if (null === kk) return;
        if ((0, ck.H)(kk)) return (0, Gk.$)("none"), void nk("none");
        (0, Gk.$)(kk.backend);
        const Rk = await kk.load();
        nk(Rk.name);
        const jk = "unloaded" === (0, rk.s)();
        if (jk && (0, Gk.u)(), !await (0, Lk.e)(Rk)) return void console.warn(`${bk} the join's early wasm load failed: the boot loads the client itself`);
        if (!jk) return;
        const Qk = (0, Yk.o)(Rk.name);
        void 0 !== Qk ? (0, Tk.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(Qk.ms)
        }, {
          path: Qk.path,
          build: Rk.name
        }) : console.warn(`${bk} the join's wasm load left no record of how it compiled ${Rk.name}`)
      })().catch((kk => {
        console.warn(`${bk} the join's early wasm load did not start: the boot loads the client itself`, kk)
      })), lk
    }

    function nk(kk) {
      null !== Sk && (0, Tk.logClientMeasurement)("wasm_compile_ahead", {
        hit: Sk.name === kk ? 1 : 0
      }, {
        guessed: Sk.name,
        loaded: kk,
        basis: Sk.first ? "first" : "recorded"
      })
    }

    function Kk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === dk) {
        var Rk;
        const jk = performance.now();
        (0, Uk.d)({
          step: "start"
        });
        const rk = null !== (Rk = kk.joinStarted) && void 0 !== Rk ? Rk : () => !1;
        dk = Promise.all([pk(kk), ak(rk)]).then((kk => {
          let [Rk, rk] = kk;
          (0, Uk.d)({
            step: "finish",
            compile: rk,
            files: Rk,
            ahead: (0, Yk.n)(),
            tookMs: performance.now() - jk
          })
        }))
      }
      return dk
    }

    function ak(kk) {
      return Ik ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, Ck.h)()) return "ios_low_memory";
        const Rk = !(0, Gk.j)(),
          jk = await (0, Gk.p)();
        return null === jk ? "no_build" : kk() ? "join_first" : "unloaded" !== (0, rk.s)() ? "load_started" : (Sk = {
          name: jk.name,
          first: Rk
        }, await (0, Yk.g)([jk, wk.g], "low"), jk.name)
      })().catch((kk => (console.warn(`${bk} the compile ahead of the join did not start: the join loads the client itself`, kk), "failed"))), Ik
    }

    function pk() {
      let {
        joinStarted: kk = () => !1,
        language: Rk = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Bk ??= async function(kk, Rk) {
        const jk = await async function(kk) {
          if (kk()) return "join_first";
          let Rk;
          try {
            var jk;
            const kk = await fetch((0, Ek.d)("static/js/dgk76.wasmJoinFiles.json"), {
              ...Ek.b,
              priority: "low"
            });
            if (kk.ok && /\bno-store\b/.test(null !== (jk = kk.headers.get("Cache-Control")) && void 0 !== jk ? jk : "")) return "no_store";
            Rk = await (0, Ek.f)(kk)
          } catch (Yk) {
            return console.warn(`${bk} the join's chunk list did not load: the join downloads its chunks itself`, Yk), kk() ? "join_first" : "list_failed"
          }
          if (kk()) return "join_first";
          const rk = document.createElement("link").relList.supports("prefetch");
          for (const Qk of Rk) {
            const kk = (0, Ek.d)(Qk);
            rk ? zk(kk) : (0, Ak.e)(kk).catch((Rk => {
              console.warn(`${bk} prefetching ${kk} failed`, Rk)
            }))
          }
          return "done"
        }(kk);
        if ("done" !== jk && "list_failed" !== jk) return jk;
        const rk = [(0, Ak.e)((0, Dk.d)())];
        (0, Dk.b)(Rk) && rk.push((0, Ak.e)((0, Dk.h)()));
        "undefined" !== typeof WebAssembly && ((0, yk.h)(), rk.push((0, Qk.g)(wk.d)));
        return await Promise.all(rk), jk
      }(kk, Rk).catch((kk => (console.warn(`${bk} the prefetch failed: the join downloads the client itself`, kk), "failed"))), Bk
    }

    function zk(kk) {
      const Rk = document.createElement("link");
      Rk.rel = "prefetch", Rk.href = kk, kk.endsWith(".js") && (Rk.crossOrigin = "anonymous"), document.head.appendChild(Rk)
    }
  },
  42009: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk
    });
    var rk = jk(1671);

    function Yk(kk) {
      const Rk = Math.round(performance.now());
      if ("finish" === kk.step) {
        const {
          tookMs: jk,
          ...Yk
        } = kk;
        (0, rk.logClientMeasurement)("wasm_load_ahead", {
          ms: Rk,
          took: Math.round(jk)
        }, Yk)
      } else(0, rk.logClientMeasurement)("wasm_load_ahead", {
        ms: Rk
      }, kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);