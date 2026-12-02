export const id = 75;
export const ids = [75];
export const modules = {
  39250: (VV, XV, PV) => {
    async function tV(VV) {
      const XV = await fetch(VV, {
        priority: "low"
      });
      if (!XV.ok) throw new Error(`Fetching ${VV} failed: HTTP ${XV.status}`);
      const PV = XV.body.getReader();
      for (; !(await PV.read()).done;);
    }
    PV.d(XV, {
      d: () => tV
    })
  },
  43972: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      prefetchWasmClient: () => lV,
      probeWebgl2AheadOfJoin: () => ZV.L,
      startJoinLoad: () => sV,
      startLoadAheadOfJoin: () => UV
    });
    var tV = PV(2732),
      pV = PV(38746),
      fV = PV(43974),
      IV = PV(1475),
      SV = PV(38936),
      gV = (PV(39024), PV(39250)),
      jV = PV(2634),
      ZV = PV(38928),
      cV = PV(43989),
      bV = PV(38898);
    const kV = "[bloxd-wasm-client]";
    let LV = null,
      TV = null,
      wV = null,
      nV = null,
      eV = null;

    function sV() {
      return nV ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const VV = await (0, ZV.H)();
        if (null === VV) return;
        if ((0, SV.q)(VV)) return (0, ZV.M)("none"), void YV("none");
        (0, ZV.M)(VV.backend);
        const XV = await VV.load();
        YV(XV.name);
        const PV = "unloaded" === (0, tV.B)();
        if (PV && (0, ZV.l)(), !await (0, cV.e)(XV)) return void console.warn(`${kV} the join's early wasm load failed: the boot loads the client itself`);
        if (!PV) return;
        const fV = (0, pV.i)(XV.name);
        void 0 !== fV ? (0, IV.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(fV.ms)
        }, {
          path: fV.path,
          build: XV.name
        }) : console.warn(`${kV} the join's wasm load left no record of how it compiled ${XV.name}`)
      })().catch((VV => {
        console.warn(`${kV} the join's early wasm load did not start: the boot loads the client itself`, VV)
      })), nV
    }

    function YV(VV) {
      null !== eV && (0, IV.logClientMeasurement)("wasm_compile_ahead", {
        hit: eV === VV ? 1 : 0
      }, {
        guessed: eV,
        loaded: VV
      })
    }

    function UV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === wV) {
        var XV;
        const PV = null !== (XV = VV.joinStarted) && void 0 !== XV ? XV : () => !1;
        wV = Promise.all([lV(VV), CV(PV)]).then((() => {}))
      }
      return wV
    }

    function CV(VV) {
      return TV ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const XV = await (0, ZV.g)();
        null === XV || VV() || "unloaded" !== (0, tV.B)() || (eV = XV.name, await (0, pV.c)([XV, fV.g], "low"))
      })().catch((VV => {
        console.warn(`${kV} the compile ahead of the join did not start: the join loads the client itself`, VV)
      })), TV
    }

    function lV() {
      let {
        joinStarted: VV = () => !1,
        language: XV = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return LV ??= async function(VV, XV) {
        if (!await async function(VV) {
            if (VV()) return !1;
            let XV;
            try {
              var PV;
              const VV = await fetch((0, jV.i)("static/js/e4gpbt.wasmJoinFiles.json"), {
                ...jV.e,
                priority: "low"
              });
              if (VV.ok && /\bno-store\b/.test(null !== (PV = VV.headers.get("Cache-Control")) && void 0 !== PV ? PV : "")) return !1;
              XV = await (0, jV.k)(VV)
            } catch (pV) {
              return console.warn(`${kV} the join's chunk list did not load: the join downloads its chunks itself`, pV), !VV()
            }
            if (VV()) return !1;
            const tV = document.createElement("link").relList.supports("prefetch");
            for (const fV of XV) {
              const VV = (0, jV.i)(fV);
              tV ? EV(VV) : (0, gV.d)(VV).catch((XV => {
                console.warn(`${kV} prefetching ${VV} failed`, XV)
              }))
            }
            return !0
          }(VV)) return;
        const PV = [(0, gV.d)((0, bV.e)())];
        (0, bV.d)(XV) && PV.push((0, gV.d)((0, bV.g)()));
        await Promise.all(PV)
      }(VV, XV).catch((VV => {
        console.warn(`${kV} the prefetch failed: the join downloads the client itself`, VV)
      })), LV
    }

    function EV(VV) {
      const XV = document.createElement("link");
      XV.rel = "prefetch", XV.href = VV, VV.endsWith(".js") && (XV.crossOrigin = "anonymous"), document.head.appendChild(XV)
    }
  },
  43989: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => gV,
      i: () => jV
    });
    var tV = PV(38746),
      pV = PV(43974),
      fV = PV(5661),
      IV = PV(371),
      SV = PV(38967);
    async function gV(VV, XV) {
      return await Promise.all([(0, fV.k)(void 0, !0), (0, IV.q)()]), (0, tV.k)(VV, pV.g, {
        ...XV,
        memoryMaximumBytes: (0, SV.p)()
      })
    }
    async function jV() {
      return await (0, fV.k)(void 0, !0), (0, tV.m)((0, SV.p)())
    }
  },
  43982: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/bloxd_wasm_models_bg.822ba7b01ba675c03840.wasm"
  },
  43980: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/bloxd_wasm_workers_bg.ff1fee49a7ae4a0caaaf.wasm"
  },
  43974: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      g: () => tV
    });
    const tV = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new PV.U(PV(43980))
      }
    };
    const pV = {
      name: "bloxd_wasm_models",
      url: function() {
        return new PV.U(PV(43982))
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);