export const id = 80;
export const ids = [80];
export const modules = {
  40228: (ss, ws, Gs) => {
    async function us(ss) {
      const ws = await fetch(ss, {
        priority: "low"
      });
      if (!ws.ok) throw new Error(`Fetching ${ss} failed: HTTP ${ws.status}`);
      const Gs = ws.body.getReader();
      for (; !(await Gs.read()).done;);
    }
    Gs.d(ws, {
      e: () => us
    })
  },
  45155: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      prefetchWasmClient: () => ys,
      probeWebgl2AheadOfJoin: () => Us.L,
      startJoinLoad: () => ms,
      startLoadAheadOfJoin: () => rs
    });
    var us = Gs(3018),
      ns = Gs(39547),
      cs = Gs(45159),
      Es = Gs(1510),
      Ks = Gs(39790),
      bs = (Gs(39922), Gs(40228)),
      os = Gs(2750),
      Zs = Gs(2665),
      Us = Gs(39781),
      Ps = Gs(45173),
      xs = Gs(39748);
    const qs = "[bloxd-wasm-client]";
    let ks = null,
      Qs = null,
      Ms = null,
      ls = null,
      Cs = null;

    function ms() {
      return ls ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const ss = await (0, Us.K)();
        if (null === ss) return;
        if ((0, Ks.q)(ss)) return (0, Us.N)("none"), void gs("none");
        (0, Us.N)(ss.backend);
        const ws = await ss.load();
        gs(ws.name);
        const Gs = "unloaded" === (0, us.u)();
        if (Gs && (0, Us.l)(), !await (0, Ps.e)(ws)) return void console.warn(`${qs} the join's early wasm load failed: the boot loads the client itself`);
        if (!Gs) return;
        const cs = (0, ns.k)(ws.name);
        void 0 !== cs ? (0, Es.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(cs.ms)
        }, {
          path: cs.path,
          build: ws.name
        }) : console.warn(`${qs} the join's wasm load left no record of how it compiled ${ws.name}`)
      })().catch((ss => {
        console.warn(`${qs} the join's early wasm load did not start: the boot loads the client itself`, ss)
      })), ls
    }

    function gs(ss) {
      null !== Cs && (0, Es.logClientMeasurement)("wasm_compile_ahead", {
        hit: Cs === ss ? 1 : 0
      }, {
        guessed: Cs,
        loaded: ss
      })
    }

    function rs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === Ms) {
        var ws;
        const Gs = null !== (ws = ss.joinStarted) && void 0 !== ws ? ws : () => !1;
        Ms = Promise.all([ys(ss), Ds(Gs)]).then((() => {}))
      }
      return Ms
    }

    function Ds(ss) {
      return Qs ??= (async () => {
        if ("undefined" === typeof WebAssembly || (0, os.e)()) return;
        const ws = await (0, Us.f)();
        null === ws || ss() || "unloaded" !== (0, us.u)() || (Cs = ws.name, await (0, ns.d)([ws, cs.c], "low"))
      })().catch((ss => {
        console.warn(`${qs} the compile ahead of the join did not start: the join loads the client itself`, ss)
      })), Qs
    }

    function ys() {
      let {
        joinStarted: ss = () => !1,
        language: ws = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return ks ??= async function(ss, ws) {
        if (!await async function(ss) {
            if (ss()) return !1;
            let ws;
            try {
              var Gs;
              const ss = await fetch((0, Zs.i)("static/js/usu52f.wasmJoinFiles.json"), {
                ...Zs.e,
                priority: "low"
              });
              if (ss.ok && /\bno-store\b/.test(null !== (Gs = ss.headers.get("Cache-Control")) && void 0 !== Gs ? Gs : "")) return !1;
              ws = await (0, Zs.j)(ss)
            } catch (ns) {
              return console.warn(`${qs} the join's chunk list did not load: the join downloads its chunks itself`, ns), !ss()
            }
            if (ss()) return !1;
            const us = document.createElement("link").relList.supports("prefetch");
            for (const cs of ws) {
              const ss = (0, Zs.i)(cs);
              us ? Fs(ss) : (0, bs.e)(ss).catch((ws => {
                console.warn(`${qs} prefetching ${ss} failed`, ws)
              }))
            }
            return !0
          }(ss)) return;
        const Gs = [(0, bs.e)((0, xs.f)())];
        (0, xs.d)(ws) && Gs.push((0, bs.e)((0, xs.i)()));
        await Promise.all(Gs)
      }(ss, ws).catch((ss => {
        console.warn(`${qs} the prefetch failed: the join downloads the client itself`, ss)
      })), ks
    }

    function Fs(ss) {
      const ws = document.createElement("link");
      ws.rel = "prefetch", ws.href = ss, ss.endsWith(".js") && (ws.crossOrigin = "anonymous"), document.head.appendChild(ws)
    }
  },
  45175: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(39515),
      ns = Gs(2750);

    function cs() {
      (0, ns.e)() && (0, us.j)()
    }
  },
  45173: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os,
      h: () => Zs
    });
    var us = Gs(39547),
      ns = Gs(45159),
      cs = Gs(6156),
      Es = Gs(943),
      Ks = Gs(39848),
      bs = Gs(45175);
    async function os(ss, ws) {
      return await Promise.all([(0, cs.h)(void 0, !0), (0, Es.o)()]), (0, bs.e)(), (0, us.m)(ss, ns.c, {
        ...ws,
        memoryMaximumBytes: (0, Ks.l)()
      })
    }
    async function Zs() {
      return await (0, cs.h)(void 0, !0), (0, us.q)((0, Ks.l)())
    }
  },
  45164: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/bloxd_wasm_models_bg.b235ad12deb1c1aeb857.wasm"
  },
  45162: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/bloxd_wasm_workers_bg.206bd311e243a6c84dbc.wasm"
  },
  45159: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns,
      c: () => us
    });
    const us = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new Gs.U(Gs(45162))
      }
    };
    const ns = {
      name: "bloxd_wasm_models",
      url: function() {
        return new Gs.U(Gs(45164))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);