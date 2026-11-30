export const id = 72;
export const ids = [72];
export const modules = {
  38478: (ss, Qs, fs) => {
    async function Ts(ss) {
      const Qs = await fetch(ss, {
        priority: "low"
      });
      if (!Qs.ok) throw new Error(`Fetching ${ss} failed: HTTP ${Qs.status}`);
      const fs = Qs.body.getReader();
      for (; !(await fs.read()).done;);
    }
    fs.d(Qs, {
      d: () => Ts
    })
  },
  43069: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      prefetchWasmClient: () => Cs,
      probeWebgl2AheadOfJoin: () => Us.X,
      startJoinLoad: () => ns,
      startLoadAheadOfJoin: () => cs
    });
    var Ts = fs(2454),
      ws = fs(37948),
      Ds = fs(43078),
      Ks = fs(1384),
      ls = fs(38133),
      Fs = (fs(38243), fs(38478)),
      vs = fs(2378),
      Us = fs(38130),
      Hs = fs(43086),
      as = fs(38112);
    const Bs = "[bloxd-wasm-client]";
    let Os = null,
      As = null,
      Ms = null,
      ys = null,
      es = null;

    function ns() {
      return ys ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const ss = await (0, Us.T)();
        if (null === ss) return;
        if ((0, ls.m)(ss)) return (0, Us.$)("none"), void Ns("none");
        (0, Us.$)(ss.backend);
        const Qs = await ss.load();
        Ns(Qs.name);
        const fs = "unloaded" === (0, Ts.E)();
        if (fs && (0, Us.o)(), !await (0, Hs.c)(Qs)) return void console.warn(`${Bs} the join's early wasm load failed: the boot loads the client itself`);
        if (!fs) return;
        const Ds = (0, ws.n)(Qs.name);
        void 0 !== Ds ? (0, Ks.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(Ds.ms)
        }, {
          path: Ds.path,
          build: Qs.name
        }) : console.warn(`${Bs} the join's wasm load left no record of how it compiled ${Qs.name}`)
      })().catch((ss => {
        console.warn(`${Bs} the join's early wasm load did not start: the boot loads the client itself`, ss)
      })), ys
    }

    function Ns(ss) {
      null !== es && (0, Ks.logClientMeasurement)("wasm_compile_ahead", {
        hit: es === ss ? 1 : 0
      }, {
        guessed: es,
        loaded: ss
      })
    }

    function cs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === Ms) {
        var Qs;
        const fs = null !== (Qs = ss.joinStarted) && void 0 !== Qs ? Qs : () => !1;
        Ms = Promise.all([Cs(ss), Gs(fs)]).then((() => {}))
      }
      return Ms
    }

    function Gs(ss) {
      return As ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const Qs = await (0, Us.j)();
        null === Qs || ss() || "unloaded" !== (0, Ts.E)() || (es = Qs.name, await (0, ws.c)([Qs, Ds.h], "low"))
      })().catch((ss => {
        console.warn(`${Bs} the compile ahead of the join did not start: the join loads the client itself`, ss)
      })), As
    }

    function Cs() {
      let {
        joinStarted: ss = () => !1,
        language: Qs = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Os ??= async function(ss, Qs) {
        if (!await async function(ss) {
            if (ss()) return !1;
            let Qs;
            try {
              var fs;
              const ss = await fetch((0, vs.f)("static/js/qj933q.wasmJoinFiles.json"), {
                ...vs.e,
                priority: "low"
              });
              if (ss.ok && /\bno-store\b/.test(null !== (fs = ss.headers.get("Cache-Control")) && void 0 !== fs ? fs : "")) return !1;
              Qs = await (0, vs.i)(ss)
            } catch (ws) {
              return console.warn(`${Bs} the join's chunk list did not load: the join downloads its chunks itself`, ws), !ss()
            }
            if (ss()) return !1;
            const Ts = document.createElement("link").relList.supports("prefetch");
            for (const Ds of Qs) {
              const ss = (0, vs.f)(Ds);
              Ts ? ks(ss) : (0, Fs.d)(ss).catch((Qs => {
                console.warn(`${Bs} prefetching ${ss} failed`, Qs)
              }))
            }
            return !0
          }(ss)) return;
        const fs = [(0, Fs.d)((0, as.f)())];
        (0, as.c)(Qs) && fs.push((0, Fs.d)((0, as.i)()));
        await Promise.all(fs)
      }(ss, Qs).catch((ss => {
        console.warn(`${Bs} the prefetch failed: the join downloads the client itself`, ss)
      })), Os
    }

    function ks(ss) {
      const Qs = document.createElement("link");
      Qs.rel = "prefetch", Qs.href = ss, ss.endsWith(".js") && (Qs.crossOrigin = "anonymous"), document.head.appendChild(Qs)
    }
  },
  43086: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Fs,
      f: () => vs
    });
    var Ts = fs(37948),
      ws = fs(43078),
      Ds = fs(5419),
      Ks = fs(322),
      ls = fs(38164);
    async function Fs(ss, Qs) {
      return await Promise.all([(0, Ds.h)(void 0, !0), (0, Ks.o)()]), (0, Ts.p)(ss, ws.h, {
        ...Qs,
        memoryMaximumBytes: (0, ls.j)()
      })
    }
    async function vs() {
      return await (0, Ds.h)(void 0, !0), (0, Ts.t)((0, ls.j)())
    }
  },
  43083: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/bloxd_wasm_models_bg.f3161a9e60ba068a425d.wasm"
  },
  43080: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/bloxd_wasm_workers_bg.8b8ae953033c338945c1.wasm"
  },
  43078: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ws,
      h: () => Ts
    });
    const Ts = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new fs.U(fs(43080))
      }
    };
    const ws = {
      name: "bloxd_wasm_models",
      url: function() {
        return new fs.U(fs(43083))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);