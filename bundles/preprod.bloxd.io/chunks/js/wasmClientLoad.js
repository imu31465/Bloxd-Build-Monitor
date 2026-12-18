export const id = 86;
export const ids = [86];
export const modules = {
  38513: (ee, Pe, Ne) => {
    async function Me(ee) {
      const Pe = await fetch(ee, {
        priority: "low"
      });
      if (!Pe.ok) throw new Error(`Fetching ${ee} failed: HTTP ${Pe.status}`);
      const Ne = Pe.body.getReader();
      for (; !(await Ne.read()).done;);
    }
    Ne.d(Pe, {
      e: () => Me
    })
  },
  43759: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      prefetchWasmClient: () => We,
      probeWebgl2AheadOfJoin: () => me.eb,
      startJoinLoad: () => Ze,
      startLoadAheadOfJoin: () => Ke
    });
    var Me = Ne(3393),
      qe = Ne(43820),
      ye = Ne(43797),
      Ye = Ne(43766),
      te = Ne(1670),
      le = Ne(41311),
      se = (Ne(41455), Ne(43788)),
      Qe = Ne(41782),
      xe = Ne(38513),
      Re = Ne(3152),
      Le = Ne(3065),
      me = Ne(41307),
      he = Ne(43815),
      ue = Ne(41282);
    const He = "[bloxd-wasm-client]";
    let Xe = null,
      de = null,
      Ve = null,
      Fe = null,
      Se = null;

    function Ze() {
      return Fe ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const ee = await (0, me.cb)();
        if (null === ee) return;
        if ((0, le.z)(ee)) return (0, me.gb)("none"), void je("none");
        (0, me.gb)(ee.backend);
        const Pe = await ee.load();
        je(Pe.name);
        const Ne = "unloaded" === (0, Me.w)();
        if (Ne && (0, me.v)(), !await (0, he.c)(Pe)) return void console.warn(`${He} the join's early wasm load failed: the boot loads the client itself`);
        if (!Ne) return;
        const ye = (0, qe.q)(Pe.name);
        void 0 !== ye ? (0, te.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(ye.ms)
        }, {
          path: ye.path,
          build: Pe.name
        }) : console.warn(`${He} the join's wasm load left no record of how it compiled ${Pe.name}`)
      })().catch((ee => {
        console.warn(`${He} the join's early wasm load did not start: the boot loads the client itself`, ee)
      })), Fe
    }

    function je(ee) {
      null !== Se && (0, te.logClientMeasurement)("wasm_compile_ahead", {
        hit: Se.name === ee ? 1 : 0
      }, {
        guessed: Se.name,
        loaded: ee,
        basis: Se.first ? "first" : "recorded"
      })
    }

    function Ke() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === Ve) {
        var Pe;
        const Ne = performance.now();
        (0, Qe.d)({
          step: "start"
        });
        const Me = null !== (Pe = ee.joinStarted) && void 0 !== Pe ? Pe : () => !1;
        Ve = Promise.all([We(ee), ze(Me)]).then((ee => {
          let [Pe, Me] = ee;
          (0, Qe.d)({
            step: "finish",
            compile: Me,
            files: Pe,
            ahead: (0, qe.m)(),
            tookMs: performance.now() - Ne
          })
        }))
      }
      return Ve
    }

    function ze(ee) {
      return de ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, Re.i)()) return "ios_low_memory";
        const Pe = !(0, me.k)(),
          Ne = await (0, me.s)();
        return null === Ne ? "no_build" : ee() ? "join_first" : "unloaded" !== (0, Me.w)() ? "load_started" : (Se = {
          name: Ne.name,
          first: Pe
        }, await (0, qe.g)([Ne, Ye.i], "low"), Ne.name)
      })().catch((ee => (console.warn(`${He} the compile ahead of the join did not start: the join loads the client itself`, ee), "failed"))), de
    }

    function We() {
      let {
        joinStarted: ee = () => !1,
        language: Pe = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Xe ??= async function(ee, Pe) {
        const Ne = await async function(ee) {
          if (ee()) return "join_first";
          let Pe;
          try {
            var Ne;
            const ee = await fetch((0, Le.d)("static/js/wnn0nb.wasmJoinFiles.json"), {
              ...Le.b,
              priority: "low"
            });
            if (ee.ok && /\bno-store\b/.test(null !== (Ne = ee.headers.get("Cache-Control")) && void 0 !== Ne ? Ne : "")) return "no_store";
            Pe = await (0, Le.h)(ee)
          } catch (qe) {
            return console.warn(`${He} the join's chunk list did not load: the join downloads its chunks itself`, qe), ee() ? "join_first" : "list_failed"
          }
          if (ee()) return "join_first";
          const Me = document.createElement("link").relList.supports("prefetch");
          for (const ye of Pe) {
            const ee = (0, Le.d)(ye);
            Me ? ke(ee) : (0, xe.e)(ee).catch((Pe => {
              console.warn(`${He} prefetching ${ee} failed`, Pe)
            }))
          }
          return "done"
        }(ee);
        if ("done" !== Ne && "list_failed" !== Ne) return Ne;
        const Me = [(0, xe.e)((0, ue.e)())];
        (0, ue.b)(Pe) && Me.push((0, xe.e)((0, ue.f)()));
        "undefined" !== typeof WebAssembly && ((0, se.f)(), Me.push((0, ye.i)(Ye.e)));
        return await Promise.all(Me), Ne
      }(ee, Pe).catch((ee => (console.warn(`${He} the prefetch failed: the join downloads the client itself`, ee), "failed"))), Xe
    }

    function ke(ee) {
      const Pe = document.createElement("link");
      Pe.rel = "prefetch", Pe.href = ee, ee.endsWith(".js") && (Pe.crossOrigin = "anonymous"), document.head.appendChild(Pe)
    }
  },
  41782: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe
    });
    var Me = Ne(1670);

    function qe(ee) {
      const Pe = Math.round(performance.now());
      if ("finish" === ee.step) {
        const {
          tookMs: Ne,
          ...qe
        } = ee;
        (0, Me.logClientMeasurement)("wasm_load_ahead", {
          ms: Pe,
          took: Math.round(Ne)
        }, qe)
      } else(0, Me.logClientMeasurement)("wasm_load_ahead", {
        ms: Pe
      }, ee)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);