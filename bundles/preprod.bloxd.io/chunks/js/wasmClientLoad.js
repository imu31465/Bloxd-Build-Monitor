export const id = 78;
export const ids = [78];
export const modules = {
  39483: (II, RI, sI) => {
    async function WI(II) {
      const RI = await fetch(II, {
        priority: "low"
      });
      if (!RI.ok) throw new Error(`Fetching ${II} failed: HTTP ${RI.status}`);
      const sI = RI.body.getReader();
      for (; !(await sI.read()).done;);
    }
    sI.d(RI, {
      e: () => WI
    })
  },
  44282: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      prefetchWasmClient: () => HI,
      probeWebgl2AheadOfJoin: () => lI.W,
      startJoinLoad: () => kI,
      startLoadAheadOfJoin: () => xI
    });
    var WI = sI(2868),
      QI = sI(38924),
      TI = sI(44287),
      eI = sI(1611),
      gI = sI(39124),
      MI = (sI(39229), sI(39483)),
      OI = sI(2782),
      lI = sI(39115),
      AI = sI(44305),
      cI = sI(39086);
    const zI = "[bloxd-wasm-client]";
    let JI = null,
      qI = null,
      XI = null,
      wI = null,
      EI = null;

    function kI() {
      return wI ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const II = await (0, lI.V)();
        if (null === II) return;
        if ((0, gI.o)(II)) return (0, lI.Z)("none"), void bI("none");
        (0, lI.Z)(II.backend);
        const RI = await II.load();
        bI(RI.name);
        const sI = "unloaded" === (0, WI.s)();
        if (sI && (0, lI.p)(), !await (0, AI.e)(RI)) return void console.warn(`${zI} the join's early wasm load failed: the boot loads the client itself`);
        if (!sI) return;
        const TI = (0, QI.l)(RI.name);
        void 0 !== TI ? (0, eI.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(TI.ms)
        }, {
          path: TI.path,
          build: RI.name
        }) : console.warn(`${zI} the join's wasm load left no record of how it compiled ${RI.name}`)
      })().catch((II => {
        console.warn(`${zI} the join's early wasm load did not start: the boot loads the client itself`, II)
      })), wI
    }

    function bI(II) {
      null !== EI && (0, eI.logClientMeasurement)("wasm_compile_ahead", {
        hit: EI === II ? 1 : 0
      }, {
        guessed: EI,
        loaded: II
      })
    }

    function xI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === XI) {
        var RI;
        const sI = null !== (RI = II.joinStarted) && void 0 !== RI ? RI : () => !1;
        XI = Promise.all([HI(II), SI(sI)]).then((() => {}))
      }
      return XI
    }

    function SI(II) {
      return qI ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const RI = await (0, lI.j)();
        null === RI || II() || "unloaded" !== (0, WI.s)() || (EI = RI.name, await (0, QI.d)([RI, TI.g], "low"))
      })().catch((II => {
        console.warn(`${zI} the compile ahead of the join did not start: the join loads the client itself`, II)
      })), qI
    }

    function HI() {
      let {
        joinStarted: II = () => !1,
        language: RI = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JI ??= async function(II, RI) {
        if (!await async function(II) {
            if (II()) return !1;
            let RI;
            try {
              var sI;
              const II = await fetch((0, OI.g)("static/js/0vgmun.wasmJoinFiles.json"), {
                ...OI.c,
                priority: "low"
              });
              if (II.ok && /\bno-store\b/.test(null !== (sI = II.headers.get("Cache-Control")) && void 0 !== sI ? sI : "")) return !1;
              RI = await (0, OI.i)(II)
            } catch (QI) {
              return console.warn(`${zI} the join's chunk list did not load: the join downloads its chunks itself`, QI), !II()
            }
            if (II()) return !1;
            const WI = document.createElement("link").relList.supports("prefetch");
            for (const TI of RI) {
              const II = (0, OI.g)(TI);
              WI ? pI(II) : (0, MI.e)(II).catch((RI => {
                console.warn(`${zI} prefetching ${II} failed`, RI)
              }))
            }
            return !0
          }(II)) return;
        const sI = [(0, MI.e)((0, cI.f)())];
        (0, cI.d)(RI) && sI.push((0, MI.e)((0, cI.i)()));
        await Promise.all(sI)
      }(II, RI).catch((II => {
        console.warn(`${zI} the prefetch failed: the join downloads the client itself`, II)
      })), JI
    }

    function pI(II) {
      const RI = document.createElement("link");
      RI.rel = "prefetch", RI.href = II, II.endsWith(".js") && (RI.crossOrigin = "anonymous"), document.head.appendChild(RI)
    }
  },
  44305: (II, RI, sI) => {
    sI.d(RI, {
      e: () => MI,
      g: () => OI
    });
    var WI = sI(38924),
      QI = sI(44287),
      TI = sI(5847),
      eI = sI(389),
      gI = sI(39152);
    async function MI(II, RI) {
      return await Promise.all([(0, TI.g)(void 0, !0), (0, eI.o)()]), (0, WI.o)(II, QI.g, {
        ...RI,
        memoryMaximumBytes: (0, gI.q)()
      })
    }
    async function OI() {
      return await (0, TI.g)(void 0, !0), (0, WI.q)((0, gI.q)())
    }
  },
  44303: (II, RI, sI) => {
    II.exports = sI.p + "static/media/bloxd_wasm_models_bg.674ce96629a770cd76e5.wasm"
  },
  44295: (II, RI, sI) => {
    II.exports = sI.p + "static/media/bloxd_wasm_workers_bg.b1c3d2b81f02d08fa4da.wasm"
  },
  44287: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI,
      g: () => WI
    });
    const WI = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new sI.U(sI(44295))
      }
    };
    const QI = {
      name: "bloxd_wasm_models",
      url: function() {
        return new sI.U(sI(44303))
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);