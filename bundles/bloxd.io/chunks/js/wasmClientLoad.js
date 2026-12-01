export const id = 75;
export const ids = [75];
export const modules = {
  38898: (ee, Me, Pe) => {
    async function Be(ee) {
      const Me = await fetch(ee, {
        priority: "low"
      });
      if (!Me.ok) throw new Error(`Fetching ${ee} failed: HTTP ${Me.status}`);
      const Pe = Me.body.getReader();
      for (; !(await Pe.read()).done;);
    }
    Pe.d(Me, {
      d: () => Be
    })
  },
  43647: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      prefetchWasmClient: () => De,
      probeWebgl2AheadOfJoin: () => Ue.M,
      startJoinLoad: () => Ze,
      startLoadAheadOfJoin: () => re
    });
    var Be = Pe(2610),
      fe = Pe(38390),
      Ee = Pe(43655),
      Ne = Pe(1478),
      Qe = Pe(38573),
      Fe = (Pe(38680), Pe(38898)),
      ge = Pe(2533),
      Ue = Pe(38569),
      Ke = Pe(43675),
      ke = Pe(38550);
    const ie = "[bloxd-wasm-client]";
    let de = null,
      me = null,
      Oe = null,
      Re = null,
      ue = null;

    function Ze() {
      return Re ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const ee = await (0, Ue.K)();
        if (null === ee) return;
        if ((0, Qe.p)(ee)) return (0, Ue.Q)("none"), void Se("none");
        (0, Ue.Q)(ee.backend);
        const Me = await ee.load();
        Se(Me.name);
        const Pe = "unloaded" === (0, Be.z)();
        if (Pe && (0, Ue.m)(), !await (0, Ke.e)(Me)) return void console.warn(`${ie} the join's early wasm load failed: the boot loads the client itself`);
        if (!Pe) return;
        const Ee = (0, fe.l)(Me.name);
        void 0 !== Ee ? (0, Ne.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(Ee.ms)
        }, {
          path: Ee.path,
          build: Me.name
        }) : console.warn(`${ie} the join's wasm load left no record of how it compiled ${Me.name}`)
      })().catch((ee => {
        console.warn(`${ie} the join's early wasm load did not start: the boot loads the client itself`, ee)
      })), Re
    }

    function Se(ee) {
      null !== ue && (0, Ne.logClientMeasurement)("wasm_compile_ahead", {
        hit: ue === ee ? 1 : 0
      }, {
        guessed: ue,
        loaded: ee
      })
    }

    function re() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === Oe) {
        var Me;
        const Pe = null !== (Me = ee.joinStarted) && void 0 !== Me ? Me : () => !1;
        Oe = Promise.all([De(ee), Ie(Pe)]).then((() => {}))
      }
      return Oe
    }

    function Ie(ee) {
      return me ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const Me = await (0, Ue.h)();
        null === Me || ee() || "unloaded" !== (0, Be.z)() || (ue = Me.name, await (0, fe.b)([Me, Ee.f], "low"))
      })().catch((ee => {
        console.warn(`${ie} the compile ahead of the join did not start: the join loads the client itself`, ee)
      })), me
    }

    function De() {
      let {
        joinStarted: ee = () => !1,
        language: Me = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return de ??= async function(ee, Me) {
        if (!await async function(ee) {
            if (ee()) return !1;
            let Me;
            try {
              var Pe;
              const ee = await fetch((0, ge.d)("static/js/1zrnn8.wasmJoinFiles.json"), {
                ...ge.c,
                priority: "low"
              });
              if (ee.ok && /\bno-store\b/.test(null !== (Pe = ee.headers.get("Cache-Control")) && void 0 !== Pe ? Pe : "")) return !1;
              Me = await (0, ge.e)(ee)
            } catch (fe) {
              return console.warn(`${ie} the join's chunk list did not load: the join downloads its chunks itself`, fe), !ee()
            }
            if (ee()) return !1;
            const Be = document.createElement("link").relList.supports("prefetch");
            for (const Ee of Me) {
              const ee = (0, ge.d)(Ee);
              Be ? be(ee) : (0, Fe.d)(ee).catch((Me => {
                console.warn(`${ie} prefetching ${ee} failed`, Me)
              }))
            }
            return !0
          }(ee)) return;
        const Pe = [(0, Fe.d)((0, ke.f)())];
        (0, ke.d)(Me) && Pe.push((0, Fe.d)((0, ke.j)()));
        await Promise.all(Pe)
      }(ee, Me).catch((ee => {
        console.warn(`${ie} the prefetch failed: the join downloads the client itself`, ee)
      })), de
    }

    function be(ee) {
      const Me = document.createElement("link");
      Me.rel = "prefetch", Me.href = ee, ee.endsWith(".js") && (Me.crossOrigin = "anonymous"), document.head.appendChild(Me)
    }
  },
  43675: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe,
      i: () => ge
    });
    var Be = Pe(38390),
      fe = Pe(43655),
      Ee = Pe(5351),
      Ne = Pe(322),
      Qe = Pe(38601);
    async function Fe(ee, Me) {
      return await Promise.all([(0, Ee.i)(void 0, !0), (0, Ne.l)()]), (0, Be.n)(ee, fe.f, {
        ...Me,
        memoryMaximumBytes: (0, Qe.l)()
      })
    }
    async function ge() {
      return await (0, Ee.i)(void 0, !0), (0, Be.o)((0, Qe.l)())
    }
  },
  43666: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/bloxd_wasm_models_bg.8a53a6d92ac43cc84105.wasm"
  },
  43661: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/bloxd_wasm_workers_bg.77afda5db9c6e0c90ab6.wasm"
  },
  43655: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => fe,
      f: () => Be
    });
    const Be = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new Pe.U(Pe(43661))
      }
    };
    const fe = {
      name: "bloxd_wasm_models",
      url: function() {
        return new Pe.U(Pe(43666))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);