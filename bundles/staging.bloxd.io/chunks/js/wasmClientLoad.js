export const id = 81;
export const ids = [81];
export const modules = {
  40157: (ff, tf, If) => {
    async function bf(ff) {
      const tf = await fetch(ff, {
        priority: "low"
      });
      if (!tf.ok) throw new Error(`Fetching ${ff} failed: HTTP ${tf.status}`);
      const If = tf.body.getReader();
      for (; !(await If.read()).done;);
    }
    If.d(tf, {
      d: () => bf
    })
  },
  41979: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      prefetchWasmClient: () => Qf,
      probeWebgl2AheadOfJoin: () => Xf.eb,
      startJoinLoad: () => kf,
      startLoadAheadOfJoin: () => lf
    });
    var bf = If(3087),
      ef = If(42022),
      Lf = If(42e3),
      nf = If(41984),
      Ef = If(1494),
      af = If(39749),
      df = (If(39873), If(41998)),
      sf = If(40290),
      Df = If(40157),
      zf = If(2850),
      uf = If(2757),
      Xf = If(39740),
      of = If(42015),
      Cf = If(39705);
    const wf = "[bloxd-wasm-client]";
    let Uf = null,
      Jf = null,
      rf = null,
      Tf = null,
      Of = null;

    function kf() {
      return Tf ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const ff = await (0, Xf.ab)();
        if (null === ff) return;
        if ((0, af.z)(ff)) return (0, Xf.ib)("none"), void Kf("none");
        (0, Xf.ib)(ff.backend);
        const tf = await ff.load();
        Kf(tf.name);
        const If = "unloaded" === (0, bf.t)();
        if (If && (0, Xf.v)(), !await (0, of.c)(tf)) return void console.warn(`${wf} the join's early wasm load failed: the boot loads the client itself`);
        if (!If) return;
        const Lf = (0, ef.o)(tf.name);
        void 0 !== Lf ? (0, Ef.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(Lf.ms)
        }, {
          path: Lf.path,
          build: tf.name
        }) : console.warn(`${wf} the join's wasm load left no record of how it compiled ${tf.name}`)
      })().catch((ff => {
        console.warn(`${wf} the join's early wasm load did not start: the boot loads the client itself`, ff)
      })), Tf
    }

    function Kf(ff) {
      null !== Of && (0, Ef.logClientMeasurement)("wasm_compile_ahead", {
        hit: Of.name === ff ? 1 : 0
      }, {
        guessed: Of.name,
        loaded: ff,
        basis: Of.first ? "first" : "recorded"
      })
    }

    function lf() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === rf) {
        var tf;
        const If = performance.now();
        (0, sf.c)({
          step: "start"
        });
        const bf = null !== (tf = ff.joinStarted) && void 0 !== tf ? tf : () => !1;
        rf = Promise.all([Qf(ff), Bf(bf)]).then((ff => {
          let [tf, bf] = ff;
          (0, sf.c)({
            step: "finish",
            compile: bf,
            files: tf,
            ahead: (0, ef.l)(),
            tookMs: performance.now() - If
          })
        }))
      }
      return rf
    }

    function Bf(ff) {
      return Jf ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, zf.h)()) return "ios_low_memory";
        const tf = !(0, Xf.j)(),
          If = await (0, Xf.q)();
        return null === If ? "no_build" : ff() ? "join_first" : "unloaded" !== (0, bf.t)() ? "load_started" : (Of = {
          name: If.name,
          first: tf
        }, await (0, ef.h)([If, nf.h], "low"), If.name)
      })().catch((ff => (console.warn(`${wf} the compile ahead of the join did not start: the join loads the client itself`, ff), "failed"))), Jf
    }

    function Qf() {
      let {
        joinStarted: ff = () => !1,
        language: tf = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return Uf ??= async function(ff, tf) {
        const If = await async function(ff) {
          if (ff()) return "join_first";
          let tf;
          try {
            var If;
            const ff = await fetch((0, uf.i)("static/js/b4ruis.wasmJoinFiles.json"), {
              ...uf.e,
              priority: "low"
            });
            if (ff.ok && /\bno-store\b/.test(null !== (If = ff.headers.get("Cache-Control")) && void 0 !== If ? If : "")) return "no_store";
            tf = await (0, uf.m)(ff)
          } catch (ef) {
            return console.warn(`${wf} the join's chunk list did not load: the join downloads its chunks itself`, ef), ff() ? "join_first" : "list_failed"
          }
          if (ff()) return "join_first";
          const bf = document.createElement("link").relList.supports("prefetch");
          for (const Lf of tf) {
            const ff = (0, uf.i)(Lf);
            bf ? Yf(ff) : (0, Df.d)(ff).catch((tf => {
              console.warn(`${wf} prefetching ${ff} failed`, tf)
            }))
          }
          return "done"
        }(ff);
        if ("done" !== If && "list_failed" !== If) return If;
        const bf = [(0, Df.d)((0, Cf.h)())];
        (0, Cf.d)(tf) && bf.push((0, Df.d)((0, Cf.l)()));
        "undefined" !== typeof WebAssembly && ((0, df.e)(), bf.push((0, Lf.g)(nf.d)));
        return await Promise.all(bf), If
      }(ff, tf).catch((ff => (console.warn(`${wf} the prefetch failed: the join downloads the client itself`, ff), "failed"))), Uf
    }

    function Yf(ff) {
      const tf = document.createElement("link");
      tf.rel = "prefetch", tf.href = ff, ff.endsWith(".js") && (tf.crossOrigin = "anonymous"), document.head.appendChild(tf)
    }
  },
  40290: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef
    });
    var bf = If(1494);

    function ef(ff) {
      const tf = Math.round(performance.now());
      if ("finish" === ff.step) {
        const {
          tookMs: If,
          ...ef
        } = ff;
        (0, bf.logClientMeasurement)("wasm_load_ahead", {
          ms: tf,
          took: Math.round(If)
        }, ef)
      } else(0, bf.logClientMeasurement)("wasm_load_ahead", {
        ms: tf
      }, ff)
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);