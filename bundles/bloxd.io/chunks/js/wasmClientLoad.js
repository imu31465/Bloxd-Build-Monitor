export const id = 80;
export const ids = [80];
export const modules = {
  40048: (PP, JP, RP) => {
    async function AP(PP) {
      const JP = await fetch(PP, {
        priority: "low"
      });
      if (!JP.ok) throw new Error(`Fetching ${PP} failed: HTTP ${JP.status}`);
      const RP = JP.body.getReader();
      for (; !(await RP.read()).done;);
    }
    RP.d(JP, {
      c: () => AP
    })
  },
  45198: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      prefetchWasmClient: () => hP,
      probeWebgl2AheadOfJoin: () => gP.U,
      startJoinLoad: () => ZP,
      startLoadAheadOfJoin: () => DP
    });
    var AP = RP(3038),
      fP = RP(39445),
      sP = RP(45207),
      SP = RP(1556),
      GP = RP(39660),
      lP = (RP(39753), RP(40048)),
      wP = RP(4495),
      IP = RP(2776),
      gP = RP(39651),
      jP = RP(45222),
      vP = RP(39624);
    const yP = "[bloxd-wasm-client]";
    let zP = null,
      pP = null,
      xP = null,
      LP = null,
      HP = null;

    function ZP() {
      return LP ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const PP = await (0, gP.Q)();
        if (null === PP) return;
        if ((0, GP.l)(PP)) return (0, gP.Y)("none"), void nP("none");
        (0, gP.Y)(PP.backend);
        const JP = await PP.load();
        nP(JP.name);
        const RP = "unloaded" === (0, AP.B)();
        if (RP && (0, gP.o)(), !await (0, jP.e)(JP)) return void console.warn(`${yP} the join's early wasm load failed: the boot loads the client itself`);
        if (!RP) return;
        const sP = (0, fP.j)(JP.name);
        void 0 !== sP ? (0, SP.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(sP.ms)
        }, {
          path: sP.path,
          build: JP.name
        }) : console.warn(`${yP} the join's wasm load left no record of how it compiled ${JP.name}`)
      })().catch((PP => {
        console.warn(`${yP} the join's early wasm load did not start: the boot loads the client itself`, PP)
      })), LP
    }

    function nP(PP) {
      null !== HP && (0, SP.logClientMeasurement)("wasm_compile_ahead", {
        hit: HP === PP ? 1 : 0
      }, {
        guessed: HP,
        loaded: PP
      })
    }

    function DP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === xP) {
        var JP;
        const RP = null !== (JP = PP.joinStarted) && void 0 !== JP ? JP : () => !1;
        xP = Promise.all([hP(PP), TP(RP)]).then((() => {}))
      }
      return xP
    }

    function TP(PP) {
      return pP ??= (async () => {
        if ("undefined" === typeof WebAssembly || (0, wP.d)()) return;
        const JP = await (0, gP.i)();
        null === JP || PP() || "unloaded" !== (0, AP.B)() || (HP = JP.name, await (0, fP.b)([JP, sP.g], "low"))
      })().catch((PP => {
        console.warn(`${yP} the compile ahead of the join did not start: the join loads the client itself`, PP)
      })), pP
    }

    function hP() {
      let {
        joinStarted: PP = () => !1,
        language: JP = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return zP ??= async function(PP, JP) {
        if (!await async function(PP) {
            if (PP()) return !1;
            let JP;
            try {
              var RP;
              const PP = await fetch((0, IP.f)("static/js/i61msn.wasmJoinFiles.json"), {
                ...IP.b,
                priority: "low"
              });
              if (PP.ok && /\bno-store\b/.test(null !== (RP = PP.headers.get("Cache-Control")) && void 0 !== RP ? RP : "")) return !1;
              JP = await (0, IP.j)(PP)
            } catch (fP) {
              return console.warn(`${yP} the join's chunk list did not load: the join downloads its chunks itself`, fP), !PP()
            }
            if (PP()) return !1;
            const AP = document.createElement("link").relList.supports("prefetch");
            for (const sP of JP) {
              const PP = (0, IP.f)(sP);
              AP ? aP(PP) : (0, lP.c)(PP).catch((JP => {
                console.warn(`${yP} prefetching ${PP} failed`, JP)
              }))
            }
            return !0
          }(PP)) return;
        const RP = [(0, lP.c)((0, vP.e)())];
        (0, vP.d)(JP) && RP.push((0, lP.c)((0, vP.g)()));
        await Promise.all(RP)
      }(PP, JP).catch((PP => {
        console.warn(`${yP} the prefetch failed: the join downloads the client itself`, PP)
      })), zP
    }

    function aP(PP) {
      const JP = document.createElement("link");
      JP.rel = "prefetch", JP.href = PP, PP.endsWith(".js") && (JP.crossOrigin = "anonymous"), document.head.appendChild(JP)
    }
  },
  45226: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = RP(39427),
      fP = RP(4495);

    function sP() {
      (0, fP.d)() && (0, AP.l)()
    }
  },
  45222: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => wP,
      f: () => IP
    });
    var AP = RP(39445),
      fP = RP(45207),
      sP = RP(5993),
      SP = RP(1020),
      GP = RP(39691),
      lP = RP(45226);
    async function wP(PP, JP) {
      return await Promise.all([(0, sP.j)(void 0, !0), (0, SP.m)()]), (0, lP.e)(), (0, AP.l)(PP, fP.g, {
        ...JP,
        memoryMaximumBytes: (0, GP.l)()
      })
    }
    async function IP() {
      return await (0, sP.j)(void 0, !0), (0, AP.m)((0, GP.l)())
    }
  },
  45220: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/bloxd_wasm_models_bg.3cb758873c31b932d200.wasm"
  },
  45214: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/bloxd_wasm_workers_bg.43e55b79d3057763a48c.wasm"
  },
  45207: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP,
      g: () => AP
    });
    const AP = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new RP.U(RP(45214))
      }
    };
    const fP = {
      name: "bloxd_wasm_models",
      url: function() {
        return new RP.U(RP(45220))
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);