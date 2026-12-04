export const id = 78;
export const ids = [78];
export const modules = {
  39527: (ss, ds, xs) => {
    async function fs(ss) {
      const ds = await fetch(ss, {
        priority: "low"
      });
      if (!ds.ok) throw new Error(`Fetching ${ss} failed: HTTP ${ds.status}`);
      const xs = ds.body.getReader();
      for (; !(await xs.read()).done;);
    }
    xs.d(ds, {
      c: () => fs
    })
  },
  44432: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      prefetchWasmClient: () => Rs,
      probeWebgl2AheadOfJoin: () => qs.U,
      startJoinLoad: () => ps,
      startLoadAheadOfJoin: () => gs
    });
    var fs = xs(2822),
      Bs = xs(38903),
      Gs = xs(44437),
      Ys = xs(1538),
      Xs = xs(39103),
      rs = (xs(39203), xs(39527)),
      Es = xs(2723),
      qs = xs(39097),
      Ns = xs(44459),
      Ks = xs(39070);
    const ws = "[bloxd-wasm-client]";
    let Ls = null,
      Vs = null,
      Fs = null,
      is = null,
      Os = null;

    function ps() {
      return is ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const ss = await (0, qs.S)();
        if (null === ss) return;
        if ((0, Xs.p)(ss)) return (0, qs.X)("none"), void us("none");
        (0, qs.X)(ss.backend);
        const ds = await ss.load();
        us(ds.name);
        const xs = "unloaded" === (0, fs.x)();
        if (xs && (0, qs.n)(), !await (0, Ns.b)(ds)) return void console.warn(`${ws} the join's early wasm load failed: the boot loads the client itself`);
        if (!xs) return;
        const Gs = (0, Bs.p)(ds.name);
        void 0 !== Gs ? (0, Ys.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(Gs.ms)
        }, {
          path: Gs.path,
          build: ds.name
        }) : console.warn(`${ws} the join's wasm load left no record of how it compiled ${ds.name}`)
      })().catch((ss => {
        console.warn(`${ws} the join's early wasm load did not start: the boot loads the client itself`, ss)
      })), is
    }

    function us(ss) {
      null !== Os && (0, Ys.logClientMeasurement)("wasm_compile_ahead", {
        hit: Os === ss ? 1 : 0
      }, {
        guessed: Os,
        loaded: ss
      })
    }

    function gs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === Fs) {
        var ds;
        const xs = null !== (ds = ss.joinStarted) && void 0 !== ds ? ds : () => !1;
        Fs = Promise.all([Rs(ss), es(xs)]).then((() => {}))
      }
      return Fs
    }

    function es(ss) {
      return Vs ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const ds = await (0, qs.i)();
        null === ds || ss() || "unloaded" !== (0, fs.x)() || (Os = ds.name, await (0, Bs.e)([ds, Gs.d], "low"))
      })().catch((ss => {
        console.warn(`${ws} the compile ahead of the join did not start: the join loads the client itself`, ss)
      })), Vs
    }

    function Rs() {
      let {
        joinStarted: ss = () => !1,
        language: ds = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Ls ??= async function(ss, ds) {
        if (!await async function(ss) {
            if (ss()) return !1;
            let ds;
            try {
              var xs;
              const ss = await fetch((0, Es.h)("static/js/d74n7s.wasmJoinFiles.json"), {
                ...Es.e,
                priority: "low"
              });
              if (ss.ok && /\bno-store\b/.test(null !== (xs = ss.headers.get("Cache-Control")) && void 0 !== xs ? xs : "")) return !1;
              ds = await (0, Es.i)(ss)
            } catch (Bs) {
              return console.warn(`${ws} the join's chunk list did not load: the join downloads its chunks itself`, Bs), !ss()
            }
            if (ss()) return !1;
            const fs = document.createElement("link").relList.supports("prefetch");
            for (const Gs of ds) {
              const ss = (0, Es.h)(Gs);
              fs ? Ss(ss) : (0, rs.c)(ss).catch((ds => {
                console.warn(`${ws} prefetching ${ss} failed`, ds)
              }))
            }
            return !0
          }(ss)) return;
        const xs = [(0, rs.c)((0, Ks.f)())];
        (0, Ks.b)(ds) && xs.push((0, rs.c)((0, Ks.h)()));
        await Promise.all(xs)
      }(ss, ds).catch((ss => {
        console.warn(`${ws} the prefetch failed: the join downloads the client itself`, ss)
      })), Ls
    }

    function Ss(ss) {
      const ds = document.createElement("link");
      ds.rel = "prefetch", ds.href = ss, ss.endsWith(".js") && (ds.crossOrigin = "anonymous"), document.head.appendChild(ds)
    }
  },
  44459: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => rs,
      e: () => Es
    });
    var fs = xs(38903),
      Bs = xs(44437),
      Gs = xs(5758),
      Ys = xs(970),
      Xs = xs(39141);
    async function rs(ss, ds) {
      return await Promise.all([(0, Gs.k)(void 0, !0), (0, Ys.i)()]), (0, fs.t)(ss, Bs.d, {
        ...ds,
        memoryMaximumBytes: (0, Xs.k)()
      })
    }
    async function Es() {
      return await (0, Gs.k)(void 0, !0), (0, fs.x)((0, Xs.k)())
    }
  },
  44452: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/bloxd_wasm_models_bg.ac69aa4d8da1c6068635.wasm"
  },
  44446: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/bloxd_wasm_workers_bg.2080cd1f18cd231e1561.wasm"
  },
  44437: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      d: () => fs
    });
    const fs = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new xs.U(xs(44446))
      }
    };
    const Bs = {
      name: "bloxd_wasm_models",
      url: function() {
        return new xs.U(xs(44452))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);