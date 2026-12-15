export const id = 84;
export const ids = [84];
export const modules = {
  38066: (DD, JD, FD) => {
    async function kD(DD) {
      const JD = await fetch(DD, {
        priority: "low"
      });
      if (!JD.ok) throw new Error(`Fetching ${DD} failed: HTTP ${JD.status}`);
      const FD = JD.body.getReader();
      for (; !(await FD.read()).done;);
    }
    FD.d(JD, {
      b: () => kD
    })
  },
  43908: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      prefetchWasmClient: () => ZD,
      probeWebgl2AheadOfJoin: () => yD.U,
      startJoinLoad: () => qD,
      startLoadAheadOfJoin: () => cD
    });
    var kD = FD(3289),
      sD = FD(43951),
      UD = FD(43931),
      xD = FD(43912),
      dD = FD(1585),
      uD = FD(41397),
      pD = (FD(41510), FD(43926)),
      zD = FD(41872),
      jD = FD(38066),
      tD = FD(3138),
      eD = FD(3041),
      yD = FD(41394),
      hD = FD(43946),
      rD = FD(41351);
    const GD = "[bloxd-wasm-client]";
    let BD = null,
      LD = null,
      SD = null,
      fD = null,
      nD = null;

    function qD() {
      return fD ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const DD = await (0, yD.T)();
        if (null === DD) return;
        if ((0, uD.z)(DD)) return (0, yD.X)("none"), void ID("none");
        (0, yD.X)(DD.backend);
        const JD = await DD.load();
        ID(JD.name);
        const FD = "unloaded" === (0, kD.x)();
        if (FD && (0, yD.q)(), !await (0, hD.d)(JD)) return void console.warn(`${GD} the join's early wasm load failed: the boot loads the client itself`);
        if (!FD) return;
        const UD = (0, sD.o)(JD.name);
        void 0 !== UD ? (0, dD.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(UD.ms)
        }, {
          path: UD.path,
          build: JD.name
        }) : console.warn(`${GD} the join's wasm load left no record of how it compiled ${JD.name}`)
      })().catch((DD => {
        console.warn(`${GD} the join's early wasm load did not start: the boot loads the client itself`, DD)
      })), fD
    }

    function ID(DD) {
      null !== nD && (0, dD.logClientMeasurement)("wasm_compile_ahead", {
        hit: nD.name === DD ? 1 : 0
      }, {
        guessed: nD.name,
        loaded: DD,
        basis: nD.first ? "first" : "recorded"
      })
    }

    function cD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === SD) {
        var JD;
        const FD = performance.now();
        (0, zD.c)({
          step: "start"
        });
        const kD = null !== (JD = DD.joinStarted) && void 0 !== JD ? JD : () => !1;
        SD = Promise.all([ZD(DD), CD(kD)]).then((DD => {
          let [JD, kD] = DD;
          (0, zD.c)({
            step: "finish",
            compile: kD,
            files: JD,
            ahead: (0, sD.k)(),
            tookMs: performance.now() - FD
          })
        }))
      }
      return SD
    }

    function CD(DD) {
      return LD ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, tD.k)()) return "ios_low_memory";
        const JD = !(0, yD.j)(),
          FD = await (0, yD.m)();
        return null === FD ? "no_build" : DD() ? "join_first" : "unloaded" !== (0, kD.x)() ? "load_started" : (nD = {
          name: FD.name,
          first: JD
        }, await (0, sD.f)([FD, xD.g], "low"), FD.name)
      })().catch((DD => (console.warn(`${GD} the compile ahead of the join did not start: the join loads the client itself`, DD), "failed"))), LD
    }

    function ZD() {
      let {
        joinStarted: DD = () => !1,
        language: JD = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return BD ??= async function(DD, JD) {
        const FD = await async function(DD) {
          if (DD()) return "join_first";
          let JD;
          try {
            var FD;
            const DD = await fetch((0, eD.f)("static/js/f5x29.wasmJoinFiles.json"), {
              ...eD.b,
              priority: "low"
            });
            if (DD.ok && /\bno-store\b/.test(null !== (FD = DD.headers.get("Cache-Control")) && void 0 !== FD ? FD : "")) return "no_store";
            JD = await (0, eD.g)(DD)
          } catch (sD) {
            return console.warn(`${GD} the join's chunk list did not load: the join downloads its chunks itself`, sD), DD() ? "join_first" : "list_failed"
          }
          if (DD()) return "join_first";
          const kD = document.createElement("link").relList.supports("prefetch");
          for (const UD of JD) {
            const DD = (0, eD.f)(UD);
            kD ? VD(DD) : (0, jD.b)(DD).catch((JD => {
              console.warn(`${GD} prefetching ${DD} failed`, JD)
            }))
          }
          return "done"
        }(DD);
        if ("done" !== FD && "list_failed" !== FD) return FD;
        const kD = [(0, jD.b)((0, rD.i)())];
        (0, rD.e)(JD) && kD.push((0, jD.b)((0, rD.m)()));
        "undefined" !== typeof WebAssembly && ((0, pD.g)(), kD.push((0, UD.i)(xD.d)));
        return await Promise.all(kD), FD
      }(DD, JD).catch((DD => (console.warn(`${GD} the prefetch failed: the join downloads the client itself`, DD), "failed"))), BD
    }

    function VD(DD) {
      const JD = document.createElement("link");
      JD.rel = "prefetch", JD.href = DD, DD.endsWith(".js") && (JD.crossOrigin = "anonymous"), document.head.appendChild(JD)
    }
  },
  41872: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD
    });
    var kD = FD(1585);

    function sD(DD) {
      const JD = Math.round(performance.now());
      if ("finish" === DD.step) {
        const {
          tookMs: FD,
          ...sD
        } = DD;
        (0, kD.logClientMeasurement)("wasm_load_ahead", {
          ms: JD,
          took: Math.round(FD)
        }, sD)
      } else(0, kD.logClientMeasurement)("wasm_load_ahead", {
        ms: JD
      }, DD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);