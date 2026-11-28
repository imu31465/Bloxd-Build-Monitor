export const id = 71;
export const ids = [71];
export const modules = {
  37853: (tt, jt, bt) => {
    async function dt(tt) {
      const jt = await fetch(tt, {
        priority: "low"
      });
      if (!jt.ok) throw new Error(`Fetching ${tt} failed: HTTP ${jt.status}`);
      const bt = jt.body.getReader();
      for (; !(await bt.read()).done;);
    }
    bt.d(jt, {
      e: () => dt
    })
  },
  42523: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      prefetchWasmClient: () => Yt,
      probeWebgl2AheadOfJoin: () => Jt.W,
      startJoinLoad: () => Rt,
      startLoadAheadOfJoin: () => lt
    });
    var dt = bt(2395),
      qt = bt(37577),
      Kt = bt(42531),
      Wt = bt(1344),
      Dt = bt(42551),
      Qt = (bt(42576), bt(37853)),
      Ct = bt(2307),
      Jt = bt(42587),
      Vt = bt(42692),
      pt = bt(37713);
    const It = "[bloxd-wasm-client]";
    let Tt = null,
      nt = null,
      ot = null,
      rt = null,
      it = null;

    function Rt() {
      return rt ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const tt = await (0, Jt.U)();
        if (null === tt) return;
        if ((0, Dt.n)(tt)) return (0, Jt.X)("none"), void zt("none");
        (0, Jt.X)(tt.backend);
        const jt = await tt.load();
        zt(jt.name);
        const bt = "unloaded" === (0, dt.D)();
        if (bt && (0, Jt.p)(), !await (0, Vt.b)(jt)) return void console.warn(`${It} the join's early wasm load failed: the boot loads the client itself`);
        if (!bt) return;
        const Kt = (0, qt.k)(jt.name);
        void 0 !== Kt ? (0, Wt.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(Kt.ms)
        }, {
          path: Kt.path,
          build: jt.name
        }) : console.warn(`${It} the join's wasm load left no record of how it compiled ${jt.name}`)
      })().catch((tt => {
        console.warn(`${It} the join's early wasm load did not start: the boot loads the client itself`, tt)
      })), rt
    }

    function zt(tt) {
      null !== it && (0, Wt.logClientMeasurement)("wasm_compile_ahead", {
        hit: it === tt ? 1 : 0
      }, {
        guessed: it,
        loaded: tt
      })
    }

    function lt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === ot) {
        var jt;
        const bt = null !== (jt = tt.joinStarted) && void 0 !== jt ? jt : () => !1;
        ot = Promise.all([Yt(tt), Bt(bt)]).then((() => {}))
      }
      return ot
    }

    function Bt(tt) {
      return nt ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const jt = await (0, Jt.m)();
        null === jt || tt() || "unloaded" !== (0, dt.D)() || (it = jt.name, await (0, qt.e)([jt, Kt.i], "low"))
      })().catch((tt => {
        console.warn(`${It} the compile ahead of the join did not start: the join loads the client itself`, tt)
      })), nt
    }

    function Yt() {
      let {
        joinStarted: tt = () => !1,
        language: jt = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Tt ??= async function(tt, jt) {
        if (!await async function(tt) {
            if (tt()) return !1;
            let jt;
            try {
              var bt;
              const tt = await fetch((0, Ct.d)("static/js/2ftl9.wasmJoinFiles.json"), {
                ...Ct.c,
                priority: "low"
              });
              if (tt.ok && /\bno-store\b/.test(null !== (bt = tt.headers.get("Cache-Control")) && void 0 !== bt ? bt : "")) return !1;
              jt = await (0, Ct.h)(tt)
            } catch (qt) {
              return console.warn(`${It} the join's chunk list did not load: the join downloads its chunks itself`, qt), !tt()
            }
            if (tt()) return !1;
            const dt = document.createElement("link").relList.supports("prefetch");
            for (const Kt of jt) {
              const tt = (0, Ct.d)(Kt);
              dt ? Nt(tt) : (0, Qt.e)(tt).catch((jt => {
                console.warn(`${It} prefetching ${tt} failed`, jt)
              }))
            }
            return !0
          }(tt)) return;
        const bt = [(0, Qt.e)((0, pt.g)())];
        (0, pt.e)(jt) && bt.push((0, Qt.e)((0, pt.h)()));
        await Promise.all(bt)
      }(tt, jt).catch((tt => {
        console.warn(`${It} the prefetch failed: the join downloads the client itself`, tt)
      })), Tt
    }

    function Nt(tt) {
      const jt = document.createElement("link");
      jt.rel = "prefetch", jt.href = tt, tt.endsWith(".js") && (jt.crossOrigin = "anonymous"), document.head.appendChild(jt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);