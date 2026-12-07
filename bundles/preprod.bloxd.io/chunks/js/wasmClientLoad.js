export const id = 79;
export const ids = [79];
export const modules = {
  39808: (bb, Lb, Qb) => {
    async function Yb(bb) {
      const Lb = await fetch(bb, {
        priority: "low"
      });
      if (!Lb.ok) throw new Error(`Fetching ${bb} failed: HTTP ${Lb.status}`);
      const Qb = Lb.body.getReader();
      for (; !(await Qb.read()).done;);
    }
    Qb.d(Lb, {
      c: () => Yb
    })
  },
  44847: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      prefetchWasmClient: () => zb,
      probeWebgl2AheadOfJoin: () => Ab.P,
      startJoinLoad: () => lb,
      startLoadAheadOfJoin: () => sb
    });
    var Yb = Qb(2975),
      Vb = Qb(39127),
      Hb = Qb(44851),
      Sb = Qb(1594),
      rb = Qb(39343),
      fb = (Qb(39452), Qb(39808)),
      mb = Qb(2734),
      Ab = Qb(39335),
      Fb = Qb(44862),
      wb = Qb(39304);
    const Xb = "[bloxd-wasm-client]";
    let Gb = null,
      Tb = null,
      kb = null,
      ib = null,
      ab = null;

    function lb() {
      return ib ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const bb = await (0, Ab.L)();
        if (null === bb) return;
        if ((0, rb.k)(bb)) return (0, Ab.Q)("none"), void Nb("none");
        (0, Ab.Q)(bb.backend);
        const Lb = await bb.load();
        Nb(Lb.name);
        const Qb = "unloaded" === (0, Yb.C)();
        if (Qb && (0, Ab.m)(), !await (0, Fb.c)(Lb)) return void console.warn(`${Xb} the join's early wasm load failed: the boot loads the client itself`);
        if (!Qb) return;
        const Hb = (0, Vb.o)(Lb.name);
        void 0 !== Hb ? (0, Sb.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(Hb.ms)
        }, {
          path: Hb.path,
          build: Lb.name
        }) : console.warn(`${Xb} the join's wasm load left no record of how it compiled ${Lb.name}`)
      })().catch((bb => {
        console.warn(`${Xb} the join's early wasm load did not start: the boot loads the client itself`, bb)
      })), ib
    }

    function Nb(bb) {
      null !== ab && (0, Sb.logClientMeasurement)("wasm_compile_ahead", {
        hit: ab === bb ? 1 : 0
      }, {
        guessed: ab,
        loaded: bb
      })
    }

    function sb() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === kb) {
        var Lb;
        const Qb = null !== (Lb = bb.joinStarted) && void 0 !== Lb ? Lb : () => !1;
        kb = Promise.all([zb(bb), xb(Qb)]).then((() => {}))
      }
      return kb
    }

    function xb(bb) {
      return Tb ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const Lb = await (0, Ab.i)();
        null === Lb || bb() || "unloaded" !== (0, Yb.C)() || (ab = Lb.name, await (0, Vb.e)([Lb, Hb.g], "low"))
      })().catch((bb => {
        console.warn(`${Xb} the compile ahead of the join did not start: the join loads the client itself`, bb)
      })), Tb
    }

    function zb() {
      let {
        joinStarted: bb = () => !1,
        language: Lb = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Gb ??= async function(bb, Lb) {
        if (!await async function(bb) {
            if (bb()) return !1;
            let Lb;
            try {
              var Qb;
              const bb = await fetch((0, mb.h)("static/js/c6caxy.wasmJoinFiles.json"), {
                ...mb.d,
                priority: "low"
              });
              if (bb.ok && /\bno-store\b/.test(null !== (Qb = bb.headers.get("Cache-Control")) && void 0 !== Qb ? Qb : "")) return !1;
              Lb = await (0, mb.i)(bb)
            } catch (Vb) {
              return console.warn(`${Xb} the join's chunk list did not load: the join downloads its chunks itself`, Vb), !bb()
            }
            if (bb()) return !1;
            const Yb = document.createElement("link").relList.supports("prefetch");
            for (const Hb of Lb) {
              const bb = (0, mb.h)(Hb);
              Yb ? Pb(bb) : (0, fb.c)(bb).catch((Lb => {
                console.warn(`${Xb} prefetching ${bb} failed`, Lb)
              }))
            }
            return !0
          }(bb)) return;
        const Qb = [(0, fb.c)((0, wb.g)())];
        (0, wb.e)(Lb) && Qb.push((0, fb.c)((0, wb.i)()));
        await Promise.all(Qb)
      }(bb, Lb).catch((bb => {
        console.warn(`${Xb} the prefetch failed: the join downloads the client itself`, bb)
      })), Gb
    }

    function Pb(bb) {
      const Lb = document.createElement("link");
      Lb.rel = "prefetch", Lb.href = bb, bb.endsWith(".js") && (Lb.crossOrigin = "anonymous"), document.head.appendChild(Lb)
    }
  },
  44862: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => fb,
      g: () => mb
    });
    var Yb = Qb(39127),
      Vb = Qb(44851),
      Hb = Qb(5934),
      Sb = Qb(1005),
      rb = Qb(39379);
    async function fb(bb, Lb) {
      return await Promise.all([(0, Hb.g)(void 0, !0), (0, Sb.l)()]), (0, Yb.s)(bb, Vb.g, {
        ...Lb,
        memoryMaximumBytes: (0, rb.p)()
      })
    }
    async function mb() {
      return await (0, Hb.g)(void 0, !0), (0, Yb.v)((0, rb.p)())
    }
  },
  44860: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/bloxd_wasm_models_bg.cfd43b2223bae0119a43.wasm"
  },
  44856: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/bloxd_wasm_workers_bg.db90bcf491add5da29dd.wasm"
  },
  44851: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb,
      g: () => Yb
    });
    const Yb = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new Qb.U(Qb(44856))
      }
    };
    const Vb = {
      name: "bloxd_wasm_models",
      url: function() {
        return new Qb.U(Qb(44860))
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);