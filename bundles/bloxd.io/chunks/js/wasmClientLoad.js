export const id = 78;
export const ids = [78];
export const modules = {
  39689: (UU, uU, FU) => {
    async function tU(UU) {
      const uU = await fetch(UU, {
        priority: "low"
      });
      if (!uU.ok) throw new Error(`Fetching ${UU} failed: HTTP ${uU.status}`);
      const FU = uU.body.getReader();
      for (; !(await FU.read()).done;);
    }
    FU.d(uU, {
      e: () => tU
    })
  },
  44477: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      prefetchWasmClient: () => GU,
      probeWebgl2AheadOfJoin: () => AU.K,
      startJoinLoad: () => CU,
      startLoadAheadOfJoin: () => iU
    });
    var tU = FU(2863),
      aU = FU(39061),
      gU = FU(44484),
      pU = FU(1583),
      nU = FU(39254),
      NU = (FU(39350), FU(39689)),
      dU = FU(2764),
      AU = FU(39249),
      oU = FU(44502),
      WU = FU(39217);
    const KU = "[bloxd-wasm-client]";
    let xU = null,
      LU = null,
      eU = null,
      bU = null,
      qU = null;

    function CU() {
      return bU ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const UU = await (0, AU.I)();
        if (null === UU) return;
        if ((0, nU.r)(UU)) return (0, AU.L)("none"), void vU("none");
        (0, AU.L)(UU.backend);
        const uU = await UU.load();
        vU(uU.name);
        const FU = "unloaded" === (0, tU.A)();
        if (FU && (0, AU.j)(), !await (0, oU.b)(uU)) return void console.warn(`${KU} the join's early wasm load failed: the boot loads the client itself`);
        if (!FU) return;
        const gU = (0, aU.l)(uU.name);
        void 0 !== gU ? (0, pU.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(gU.ms)
        }, {
          path: gU.path,
          build: uU.name
        }) : console.warn(`${KU} the join's wasm load left no record of how it compiled ${uU.name}`)
      })().catch((UU => {
        console.warn(`${KU} the join's early wasm load did not start: the boot loads the client itself`, UU)
      })), bU
    }

    function vU(UU) {
      null !== qU && (0, pU.logClientMeasurement)("wasm_compile_ahead", {
        hit: qU === UU ? 1 : 0
      }, {
        guessed: qU,
        loaded: UU
      })
    }

    function iU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === eU) {
        var uU;
        const FU = null !== (uU = UU.joinStarted) && void 0 !== uU ? uU : () => !1;
        eU = Promise.all([GU(UU), sU(FU)]).then((() => {}))
      }
      return eU
    }

    function sU(UU) {
      return LU ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const uU = await (0, AU.e)();
        null === uU || UU() || "unloaded" !== (0, tU.A)() || (qU = uU.name, await (0, aU.d)([uU, gU.h], "low"))
      })().catch((UU => {
        console.warn(`${KU} the compile ahead of the join did not start: the join loads the client itself`, UU)
      })), LU
    }

    function GU() {
      let {
        joinStarted: UU = () => !1,
        language: uU = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return xU ??= async function(UU, uU) {
        if (!await async function(UU) {
            if (UU()) return !1;
            let uU;
            try {
              var FU;
              const UU = await fetch((0, dU.g)("static/js/gn1nl.wasmJoinFiles.json"), {
                ...dU.c,
                priority: "low"
              });
              if (UU.ok && /\bno-store\b/.test(null !== (FU = UU.headers.get("Cache-Control")) && void 0 !== FU ? FU : "")) return !1;
              uU = await (0, dU.j)(UU)
            } catch (aU) {
              return console.warn(`${KU} the join's chunk list did not load: the join downloads its chunks itself`, aU), !UU()
            }
            if (UU()) return !1;
            const tU = document.createElement("link").relList.supports("prefetch");
            for (const gU of uU) {
              const UU = (0, dU.g)(gU);
              tU ? PU(UU) : (0, NU.e)(UU).catch((uU => {
                console.warn(`${KU} prefetching ${UU} failed`, uU)
              }))
            }
            return !0
          }(UU)) return;
        const FU = [(0, NU.e)((0, WU.f)())];
        (0, WU.b)(uU) && FU.push((0, NU.e)((0, WU.g)()));
        await Promise.all(FU)
      }(UU, uU).catch((UU => {
        console.warn(`${KU} the prefetch failed: the join downloads the client itself`, UU)
      })), xU
    }

    function PU(UU) {
      const uU = document.createElement("link");
      uU.rel = "prefetch", uU.href = UU, UU.endsWith(".js") && (uU.crossOrigin = "anonymous"), document.head.appendChild(uU)
    }
  },
  44502: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => NU,
      c: () => dU
    });
    var tU = FU(39061),
      aU = FU(44484),
      gU = FU(5891),
      pU = FU(349),
      nU = FU(39287);
    async function NU(UU, uU) {
      return await Promise.all([(0, gU.h)(void 0, !0), (0, pU.n)()]), (0, tU.n)(UU, aU.h, {
        ...uU,
        memoryMaximumBytes: (0, nU.k)()
      })
    }
    async function dU() {
      return await (0, gU.h)(void 0, !0), (0, tU.r)((0, nU.k)())
    }
  },
  44494: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/bloxd_wasm_models_bg.d95f50f492cc9c753087.wasm"
  },
  44487: (UU, uU, FU) => {
    UU.exports = FU.p + "static/media/bloxd_wasm_workers_bg.f09d5a15c676a44e9dc7.wasm"
  },
  44484: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU,
      h: () => tU
    });
    const tU = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new FU.U(FU(44487))
      }
    };
    const aU = {
      name: "bloxd_wasm_models",
      url: function() {
        return new FU.U(FU(44494))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);