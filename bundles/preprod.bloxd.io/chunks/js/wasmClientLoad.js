export const id = 75;
export const ids = [75];
export const modules = {
  38767: (FF, jF, pF) => {
    async function HF(FF) {
      const jF = await fetch(FF, {
        priority: "low"
      });
      if (!jF.ok) throw new Error(`Fetching ${FF} failed: HTTP ${jF.status}`);
      const pF = jF.body.getReader();
      for (; !(await pF.read()).done;);
    }
    pF.d(jF, {
      d: () => HF
    })
  },
  43439: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      prefetchWasmClient: () => OF,
      probeWebgl2AheadOfJoin: () => CF.P,
      startJoinLoad: () => RF,
      startLoadAheadOfJoin: () => hF
    });
    var HF = pF(2530),
      oF = pF(38291),
      vF = pF(43448),
      WF = pF(1451),
      tF = pF(38456),
      KF = (pF(38555), pF(38767)),
      zF = pF(2434),
      CF = pF(38449),
      qF = pF(43461),
      gF = pF(38433);
    const iF = "[bloxd-wasm-client]";
    let lF = null,
      sF = null,
      ZF = null,
      yF = null,
      JF = null;

    function RF() {
      return yF ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const FF = await (0, CF.L)();
        if (null === FF) return;
        if ((0, tF.r)(FF)) return (0, CF.T)("none"), void DF("none");
        (0, CF.T)(FF.backend);
        const jF = await FF.load();
        DF(jF.name);
        const pF = "unloaded" === (0, HF.y)();
        if (pF && (0, CF.o)(), !await (0, qF.c)(jF)) return void console.warn(`${iF} the join's early wasm load failed: the boot loads the client itself`);
        if (!pF) return;
        const vF = (0, oF.n)(jF.name);
        void 0 !== vF ? (0, WF.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(vF.ms)
        }, {
          path: vF.path,
          build: jF.name
        }) : console.warn(`${iF} the join's wasm load left no record of how it compiled ${jF.name}`)
      })().catch((FF => {
        console.warn(`${iF} the join's early wasm load did not start: the boot loads the client itself`, FF)
      })), yF
    }

    function DF(FF) {
      null !== JF && (0, WF.logClientMeasurement)("wasm_compile_ahead", {
        hit: JF === FF ? 1 : 0
      }, {
        guessed: JF,
        loaded: FF
      })
    }

    function hF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === ZF) {
        var jF;
        const pF = null !== (jF = FF.joinStarted) && void 0 !== jF ? jF : () => !1;
        ZF = Promise.all([OF(FF), bF(pF)]).then((() => {}))
      }
      return ZF
    }

    function bF(FF) {
      return sF ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const jF = await (0, CF.h)();
        null === jF || FF() || "unloaded" !== (0, HF.y)() || (JF = jF.name, await (0, oF.e)([jF, vF.g], "low"))
      })().catch((FF => {
        console.warn(`${iF} the compile ahead of the join did not start: the join loads the client itself`, FF)
      })), sF
    }

    function OF() {
      let {
        joinStarted: FF = () => !1,
        language: jF = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return lF ??= async function(FF, jF) {
        if (!await async function(FF) {
            if (FF()) return !1;
            let jF;
            try {
              var pF;
              const FF = await fetch((0, zF.f)("static/js/pvr3rl.wasmJoinFiles.json"), {
                ...zF.e,
                priority: "low"
              });
              if (FF.ok && /\bno-store\b/.test(null !== (pF = FF.headers.get("Cache-Control")) && void 0 !== pF ? pF : "")) return !1;
              jF = await (0, zF.i)(FF)
            } catch (oF) {
              return console.warn(`${iF} the join's chunk list did not load: the join downloads its chunks itself`, oF), !FF()
            }
            if (FF()) return !1;
            const HF = document.createElement("link").relList.supports("prefetch");
            for (const vF of jF) {
              const FF = (0, zF.f)(vF);
              HF ? YF(FF) : (0, KF.d)(FF).catch((jF => {
                console.warn(`${iF} prefetching ${FF} failed`, jF)
              }))
            }
            return !0
          }(FF)) return;
        const pF = [(0, KF.d)((0, gF.f)())];
        (0, gF.b)(jF) && pF.push((0, KF.d)((0, gF.j)()));
        await Promise.all(pF)
      }(FF, jF).catch((FF => {
        console.warn(`${iF} the prefetch failed: the join downloads the client itself`, FF)
      })), lF
    }

    function YF(FF) {
      const jF = document.createElement("link");
      jF.rel = "prefetch", jF.href = FF, FF.endsWith(".js") && (jF.crossOrigin = "anonymous"), document.head.appendChild(jF)
    }
  },
  43461: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => KF,
      f: () => zF
    });
    var HF = pF(38291),
      oF = pF(43448),
      vF = pF(5517),
      WF = pF(317),
      tF = pF(38493);
    async function KF(FF, jF) {
      return await Promise.all([(0, vF.j)(void 0, !0), (0, WF.n)()]), (0, HF.r)(FF, oF.g, {
        ...jF,
        memoryMaximumBytes: (0, tF.j)()
      })
    }
    async function zF() {
      return await (0, vF.j)(void 0, !0), (0, HF.v)((0, tF.j)())
    }
  },
  43454: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/bloxd_wasm_models_bg.fc705d393e341ff77756.wasm"
  },
  43452: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/bloxd_wasm_workers_bg.b0bff8e9c7153dfe099f.wasm"
  },
  43448: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      g: () => HF
    });
    const HF = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new pF.U(pF(43452))
      }
    };
    const oF = {
      name: "bloxd_wasm_models",
      url: function() {
        return new pF.U(pF(43454))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);