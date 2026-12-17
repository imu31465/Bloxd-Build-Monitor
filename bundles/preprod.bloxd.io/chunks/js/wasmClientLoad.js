export const id = 86;
export const ids = [86];
export const modules = {
  38563: (OO, DO, MO) => {
    async function TO(OO) {
      const DO = await fetch(OO, {
        priority: "low"
      });
      if (!DO.ok) throw new Error(`Fetching ${OO} failed: HTTP ${DO.status}`);
      const MO = DO.body.getReader();
      for (; !(await MO.read()).done;);
    }
    MO.d(DO, {
      d: () => TO
    })
  },
  43859: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      prefetchWasmClient: () => jO,
      probeWebgl2AheadOfJoin: () => EO.K,
      startJoinLoad: () => UO,
      startLoadAheadOfJoin: () => AO
    });
    var TO = MO(3330),
      SO = MO(43905),
      HO = MO(43887),
      IO = MO(43866),
      uO = MO(1627),
      kO = MO(41373),
      aO = (MO(41500), MO(43880)),
      QO = MO(41826),
      LO = MO(38563),
      gO = MO(3099),
      zO = MO(2985),
      EO = MO(41369),
      PO = MO(43900),
      xO = MO(41329);
    const XO = "[bloxd-wasm-client]";
    let pO = null,
      wO = null,
      CO = null,
      ZO = null,
      KO = null;

    function UO() {
      return ZO ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const OO = await (0, EO.J)();
        if (null === OO) return;
        if ((0, kO.F)(OO)) return (0, EO.O)("none"), void sO("none");
        (0, EO.O)(OO.backend);
        const DO = await OO.load();
        sO(DO.name);
        const MO = "unloaded" === (0, TO.w)();
        if (MO && (0, EO.m)(), !await (0, PO.c)(DO)) return void console.warn(`${XO} the join's early wasm load failed: the boot loads the client itself`);
        if (!MO) return;
        const HO = (0, SO.n)(DO.name);
        void 0 !== HO ? (0, uO.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(HO.ms)
        }, {
          path: HO.path,
          build: DO.name
        }) : console.warn(`${XO} the join's wasm load left no record of how it compiled ${DO.name}`)
      })().catch((OO => {
        console.warn(`${XO} the join's early wasm load did not start: the boot loads the client itself`, OO)
      })), ZO
    }

    function sO(OO) {
      null !== KO && (0, uO.logClientMeasurement)("wasm_compile_ahead", {
        hit: KO.name === OO ? 1 : 0
      }, {
        guessed: KO.name,
        loaded: OO,
        basis: KO.first ? "first" : "recorded"
      })
    }

    function AO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === CO) {
        var DO;
        const MO = performance.now();
        (0, QO.e)({
          step: "start"
        });
        const TO = null !== (DO = OO.joinStarted) && void 0 !== DO ? DO : () => !1;
        CO = Promise.all([jO(OO), RO(TO)]).then((OO => {
          let [DO, TO] = OO;
          (0, QO.e)({
            step: "finish",
            compile: TO,
            files: DO,
            ahead: (0, SO.l)(),
            tookMs: performance.now() - MO
          })
        }))
      }
      return CO
    }

    function RO(OO) {
      return wO ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, gO.k)()) return "ios_low_memory";
        const DO = !(0, EO.f)(),
          MO = await (0, EO.h)();
        return null === MO ? "no_build" : OO() ? "join_first" : "unloaded" !== (0, TO.w)() ? "load_started" : (KO = {
          name: MO.name,
          first: DO
        }, await (0, SO.g)([MO, IO.g], "low"), MO.name)
      })().catch((OO => (console.warn(`${XO} the compile ahead of the join did not start: the join loads the client itself`, OO), "failed"))), wO
    }

    function jO() {
      let {
        joinStarted: OO = () => !1,
        language: DO = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return pO ??= async function(OO, DO) {
        const MO = await async function(OO) {
          if (OO()) return "join_first";
          let DO;
          try {
            var MO;
            const OO = await fetch((0, zO.e)("static/js/kq0h7.wasmJoinFiles.json"), {
              ...zO.b,
              priority: "low"
            });
            if (OO.ok && /\bno-store\b/.test(null !== (MO = OO.headers.get("Cache-Control")) && void 0 !== MO ? MO : "")) return "no_store";
            DO = await (0, zO.g)(OO)
          } catch (SO) {
            return console.warn(`${XO} the join's chunk list did not load: the join downloads its chunks itself`, SO), OO() ? "join_first" : "list_failed"
          }
          if (OO()) return "join_first";
          const TO = document.createElement("link").relList.supports("prefetch");
          for (const HO of DO) {
            const OO = (0, zO.e)(HO);
            TO ? eO(OO) : (0, LO.d)(OO).catch((DO => {
              console.warn(`${XO} prefetching ${OO} failed`, DO)
            }))
          }
          return "done"
        }(OO);
        if ("done" !== MO && "list_failed" !== MO) return MO;
        const TO = [(0, LO.d)((0, xO.c)())];
        (0, xO.b)(DO) && TO.push((0, LO.d)((0, xO.d)()));
        "undefined" !== typeof WebAssembly && ((0, aO.e)(), TO.push((0, HO.i)(IO.c)));
        return await Promise.all(TO), MO
      }(OO, DO).catch((OO => (console.warn(`${XO} the prefetch failed: the join downloads the client itself`, OO), "failed"))), pO
    }

    function eO(OO) {
      const DO = document.createElement("link");
      DO.rel = "prefetch", DO.href = OO, OO.endsWith(".js") && (DO.crossOrigin = "anonymous"), document.head.appendChild(DO)
    }
  },
  41826: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    var TO = MO(1627);

    function SO(OO) {
      const DO = Math.round(performance.now());
      if ("finish" === OO.step) {
        const {
          tookMs: MO,
          ...SO
        } = OO;
        (0, TO.logClientMeasurement)("wasm_load_ahead", {
          ms: DO,
          took: Math.round(MO)
        }, SO)
      } else(0, TO.logClientMeasurement)("wasm_load_ahead", {
        ms: DO
      }, OO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);