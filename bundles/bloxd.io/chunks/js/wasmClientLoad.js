export const id = 75;
export const ids = [75];
export const modules = {
  38618: (rr, Lr, tr) => {
    async function pr(rr) {
      const Lr = await fetch(rr, {
        priority: "low"
      });
      if (!Lr.ok) throw new Error(`Fetching ${rr} failed: HTTP ${Lr.status}`);
      const tr = Lr.body.getReader();
      for (; !(await tr.read()).done;);
    }
    tr.d(Lr, {
      c: () => pr
    })
  },
  43440: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      prefetchWasmClient: () => cr,
      probeWebgl2AheadOfJoin: () => Rr.K,
      startJoinLoad: () => wr,
      startLoadAheadOfJoin: () => jr
    });
    var pr = tr(2622),
      sr = tr(38103),
      Kr = tr(43447),
      Cr = tr(1446),
      br = tr(38273),
      kr = (tr(38385), tr(38618)),
      Sr = tr(2529),
      Rr = tr(38271),
      Nr = tr(43466),
      yr = tr(38250);
    const qr = "[bloxd-wasm-client]";
    let Br = null,
      ar = null,
      er = null,
      Zr = null,
      vr = null;

    function wr() {
      return Zr ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const rr = await (0, Rr.H)();
        if (null === rr) return;
        if ((0, br.t)(rr)) return (0, Rr.M)("none"), void xr("none");
        (0, Rr.M)(rr.backend);
        const Lr = await rr.load();
        xr(Lr.name);
        const tr = "unloaded" === (0, pr.E)();
        if (tr && (0, Rr.o)(), !await (0, Nr.b)(Lr)) return void console.warn(`${qr} the join's early wasm load failed: the boot loads the client itself`);
        if (!tr) return;
        const Kr = (0, sr.i)(Lr.name);
        void 0 !== Kr ? (0, Cr.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(Kr.ms)
        }, {
          path: Kr.path,
          build: Lr.name
        }) : console.warn(`${qr} the join's wasm load left no record of how it compiled ${Lr.name}`)
      })().catch((rr => {
        console.warn(`${qr} the join's early wasm load did not start: the boot loads the client itself`, rr)
      })), Zr
    }

    function xr(rr) {
      null !== vr && (0, Cr.logClientMeasurement)("wasm_compile_ahead", {
        hit: vr === rr ? 1 : 0
      }, {
        guessed: vr,
        loaded: rr
      })
    }

    function jr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === er) {
        var Lr;
        const tr = null !== (Lr = rr.joinStarted) && void 0 !== Lr ? Lr : () => !1;
        er = Promise.all([cr(rr), gr(tr)]).then((() => {}))
      }
      return er
    }

    function gr(rr) {
      return ar ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const Lr = await (0, Rr.k)();
        null === Lr || rr() || "unloaded" !== (0, pr.E)() || (vr = Lr.name, await (0, sr.d)([Lr, Kr.c], "low"))
      })().catch((rr => {
        console.warn(`${qr} the compile ahead of the join did not start: the join loads the client itself`, rr)
      })), ar
    }

    function cr() {
      let {
        joinStarted: rr = () => !1,
        language: Lr = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Br ??= async function(rr, Lr) {
        if (!await async function(rr) {
            if (rr()) return !1;
            let Lr;
            try {
              var tr;
              const rr = await fetch((0, Sr.d)("static/js/31brog.wasmJoinFiles.json"), {
                ...Sr.c,
                priority: "low"
              });
              if (rr.ok && /\bno-store\b/.test(null !== (tr = rr.headers.get("Cache-Control")) && void 0 !== tr ? tr : "")) return !1;
              Lr = await (0, Sr.e)(rr)
            } catch (sr) {
              return console.warn(`${qr} the join's chunk list did not load: the join downloads its chunks itself`, sr), !rr()
            }
            if (rr()) return !1;
            const pr = document.createElement("link").relList.supports("prefetch");
            for (const Kr of Lr) {
              const rr = (0, Sr.d)(Kr);
              pr ? lr(rr) : (0, kr.c)(rr).catch((Lr => {
                console.warn(`${qr} prefetching ${rr} failed`, Lr)
              }))
            }
            return !0
          }(rr)) return;
        const tr = [(0, kr.c)((0, yr.d)())];
        (0, yr.b)(Lr) && tr.push((0, kr.c)((0, yr.g)()));
        await Promise.all(tr)
      }(rr, Lr).catch((rr => {
        console.warn(`${qr} the prefetch failed: the join downloads the client itself`, rr)
      })), Br
    }

    function lr(rr) {
      const Lr = document.createElement("link");
      Lr.rel = "prefetch", Lr.href = rr, rr.endsWith(".js") && (Lr.crossOrigin = "anonymous"), document.head.appendChild(Lr)
    }
  },
  43466: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => kr,
      e: () => Sr
    });
    var pr = tr(38103),
      sr = tr(43447),
      Kr = tr(5491),
      Cr = tr(346),
      br = tr(38308);
    async function kr(rr, Lr) {
      return await Promise.all([(0, Kr.k)(void 0, !0), (0, Cr.l)()]), (0, pr.m)(rr, sr.c, {
        ...Lr,
        memoryMaximumBytes: (0, br.l)()
      })
    }
    async function Sr() {
      return await (0, Kr.k)(void 0, !0), (0, pr.p)((0, br.l)())
    }
  },
  43462: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/bloxd_wasm_models_bg.dad78c9774691eaa2d35.wasm"
  },
  43454: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/bloxd_wasm_workers_bg.112633cd7cdf091dfa47.wasm"
  },
  43447: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr,
      c: () => pr
    });
    const pr = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new tr.U(tr(43454))
      }
    };
    const sr = {
      name: "bloxd_wasm_models",
      url: function() {
        return new tr.U(tr(43462))
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);