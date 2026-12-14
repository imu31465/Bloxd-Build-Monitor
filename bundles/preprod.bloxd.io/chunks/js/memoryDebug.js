export const id = 53;
export const ids = [53];
export const modules = {
  7318: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      startMemoryDebug: () => Rp
    });
    var Zp = gp(3339),
      Tp = gp(1735);
    const zp = 6e4,
      Op = 5,
      Dp = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const ap = 900,
      Bp = 30;
    const Ip = 2e3,
      lp = 20,
      bp = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class jp {
      constructor(pp) {
        this.startMs = pp, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(pp) {
        this.samples++;
        for (const gp of bp) {
          const Zp = qp(pp[gp]);
          var op;
          if (null !== Zp) this.peak.set(gp, Math.max(null !== (op = this.peak.get(gp)) && void 0 !== op ? op : Zp, Zp))
        }
      }
      inGame(pp, op) {
        this.sample(op), null === this.inGameMs && (this.inGameMs = pp, this.inGameFootprintMiB = qp(op.footprintMiB), this.inGameGpuMiB = qp(op.gpuMiB))
      }
      due(pp) {
        return null !== this.inGameMs ? pp - this.inGameMs >= 6e4 ? "settled" : null : pp - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(pp, op) {
        const gp = [`join peak (${pp}): joinS=${Cp(op-this.startMs)}`];
        null !== this.inGameMs && gp.push(`inGameS=${Cp(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && gp.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && gp.push(`inGameGpuMiB=${this.inGameGpuMiB}`), gp.push(`samples=${this.samples}`);
        for (const Zp of bp) {
          const pp = this.peak.get(Zp);
          void 0 !== pp && gp.push(`${Zp}=${pp}`)
        }
        return gp.join(" ")
      }
    }

    function qp(pp) {
      return "number" === typeof pp && Number.isFinite(pp) ? pp : null
    }

    function Cp(pp) {
      return Math.round(pp / 100) / 10
    }
    var ip = gp(18),
      Up = gp(1259),
      rp = gp(20);
    const dp = [];
    let Vp = 0,
      vp = null,
      Sp = 0;

    function Rp() {
      (0, Tp.p)() && (0, Tp.u)(yp), Ap(), setInterval(Ap, zp),
        function() {
          let pp = ip.b.get("gameState");
          (0, ip.h)(pp) && Jp();
          rp.e.subscribe("appManagerUpdated|gameState", (op => {
            const gp = function(pp, op, gp, Zp) {
              return Zp.loading(op) && !Zp.loading(pp) ? gp ? "restart" : "start" : gp ? Zp.inGame(op) ? "inGame" : Zp.loading(op) ? null : "end" : null
            }(pp, op, null !== vp, sp);
            if (pp = op, "restart" !== gp && "end" !== gp || Lp("left"), "start" === gp || "restart" === gp) Jp();
            else if ("inGame" === gp) {
              var Zp;
              null === (Zp = vp) || void 0 === Zp || Zp.peak.inGame(performance.now(), Fp().snapshot)
            }
          }))
        }()
    }

    function Fp() {
      var pp;
      const {
        client: op,
        playedS: gp,
        snapshot: Tp
      } = (0, Up.s)(), zp = null !== (pp = Tp.wasmMainMiB) && void 0 !== pp ? pp : function() {
        try {
          return (0, Up._)((0, Zp.o)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: op,
        playedS: gp,
        hidden: document.hidden,
        snapshot: {
          ...Tp,
          wasmMainMiB: zp
        }
      }
    }

    function Ap() {
      const pp = Fp(),
        op = function(pp) {
          let {
            client: op,
            playedS: gp,
            hidden: Zp,
            snapshot: Tp
          } = pp;
          const zp = [`client=${null!==op&&void 0!==op?op:"none"}`];
          null !== gp && zp.push(`playedS=${gp}`);
          const Op = Tp.pageAgeS;
          "number" === typeof Op && zp.push(`pageAgeS=${Op}`), zp.push("hidden=" + (Zp ? 1 : 0));
          for (const ap of Dp) {
            const pp = Tp[ap];
            "number" === typeof pp && Number.isFinite(pp) && zp.push(`${ap}=${pp}`)
          }
          return zp.join(" ")
        }(pp);
      if (!(0, Tp.p)()) return void(0, Tp.l)("memory", op);
      dp.push(op);
      const gp = Vp < Bp && function(pp) {
        let {
          client: op,
          playedS: gp,
          hidden: Zp,
          snapshot: Tp
        } = pp;
        return "home" === op && !0 === Tp.afterJoin && !Zp && null !== gp && gp < ap
      }(pp);
      gp && Vp++, (gp || dp.length >= Op) && yp()
    }

    function yp() {
      for (const pp of dp.splice(0))(0, Tp.l)("memory", pp)
    }
    const sp = {
      loading: ip.h,
      inGame: pp => "inGame" === pp
    };

    function Jp() {
      if (Sp >= lp) return;
      const pp = new jp(performance.now());
      pp.sample(Fp().snapshot);
      const op = setInterval((() => {
        pp.sample(Fp().snapshot);
        const op = pp.due(performance.now());
        null !== op && Lp(op)
      }), Ip);
      vp = {
        peak: pp,
        timer: op
      }
    }

    function Lp(pp) {
      null !== vp && (clearInterval(vp.timer), Sp++, (0, Tp.l)("memory", vp.peak.line(pp, performance.now())), vp = null)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);