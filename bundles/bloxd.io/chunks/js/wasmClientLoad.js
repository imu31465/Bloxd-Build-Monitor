export const id = 78;
export const ids = [78];
export const modules = {
  39439: (ss, Cs, ts) => {
    async function ks(ss) {
      const Cs = await fetch(ss, {
        priority: "low"
      });
      if (!Cs.ok) throw new Error(`Fetching ${ss} failed: HTTP ${Cs.status}`);
      const ts = Cs.body.getReader();
      for (; !(await ts.read()).done;);
    }
    ts.d(Cs, {
      c: () => ks
    })
  },
  44226: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      prefetchWasmClient: () => ns,
      probeWebgl2AheadOfJoin: () => ps.S,
      startJoinLoad: () => Xs,
      startLoadAheadOfJoin: () => Ss
    });
    var ks = ts(2822),
      os = ts(38844),
      Es = ts(44235),
      Ps = ts(1544),
      Os = ts(39044),
      zs = (ts(39128), ts(39439)),
      hs = ts(2726),
      ps = ts(39042),
      xs = ts(44255),
      Ds = ts(39015);
    const qs = "[bloxd-wasm-client]";
    let fs = null,
      Hs = null,
      Ts = null,
      Ms = null,
      ws = null;

    function Xs() {
      return Ms ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const ss = await (0, ps.R)();
        if (null === ss) return;
        if ((0, Os.l)(ss)) return (0, ps.T)("none"), void As("none");
        (0, ps.T)(ss.backend);
        const Cs = await ss.load();
        As(Cs.name);
        const ts = "unloaded" === (0, ks.x)();
        if (ts && (0, ps.o)(), !await (0, xs.b)(Cs)) return void console.warn(`${qs} the join's early wasm load failed: the boot loads the client itself`);
        if (!ts) return;
        const Es = (0, os.m)(Cs.name);
        void 0 !== Es ? (0, Ps.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(Es.ms)
        }, {
          path: Es.path,
          build: Cs.name
        }) : console.warn(`${qs} the join's wasm load left no record of how it compiled ${Cs.name}`)
      })().catch((ss => {
        console.warn(`${qs} the join's early wasm load did not start: the boot loads the client itself`, ss)
      })), Ms
    }

    function As(ss) {
      null !== ws && (0, Ps.logClientMeasurement)("wasm_compile_ahead", {
        hit: ws === ss ? 1 : 0
      }, {
        guessed: ws,
        loaded: ss
      })
    }

    function Ss() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === Ts) {
        var Cs;
        const ts = null !== (Cs = ss.joinStarted) && void 0 !== Cs ? Cs : () => !1;
        Ts = Promise.all([ns(ss), us(ts)]).then((() => {}))
      }
      return Ts
    }

    function us(ss) {
      return Hs ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const Cs = await (0, ps.i)();
        null === Cs || ss() || "unloaded" !== (0, ks.x)() || (ws = Cs.name, await (0, os.c)([Cs, Es.e], "low"))
      })().catch((ss => {
        console.warn(`${qs} the compile ahead of the join did not start: the join loads the client itself`, ss)
      })), Hs
    }

    function ns() {
      let {
        joinStarted: ss = () => !1,
        language: Cs = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return fs ??= async function(ss, Cs) {
        if (!await async function(ss) {
            if (ss()) return !1;
            let Cs;
            try {
              var ts;
              const ss = await fetch((0, hs.f)("static/js/g2svyd.wasmJoinFiles.json"), {
                ...hs.d,
                priority: "low"
              });
              if (ss.ok && /\bno-store\b/.test(null !== (ts = ss.headers.get("Cache-Control")) && void 0 !== ts ? ts : "")) return !1;
              Cs = await (0, hs.g)(ss)
            } catch (os) {
              return console.warn(`${qs} the join's chunk list did not load: the join downloads its chunks itself`, os), !ss()
            }
            if (ss()) return !1;
            const ks = document.createElement("link").relList.supports("prefetch");
            for (const Es of Cs) {
              const ss = (0, hs.f)(Es);
              ks ? vs(ss) : (0, zs.c)(ss).catch((Cs => {
                console.warn(`${qs} prefetching ${ss} failed`, Cs)
              }))
            }
            return !0
          }(ss)) return;
        const ts = [(0, zs.c)((0, Ds.i)())];
        (0, Ds.e)(Cs) && ts.push((0, zs.c)((0, Ds.k)()));
        await Promise.all(ts)
      }(ss, Cs).catch((ss => {
        console.warn(`${qs} the prefetch failed: the join downloads the client itself`, ss)
      })), fs
    }

    function vs(ss) {
      const Cs = document.createElement("link");
      Cs.rel = "prefetch", Cs.href = ss, ss.endsWith(".js") && (Cs.crossOrigin = "anonymous"), document.head.appendChild(Cs)
    }
  },
  44255: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs,
      e: () => hs
    });
    var ks = ts(38844),
      os = ts(44235),
      Es = ts(5801),
      Ps = ts(943),
      Os = ts(39072);
    async function zs(ss, Cs) {
      return await Promise.all([(0, Es.l)(void 0, !0), (0, Ps.l)()]), (0, ks.p)(ss, os.e, {
        ...Cs,
        memoryMaximumBytes: (0, Os.o)()
      })
    }
    async function hs() {
      return await (0, Es.l)(void 0, !0), (0, ks.s)((0, Os.o)())
    }
  },
  44250: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/bloxd_wasm_models_bg.05cb71cbf445cd5db951.wasm"
  },
  44244: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/bloxd_wasm_workers_bg.71edfb0d414dfba1cba6.wasm"
  },
  44235: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      e: () => ks
    });
    const ks = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new ts.U(ts(44244))
      }
    };
    const os = {
      name: "bloxd_wasm_models",
      url: function() {
        return new ts.U(ts(44250))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);