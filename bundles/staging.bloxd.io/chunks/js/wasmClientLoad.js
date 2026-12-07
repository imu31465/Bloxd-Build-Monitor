export const id = 79;
export const ids = [79];
export const modules = {
  39824: (xx, px, gx) => {
    async function Zx(xx) {
      const px = await fetch(xx, {
        priority: "low"
      });
      if (!px.ok) throw new Error(`Fetching ${xx} failed: HTTP ${px.status}`);
      const gx = px.body.getReader();
      for (; !(await gx.read()).done;);
    }
    gx.d(px, {
      b: () => Zx
    })
  },
  44742: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      prefetchWasmClient: () => nx,
      probeWebgl2AheadOfJoin: () => kx.P,
      startJoinLoad: () => dx,
      startLoadAheadOfJoin: () => qx
    });
    var Zx = gx(3027),
      Px = gx(39226),
      Ux = gx(44749),
      bx = gx(1551),
      Fx = gx(39438),
      fx = (gx(39524), gx(39824)),
      zx = gx(2746),
      kx = gx(39433),
      sx = gx(44771),
      ax = gx(39402);
    const wx = "[bloxd-wasm-client]";
    let Nx = null,
      lx = null,
      Ix = null,
      cx = null,
      vx = null;

    function dx() {
      return cx ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const xx = await (0, kx.M)();
        if (null === xx) return;
        if ((0, Fx.m)(xx)) return (0, kx.T)("none"), void Yx("none");
        (0, kx.T)(xx.backend);
        const px = await xx.load();
        Yx(px.name);
        const gx = "unloaded" === (0, Zx.w)();
        if (gx && (0, kx.m)(), !await (0, sx.d)(px)) return void console.warn(`${wx} the join's early wasm load failed: the boot loads the client itself`);
        if (!gx) return;
        const Ux = (0, Px.l)(px.name);
        void 0 !== Ux ? (0, bx.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(Ux.ms)
        }, {
          path: Ux.path,
          build: px.name
        }) : console.warn(`${wx} the join's wasm load left no record of how it compiled ${px.name}`)
      })().catch((xx => {
        console.warn(`${wx} the join's early wasm load did not start: the boot loads the client itself`, xx)
      })), cx
    }

    function Yx(xx) {
      null !== vx && (0, bx.logClientMeasurement)("wasm_compile_ahead", {
        hit: vx === xx ? 1 : 0
      }, {
        guessed: vx,
        loaded: xx
      })
    }

    function qx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === Ix) {
        var px;
        const gx = null !== (px = xx.joinStarted) && void 0 !== px ? px : () => !1;
        Ix = Promise.all([nx(xx), hx(gx)]).then((() => {}))
      }
      return Ix
    }

    function hx(xx) {
      return lx ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const px = await (0, kx.g)();
        null === px || xx() || "unloaded" !== (0, Zx.w)() || (vx = px.name, await (0, Px.e)([px, Ux.g], "low"))
      })().catch((xx => {
        console.warn(`${wx} the compile ahead of the join did not start: the join loads the client itself`, xx)
      })), lx
    }

    function nx() {
      let {
        joinStarted: xx = () => !1,
        language: px = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Nx ??= async function(xx, px) {
        if (!await async function(xx) {
            if (xx()) return !1;
            let px;
            try {
              var gx;
              const xx = await fetch((0, zx.e)("static/js/0b7cto.wasmJoinFiles.json"), {
                ...zx.c,
                priority: "low"
              });
              if (xx.ok && /\bno-store\b/.test(null !== (gx = xx.headers.get("Cache-Control")) && void 0 !== gx ? gx : "")) return !1;
              px = await (0, zx.f)(xx)
            } catch (Px) {
              return console.warn(`${wx} the join's chunk list did not load: the join downloads its chunks itself`, Px), !xx()
            }
            if (xx()) return !1;
            const Zx = document.createElement("link").relList.supports("prefetch");
            for (const Ux of px) {
              const xx = (0, zx.e)(Ux);
              Zx ? ox(xx) : (0, fx.b)(xx).catch((px => {
                console.warn(`${wx} prefetching ${xx} failed`, px)
              }))
            }
            return !0
          }(xx)) return;
        const gx = [(0, fx.b)((0, ax.d)())];
        (0, ax.b)(px) && gx.push((0, fx.b)((0, ax.g)()));
        await Promise.all(gx)
      }(xx, px).catch((xx => {
        console.warn(`${wx} the prefetch failed: the join downloads the client itself`, xx)
      })), Nx
    }

    function ox(xx) {
      const px = document.createElement("link");
      px.rel = "prefetch", px.href = xx, xx.endsWith(".js") && (px.crossOrigin = "anonymous"), document.head.appendChild(px)
    }
  },
  44771: (xx, px, gx) => {
    gx.d(px, {
      d: () => fx,
      e: () => zx
    });
    var Zx = gx(39226),
      Px = gx(44749),
      Ux = gx(5940),
      bx = gx(1012),
      Fx = gx(39475);
    async function fx(xx, px) {
      return await Promise.all([(0, Ux.f)(void 0, !0), (0, bx.q)()]), (0, Zx.p)(xx, Px.g, {
        ...px,
        memoryMaximumBytes: (0, Fx.q)()
      })
    }
    async function zx() {
      return await (0, Ux.f)(void 0, !0), (0, Zx.s)((0, Fx.q)())
    }
  },
  44762: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bloxd_wasm_models_bg.8a4767aec6c64ed36210.wasm"
  },
  44758: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/bloxd_wasm_workers_bg.bd68f91389f7c0e37bf4.wasm"
  },
  44749: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      g: () => Zx
    });
    const Zx = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new gx.U(gx(44758))
      }
    };
    const Px = {
      name: "bloxd_wasm_models",
      url: function() {
        return new gx.U(gx(44762))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);