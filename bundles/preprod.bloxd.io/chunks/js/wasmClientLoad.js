export const id = 72;
export const ids = [72];
export const modules = {
  38525: (CC, DC, lC) => {
    async function oC(CC) {
      const DC = await fetch(CC, {
        priority: "low"
      });
      if (!DC.ok) throw new Error(`Fetching ${CC} failed: HTTP ${DC.status}`);
      const lC = DC.body.getReader();
      for (; !(await lC.read()).done;);
    }
    lC.d(DC, {
      d: () => oC
    })
  },
  43183: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      prefetchWasmClient: () => wC,
      probeWebgl2AheadOfJoin: () => bC.O,
      startJoinLoad: () => RC,
      startLoadAheadOfJoin: () => xC
    });
    var oC = lC(2567),
      aC = lC(38019),
      PC = lC(43191),
      AC = lC(1458),
      KC = lC(38188),
      LC = (lC(38291), lC(38525)),
      vC = lC(2475),
      bC = lC(38179),
      cC = lC(43202),
      hC = lC(38156);
    const kC = "[bloxd-wasm-client]";
    let QC = null,
      rC = null,
      yC = null,
      iC = null,
      XC = null;

    function RC() {
      return iC ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const CC = await (0, bC.L)();
        if (null === CC) return;
        if ((0, KC.u)(CC)) return (0, bC.Q)("none"), void EC("none");
        (0, bC.Q)(CC.backend);
        const DC = await CC.load();
        EC(DC.name);
        const lC = "unloaded" === (0, oC.B)();
        if (lC && (0, bC.k)(), !await (0, cC.d)(DC)) return void console.warn(`${kC} the join's early wasm load failed: the boot loads the client itself`);
        if (!lC) return;
        const PC = (0, aC.j)(DC.name);
        void 0 !== PC ? (0, AC.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(PC.ms)
        }, {
          path: PC.path,
          build: DC.name
        }) : console.warn(`${kC} the join's wasm load left no record of how it compiled ${DC.name}`)
      })().catch((CC => {
        console.warn(`${kC} the join's early wasm load did not start: the boot loads the client itself`, CC)
      })), iC
    }

    function EC(CC) {
      null !== XC && (0, AC.logClientMeasurement)("wasm_compile_ahead", {
        hit: XC === CC ? 1 : 0
      }, {
        guessed: XC,
        loaded: CC
      })
    }

    function xC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === yC) {
        var DC;
        const lC = null !== (DC = CC.joinStarted) && void 0 !== DC ? DC : () => !1;
        yC = Promise.all([wC(CC), nC(lC)]).then((() => {}))
      }
      return yC
    }

    function nC(CC) {
      return rC ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const DC = await (0, bC.g)();
        null === DC || CC() || "unloaded" !== (0, oC.B)() || (XC = DC.name, await (0, aC.c)([DC, PC.f], "low"))
      })().catch((CC => {
        console.warn(`${kC} the compile ahead of the join did not start: the join loads the client itself`, CC)
      })), rC
    }

    function wC() {
      let {
        joinStarted: CC = () => !1,
        language: DC = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return QC ??= async function(CC, DC) {
        if (!await async function(CC) {
            if (CC()) return !1;
            let DC;
            try {
              var lC;
              const CC = await fetch((0, vC.h)("static/js/u1vbvt.wasmJoinFiles.json"), {
                ...vC.e,
                priority: "low"
              });
              if (CC.ok && /\bno-store\b/.test(null !== (lC = CC.headers.get("Cache-Control")) && void 0 !== lC ? lC : "")) return !1;
              DC = await (0, vC.i)(CC)
            } catch (aC) {
              return console.warn(`${kC} the join's chunk list did not load: the join downloads its chunks itself`, aC), !CC()
            }
            if (CC()) return !1;
            const oC = document.createElement("link").relList.supports("prefetch");
            for (const PC of DC) {
              const CC = (0, vC.h)(PC);
              oC ? uC(CC) : (0, LC.d)(CC).catch((DC => {
                console.warn(`${kC} prefetching ${CC} failed`, DC)
              }))
            }
            return !0
          }(CC)) return;
        const lC = [(0, LC.d)((0, hC.h)())];
        (0, hC.d)(DC) && lC.push((0, LC.d)((0, hC.k)()));
        await Promise.all(lC)
      }(CC, DC).catch((CC => {
        console.warn(`${kC} the prefetch failed: the join downloads the client itself`, CC)
      })), QC
    }

    function uC(CC) {
      const DC = document.createElement("link");
      DC.rel = "prefetch", DC.href = CC, CC.endsWith(".js") && (DC.crossOrigin = "anonymous"), document.head.appendChild(DC)
    }
  },
  43202: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => LC,
      g: () => vC
    });
    var oC = lC(38019),
      aC = lC(43191),
      PC = lC(5424),
      AC = lC(346),
      KC = lC(38221);
    async function LC(CC, DC) {
      return await Promise.all([(0, PC.h)(void 0, !0), (0, AC.o)()]), (0, oC.k)(CC, aC.f, {
        ...DC,
        memoryMaximumBytes: (0, KC.p)()
      })
    }
    async function vC() {
      return await (0, PC.h)(void 0, !0), (0, oC.l)((0, KC.p)())
    }
  },
  43200: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/bloxd_wasm_models_bg.d9e08f72658a5b7cb846.wasm"
  },
  43198: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/bloxd_wasm_workers_bg.1fb5aa1e79253b53d805.wasm"
  },
  43191: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      f: () => oC
    });
    const oC = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new lC.U(lC(43198))
      }
    };
    const aC = {
      name: "bloxd_wasm_models",
      url: function() {
        return new lC.U(lC(43200))
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);