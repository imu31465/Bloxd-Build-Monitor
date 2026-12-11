export const id = 81;
export const ids = [81];
export const modules = {
  40338: (xx, Ex, Hx) => {
    async function Kx(xx) {
      const Ex = await fetch(xx, {
        priority: "low"
      });
      if (!Ex.ok) throw new Error(`Fetching ${xx} failed: HTTP ${Ex.status}`);
      const Hx = Ex.body.getReader();
      for (; !(await Hx.read()).done;);
    }
    Hx.d(Ex, {
      d: () => Kx
    })
  },
  42151: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      prefetchWasmClient: () => nx,
      probeWebgl2AheadOfJoin: () => Zx.R,
      startJoinLoad: () => tx,
      startLoadAheadOfJoin: () => bx
    });
    var Kx = Hx(3139),
      rx = Hx(42206),
      vx = Hx(42180),
      Bx = Hx(42154),
      ox = Hx(1524),
      fx = Hx(39939),
      cx = (Hx(40059), Hx(42175)),
      Tx = Hx(40474),
      px = Hx(40338),
      hx = Hx(2891),
      Px = Hx(2797),
      Zx = Hx(39933),
      jx = Hx(42198),
      Yx = Hx(39904);
    const Sx = "[bloxd-wasm-client]";
    let dx = null,
      Gx = null,
      ux = null,
      ax = null,
      Rx = null;

    function tx() {
      return ax ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const xx = await (0, Zx.Q)();
        if (null === xx) return;
        if ((0, fx.B)(xx)) return (0, Zx.S)("none"), void Ax("none");
        (0, Zx.S)(xx.backend);
        const Ex = await xx.load();
        Ax(Ex.name);
        const Hx = "unloaded" === (0, Kx.A)();
        if (Hx && (0, Zx.o)(), !await (0, jx.c)(Ex)) return void console.warn(`${Sx} the join's early wasm load failed: the boot loads the client itself`);
        if (!Hx) return;
        const vx = (0, rx.l)(Ex.name);
        void 0 !== vx ? (0, ox.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(vx.ms)
        }, {
          path: vx.path,
          build: Ex.name
        }) : console.warn(`${Sx} the join's wasm load left no record of how it compiled ${Ex.name}`)
      })().catch((xx => {
        console.warn(`${Sx} the join's early wasm load did not start: the boot loads the client itself`, xx)
      })), ax
    }

    function Ax(xx) {
      null !== Rx && (0, ox.logClientMeasurement)("wasm_compile_ahead", {
        hit: Rx.name === xx ? 1 : 0
      }, {
        guessed: Rx.name,
        loaded: xx,
        basis: Rx.first ? "first" : "recorded"
      })
    }

    function bx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === ux) {
        var Ex;
        const Hx = performance.now();
        (0, Tx.e)({
          step: "start"
        });
        const Kx = null !== (Ex = xx.joinStarted) && void 0 !== Ex ? Ex : () => !1;
        ux = Promise.all([nx(xx), Qx(Kx)]).then((xx => {
          let [Ex, Kx] = xx;
          (0, Tx.e)({
            step: "finish",
            compile: Kx,
            files: Ex,
            ahead: (0, rx.h)(),
            tookMs: performance.now() - Hx
          })
        }))
      }
      return ux
    }

    function Qx(xx) {
      return Gx ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, hx.g)()) return "ios_low_memory";
        const Ex = !(0, Zx.h)(),
          Hx = await (0, Zx.j)();
        return null === Hx ? "no_build" : xx() ? "join_first" : "unloaded" !== (0, Kx.A)() ? "load_started" : (Rx = {
          name: Hx.name,
          first: Ex
        }, await (0, rx.e)([Hx, Bx.e], "low"), Hx.name)
      })().catch((xx => (console.warn(`${Sx} the compile ahead of the join did not start: the join loads the client itself`, xx), "failed"))), Gx
    }

    function nx() {
      let {
        joinStarted: xx = () => !1,
        language: Ex = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return dx ??= async function(xx, Ex) {
        const Hx = await async function(xx) {
          if (xx()) return "join_first";
          let Ex;
          try {
            var Hx;
            const xx = await fetch((0, Px.f)("static/js/bvbs3a.wasmJoinFiles.json"), {
              ...Px.b,
              priority: "low"
            });
            if (xx.ok && /\bno-store\b/.test(null !== (Hx = xx.headers.get("Cache-Control")) && void 0 !== Hx ? Hx : "")) return "no_store";
            Ex = await (0, Px.h)(xx)
          } catch (rx) {
            return console.warn(`${Sx} the join's chunk list did not load: the join downloads its chunks itself`, rx), xx() ? "join_first" : "list_failed"
          }
          if (xx()) return "join_first";
          const Kx = document.createElement("link").relList.supports("prefetch");
          for (const vx of Ex) {
            const xx = (0, Px.f)(vx);
            Kx ? wx(xx) : (0, px.d)(xx).catch((Ex => {
              console.warn(`${Sx} prefetching ${xx} failed`, Ex)
            }))
          }
          return "done"
        }(xx);
        if ("done" !== Hx && "list_failed" !== Hx) return Hx;
        const Kx = [(0, px.d)((0, Yx.e)())];
        (0, Yx.c)(Ex) && Kx.push((0, px.d)((0, Yx.g)()));
        "undefined" !== typeof WebAssembly && ((0, cx.g)(), Kx.push((0, vx.k)(Bx.b)));
        return await Promise.all(Kx), Hx
      }(xx, Ex).catch((xx => (console.warn(`${Sx} the prefetch failed: the join downloads the client itself`, xx), "failed"))), dx
    }

    function wx(xx) {
      const Ex = document.createElement("link");
      Ex.rel = "prefetch", Ex.href = xx, xx.endsWith(".js") && (Ex.crossOrigin = "anonymous"), document.head.appendChild(Ex)
    }
  },
  40474: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx
    });
    var Kx = Hx(1524);

    function rx(xx) {
      const Ex = Math.round(performance.now());
      if ("finish" === xx.step) {
        const {
          tookMs: Hx,
          ...rx
        } = xx;
        (0, Kx.logClientMeasurement)("wasm_load_ahead", {
          ms: Ex,
          took: Math.round(Hx)
        }, rx)
      } else(0, Kx.logClientMeasurement)("wasm_load_ahead", {
        ms: Ex
      }, xx)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);