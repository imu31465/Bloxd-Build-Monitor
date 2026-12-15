export const id = 81;
export const ids = [81];
export const modules = {
  37541: (OO, yO, EO) => {
    async function kO(OO) {
      const yO = await fetch(OO, {
        priority: "low"
      });
      if (!yO.ok) throw new Error(`Fetching ${OO} failed: HTTP ${yO.status}`);
      const EO = yO.body.getReader();
      for (; !(await EO.read()).done;);
    }
    EO.d(yO, {
      b: () => kO
    })
  },
  42892: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      prefetchWasmClient: () => JO,
      probeWebgl2AheadOfJoin: () => gO.U,
      startJoinLoad: () => fO,
      startLoadAheadOfJoin: () => ZO
    });
    var kO = EO(3171),
      LO = EO(42943),
      zO = EO(42921),
      nO = EO(42899),
      dO = EO(1484),
      BO = EO(40656),
      HO = (EO(40774), EO(42917)),
      QO = EO(41142),
      hO = EO(37541),
      VO = EO(2908),
      tO = EO(2791),
      gO = EO(40648),
      wO = EO(42939),
      bO = EO(40613);
    const DO = "[bloxd-wasm-client]";
    let UO = null,
      RO = null,
      KO = null,
      cO = null,
      FO = null;

    function fO() {
      return cO ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const OO = await (0, gO.Q)();
        if (null === OO) return;
        if ((0, BO.C)(OO)) return (0, gO.Y)("none"), void GO("none");
        (0, gO.Y)(OO.backend);
        const yO = await OO.load();
        GO(yO.name);
        const EO = "unloaded" === (0, kO.B)();
        if (EO && (0, gO.u)(), !await (0, wO.b)(yO)) return void console.warn(`${DO} the join's early wasm load failed: the boot loads the client itself`);
        if (!EO) return;
        const zO = (0, LO.i)(yO.name);
        void 0 !== zO ? (0, dO.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(zO.ms)
        }, {
          path: zO.path,
          build: yO.name
        }) : console.warn(`${DO} the join's wasm load left no record of how it compiled ${yO.name}`)
      })().catch((OO => {
        console.warn(`${DO} the join's early wasm load did not start: the boot loads the client itself`, OO)
      })), cO
    }

    function GO(OO) {
      null !== FO && (0, dO.logClientMeasurement)("wasm_compile_ahead", {
        hit: FO.name === OO ? 1 : 0
      }, {
        guessed: FO.name,
        loaded: OO,
        basis: FO.first ? "first" : "recorded"
      })
    }

    function ZO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === KO) {
        var yO;
        const EO = performance.now();
        (0, QO.d)({
          step: "start"
        });
        const kO = null !== (yO = OO.joinStarted) && void 0 !== yO ? yO : () => !1;
        KO = Promise.all([JO(OO), vO(kO)]).then((OO => {
          let [yO, kO] = OO;
          (0, QO.d)({
            step: "finish",
            compile: kO,
            files: yO,
            ahead: (0, LO.h)(),
            tookMs: performance.now() - EO
          })
        }))
      }
      return KO
    }

    function vO(OO) {
      return RO ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, VO.h)()) return "ios_low_memory";
        const yO = !(0, gO.m)(),
          EO = await (0, gO.q)();
        return null === EO ? "no_build" : OO() ? "join_first" : "unloaded" !== (0, kO.B)() ? "load_started" : (FO = {
          name: EO.name,
          first: yO
        }, await (0, LO.d)([EO, nO.g], "low"), EO.name)
      })().catch((OO => (console.warn(`${DO} the compile ahead of the join did not start: the join loads the client itself`, OO), "failed"))), RO
    }

    function JO() {
      let {
        joinStarted: OO = () => !1,
        language: yO = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return UO ??= async function(OO, yO) {
        const EO = await async function(OO) {
          if (OO()) return "join_first";
          let yO;
          try {
            var EO;
            const OO = await fetch((0, tO.d)("static/js/bgtm8b.wasmJoinFiles.json"), {
              ...tO.b,
              priority: "low"
            });
            if (OO.ok && /\bno-store\b/.test(null !== (EO = OO.headers.get("Cache-Control")) && void 0 !== EO ? EO : "")) return "no_store";
            yO = await (0, tO.f)(OO)
          } catch (LO) {
            return console.warn(`${DO} the join's chunk list did not load: the join downloads its chunks itself`, LO), OO() ? "join_first" : "list_failed"
          }
          if (OO()) return "join_first";
          const kO = document.createElement("link").relList.supports("prefetch");
          for (const zO of yO) {
            const OO = (0, tO.d)(zO);
            kO ? pO(OO) : (0, hO.b)(OO).catch((yO => {
              console.warn(`${DO} prefetching ${OO} failed`, yO)
            }))
          }
          return "done"
        }(OO);
        if ("done" !== EO && "list_failed" !== EO) return EO;
        const kO = [(0, hO.b)((0, bO.d)())];
        (0, bO.c)(yO) && kO.push((0, hO.b)((0, bO.g)()));
        "undefined" !== typeof WebAssembly && ((0, HO.d)(), kO.push((0, zO.l)(nO.c)));
        return await Promise.all(kO), EO
      }(OO, yO).catch((OO => (console.warn(`${DO} the prefetch failed: the join downloads the client itself`, OO), "failed"))), UO
    }

    function pO(OO) {
      const yO = document.createElement("link");
      yO.rel = "prefetch", yO.href = OO, OO.endsWith(".js") && (yO.crossOrigin = "anonymous"), document.head.appendChild(yO)
    }
  },
  41142: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    var kO = EO(1484);

    function LO(OO) {
      const yO = Math.round(performance.now());
      if ("finish" === OO.step) {
        const {
          tookMs: EO,
          ...LO
        } = OO;
        (0, kO.logClientMeasurement)("wasm_load_ahead", {
          ms: yO,
          took: Math.round(EO)
        }, LO)
      } else(0, kO.logClientMeasurement)("wasm_load_ahead", {
        ms: yO
      }, OO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);