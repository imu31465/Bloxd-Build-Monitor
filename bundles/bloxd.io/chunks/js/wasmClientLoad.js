export const id = 78;
export const ids = [78];
export const modules = {
  39296: (ss, Ms, qs) => {
    async function Ps(ss) {
      const Ms = await fetch(ss, {
        priority: "low"
      });
      if (!Ms.ok) throw new Error(`Fetching ${ss} failed: HTTP ${Ms.status}`);
      const qs = Ms.body.getReader();
      for (; !(await qs.read()).done;);
    }
    qs.d(Ms, {
      c: () => Ps
    })
  },
  44195: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      prefetchWasmClient: () => Ws,
      probeWebgl2AheadOfJoin: () => zs.T,
      startJoinLoad: () => Gs,
      startLoadAheadOfJoin: () => Us
    });
    var Ps = qs(2794),
      as = qs(38691),
      Ys = qs(44197),
      bs = qs(1578),
      gs = qs(38892),
      vs = (qs(38974), qs(39296)),
      Fs = qs(2706),
      zs = qs(38888),
      Xs = qs(44212),
      ds = qs(38852);
    const os = "[bloxd-wasm-client]";
    let Bs = null,
      Os = null,
      is = null,
      Ds = null,
      ts = null;

    function Gs() {
      return Ds ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const ss = await (0, zs.P)();
        if (null === ss) return;
        if ((0, gs.p)(ss)) return (0, zs.V)("none"), void Zs("none");
        (0, zs.V)(ss.backend);
        const Ms = await ss.load();
        Zs(Ms.name);
        const qs = "unloaded" === (0, Ps.E)();
        if (qs && (0, zs.p)(), !await (0, Xs.e)(Ms)) return void console.warn(`${os} the join's early wasm load failed: the boot loads the client itself`);
        if (!qs) return;
        const Ys = (0, as.h)(Ms.name);
        void 0 !== Ys ? (0, bs.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(Ys.ms)
        }, {
          path: Ys.path,
          build: Ms.name
        }) : console.warn(`${os} the join's wasm load left no record of how it compiled ${Ms.name}`)
      })().catch((ss => {
        console.warn(`${os} the join's early wasm load did not start: the boot loads the client itself`, ss)
      })), Ds
    }

    function Zs(ss) {
      null !== ts && (0, bs.logClientMeasurement)("wasm_compile_ahead", {
        hit: ts === ss ? 1 : 0
      }, {
        guessed: ts,
        loaded: ss
      })
    }

    function Us() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === is) {
        var Ms;
        const qs = null !== (Ms = ss.joinStarted) && void 0 !== Ms ? Ms : () => !1;
        is = Promise.all([Ws(ss), Qs(qs)]).then((() => {}))
      }
      return is
    }

    function Qs(ss) {
      return Os ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const Ms = await (0, zs.i)();
        null === Ms || ss() || "unloaded" !== (0, Ps.E)() || (ts = Ms.name, await (0, as.b)([Ms, Ys.h], "low"))
      })().catch((ss => {
        console.warn(`${os} the compile ahead of the join did not start: the join loads the client itself`, ss)
      })), Os
    }

    function Ws() {
      let {
        joinStarted: ss = () => !1,
        language: Ms = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Bs ??= async function(ss, Ms) {
        if (!await async function(ss) {
            if (ss()) return !1;
            let Ms;
            try {
              var qs;
              const ss = await fetch((0, Fs.e)("static/js/03psyh.wasmJoinFiles.json"), {
                ...Fs.b,
                priority: "low"
              });
              if (ss.ok && /\bno-store\b/.test(null !== (qs = ss.headers.get("Cache-Control")) && void 0 !== qs ? qs : "")) return !1;
              Ms = await (0, Fs.g)(ss)
            } catch (as) {
              return console.warn(`${os} the join's chunk list did not load: the join downloads its chunks itself`, as), !ss()
            }
            if (ss()) return !1;
            const Ps = document.createElement("link").relList.supports("prefetch");
            for (const Ys of Ms) {
              const ss = (0, Fs.e)(Ys);
              Ps ? Es(ss) : (0, vs.c)(ss).catch((Ms => {
                console.warn(`${os} prefetching ${ss} failed`, Ms)
              }))
            }
            return !0
          }(ss)) return;
        const qs = [(0, vs.c)((0, ds.d)())];
        (0, ds.b)(Ms) && qs.push((0, vs.c)((0, ds.f)()));
        await Promise.all(qs)
      }(ss, Ms).catch((ss => {
        console.warn(`${os} the prefetch failed: the join downloads the client itself`, ss)
      })), Bs
    }

    function Es(ss) {
      const Ms = document.createElement("link");
      Ms.rel = "prefetch", Ms.href = ss, ss.endsWith(".js") && (Ms.crossOrigin = "anonymous"), document.head.appendChild(Ms)
    }
  },
  44212: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => vs,
      h: () => Fs
    });
    var Ps = qs(38691),
      as = qs(44197),
      Ys = qs(5729),
      bs = qs(1003),
      gs = qs(38915);
    async function vs(ss, Ms) {
      return await Promise.all([(0, Ys.i)(void 0, !0), (0, bs.r)()]), (0, Ps.i)(ss, as.h, {
        ...Ms,
        memoryMaximumBytes: (0, gs.j)()
      })
    }
    async function Fs() {
      return await (0, Ys.i)(void 0, !0), (0, Ps.j)((0, gs.j)())
    }
  },
  44204: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/bloxd_wasm_models_bg.dfb4a83aa2684fcc77a8.wasm"
  },
  44200: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/bloxd_wasm_workers_bg.49fd72f0fe7f171c32a0.wasm"
  },
  44197: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      h: () => Ps
    });
    const Ps = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new qs.U(qs(44200))
      }
    };
    const as = {
      name: "bloxd_wasm_models",
      url: function() {
        return new qs.U(qs(44204))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);