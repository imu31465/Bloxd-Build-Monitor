export const id = 71;
export const ids = [71];
export const modules = {
  37879: (XX, RX, CX) => {
    async function fX(XX) {
      const RX = await fetch(XX, {
        priority: "low"
      });
      if (!RX.ok) throw new Error(`Fetching ${XX} failed: HTTP ${RX.status}`);
      const CX = RX.body.getReader();
      for (; !(await CX.read()).done;);
    }
    CX.d(RX, {
      b: () => fX
    })
  },
  42663: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      prefetchWasmClient: () => zX,
      probeWebgl2AheadOfJoin: () => cX.X,
      startJoinLoad: () => TX,
      startLoadAheadOfJoin: () => jX
    });
    var fX = CX(2471),
      aX = CX(37600),
      nX = CX(42666),
      AX = CX(1406),
      oX = CX(42683),
      iX = (CX(42717), CX(37879)),
      LX = CX(2379),
      cX = CX(42725),
      dX = CX(42865),
      hX = CX(37743);
    const PX = "[bloxd-wasm-client]";
    let GX = null,
      NX = null,
      eX = null,
      bX = null,
      QX = null;

    function TX() {
      return bX ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const XX = await (0, cX.T)();
        if (null === XX) return;
        if ((0, oX.q)(XX)) return (0, cX.$)("none"), void uX("none");
        (0, cX.$)(XX.backend);
        const RX = await XX.load();
        uX(RX.name);
        const CX = "unloaded" === (0, fX.B)();
        if (CX && (0, cX.m)(), !await (0, dX.e)(RX)) return void console.warn(`${PX} the join's early wasm load failed: the boot loads the client itself`);
        if (!CX) return;
        const nX = (0, aX.h)(RX.name);
        void 0 !== nX ? (0, AX.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(nX.ms)
        }, {
          path: nX.path,
          build: RX.name
        }) : console.warn(`${PX} the join's wasm load left no record of how it compiled ${RX.name}`)
      })().catch((XX => {
        console.warn(`${PX} the join's early wasm load did not start: the boot loads the client itself`, XX)
      })), bX
    }

    function uX(XX) {
      null !== QX && (0, AX.logClientMeasurement)("wasm_compile_ahead", {
        hit: QX === XX ? 1 : 0
      }, {
        guessed: QX,
        loaded: XX
      })
    }

    function jX() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === eX) {
        var RX;
        const CX = null !== (RX = XX.joinStarted) && void 0 !== RX ? RX : () => !1;
        eX = Promise.all([zX(XX), SX(CX)]).then((() => {}))
      }
      return eX
    }

    function SX(XX) {
      return NX ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const RX = await (0, cX.i)();
        null === RX || XX() || "unloaded" !== (0, fX.B)() || (QX = RX.name, await (0, aX.c)([RX, nX.f], "low"))
      })().catch((XX => {
        console.warn(`${PX} the compile ahead of the join did not start: the join loads the client itself`, XX)
      })), NX
    }

    function zX() {
      let {
        joinStarted: XX = () => !1,
        language: RX = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return GX ??= async function(XX, RX) {
        if (!await async function(XX) {
            if (XX()) return !1;
            let RX;
            try {
              var CX;
              const XX = await fetch((0, LX.f)("static/js/rsoc6a.wasmJoinFiles.json"), {
                ...LX.b,
                priority: "low"
              });
              if (XX.ok && /\bno-store\b/.test(null !== (CX = XX.headers.get("Cache-Control")) && void 0 !== CX ? CX : "")) return !1;
              RX = await (0, LX.h)(XX)
            } catch (aX) {
              return console.warn(`${PX} the join's chunk list did not load: the join downloads its chunks itself`, aX), !XX()
            }
            if (XX()) return !1;
            const fX = document.createElement("link").relList.supports("prefetch");
            for (const nX of RX) {
              const XX = (0, LX.f)(nX);
              fX ? WX(XX) : (0, iX.b)(XX).catch((RX => {
                console.warn(`${PX} prefetching ${XX} failed`, RX)
              }))
            }
            return !0
          }(XX)) return;
        const CX = [(0, iX.b)((0, hX.g)())];
        (0, hX.c)(RX) && CX.push((0, iX.b)((0, hX.h)()));
        await Promise.all(CX)
      }(XX, RX).catch((XX => {
        console.warn(`${PX} the prefetch failed: the join downloads the client itself`, XX)
      })), GX
    }

    function WX(XX) {
      const RX = document.createElement("link");
      RX.rel = "prefetch", RX.href = XX, XX.endsWith(".js") && (RX.crossOrigin = "anonymous"), document.head.appendChild(RX)
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);