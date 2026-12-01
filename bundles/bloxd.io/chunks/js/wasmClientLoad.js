export const id = 72;
export const ids = [72];
export const modules = {
  38816: (xx, Hx, Ox) => {
    async function rx(xx) {
      const Hx = await fetch(xx, {
        priority: "low"
      });
      if (!Hx.ok) throw new Error(`Fetching ${xx} failed: HTTP ${Hx.status}`);
      const Ox = Hx.body.getReader();
      for (; !(await Ox.read()).done;);
    }
    Ox.d(Hx, {
      e: () => rx
    })
  },
  43409: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      prefetchWasmClient: () => Wx,
      probeWebgl2AheadOfJoin: () => Dx.Q,
      startJoinLoad: () => Tx,
      startLoadAheadOfJoin: () => Px
    });
    var rx = Ox(2671),
      Kx = Ox(38270),
      hx = Ox(43416),
      cx = Ox(1518),
      Jx = Ox(38455),
      tx = (Ox(38567), Ox(38816)),
      Sx = Ox(2572),
      Dx = Ox(38447),
      ox = Ox(43437),
      ix = Ox(38424);
    const Xx = "[bloxd-wasm-client]";
    let Ix = null,
      jx = null,
      Nx = null,
      Ax = null,
      fx = null;

    function Tx() {
      return Ax ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const xx = await (0, Dx.M)();
        if (null === xx) return;
        if ((0, Jx.m)(xx)) return (0, Dx.R)("none"), void ax("none");
        (0, Dx.R)(xx.backend);
        const Hx = await xx.load();
        ax(Hx.name);
        const Ox = "unloaded" === (0, rx.z)();
        if (Ox && (0, Dx.l)(), !await (0, ox.e)(Hx)) return void console.warn(`${Xx} the join's early wasm load failed: the boot loads the client itself`);
        if (!Ox) return;
        const hx = (0, Kx.l)(Hx.name);
        void 0 !== hx ? (0, cx.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(hx.ms)
        }, {
          path: hx.path,
          build: Hx.name
        }) : console.warn(`${Xx} the join's wasm load left no record of how it compiled ${Hx.name}`)
      })().catch((xx => {
        console.warn(`${Xx} the join's early wasm load did not start: the boot loads the client itself`, xx)
      })), Ax
    }

    function ax(xx) {
      null !== fx && (0, cx.logClientMeasurement)("wasm_compile_ahead", {
        hit: fx === xx ? 1 : 0
      }, {
        guessed: fx,
        loaded: xx
      })
    }

    function Px() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === Nx) {
        var Hx;
        const Ox = null !== (Hx = xx.joinStarted) && void 0 !== Hx ? Hx : () => !1;
        Nx = Promise.all([Wx(xx), zx(Ox)]).then((() => {}))
      }
      return Nx
    }

    function zx(xx) {
      return jx ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const Hx = await (0, Dx.h)();
        null === Hx || xx() || "unloaded" !== (0, rx.z)() || (fx = Hx.name, await (0, Kx.b)([Hx, hx.e], "low"))
      })().catch((xx => {
        console.warn(`${Xx} the compile ahead of the join did not start: the join loads the client itself`, xx)
      })), jx
    }

    function Wx() {
      let {
        joinStarted: xx = () => !1,
        language: Hx = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Ix ??= async function(xx, Hx) {
        if (!await async function(xx) {
            if (xx()) return !1;
            let Hx;
            try {
              var Ox;
              const xx = await fetch((0, Sx.f)("static/js/2goem.wasmJoinFiles.json"), {
                ...Sx.c,
                priority: "low"
              });
              if (xx.ok && /\bno-store\b/.test(null !== (Ox = xx.headers.get("Cache-Control")) && void 0 !== Ox ? Ox : "")) return !1;
              Hx = await (0, Sx.g)(xx)
            } catch (Kx) {
              return console.warn(`${Xx} the join's chunk list did not load: the join downloads its chunks itself`, Kx), !xx()
            }
            if (xx()) return !1;
            const rx = document.createElement("link").relList.supports("prefetch");
            for (const hx of Hx) {
              const xx = (0, Sx.f)(hx);
              rx ? Yx(xx) : (0, tx.e)(xx).catch((Hx => {
                console.warn(`${Xx} prefetching ${xx} failed`, Hx)
              }))
            }
            return !0
          }(xx)) return;
        const Ox = [(0, tx.e)((0, ix.f)())];
        (0, ix.c)(Hx) && Ox.push((0, tx.e)((0, ix.i)()));
        await Promise.all(Ox)
      }(xx, Hx).catch((xx => {
        console.warn(`${Xx} the prefetch failed: the join downloads the client itself`, xx)
      })), Ix
    }

    function Yx(xx) {
      const Hx = document.createElement("link");
      Hx.rel = "prefetch", Hx.href = xx, xx.endsWith(".js") && (Hx.crossOrigin = "anonymous"), document.head.appendChild(Hx)
    }
  },
  43437: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => tx,
      h: () => Sx
    });
    var rx = Ox(38270),
      Kx = Ox(43416),
      hx = Ox(5471),
      cx = Ox(369),
      Jx = Ox(38496);
    async function tx(xx, Hx) {
      return await Promise.all([(0, hx.m)(void 0, !0), (0, cx.o)()]), (0, rx.p)(xx, Kx.e, {
        ...Hx,
        memoryMaximumBytes: (0, Jx.l)()
      })
    }
    async function Sx() {
      return await (0, hx.m)(void 0, !0), (0, rx.r)((0, Jx.l)())
    }
  },
  43429: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/bloxd_wasm_models_bg.8952598f71e08ad918ef.wasm"
  },
  43420: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/bloxd_wasm_workers_bg.44ccf964b1fd1da44b7b.wasm"
  },
  43416: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx,
      e: () => rx
    });
    const rx = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new Ox.U(Ox(43420))
      }
    };
    const Kx = {
      name: "bloxd_wasm_models",
      url: function() {
        return new Ox.U(Ox(43429))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);