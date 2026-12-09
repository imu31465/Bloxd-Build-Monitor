export const id = 80;
export const ids = [80];
export const modules = {
  40342: (tt, pt, ht) => {
    async function Lt(tt) {
      const pt = await fetch(tt, {
        priority: "low"
      });
      if (!pt.ok) throw new Error(`Fetching ${tt} failed: HTTP ${pt.status}`);
      const ht = pt.body.getReader();
      for (; !(await ht.read()).done;);
    }
    ht.d(pt, {
      d: () => Lt
    })
  },
  45492: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      prefetchWasmClient: () => Dt,
      probeWebgl2AheadOfJoin: () => mt.M,
      startJoinLoad: () => It,
      startLoadAheadOfJoin: () => Yt
    });
    var Lt = ht(3042),
      Rt = ht(39718),
      At = ht(45494),
      bt = ht(1532),
      Ut = ht(39943),
      Gt = (ht(40052), ht(40342)),
      et = ht(2795),
      kt = ht(2705),
      mt = ht(39934),
      Tt = ht(45518),
      Ot = ht(39913);
    const rt = "[bloxd-wasm-client]";
    let ft = null,
      Kt = null,
      it = null,
      qt = null,
      ot = null;

    function It() {
      return qt ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const tt = await (0, mt.I)();
        if (null === tt) return;
        if ((0, Ut.m)(tt)) return (0, mt.Q)("none"), void Qt("none");
        (0, mt.Q)(tt.backend);
        const pt = await tt.load();
        Qt(pt.name);
        const ht = "unloaded" === (0, Lt.u)();
        if (ht && (0, mt.o)(), !await (0, Tt.c)(pt)) return void console.warn(`${rt} the join's early wasm load failed: the boot loads the client itself`);
        if (!ht) return;
        const At = (0, Rt.l)(pt.name);
        void 0 !== At ? (0, bt.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(At.ms)
        }, {
          path: At.path,
          build: pt.name
        }) : console.warn(`${rt} the join's wasm load left no record of how it compiled ${pt.name}`)
      })().catch((tt => {
        console.warn(`${rt} the join's early wasm load did not start: the boot loads the client itself`, tt)
      })), qt
    }

    function Qt(tt) {
      null !== ot && (0, bt.logClientMeasurement)("wasm_compile_ahead", {
        hit: ot === tt ? 1 : 0
      }, {
        guessed: ot,
        loaded: tt
      })
    }

    function Yt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === it) {
        var pt;
        const ht = null !== (pt = tt.joinStarted) && void 0 !== pt ? pt : () => !1;
        it = Promise.all([Dt(tt), Bt(ht)]).then((() => {}))
      }
      return it
    }

    function Bt(tt) {
      return Kt ??= (async () => {
        if ("undefined" === typeof WebAssembly || (0, et.e)()) return;
        const pt = await (0, mt.j)();
        null === pt || tt() || "unloaded" !== (0, Lt.u)() || (ot = pt.name, await (0, Rt.d)([pt, At.f], "low"))
      })().catch((tt => {
        console.warn(`${rt} the compile ahead of the join did not start: the join loads the client itself`, tt)
      })), Kt
    }

    function Dt() {
      let {
        joinStarted: tt = () => !1,
        language: pt = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return ft ??= async function(tt, pt) {
        if (!await async function(tt) {
            if (tt()) return !1;
            let pt;
            try {
              var ht;
              const tt = await fetch((0, kt.g)("static/js/8wx45.wasmJoinFiles.json"), {
                ...kt.c,
                priority: "low"
              });
              if (tt.ok && /\bno-store\b/.test(null !== (ht = tt.headers.get("Cache-Control")) && void 0 !== ht ? ht : "")) return !1;
              pt = await (0, kt.h)(tt)
            } catch (Rt) {
              return console.warn(`${rt} the join's chunk list did not load: the join downloads its chunks itself`, Rt), !tt()
            }
            if (tt()) return !1;
            const Lt = document.createElement("link").relList.supports("prefetch");
            for (const At of pt) {
              const tt = (0, kt.g)(At);
              Lt ? Mt(tt) : (0, Gt.d)(tt).catch((pt => {
                console.warn(`${rt} prefetching ${tt} failed`, pt)
              }))
            }
            return !0
          }(tt)) return;
        const ht = [(0, Gt.d)((0, Ot.g)())];
        (0, Ot.e)(pt) && ht.push((0, Gt.d)((0, Ot.i)()));
        await Promise.all(ht)
      }(tt, pt).catch((tt => {
        console.warn(`${rt} the prefetch failed: the join downloads the client itself`, tt)
      })), ft
    }

    function Mt(tt) {
      const pt = document.createElement("link");
      pt.rel = "prefetch", pt.href = tt, tt.endsWith(".js") && (pt.crossOrigin = "anonymous"), document.head.appendChild(pt)
    }
  },
  45524: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At
    });
    var Lt = ht(39684),
      Rt = ht(2795);

    function At() {
      (0, Rt.e)() && (0, Lt.j)()
    }
  },
  45518: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => et,
      f: () => kt
    });
    var Lt = ht(39718),
      Rt = ht(45494),
      At = ht(6240),
      bt = ht(969),
      Ut = ht(39987),
      Gt = ht(45524);
    async function et(tt, pt) {
      return await Promise.all([(0, At.g)(void 0, !0), (0, bt.j)()]), (0, Gt.e)(), (0, Lt.n)(tt, Rt.f, {
        ...pt,
        memoryMaximumBytes: (0, Ut.p)()
      })
    }
    async function kt() {
      return await (0, At.g)(void 0, !0), (0, Lt.q)((0, Ut.p)())
    }
  },
  45509: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/bloxd_wasm_models_bg.547fdca1edfaa9779745.wasm"
  },
  45502: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/bloxd_wasm_workers_bg.8ca00e8925505873701d.wasm"
  },
  45494: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      f: () => Lt
    });
    const Lt = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new ht.U(ht(45502))
      }
    };
    const Rt = {
      name: "bloxd_wasm_models",
      url: function() {
        return new ht.U(ht(45509))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);