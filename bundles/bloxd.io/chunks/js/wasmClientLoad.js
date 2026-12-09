export const id = 80;
export const ids = [80];
export const modules = {
  40028: (ee, Qe, je) => {
    async function le(ee) {
      const Qe = await fetch(ee, {
        priority: "low"
      });
      if (!Qe.ok) throw new Error(`Fetching ${ee} failed: HTTP ${Qe.status}`);
      const je = Qe.body.getReader();
      for (; !(await je.read()).done;);
    }
    je.d(Qe, {
      e: () => le
    })
  },
  45118: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      prefetchWasmClient: () => Ge,
      probeWebgl2AheadOfJoin: () => Ke.T,
      startJoinLoad: () => ce,
      startLoadAheadOfJoin: () => Se
    });
    var le = je(2999),
      Me = je(39373),
      ae = je(45124),
      Re = je(1539),
      ne = je(39589),
      Ye = (je(39704), je(40028)),
      re = je(4469),
      oe = je(2738),
      Ke = je(39583),
      ie = je(45141),
      Ae = je(39563);
    const we = "[bloxd-wasm-client]";
    let fe = null,
      Ne = null,
      Pe = null,
      me = null,
      pe = null;

    function ce() {
      return me ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const ee = await (0, Ke.R)();
        if (null === ee) return;
        if ((0, ne.m)(ee)) return (0, Ke.U)("none"), void ve("none");
        (0, Ke.U)(ee.backend);
        const Qe = await ee.load();
        ve(Qe.name);
        const je = "unloaded" === (0, le.B)();
        if (je && (0, Ke.p)(), !await (0, ie.e)(Qe)) return void console.warn(`${we} the join's early wasm load failed: the boot loads the client itself`);
        if (!je) return;
        const ae = (0, Me.f)(Qe.name);
        void 0 !== ae ? (0, Re.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(ae.ms)
        }, {
          path: ae.path,
          build: Qe.name
        }) : console.warn(`${we} the join's wasm load left no record of how it compiled ${Qe.name}`)
      })().catch((ee => {
        console.warn(`${we} the join's early wasm load did not start: the boot loads the client itself`, ee)
      })), me
    }

    function ve(ee) {
      null !== pe && (0, Re.logClientMeasurement)("wasm_compile_ahead", {
        hit: pe === ee ? 1 : 0
      }, {
        guessed: pe,
        loaded: ee
      })
    }

    function Se() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === Pe) {
        var Qe;
        const je = null !== (Qe = ee.joinStarted) && void 0 !== Qe ? Qe : () => !1;
        Pe = Promise.all([Ge(ee), he(je)]).then((() => {}))
      }
      return Pe
    }

    function he(ee) {
      return Ne ??= (async () => {
        if ("undefined" === typeof WebAssembly || (0, re.e)()) return;
        const Qe = await (0, Ke.h)();
        null === Qe || ee() || "unloaded" !== (0, le.B)() || (pe = Qe.name, await (0, Me.b)([Qe, ae.f], "low"))
      })().catch((ee => {
        console.warn(`${we} the compile ahead of the join did not start: the join loads the client itself`, ee)
      })), Ne
    }

    function Ge() {
      let {
        joinStarted: ee = () => !1,
        language: Qe = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return fe ??= async function(ee, Qe) {
        if (!await async function(ee) {
            if (ee()) return !1;
            let Qe;
            try {
              var je;
              const ee = await fetch((0, oe.g)("static/js/pj3onf.wasmJoinFiles.json"), {
                ...oe.e,
                priority: "low"
              });
              if (ee.ok && /\bno-store\b/.test(null !== (je = ee.headers.get("Cache-Control")) && void 0 !== je ? je : "")) return !1;
              Qe = await (0, oe.i)(ee)
            } catch (Me) {
              return console.warn(`${we} the join's chunk list did not load: the join downloads its chunks itself`, Me), !ee()
            }
            if (ee()) return !1;
            const le = document.createElement("link").relList.supports("prefetch");
            for (const ae of Qe) {
              const ee = (0, oe.g)(ae);
              le ? Fe(ee) : (0, Ye.e)(ee).catch((Qe => {
                console.warn(`${we} prefetching ${ee} failed`, Qe)
              }))
            }
            return !0
          }(ee)) return;
        const je = [(0, Ye.e)((0, Ae.g)())];
        (0, Ae.e)(Qe) && je.push((0, Ye.e)((0, Ae.k)()));
        await Promise.all(je)
      }(ee, Qe).catch((ee => {
        console.warn(`${we} the prefetch failed: the join downloads the client itself`, ee)
      })), fe
    }

    function Fe(ee) {
      const Qe = document.createElement("link");
      Qe.rel = "prefetch", Qe.href = ee, ee.endsWith(".js") && (Qe.crossOrigin = "anonymous"), document.head.appendChild(Qe)
    }
  },
  45147: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae
    });
    var le = je(39341),
      Me = je(4469);

    function ae() {
      (0, Me.e)() && (0, le.m)()
    }
  },
  45141: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => re,
      g: () => oe
    });
    var le = je(39373),
      Me = je(45124),
      ae = je(5958),
      Re = je(976),
      ne = je(39628),
      Ye = je(45147);
    async function re(ee, Qe) {
      return await Promise.all([(0, ae.i)(void 0, !0), (0, Re.o)()]), (0, Ye.c)(), (0, le.j)(ee, Me.f, {
        ...Qe,
        memoryMaximumBytes: (0, ne.f)()
      })
    }
    async function oe() {
      return await (0, ae.i)(void 0, !0), (0, le.l)((0, ne.f)())
    }
  },
  45138: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/bloxd_wasm_models_bg.262570bf121c6b2d397f.wasm"
  },
  45133: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/bloxd_wasm_workers_bg.10fdbec08d8c6aa27343.wasm"
  },
  45124: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      f: () => le
    });
    const le = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new je.U(je(45133))
      }
    };
    const Me = {
      name: "bloxd_wasm_models",
      url: function() {
        return new je.U(je(45138))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);