export const id = 71;
export const ids = [71];
export const modules = {
  37931: (JJ, ZJ, cJ) => {
    async function eJ(JJ) {
      const ZJ = await fetch(JJ, {
        priority: "low"
      });
      if (!ZJ.ok) throw new Error(`Fetching ${JJ} failed: HTTP ${ZJ.status}`);
      const cJ = ZJ.body.getReader();
      for (; !(await cJ.read()).done;);
    }
    cJ.d(ZJ, {
      e: () => eJ
    })
  },
  42647: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      prefetchWasmClient: () => AJ,
      probeWebgl2AheadOfJoin: () => iJ.H,
      startJoinLoad: () => jJ,
      startLoadAheadOfJoin: () => wJ
    });
    var eJ = cJ(2407),
      sJ = cJ(37619),
      nJ = cJ(42654),
      WJ = cJ(1334),
      PJ = cJ(42664),
      xJ = (cJ(42707), cJ(37931)),
      FJ = cJ(2327),
      iJ = cJ(42715),
      hJ = cJ(42838),
      SJ = cJ(37780);
    const RJ = "[bloxd-wasm-client]";
    let CJ = null,
      tJ = null,
      gJ = null,
      pJ = null,
      qJ = null;

    function jJ() {
      return pJ ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const JJ = await (0, iJ.F)();
        if (null === JJ) return;
        if ((0, PJ.q)(JJ)) return (0, iJ.K)("none"), void IJ("none");
        (0, iJ.K)(JJ.backend);
        const ZJ = await JJ.load();
        IJ(ZJ.name);
        const cJ = "unloaded" === (0, eJ.z)();
        if (cJ && (0, iJ.m)(), !await (0, hJ.d)(ZJ)) return void console.warn(`${RJ} the join's early wasm load failed: the boot loads the client itself`);
        if (!cJ) return;
        const nJ = (0, sJ.h)(ZJ.name);
        void 0 !== nJ ? (0, WJ.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(nJ.ms)
        }, {
          path: nJ.path,
          build: ZJ.name
        }) : console.warn(`${RJ} the join's wasm load left no record of how it compiled ${ZJ.name}`)
      })().catch((JJ => {
        console.warn(`${RJ} the join's early wasm load did not start: the boot loads the client itself`, JJ)
      })), pJ
    }

    function IJ(JJ) {
      null !== qJ && (0, WJ.logClientMeasurement)("wasm_compile_ahead", {
        hit: qJ === JJ ? 1 : 0
      }, {
        guessed: qJ,
        loaded: JJ
      })
    }

    function wJ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === gJ) {
        var ZJ;
        const cJ = null !== (ZJ = JJ.joinStarted) && void 0 !== ZJ ? ZJ : () => !1;
        gJ = Promise.all([AJ(JJ), LJ(cJ)]).then((() => {}))
      }
      return gJ
    }

    function LJ(JJ) {
      return tJ ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const ZJ = await (0, iJ.h)();
        null === ZJ || JJ() || "unloaded" !== (0, eJ.z)() || (qJ = ZJ.name, await (0, sJ.c)([ZJ, nJ.f], "low"))
      })().catch((JJ => {
        console.warn(`${RJ} the compile ahead of the join did not start: the join loads the client itself`, JJ)
      })), tJ
    }

    function AJ() {
      let {
        joinStarted: JJ = () => !1,
        language: ZJ = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return CJ ??= async function(JJ, ZJ) {
        if (!await async function(JJ) {
            if (JJ()) return !1;
            let ZJ;
            try {
              var cJ;
              const JJ = await fetch((0, FJ.e)("static/js/75ii39.wasmJoinFiles.json"), {
                ...FJ.b,
                priority: "low"
              });
              if (JJ.ok && /\bno-store\b/.test(null !== (cJ = JJ.headers.get("Cache-Control")) && void 0 !== cJ ? cJ : "")) return !1;
              ZJ = await (0, FJ.h)(JJ)
            } catch (sJ) {
              return console.warn(`${RJ} the join's chunk list did not load: the join downloads its chunks itself`, sJ), !JJ()
            }
            if (JJ()) return !1;
            const eJ = document.createElement("link").relList.supports("prefetch");
            for (const nJ of ZJ) {
              const JJ = (0, FJ.e)(nJ);
              eJ ? bJ(JJ) : (0, xJ.e)(JJ).catch((ZJ => {
                console.warn(`${RJ} prefetching ${JJ} failed`, ZJ)
              }))
            }
            return !0
          }(JJ)) return;
        const cJ = [(0, xJ.e)((0, SJ.c)())];
        (0, SJ.b)(ZJ) && cJ.push((0, xJ.e)((0, SJ.e)()));
        await Promise.all(cJ)
      }(JJ, ZJ).catch((JJ => {
        console.warn(`${RJ} the prefetch failed: the join downloads the client itself`, JJ)
      })), CJ
    }

    function bJ(JJ) {
      const ZJ = document.createElement("link");
      ZJ.rel = "prefetch", ZJ.href = JJ, JJ.endsWith(".js") && (ZJ.crossOrigin = "anonymous"), document.head.appendChild(ZJ)
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);