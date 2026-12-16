export const id = 86;
export const ids = [86];
export const modules = {
  38105: (ww, Pw, Uw) => {
    async function Fw(ww) {
      const Pw = await fetch(ww, {
        priority: "low"
      });
      if (!Pw.ok) throw new Error(`Fetching ${ww} failed: HTTP ${Pw.status}`);
      const Uw = Pw.body.getReader();
      for (; !(await Uw.read()).done;);
    }
    Uw.d(Pw, {
      d: () => Fw
    })
  },
  43740: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      prefetchWasmClient: () => Mw,
      probeWebgl2AheadOfJoin: () => hw.S,
      startJoinLoad: () => lw,
      startLoadAheadOfJoin: () => Hw
    });
    var Fw = Uw(3392),
      Dw = Uw(43794),
      uw = Uw(43770),
      jw = Uw(43745),
      pw = Uw(1647),
      ow = Uw(41297),
      Lw = (Uw(41421), Uw(43762)),
      Kw = Uw(41769),
      tw = Uw(38105),
      ew = Uw(3142),
      Qw = Uw(3031),
      hw = Uw(41293),
      Ew = Uw(43789),
      Zw = Uw(41261);
    const gw = "[bloxd-wasm-client]";
    let Ww = null,
      nw = null,
      sw = null,
      aw = null,
      Aw = null;

    function lw() {
      return aw ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const ww = await (0, hw.O)();
        if (null === ww) return;
        if ((0, ow.x)(ww)) return (0, hw.U)("none"), void dw("none");
        (0, hw.U)(ww.backend);
        const Pw = await ww.load();
        dw(Pw.name);
        const Uw = "unloaded" === (0, Fw.v)();
        if (Uw && (0, hw.u)(), !await (0, Ew.c)(Pw)) return void console.warn(`${gw} the join's early wasm load failed: the boot loads the client itself`);
        if (!Uw) return;
        const uw = (0, Dw.o)(Pw.name);
        void 0 !== uw ? (0, pw.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(uw.ms)
        }, {
          path: uw.path,
          build: Pw.name
        }) : console.warn(`${gw} the join's wasm load left no record of how it compiled ${Pw.name}`)
      })().catch((ww => {
        console.warn(`${gw} the join's early wasm load did not start: the boot loads the client itself`, ww)
      })), aw
    }

    function dw(ww) {
      null !== Aw && (0, pw.logClientMeasurement)("wasm_compile_ahead", {
        hit: Aw.name === ww ? 1 : 0
      }, {
        guessed: Aw.name,
        loaded: ww,
        basis: Aw.first ? "first" : "recorded"
      })
    }

    function Hw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === sw) {
        var Pw;
        const Uw = performance.now();
        (0, Kw.c)({
          step: "start"
        });
        const Fw = null !== (Pw = ww.joinStarted) && void 0 !== Pw ? Pw : () => !1;
        sw = Promise.all([Mw(ww), qw(Fw)]).then((ww => {
          let [Pw, Fw] = ww;
          (0, Kw.c)({
            step: "finish",
            compile: Fw,
            files: Pw,
            ahead: (0, Dw.n)(),
            tookMs: performance.now() - Uw
          })
        }))
      }
      return sw
    }

    function qw(ww) {
      return nw ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, ew.m)()) return "ios_low_memory";
        const Pw = !(0, hw.h)(),
          Uw = await (0, hw.o)();
        return null === Uw ? "no_build" : ww() ? "join_first" : "unloaded" !== (0, Fw.v)() ? "load_started" : (Aw = {
          name: Uw.name,
          first: Pw
        }, await (0, Dw.h)([Uw, jw.g], "low"), Uw.name)
      })().catch((ww => (console.warn(`${gw} the compile ahead of the join did not start: the join loads the client itself`, ww), "failed"))), nw
    }

    function Mw() {
      let {
        joinStarted: ww = () => !1,
        language: Pw = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Ww ??= async function(ww, Pw) {
        const Uw = await async function(ww) {
          if (ww()) return "join_first";
          let Pw;
          try {
            var Uw;
            const ww = await fetch((0, Qw.h)("static/js/awn0ps.wasmJoinFiles.json"), {
              ...Qw.e,
              priority: "low"
            });
            if (ww.ok && /\bno-store\b/.test(null !== (Uw = ww.headers.get("Cache-Control")) && void 0 !== Uw ? Uw : "")) return "no_store";
            Pw = await (0, Qw.j)(ww)
          } catch (Dw) {
            return console.warn(`${gw} the join's chunk list did not load: the join downloads its chunks itself`, Dw), ww() ? "join_first" : "list_failed"
          }
          if (ww()) return "join_first";
          const Fw = document.createElement("link").relList.supports("prefetch");
          for (const uw of Pw) {
            const ww = (0, Qw.h)(uw);
            Fw ? mw(ww) : (0, tw.d)(ww).catch((Pw => {
              console.warn(`${gw} prefetching ${ww} failed`, Pw)
            }))
          }
          return "done"
        }(ww);
        if ("done" !== Uw && "list_failed" !== Uw) return Uw;
        const Fw = [(0, tw.d)((0, Zw.d)())];
        (0, Zw.c)(Pw) && Fw.push((0, tw.d)((0, Zw.e)()));
        "undefined" !== typeof WebAssembly && ((0, Lw.f)(), Fw.push((0, uw.k)(jw.d)));
        return await Promise.all(Fw), Uw
      }(ww, Pw).catch((ww => (console.warn(`${gw} the prefetch failed: the join downloads the client itself`, ww), "failed"))), Ww
    }

    function mw(ww) {
      const Pw = document.createElement("link");
      Pw.rel = "prefetch", Pw.href = ww, ww.endsWith(".js") && (Pw.crossOrigin = "anonymous"), document.head.appendChild(Pw)
    }
  },
  41769: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw
    });
    var Fw = Uw(1647);

    function Dw(ww) {
      const Pw = Math.round(performance.now());
      if ("finish" === ww.step) {
        const {
          tookMs: Uw,
          ...Dw
        } = ww;
        (0, Fw.logClientMeasurement)("wasm_load_ahead", {
          ms: Pw,
          took: Math.round(Uw)
        }, Dw)
      } else(0, Fw.logClientMeasurement)("wasm_load_ahead", {
        ms: Pw
      }, ww)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);