export const id = 81;
export const ids = [81];
export const modules = {
  37662: (pp, op, gp) => {
    async function Zp(pp) {
      const op = await fetch(pp, {
        priority: "low"
      });
      if (!op.ok) throw new Error(`Fetching ${pp} failed: HTTP ${op.status}`);
      const gp = op.body.getReader();
      for (; !(await gp.read()).done;);
    }
    gp.d(op, {
      b: () => Zp
    })
  },
  42975: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      prefetchWasmClient: () => sp,
      probeWebgl2AheadOfJoin: () => qp.$,
      startJoinLoad: () => Rp,
      startLoadAheadOfJoin: () => Ap
    });
    var Zp = gp(3339),
      Tp = gp(43031),
      zp = gp(43008),
      Op = gp(42983),
      Dp = gp(1682),
      ap = gp(40781),
      Bp = (gp(40898), gp(43e3)),
      Ip = gp(41265),
      lp = gp(37662),
      bp = gp(3084),
      jp = gp(2988),
      qp = gp(40776),
      Cp = gp(43022),
      ip = gp(40735);
    const Up = "[bloxd-wasm-client]";
    let rp = null,
      dp = null,
      Vp = null,
      vp = null,
      Sp = null;

    function Rp() {
      return vp ??= (async () => {
        if ("undefined" === typeof WebAssembly) return;
        const pp = await (0, qp.Z)();
        if (null === pp) return;
        if ((0, ap.C)(pp)) return (0, qp.db)("none"), void Fp("none");
        (0, qp.db)(pp.backend);
        const op = await pp.load();
        Fp(op.name);
        const gp = "unloaded" === (0, Zp.u)();
        if (gp && (0, qp.x)(), !await (0, Cp.b)(op)) return void console.warn(`${Up} the join's early wasm load failed: the boot loads the client itself`);
        if (!gp) return;
        const zp = (0, Tp.m)(op.name);
        void 0 !== zp ? (0, Dp.logClientMeasurement)("wasm_join_compile", {
          ms: Math.round(zp.ms)
        }, {
          path: zp.path,
          build: op.name
        }) : console.warn(`${Up} the join's wasm load left no record of how it compiled ${op.name}`)
      })().catch((pp => {
        console.warn(`${Up} the join's early wasm load did not start: the boot loads the client itself`, pp)
      })), vp
    }

    function Fp(pp) {
      null !== Sp && (0, Dp.logClientMeasurement)("wasm_compile_ahead", {
        hit: Sp.name === pp ? 1 : 0
      }, {
        guessed: Sp.name,
        loaded: pp,
        basis: Sp.first ? "first" : "recorded"
      })
    }

    function Ap() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      if (null === Vp) {
        var op;
        const gp = performance.now();
        (0, Ip.c)({
          step: "start"
        });
        const Zp = null !== (op = pp.joinStarted) && void 0 !== op ? op : () => !1;
        Vp = Promise.all([sp(pp), yp(Zp)]).then((pp => {
          let [op, Zp] = pp;
          (0, Ip.c)({
            step: "finish",
            compile: Zp,
            files: op,
            ahead: (0, Tp.k)(),
            tookMs: performance.now() - gp
          })
        }))
      }
      return Vp
    }

    function yp(pp) {
      return dp ??= (async () => {
        if ("undefined" === typeof WebAssembly) return "no_wasm";
        if ((0, bp.i)()) return "ios_low_memory";
        const op = !(0, qp.j)(),
          gp = await (0, qp.r)();
        return null === gp ? "no_build" : pp() ? "join_first" : "unloaded" !== (0, Zp.u)() ? "load_started" : (Sp = {
          name: gp.name,
          first: op
        }, await (0, Tp.f)([gp, Op.g], "low"), gp.name)
      })().catch((pp => (console.warn(`${Up} the compile ahead of the join did not start: the join loads the client itself`, pp), "failed"))), dp
    }

    function sp() {
      let {
        joinStarted: pp = () => !1,
        language: op = ""
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return rp ??= async function(pp, op) {
        const gp = await async function(pp) {
          if (pp()) return "join_first";
          let op;
          try {
            var gp;
            const pp = await fetch((0, jp.d)("static/js/wzxp2c.wasmJoinFiles.json"), {
              ...jp.c,
              priority: "low"
            });
            if (pp.ok && /\bno-store\b/.test(null !== (gp = pp.headers.get("Cache-Control")) && void 0 !== gp ? gp : "")) return "no_store";
            op = await (0, jp.g)(pp)
          } catch (Tp) {
            return console.warn(`${Up} the join's chunk list did not load: the join downloads its chunks itself`, Tp), pp() ? "join_first" : "list_failed"
          }
          if (pp()) return "join_first";
          const Zp = document.createElement("link").relList.supports("prefetch");
          for (const zp of op) {
            const pp = (0, jp.d)(zp);
            Zp ? Jp(pp) : (0, lp.b)(pp).catch((op => {
              console.warn(`${Up} prefetching ${pp} failed`, op)
            }))
          }
          return "done"
        }(pp);
        if ("done" !== gp && "list_failed" !== gp) return gp;
        const Zp = [(0, lp.b)((0, ip.f)())];
        (0, ip.c)(op) && Zp.push((0, lp.b)((0, ip.g)()));
        "undefined" !== typeof WebAssembly && ((0, Bp.e)(), Zp.push((0, zp.h)(Op.c)));
        return await Promise.all(Zp), gp
      }(pp, op).catch((pp => (console.warn(`${Up} the prefetch failed: the join downloads the client itself`, pp), "failed"))), rp
    }

    function Jp(pp) {
      const op = document.createElement("link");
      op.rel = "prefetch", op.href = pp, pp.endsWith(".js") && (op.crossOrigin = "anonymous"), document.head.appendChild(op)
    }
  },
  41265: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp
    });
    var Zp = gp(1682);

    function Tp(pp) {
      const op = Math.round(performance.now());
      if ("finish" === pp.step) {
        const {
          tookMs: gp,
          ...Tp
        } = pp;
        (0, Zp.logClientMeasurement)("wasm_load_ahead", {
          ms: op,
          took: Math.round(gp)
        }, Tp)
      } else(0, Zp.logClientMeasurement)("wasm_load_ahead", {
        ms: op
      }, pp)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);