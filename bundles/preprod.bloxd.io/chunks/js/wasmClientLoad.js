export const id = 86;
export const ids = [86];
export const modules = {
  38436: (II, JI, iI) => {
    async function pI(II) {
      const JI = await fetch(II, {
        priority: "low"
      });
      if (!JI.ok) throw new Error(`Fetching ${II} failed: HTTP ${JI.status}`);
      const iI = JI.body.getReader();
      for (; !(await iI.read()).done;);
    }
    iI.d(JI, {
      e: () => pI
    })
  },
  44265: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      prefetchWasmClient: () => FI,
      probeWebgl2AheadOfJoin: () => PI.M,
      startJoinLoad: () => yI,
      startLoadAheadOfJoin: () => nI
    });
    var pI = iI(3453),
      rI = iI(44328),
      mI = iI(44300),
      EI = iI(44274),
      gI = iI(1696),
      wI = iI(41789),
      MI = (iI(41903), iI(44291)),
      uI = iI(42225),
      xI = iI(38436),
      kI = iI(3182),
      eI = iI(3068),
      PI = iI(41784),
      DI = iI(44320),
      LI = iI(41748);
    const XI = "[bloxd-wasm-client]";
    let HI = null,
      qI = null,
      hI = null,
      ZI = null,
      KI = null;

    function yI() {
      return ZI ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const II = await (0, PI.I)();
        if (null === II) return;
        if ((0, wI.s)(II)) return (0, PI.Q)("none"), void cI("none");
        (0, PI.Q)(II.backend);
        const JI = await II.load();
        cI(JI.name);
        const iI = "unloaded" === (0, pI.A)();
        if (iI && (0, PI.o)(), !await (0, DI.b)(JI)) return void console.warn(`${XI} the join's early wasm load failed: the boot loads the client itself`);
        if (!iI) return;
        const mI = (0, rI.o)(JI.name);
        void 0 !== mI ? (0, gI.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(mI.ms)
        }, {
          path: mI.path,
          build: JI.name
        }) : console.warn(`${XI} the join's wasm load left no record of how it compiled ${JI.name}`)
      })().catch((II => {
        console.warn(`${XI} the join's early wasm load did not start: the boot loads the client itself`, II)
      })), ZI
    }

    function cI(II) {
      null !== KI && (0, gI.logClientMeasurement)("wasm_compile_ahead", {
        hit: KI.name === II ? 1 : 0
      }, {
        guessed: KI.name,
        loaded: II,
        basis: KI.first ? "first" : "recorded"
      })
    }

    function nI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === hI) {
        var JI;
        const iI = performance.now();
        (0, uI.b)({
          step: "start"
        });
        const pI = null !== (JI = II.joinStarted) && void 0 !== JI ? JI : () => !1;
        hI = Promise.all([FI(II), CI(pI)]).then((II => {
          let [JI, pI] = II;
          (0, uI.b)({
            step: "finish",
            compile: pI,
            files: JI,
            ahead: (0, rI.l)(),
            tookMs: performance.now() - iI
          })
        }))
      }
      return hI
    }

    function CI(II) {
      return qI ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, kI.f)()) return "ios_low_memory";
        const JI = !(0, PI.f)(),
          iI = await (0, PI.l)();
        return null === iI ? "no_build" : II() ? "join_first" : "unloaded" !== (0, pI.A)() ? "load_started" : (KI = {
          name: iI.name,
          first: JI
        }, await (0, rI.f)([iI, EI.h], "low"), iI.name)
      })().catch((II => (console.warn(`${XI} the compile ahead of the join did not start: the join loads the client itself`, II), "failed"))), qI
    }

    function FI() {
      let {
        joinStarted: II = () => !1,
        language: JI = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return HI ??= async function(II, JI) {
        const iI = await async function(II) {
          if (II()) return "join_first";
          let JI;
          try {
            var iI;
            const II = await fetch((0, eI.e)("static/js/kqlyxh.wasmJoinFiles.json"), {
              ...eI.b,
              priority: "low"
            });
            if (II.ok && /\bno-store\b/.test(null !== (iI = II.headers.get("Cache-Control")) && void 0 !== iI ? iI : "")) return "no_store";
            JI = await (0, eI.h)(II)
          } catch (rI) {
            return console.warn(`${XI} the join's chunk list did not load: the join downloads its chunks itself`, rI), II() ? "join_first" : "list_failed"
          }
          if (II()) return "join_first";
          const pI = document.createElement("link").relList.supports("prefetch");
          for (const mI of JI) {
            const II = (0, eI.e)(mI);
            pI ? NI(II) : (0, xI.e)(II).catch((JI => {
              console.warn(`${XI} prefetching ${II} failed`, JI)
            }))
          }
          return "done"
        }(II);
        if ("done" !== iI && "list_failed" !== iI) return iI;
        const pI = [(0, xI.e)((0, LI.h)())];
        (0, LI.d)(JI) && pI.push((0, xI.e)((0, LI.j)()));
        "undefined" !== typeof WebAssembly && ((0, MI.c)(), pI.push((0, mI.j)(EI.e)));
        return await Promise.all(pI), iI
      }(II, JI).catch((II => (console.warn(`${XI} the prefetch failed: the join downloads the client itself`, II), "failed"))), HI
    }

    function NI(II) {
      const JI = document.createElement("link");
      JI.rel = "prefetch", JI.href = II, II.endsWith(".js") && (JI.crossOrigin = "anonymous"), document.head.appendChild(JI)
    }
  },
  42225: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI
    });
    var pI = iI(1696);

    function rI(II) {
      const JI = Math.round(performance.now());
      if ("finish" === II.step) {
        const {
          tookMs: iI,
          ...rI
        } = II;
        (0, pI.logClientMeasurement)("wasm_load_ahead", {
          ms: JI,
          took: Math.round(iI)
        }, rI)
      } else(0, pI.logClientMeasurement)("wasm_load_ahead", {
        ms: JI
      }, II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);