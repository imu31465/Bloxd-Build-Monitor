export const id = 78;
export const ids = [78];
export const modules = {
  39381: (FF, cF, IF) => {
    async function KF(FF) {
      const cF = await fetch(FF, {
        priority: "low"
      });
      if (!cF.ok) throw new Error(`Fetching ${FF} failed: HTTP ${cF.status}`);
      const IF = cF.body.getReader();
      for (; !(await IF.read()).done;);
    }
    IF.d(cF, {
      e: () => KF
    })
  },
  44113: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      prefetchWasmClient: () => fF,
      probeWebgl2AheadOfJoin: () => rF.S,
      startJoinLoad: () => VF,
      startLoadAheadOfJoin: () => RF
    });
    var KF = IF(2727),
      sF = IF(38770),
      AF = IF(44120),
      uF = IF(1516),
      iF = IF(38960),
      bF = (IF(39059), IF(39381)),
      oF = IF(2635),
      rF = IF(38953),
      GF = IF(44129),
      kF = IF(38917);
    const QF = "[bloxd-wasm-client]";
    let YF = null,
      zF = null,
      BF = null,
      JF = null,
      SF = null;

    function VF() {
      return JF ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const FF = await (0, rF.P)();
        if (null === FF) return;
        if ((0, iF.q)(FF)) return (0, rF.W)("none"), void tF("none");
        (0, rF.W)(FF.backend);
        const cF = await FF.load();
        tF(cF.name);
        const IF = "unloaded" === (0, KF.A)();
        if (IF && (0, rF.l)(), !await (0, GF.c)(cF)) return void console.warn(`${QF} the join's early wasm load failed: the boot loads the client itself`);
        if (!IF) return;
        const AF = (0, sF.o)(cF.name);
        void 0 !== AF ? (0, uF.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(AF.ms)
        }, {
          path: AF.path,
          build: cF.name
        }) : console.warn(`${QF} the join's wasm load left no record of how it compiled ${cF.name}`)
      })().catch((FF => {
        console.warn(`${QF} the join's early wasm load did not start: the boot loads the client itself`, FF)
      })), JF
    }

    function tF(FF) {
      null !== SF && (0, uF.logClientMeasurement)("wasm_compile_ahead", {
        hit: SF === FF ? 1 : 0
      }, {
        guessed: SF,
        loaded: FF
      })
    }

    function RF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === BF) {
        var cF;
        const IF = null !== (cF = FF.joinStarted) && void 0 !== cF ? cF : () => !1;
        BF = Promise.all([fF(FF), pF(IF)]).then((() => {}))
      }
      return BF
    }

    function pF(FF) {
      return zF ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const cF = await (0, rF.g)();
        null === cF || FF() || "unloaded" !== (0, KF.A)() || (SF = cF.name, await (0, sF.e)([cF, AF.f], "low"))
      })().catch((FF => {
        console.warn(`${QF} the compile ahead of the join did not start: the join loads the client itself`, FF)
      })), zF
    }

    function fF() {
      let {
        joinStarted: FF = () => !1,
        language: cF = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return YF ??= async function(FF, cF) {
        if (!await async function(FF) {
            if (FF()) return !1;
            let cF;
            try {
              var IF;
              const FF = await fetch((0, oF.f)("static/js/tjvbl.wasmJoinFiles.json"), {
                ...oF.d,
                priority: "low"
              });
              if (FF.ok && /\bno-store\b/.test(null !== (IF = FF.headers.get("Cache-Control")) && void 0 !== IF ? IF : "")) return !1;
              cF = await (0, oF.i)(FF)
            } catch (sF) {
              return console.warn(`${QF} the join's chunk list did not load: the join downloads its chunks itself`, sF), !FF()
            }
            if (FF()) return !1;
            const KF = document.createElement("link").relList.supports("prefetch");
            for (const AF of cF) {
              const FF = (0, oF.f)(AF);
              KF ? MF(FF) : (0, bF.e)(FF).catch((cF => {
                console.warn(`${QF} prefetching ${FF} failed`, cF)
              }))
            }
            return !0
          }(FF)) return;
        const IF = [(0, bF.e)((0, kF.c)())];
        (0, kF.b)(cF) && IF.push((0, bF.e)((0, kF.g)()));
        await Promise.all(IF)
      }(FF, cF).catch((FF => {
        console.warn(`${QF} the prefetch failed: the join downloads the client itself`, FF)
      })), YF
    }

    function MF(FF) {
      const cF = document.createElement("link");
      cF.rel = "prefetch", cF.href = FF, FF.endsWith(".js") && (cF.crossOrigin = "anonymous"), document.head.appendChild(cF)
    }
  },
  44129: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => bF,
      d: () => oF
    });
    var KF = IF(38770),
      sF = IF(44120),
      AF = IF(5685),
      uF = IF(980),
      iF = IF(38993);
    async function bF(FF, cF) {
      return await Promise.all([(0, AF.f)(void 0, !0), (0, uF.n)()]), (0, KF.q)(FF, sF.f, {
        ...cF,
        memoryMaximumBytes: (0, iF.k)()
      })
    }
    async function oF() {
      return await (0, AF.f)(void 0, !0), (0, KF.u)((0, iF.k)())
    }
  },
  44125: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/bloxd_wasm_models_bg.08f5788639a4b0c63f70.wasm"
  },
  44122: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/bloxd_wasm_workers_bg.b42ab0567cc0d14cf296.wasm"
  },
  44120: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF,
      f: () => KF
    });
    const KF = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new IF.U(IF(44122))
      }
    };
    const sF = {
      name: "bloxd_wasm_models",
      url: function() {
        return new IF.U(IF(44125))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);