export const id = 52;
export const ids = [52];
export const modules = {
  6724: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      startMemoryDebug: () => zb
    });
    var Yb = Qb(2975),
      Vb = Qb(4419);
    const Hb = 6e4,
      Sb = 5,
      rb = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const fb = 900,
      mb = 30;
    const Ab = 2e3,
      Fb = 20,
      wb = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class Xb {
      constructor(bb) {
        this.startMs = bb, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(bb) {
        this.samples++;
        for (const Qb of wb) {
          const Yb = Gb(bb[Qb]);
          var Lb;
          if (null !== Yb) this.peak.set(Qb, Math.max(null !== (Lb = this.peak.get(Qb)) && void 0 !== Lb ? Lb : Yb, Yb))
        }
      }
      inGame(bb, Lb) {
        this.sample(Lb), null === this.inGameMs && (this.inGameMs = bb, this.inGameFootprintMiB = Gb(Lb.footprintMiB), this.inGameGpuMiB = Gb(Lb.gpuMiB))
      }
      due(bb) {
        return null !== this.inGameMs ? bb - this.inGameMs >= 6e4 ? "settled" : null : bb - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(bb, Lb) {
        const Qb = [`join peak (${bb}): joinS=${Tb(Lb-this.startMs)}`];
        null !== this.inGameMs && Qb.push(`inGameS=${Tb(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && Qb.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && Qb.push(`inGameGpuMiB=${this.inGameGpuMiB}`), Qb.push(`samples=${this.samples}`);
        for (const Yb of wb) {
          const bb = this.peak.get(Yb);
          void 0 !== bb && Qb.push(`${Yb}=${bb}`)
        }
        return Qb.join(" ")
      }
    }

    function Gb(bb) {
      return "number" === typeof bb && Number.isFinite(bb) ? bb : null
    }

    function Tb(bb) {
      return Math.round(bb / 100) / 10
    }
    var kb = Qb(23),
      ib = Qb(1057),
      ab = Qb(30);
    const lb = [];
    let Nb = 0,
      sb = null,
      xb = 0;

    function zb() {
      (0, Vb.r)() && (0, Vb.z)(Jb), gb(), setInterval(gb, Hb),
        function() {
          let bb = kb.c.get("gameState");
          (0, kb.f)(bb) && Kb();
          ab.i.subscribe("appManagerUpdated|gameState", (Lb => {
            const Qb = function(bb, Lb, Qb, Yb) {
              return Yb.loading(Lb) && !Yb.loading(bb) ? Qb ? "restart" : "start" : Qb ? Yb.inGame(Lb) ? "inGame" : Yb.loading(Lb) ? null : "end" : null
            }(bb, Lb, null !== sb, eb);
            if (bb = Lb, "restart" !== Qb && "end" !== Qb || pb("left"), "start" === Qb || "restart" === Qb) Kb();
            else if ("inGame" === Qb) {
              var Yb;
              null === (Yb = sb) || void 0 === Yb || Yb.peak.inGame(performance.now(), Pb().snapshot)
            }
          }))
        }()
    }

    function Pb() {
      var bb;
      const {
        client: Lb,
        playedS: Qb,
        snapshot: Vb
      } = (0, ib.n)(), Hb = null !== (bb = Vb.wasmMainMiB) && void 0 !== bb ? bb : function() {
        try {
          return (0, ib.M)((0, Yb.w)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: Lb,
        playedS: Qb,
        hidden: document.hidden,
        snapshot: {
          ...Vb,
          wasmMainMiB: Hb
        }
      }
    }

    function gb() {
      const bb = Pb(),
        Lb = function(bb) {
          let {
            client: Lb,
            playedS: Qb,
            hidden: Yb,
            snapshot: Vb
          } = bb;
          const Hb = [`client=${null!==Lb&&void 0!==Lb?Lb:"none"}`];
          null !== Qb && Hb.push(`playedS=${Qb}`);
          const Sb = Vb.pageAgeS;
          "number" === typeof Sb && Hb.push(`pageAgeS=${Sb}`), Hb.push("hidden=" + (Yb ? 1 : 0));
          for (const fb of rb) {
            const bb = Vb[fb];
            "number" === typeof bb && Number.isFinite(bb) && Hb.push(`${fb}=${bb}`)
          }
          return Hb.join(" ")
        }(bb);
      if (!(0, Vb.r)()) return void(0, Vb.j)("memory", Lb);
      lb.push(Lb);
      const Qb = Nb < mb && function(bb) {
        let {
          client: Lb,
          playedS: Qb,
          hidden: Yb,
          snapshot: Vb
        } = bb;
        return "home" === Lb && !0 === Vb.afterJoin && !Yb && null !== Qb && Qb < fb
      }(bb);
      Qb && Nb++, (Qb || lb.length >= Sb) && Jb()
    }

    function Jb() {
      for (const bb of lb.splice(0))(0, Vb.j)("memory", bb)
    }
    const eb = {
      loading: kb.f,
      inGame: bb => "inGame" === bb
    };

    function Kb() {
      if (xb >= Fb) return;
      const bb = new Xb(performance.now());
      bb.sample(Pb().snapshot);
      const Lb = setInterval((() => {
        bb.sample(Pb().snapshot);
        const Lb = bb.due(performance.now());
        null !== Lb && pb(Lb)
      }), Ab);
      sb = {
        peak: bb,
        timer: Lb
      }
    }

    function pb(bb) {
      null !== sb && (clearInterval(sb.timer), xb++, (0, Vb.j)("memory", sb.peak.line(bb, performance.now())), sb = null)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);