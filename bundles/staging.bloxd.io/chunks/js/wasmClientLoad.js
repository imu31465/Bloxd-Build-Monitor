export const id = 81;
export const ids = [81];
export const modules = {
  37864: (YY, QY, bY) => {
    async function lY(YY) {
      const QY = await fetch(YY, {
        priority: "low"
      });
      if (!QY.ok) throw new Error(`Fetching ${YY} failed: HTTP ${QY.status}`);
      const bY = QY.body.getReader();
      for (; !(await bY.read()).done;);
    }
    bY.d(QY, {
      b: () => lY
    })
  },
  43214: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      prefetchWasmClient: () => cY,
      probeWebgl2AheadOfJoin: () => oY.Y,
      startJoinLoad: () => mY,
      startLoadAheadOfJoin: () => rY
    });
    var lY = bY(3224),
      HY = bY(43262),
      vY = bY(43240),
      qY = bY(43219),
      BY = bY(1644),
      VY = bY(40989),
      yY = (bY(41094), bY(43234)),
      pY = bY(41481),
      ZY = bY(37864),
      fY = bY(2993),
      CY = bY(2895),
      oY = bY(40987),
      FY = bY(43257),
      xY = bY(40964);
    const KY = "[bloxd-wasm-client]";
    let eY = null,
      DY = null,
      GY = null,
      AY = null,
      LY = null;

    function mY() {
      return AY ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const YY = await (0, oY.X)();
        if (null === YY) return;
        if ((0, VY.D)(YY)) return (0, oY._)("none"), void PY("none");
        (0, oY._)(YY.backend);
        const QY = await YY.load();
        PY(QY.name);
        const bY = "unloaded" === (0, lY.r)();
        if (bY && (0, oY.u)(), !await (0, FY.c)(QY)) return void console.warn(`${KY} the join's early wasm load failed: the boot loads the client itself`);
        if (!bY) return;
        const vY = (0, HY.o)(QY.name);
        void 0 !== vY ? (0, BY.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(vY.ms)
        }, {
          path: vY.path,
          build: QY.name
        }) : console.warn(`${KY} the join's wasm load left no record of how it compiled ${QY.name}`)
      })().catch((YY => {
        console.warn(`${KY} the join's early wasm load did not start: the boot loads the client itself`, YY)
      })), AY
    }

    function PY(YY) {
      null !== LY && (0, BY.logClientMeasurement)("wasm_compile_ahead", {
        hit: LY.name === YY ? 1 : 0
      }, {
        guessed: LY.name,
        loaded: YY,
        basis: LY.first ? "first" : "recorded"
      })
    }

    function rY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === GY) {
        var QY;
        const bY = performance.now();
        (0, pY.d)({
          step: "start"
        });
        const lY = null !== (QY = YY.joinStarted) && void 0 !== QY ? QY : () => !1;
        GY = Promise.all([cY(YY), jY(lY)]).then((YY => {
          let [QY, lY] = YY;
          (0, pY.d)({
            step: "finish",
            compile: lY,
            files: QY,
            ahead: (0, HY.k)(),
            tookMs: performance.now() - bY
          })
        }))
      }
      return GY
    }

    function jY(YY) {
      return DY ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, fY.h)()) return "ios_low_memory";
        const QY = !(0, oY.k)(),
          bY = await (0, oY.p)();
        return null === bY ? "no_build" : YY() ? "join_first" : "unloaded" !== (0, lY.r)() ? "load_started" : (LY = {
          name: bY.name,
          first: QY
        }, await (0, HY.f)([bY, qY.f], "low"), bY.name)
      })().catch((YY => (console.warn(`${KY} the compile ahead of the join did not start: the join loads the client itself`, YY), "failed"))), DY
    }

    function cY() {
      let {
        joinStarted: YY = () => !1,
        language: QY = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return eY ??= async function(YY, QY) {
        const bY = await async function(YY) {
          if (YY()) return "join_first";
          let QY;
          try {
            var bY;
            const YY = await fetch((0, CY.f)("static/js/v5qzeo.wasmJoinFiles.json"), {
              ...CY.b,
              priority: "low"
            });
            if (YY.ok && /\bno-store\b/.test(null !== (bY = YY.headers.get("Cache-Control")) && void 0 !== bY ? bY : "")) return "no_store";
            QY = await (0, CY.i)(YY)
          } catch (HY) {
            return console.warn(`${KY} the join's chunk list did not load: the join downloads its chunks itself`, HY), YY() ? "join_first" : "list_failed"
          }
          if (YY()) return "join_first";
          const lY = document.createElement("link").relList.supports("prefetch");
          for (const vY of QY) {
            const YY = (0, CY.f)(vY);
            lY ? hY(YY) : (0, ZY.b)(YY).catch((QY => {
              console.warn(`${KY} prefetching ${YY} failed`, QY)
            }))
          }
          return "done"
        }(YY);
        if ("done" !== bY && "list_failed" !== bY) return bY;
        const lY = [(0, ZY.b)((0, xY.g)())];
        (0, xY.c)(QY) && lY.push((0, ZY.b)((0, xY.j)()));
        "undefined" !== typeof WebAssembly && ((0, yY.f)(), lY.push((0, vY.j)(qY.d)));
        return await Promise.all(lY), bY
      }(YY, QY).catch((YY => (console.warn(`${KY} the prefetch failed: the join downloads the client itself`, YY), "failed"))), eY
    }

    function hY(YY) {
      const QY = document.createElement("link");
      QY.rel = "prefetch", QY.href = YY, YY.endsWith(".js") && (QY.crossOrigin = "anonymous"), document.head.appendChild(QY)
    }
  },
  41481: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    var lY = bY(1644);

    function HY(YY) {
      const QY = Math.round(performance.now());
      if ("finish" === YY.step) {
        const {
          tookMs: bY,
          ...HY
        } = YY;
        (0, lY.logClientMeasurement)("wasm_load_ahead", {
          ms: QY,
          took: Math.round(bY)
        }, HY)
      } else(0, lY.logClientMeasurement)("wasm_load_ahead", {
        ms: QY
      }, YY)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);