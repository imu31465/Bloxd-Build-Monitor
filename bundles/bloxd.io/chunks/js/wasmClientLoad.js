export const id = 86;
export const ids = [86];
export const modules = {
  38967: (UU, jU, eU) => {
    async function nU(UU) {
      const jU = await fetch(UU, {
        priority: "low"
      });
      if (!jU.ok) throw new Error(`Fetching ${UU} failed: HTTP ${jU.status}`);
      const eU = jU.body.getReader();
      for (; !(await eU.read()).done;);
    }
    eU.d(jU, {
      c: () => nU
    })
  },
  44210: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      prefetchWasmClient: () => XU,
      probeWebgl2AheadOfJoin: () => JU.Z,
      startJoinLoad: () => LU,
      startLoadAheadOfJoin: () => cU
    });
    var nU = eU(3467),
      FU = eU(44256),
      OU = eU(44233),
      pU = eU(44215),
      KU = eU(1686),
      TU = eU(41807),
      wU = (eU(41928), eU(44224)),
      qU = eU(42228),
      uU = eU(38967),
      AU = eU(3220),
      lU = eU(3108),
      JU = eU(41801),
      WU = eU(44247),
      aU = eU(41764);
    const zU = "[bloxd-wasm-client]";
    let fU = null,
      tU = null,
      HU = null,
      DU = null,
      RU = null;

    function LU() {
      return DU ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const UU = await (0, JU.Y)();
        if (null === UU) return;
        if ((0, TU.G)(UU)) return (0, JU.bb)("none"), void SU("none");
        (0, JU.bb)(UU.backend);
        const jU = await UU.load();
        SU(jU.name);
        const eU = "unloaded" === (0, nU.A)();
        if (eU && (0, JU.w)(), !await (0, WU.b)(jU)) return void console.warn(`${zU} the join's early wasm load failed: the boot loads the client itself`);
        if (!eU) return;
        const OU = (0, FU.m)(jU.name);
        void 0 !== OU ? (0, KU.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(OU.ms)
        }, {
          path: OU.path,
          build: jU.name
        }) : console.warn(`${zU} the join's wasm load left no record of how it compiled ${jU.name}`)
      })().catch((UU => {
        console.warn(`${zU} the join's early wasm load did not start: the boot loads the client itself`, UU)
      })), DU
    }

    function SU(UU) {
      null !== RU && (0, KU.logClientMeasurement)("wasm_compile_ahead", {
        hit: RU.name === UU ? 1 : 0
      }, {
        guessed: RU.name,
        loaded: UU,
        basis: RU.first ? "first" : "recorded"
      })
    }

    function cU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === HU) {
        var jU;
        const eU = performance.now();
        (0, qU.e)({
          step: "start"
        });
        const nU = null !== (jU = UU.joinStarted) && void 0 !== jU ? jU : () => !1;
        HU = Promise.all([XU(UU), NU(nU)]).then((UU => {
          let [jU, nU] = UU;
          (0, qU.e)({
            step: "finish",
            compile: nU,
            files: jU,
            ahead: (0, FU.l)(),
            tookMs: performance.now() - eU
          })
        }))
      }
      return HU
    }

    function NU(UU) {
      return tU ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, AU.k)()) return "ios_low_memory";
        const jU = !(0, JU.k)(),
          eU = await (0, JU.s)();
        return null === eU ? "no_build" : UU() ? "join_first" : "unloaded" !== (0, nU.A)() ? "load_started" : (RU = {
          name: eU.name,
          first: jU
        }, await (0, FU.f)([eU, pU.g], "low"), eU.name)
      })().catch((UU => (console.warn(`${zU} the compile ahead of the join did not start: the join loads the client itself`, UU), "failed"))), tU
    }

    function XU() {
      let {
        joinStarted: UU = () => !1,
        language: jU = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return fU ??= async function(UU, jU) {
        const eU = await async function(UU) {
          if (UU()) return "join_first";
          let jU;
          try {
            var eU;
            const UU = await fetch((0, lU.h)("static/js/a7xjci.wasmJoinFiles.json"), {
              ...lU.e,
              priority: "low"
            });
            if (UU.ok && /\bno-store\b/.test(null !== (eU = UU.headers.get("Cache-Control")) && void 0 !== eU ? eU : "")) return "no_store";
            jU = await (0, lU.j)(UU)
          } catch (FU) {
            return console.warn(`${zU} the join's chunk list did not load: the join downloads its chunks itself`, FU), UU() ? "join_first" : "list_failed"
          }
          if (UU()) return "join_first";
          const nU = document.createElement("link").relList.supports("prefetch");
          for (const OU of jU) {
            const UU = (0, lU.h)(OU);
            nU ? oU(UU) : (0, uU.c)(UU).catch((jU => {
              console.warn(`${zU} prefetching ${UU} failed`, jU)
            }))
          }
          return "done"
        }(UU);
        if ("done" !== eU && "list_failed" !== eU) return eU;
        const nU = [(0, uU.c)((0, aU.e)())];
        (0, aU.d)(jU) && nU.push((0, uU.c)((0, aU.f)()));
        "undefined" !== typeof WebAssembly && ((0, wU.g)(), nU.push((0, OU.h)(pU.d)));
        return await Promise.all(nU), eU
      }(UU, jU).catch((UU => (console.warn(`${zU} the prefetch failed: the join downloads the client itself`, UU), "failed"))), fU
    }

    function oU(UU) {
      const jU = document.createElement("link");
      jU.rel = "prefetch", jU.href = UU, UU.endsWith(".js") && (jU.crossOrigin = "anonymous"), document.head.appendChild(jU)
    }
  },
  42228: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => FU
    });
    var nU = eU(1686);

    function FU(UU) {
      const jU = Math.round(performance.now());
      if ("finish" === UU.step) {
        const {
          tookMs: eU,
          ...FU
        } = UU;
        (0, nU.logClientMeasurement)("wasm_load_ahead", {
          ms: jU,
          took: Math.round(eU)
        }, FU)
      } else(0, nU.logClientMeasurement)("wasm_load_ahead", {
        ms: jU
      }, UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);