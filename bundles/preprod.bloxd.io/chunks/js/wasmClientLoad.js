export const id = 81;
export const ids = [81];
export const modules = {
  37067: (TT, wT, NT) => {
    async function dT(TT) {
      const wT = await fetch(TT, {
        priority: "low"
      });
      if (!wT.ok) throw new Error(`Fetching ${TT} failed: HTTP ${wT.status}`);
      const NT = wT.body.getReader();
      for (; !(await NT.read()).done;);
    }
    NT.d(wT, {
      b: () => dT
    })
  },
  41930: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      prefetchWasmClient: () => bT,
      probeWebgl2AheadOfJoin: () => BT.U,
      startJoinLoad: () => kT,
      startLoadAheadOfJoin: () => UT
    });
    var dT = NT(3207),
      yT = NT(41983),
      rT = NT(41959),
      xT = NT(41935),
      YT = NT(1561),
      GT = NT(39746),
      oT = (NT(39871), NT(41956)),
      VT = NT(40244),
      hT = NT(37067),
      mT = NT(2961),
      WT = NT(2851),
      BT = NT(39740),
      FT = NT(41978),
      RT = NT(39708);
    const ST = "[bloxd-wasm-client]";
    let AT = null,
      DT = null,
      MT = null,
      uT = null,
      fT = null;

    function kT() {
      return uT ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const TT = await (0, BT.S)();
        if (null === TT) return;
        if ((0, GT.x)(TT)) return (0, BT.V)("none"), void XT("none");
        (0, BT.V)(TT.backend);
        const wT = await TT.load();
        XT(wT.name);
        const NT = "unloaded" === (0, dT.x)();
        if (NT && (0, BT.p)(), !await (0, FT.d)(wT)) return void console.warn(`${ST} the join's early wasm load failed: the boot loads the client itself`);
        if (!NT) return;
        const rT = (0, yT.o)(wT.name);
        void 0 !== rT ? (0, YT.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(rT.ms)
        }, {
          path: rT.path,
          build: wT.name
        }) : console.warn(`${ST} the join's wasm load left no record of how it compiled ${wT.name}`)
      })().catch((TT => {
        console.warn(`${ST} the join's early wasm load did not start: the boot loads the client itself`, TT)
      })), uT
    }

    function XT(TT) {
      null !== fT && (0, YT.logClientMeasurement)("wasm_compile_ahead", {
        hit: fT.name === TT ? 1 : 0
      }, {
        guessed: fT.name,
        loaded: TT,
        basis: fT.first ? "first" : "recorded"
      })
    }

    function UT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === MT) {
        var wT;
        const NT = performance.now();
        (0, VT.b)({
          step: "start"
        });
        const dT = null !== (wT = TT.joinStarted) && void 0 !== wT ? wT : () => !1;
        MT = Promise.all([bT(TT), lT(dT)]).then((TT => {
          let [wT, dT] = TT;
          (0, VT.b)({
            step: "finish",
            compile: dT,
            files: wT,
            ahead: (0, yT.m)(),
            tookMs: performance.now() - NT
          })
        }))
      }
      return MT
    }

    function lT(TT) {
      return DT ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, mT.i)()) return "ios_low_memory";
        const wT = !(0, BT.e)(),
          NT = await (0, BT.j)();
        return null === NT ? "no_build" : TT() ? "join_first" : "unloaded" !== (0, dT.x)() ? "load_started" : (fT = {
          name: NT.name,
          first: wT
        }, await (0, yT.f)([NT, xT.e], "low"), NT.name)
      })().catch((TT => (console.warn(`${ST} the compile ahead of the join did not start: the join loads the client itself`, TT), "failed"))), DT
    }

    function bT() {
      let {
        joinStarted: TT = () => !1,
        language: wT = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return AT ??= async function(TT, wT) {
        const NT = await async function(TT) {
          if (TT()) return "join_first";
          let wT;
          try {
            var NT;
            const TT = await fetch((0, WT.h)("static/js/li2brt.wasmJoinFiles.json"), {
              ...WT.d,
              priority: "low"
            });
            if (TT.ok && /\bno-store\b/.test(null !== (NT = TT.headers.get("Cache-Control")) && void 0 !== NT ? NT : "")) return "no_store";
            wT = await (0, WT.i)(TT)
          } catch (yT) {
            return console.warn(`${ST} the join's chunk list did not load: the join downloads its chunks itself`, yT), TT() ? "join_first" : "list_failed"
          }
          if (TT()) return "join_first";
          const dT = document.createElement("link").relList.supports("prefetch");
          for (const rT of wT) {
            const TT = (0, WT.h)(rT);
            dT ? gT(TT) : (0, hT.b)(TT).catch((wT => {
              console.warn(`${ST} prefetching ${TT} failed`, wT)
            }))
          }
          return "done"
        }(TT);
        if ("done" !== NT && "list_failed" !== NT) return NT;
        const dT = [(0, hT.b)((0, RT.e)())];
        (0, RT.c)(wT) && dT.push((0, hT.b)((0, RT.h)()));
        "undefined" !== typeof WebAssembly && ((0, oT.f)(), dT.push((0, rT.h)(xT.b)));
        return await Promise.all(dT), NT
      }(TT, wT).catch((TT => (console.warn(`${ST} the prefetch failed: the join downloads the client itself`, TT), "failed"))), AT
    }

    function gT(TT) {
      const wT = document.createElement("link");
      wT.rel = "prefetch", wT.href = TT, TT.endsWith(".js") && (wT.crossOrigin = "anonymous"), document.head.appendChild(wT)
    }
  },
  40244: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT
    });
    var dT = NT(1561);

    function yT(TT) {
      const wT = Math.round(performance.now());
      if ("finish" === TT.step) {
        const {
          tookMs: NT,
          ...yT
        } = TT;
        (0, dT.logClientMeasurement)("wasm_load_ahead", {
          ms: wT,
          took: Math.round(NT)
        }, yT)
      } else(0, dT.logClientMeasurement)("wasm_load_ahead", {
        ms: wT
      }, TT)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);