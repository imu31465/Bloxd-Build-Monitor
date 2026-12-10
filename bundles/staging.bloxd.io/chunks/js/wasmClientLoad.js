export const id = 80;
export const ids = [80];
export const modules = {
  40363: (NN, nN, eN) => {
    async function tN(NN) {
      const nN = await fetch(NN, {
        priority: "low"
      });
      if (!nN.ok) throw new Error(`Fetching ${NN} failed: HTTP ${nN.status}`);
      const eN = nN.body.getReader();
      for (; !(await eN.read()).done;);
    }
    eN.d(nN, {
      d: () => tN
    })
  },
  45411: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      prefetchWasmClient: () => wN,
      probeWebgl2AheadOfJoin: () => rN.J,
      startJoinLoad: () => YN,
      startLoadAheadOfJoin: () => JN
    });
    var tN = eN(3143),
      ON = eN(39685),
      VN = eN(45415),
      uN = eN(1546),
      KN = eN(39927),
      HN = (eN(40041), eN(40363)),
      FN = eN(2895),
      fN = eN(2779),
      rN = eN(39922),
      dN = eN(45429),
      LN = eN(39894);
    const BN = "[bloxd-wasm-client]";
    let jN = null,
      TN = null,
      hN = null,
      RN = null,
      XN = null;

    function YN() {
      return RN ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const NN = await (0, rN.I)();
        if (null === NN) return;
        if ((0, KN.l)(NN)) return (0, rN.L)("none"), void gN("none");
        (0, rN.L)(NN.backend);
        const nN = await NN.load();
        gN(nN.name);
        const eN = "unloaded" === (0, tN.t)();
        if (eN && (0, rN.k)(), !await (0, dN.e)(nN)) return void console.warn(`${BN} the join's early wasm load failed: the boot loads the client itself`);
        if (!eN) return;
        const VN = (0, ON.h)(nN.name);
        void 0 !== VN ? (0, uN.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(VN.ms)
        }, {
          path: VN.path,
          build: nN.name
        }) : console.warn(`${BN} the join's wasm load left no record of how it compiled ${nN.name}`)
      })().catch((NN => {
        console.warn(`${BN} the join's early wasm load did not start: the boot loads the client itself`, NN)
      })), RN
    }

    function gN(NN) {
      null !== XN && (0, uN.logClientMeasurement)("wasm_compile_ahead", {
        hit: XN === NN ? 1 : 0
      }, {
        guessed: XN,
        loaded: NN
      })
    }

    function JN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === hN) {
        var nN;
        const eN = null !== (nN = NN.joinStarted) && void 0 !== nN ? nN : () => !1;
        hN = Promise.all([wN(NN), iN(eN)]).then((() => {}))
      }
      return hN
    }

    function iN(NN) {
      return TN ??= (async () => {
        if ("undefined" === typeof WebAssembly || (0, FN.d)()) return;
        const nN = await (0, rN.g)();
        null === nN || NN() || "unloaded" !== (0, tN.t)() || (XN = nN.name, await (0, ON.c)([nN, VN.e], "low"))
      })().catch((NN => {
        console.warn(`${BN} the compile ahead of the join did not start: the join loads the client itself`, NN)
      })), TN
    }

    function wN() {
      let {
        joinStarted: NN = () => !1,
        language: nN = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return jN ??= async function(NN, nN) {
        if (!await async function(NN) {
            if (NN()) return !1;
            let nN;
            try {
              var eN;
              const NN = await fetch((0, fN.g)("static/js/hvkwon.wasmJoinFiles.json"), {
                ...fN.c,
                priority: "low"
              });
              if (NN.ok && /\bno-store\b/.test(null !== (eN = NN.headers.get("Cache-Control")) && void 0 !== eN ? eN : "")) return !1;
              nN = await (0, fN.k)(NN)
            } catch (ON) {
              return console.warn(`${BN} the join's chunk list did not load: the join downloads its chunks itself`, ON), !NN()
            }
            if (NN()) return !1;
            const tN = document.createElement("link").relList.supports("prefetch");
            for (const VN of nN) {
              const NN = (0, fN.g)(VN);
              tN ? ZN(NN) : (0, HN.d)(NN).catch((nN => {
                console.warn(`${BN} prefetching ${NN} failed`, nN)
              }))
            }
            return !0
          }(NN)) return;
        const eN = [(0, HN.d)((0, LN.f)())];
        (0, LN.b)(nN) && eN.push((0, HN.d)((0, LN.j)()));
        await Promise.all(eN)
      }(NN, nN).catch((NN => {
        console.warn(`${BN} the prefetch failed: the join downloads the client itself`, NN)
      })), jN
    }

    function ZN(NN) {
      const nN = document.createElement("link");
      nN.rel = "prefetch", nN.href = NN, NN.endsWith(".js") && (nN.crossOrigin = "anonymous"), document.head.appendChild(nN)
    }
  },
  45433: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN
    });
    var tN = eN(39662),
      ON = eN(2895);

    function VN() {
      (0, ON.d)() && (0, tN.k)()
    }
  },
  45429: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN,
      i: () => fN
    });
    var tN = eN(39685),
      ON = eN(45415),
      VN = eN(6327),
      uN = eN(997),
      KN = eN(39967),
      HN = eN(45433);
    async function FN(NN, nN) {
      return await Promise.all([(0, VN.h)(void 0, !0), (0, uN.o)()]), (0, HN.b)(), (0, tN.j)(NN, ON.e, {
        ...nN,
        memoryMaximumBytes: (0, KN.m)()
      })
    }
    async function fN() {
      return await (0, VN.h)(void 0, !0), (0, tN.l)((0, KN.m)())
    }
  },
  45424: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/bloxd_wasm_models_bg.305483d82c834c869c2c.wasm"
  },
  45419: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/bloxd_wasm_workers_bg.8d33157de0e83fef31cd.wasm"
  },
  45415: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      e: () => tN
    });
    const tN = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new eN.U(eN(45419))
      }
    };
    const ON = {
      name: "bloxd_wasm_models",
      url: function() {
        return new eN.U(eN(45424))
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);