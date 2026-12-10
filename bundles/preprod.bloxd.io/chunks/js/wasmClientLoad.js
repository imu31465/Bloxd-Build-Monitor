export const id = 81;
export const ids = [81];
export const modules = {
  40136: (rr, Wr, or) => {
    async function mr(rr) {
      const Wr = await fetch(rr, {
        priority: "low"
      });
      if (!Wr.ok) throw new Error(`Fetching ${rr} failed: HTTP ${Wr.status}`);
      const or = Wr.body.getReader();
      for (; !(await or.read()).done;);
    }
    or.d(Wr, {
      b: () => mr
    })
  },
  42006: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      prefetchWasmClient: () => Ar,
      probeWebgl2AheadOfJoin: () => Br.W,
      startJoinLoad: () => Qr,
      startLoadAheadOfJoin: () => ar
    });
    var mr = or(3042),
      xr = or(42044),
      Vr = or(42030),
      Zr = or(42011),
      dr = or(1452),
      Rr = or(39731),
      gr = (or(39849), or(42026)),
      Xr = or(40276),
      nr = or(40136),
      Sr = or(2770),
      Er = or(2667),
      Br = or(39726),
      Nr = or(42042),
      Ur = or(39689);
    const zr = "[bloxd-wasm-client]";
    let Dr = null,
      pr = null,
      Kr = null,
      Lr = null,
      lr = null;

    function Qr() {
      return Lr ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const rr = await (0, Br.S)();
        if (null === rr) return;
        if ((0, Rr.u)(rr)) return (0, Br._)("none"), void Fr("none");
        (0, Br._)(rr.backend);
        const Wr = await rr.load();
        Fr(Wr.name);
        const or = "unloaded" === (0, mr.B)();
        if (or && (0, Br.r)(), !await (0, Nr.e)(Wr)) return void console.warn(`${zr} the join's early wasm load failed: the boot loads the client itself`);
        if (!or) return;
        const Vr = (0, xr.p)(Wr.name);
        void 0 !== Vr ? (0, dr.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(Vr.ms)
        }, {
          path: Vr.path,
          build: Wr.name
        }) : console.warn(`${zr} the join's wasm load left no record of how it compiled ${Wr.name}`)
      })().catch((rr => {
        console.warn(`${zr} the join's early wasm load did not start: the boot loads the client itself`, rr)
      })), Lr
    }

    function Fr(rr) {
      null !== lr && (0, dr.logClientMeasurement)("wasm_compile_ahead", {
        hit: lr.name === rr ? 1 : 0
      }, {
        guessed: lr.name,
        loaded: rr,
        basis: lr.first ? "first" : "recorded"
      })
    }

    function ar() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === Kr) {
        var Wr;
        const or = performance.now();
        (0, Xr.c)({
          step: "start"
        });
        const mr = null !== (Wr = rr.joinStarted) && void 0 !== Wr ? Wr : () => !1;
        Kr = Promise.all([Ar(rr), Cr(mr)]).then((rr => {
          let [Wr, mr] = rr;
          (0, Xr.c)({
            step: "finish",
            compile: mr,
            files: Wr,
            ahead: (0, xr.l)(),
            tookMs: performance.now() - or
          })
        }))
      }
      return Kr
    }

    function Cr(rr) {
      return pr ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, Sr.k)()) return "ios_low_memory";
        const Wr = !(0, Br.f)(),
          or = await (0, Br.m)();
        return null === or ? "no_build" : rr() ? "join_first" : "unloaded" !== (0, mr.B)() ? "load_started" : (lr = {
          name: or.name,
          first: Wr
        }, await (0, xr.h)([or, Zr.d], "low"), or.name)
      })().catch((rr => (console.warn(`${zr} the compile ahead of the join did not start: the join loads the client itself`, rr), "failed"))), pr
    }

    function Ar() {
      let {
        joinStarted: rr = () => !1,
        language: Wr = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Dr ??= async function(rr, Wr) {
        const or = await async function(rr) {
          if (rr()) return "join_first";
          let Wr;
          try {
            var or;
            const rr = await fetch((0, Er.d)("static/js/u5xdw.wasmJoinFiles.json"), {
              ...Er.c,
              priority: "low"
            });
            if (rr.ok && /\bno-store\b/.test(null !== (or = rr.headers.get("Cache-Control")) && void 0 !== or ? or : "")) return "no_store";
            Wr = await (0, Er.g)(rr)
          } catch (xr) {
            return console.warn(`${zr} the join's chunk list did not load: the join downloads its chunks itself`, xr), rr() ? "join_first" : "list_failed"
          }
          if (rr()) return "join_first";
          const mr = document.createElement("link").relList.supports("prefetch");
          for (const Vr of Wr) {
            const rr = (0, Er.d)(Vr);
            mr ? fr(rr) : (0, nr.b)(rr).catch((Wr => {
              console.warn(`${zr} prefetching ${rr} failed`, Wr)
            }))
          }
          return "done"
        }(rr);
        if ("done" !== or && "list_failed" !== or) return or;
        const mr = [(0, nr.b)((0, Ur.d)())];
        (0, Ur.c)(Wr) && mr.push((0, nr.b)((0, Ur.g)()));
        "undefined" !== typeof WebAssembly && ((0, gr.h)(), mr.push((0, Vr.e)(Zr.b)));
        return await Promise.all(mr), or
      }(rr, Wr).catch((rr => (console.warn(`${zr} the prefetch failed: the join downloads the client itself`, rr), "failed"))), Dr
    }

    function fr(rr) {
      const Wr = document.createElement("link");
      Wr.rel = "prefetch", Wr.href = rr, rr.endsWith(".js") && (Wr.crossOrigin = "anonymous"), document.head.appendChild(Wr)
    }
  },
  40276: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => xr
    });
    var mr = or(1452);

    function xr(rr) {
      const Wr = Math.round(performance.now());
      if ("finish" === rr.step) {
        const {
          tookMs: or,
          ...xr
        } = rr;
        (0, mr.logClientMeasurement)("wasm_load_ahead", {
          ms: Wr,
          took: Math.round(or)
        }, xr)
      } else(0, mr.logClientMeasurement)("wasm_load_ahead", {
        ms: Wr
      }, rr)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);